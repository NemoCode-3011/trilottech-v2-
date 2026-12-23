import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Check } from "lucide-react";
import { z } from "zod";
import { Button } from "./Button";
import { cn } from "../lib/cn";
import { packages, whatsappLink, whatsappMessages } from "../data/site";
import { useCurrency } from "../lib/currency";
import { formatShort, type Currency } from "../lib/money";

// Prices in the dropdown follow the visitor's currency
function packageOptionsFor(currency: Currency) {
  return [
    { value: "unsure", label: "Not sure yet, help me choose" },
    ...packages.map((p) => ({
      value: p.slug,
      label: `${p.name}, from ${formatShort(p[currency], currency)}`,
    })),
  ];
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isEmailOrPhone(value: string) {
  const v = value.trim();
  if (emailPattern.test(v)) return true;
  const digits = v.replace(/\D/g, "");
  return /^[+\d\s()-]+$/.test(v) && digits.length >= 7 && digits.length <= 15;
}

// A link we can tap from the email to reply straight away
function buildReplyLink(contact: string) {
  const value = contact.trim();
  if (emailPattern.test(value)) return `mailto:${encodeURI(value)}`;

  let digits = value.replace(/\D/g, "");
  // Assumes a Nigerian number when it starts with 0 and has 11 digits
  if (digits.startsWith("0") && digits.length === 11) {
    digits = `234${digits.slice(1)}`;
  }
  return `https://wa.me/${digits}`;
}

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  business: z.string().trim().min(2, "Please enter your business name."),
  contact: z
    .string()
    .trim()
    .refine(isEmailOrPhone, "Enter a valid WhatsApp number or email."),
  package: z.string(),
  details: z.string().trim(),
});

type Values = z.infer<typeof schema>;
type Errors = Partial<Record<keyof Values, string>>;
type Status = "idle" | "sending" | "success" | "error";

const inputBase =
  "mt-2 w-full rounded-base border bg-ice/[0.06] px-4 py-3 text-base text-ice placeholder:text-mute/60 focus:border-yellow focus:outline-none";

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-[0.8125rem] font-semibold text-mint">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

// The lead email shows both prices, so it's clear which one the visitor saw
function labelFor(value: string) {
  const pkg = packages.find((p) => p.slug === value);
  if (!pkg) return "Not sure yet";
  return `${pkg.name}, from ${formatShort(pkg.ngn, "ngn")} / ${formatShort(pkg.usd, "usd")}`;
}

// If sending fails, the same details go to WhatsApp instead, so the lead isn't lost
function buildWhatsappMessage(values: Values) {
  return [
    "Hi Trilot, I'd like a price for a website.",
    `Name: ${values.name}`,
    `Business: ${values.business}`,
    `Reply to: ${values.contact}`,
    `Interested in: ${labelFor(values.package)}`,
    values.details && `Details: ${values.details.slice(0, 800)}`,
  ]
    .filter(Boolean)
    .join("\n");
}

type ContactFormProps = {
  // The start-project page adds an optional "anything else?" box
  showDetails?: boolean;
};

export function ContactForm({ showDetails = false }: ContactFormProps) {
  const [params] = useSearchParams();
  const fromQuery = params.get("package") ?? "";
  const currency = useCurrency();
  const packageOptions = packageOptionsFor(currency);
  const initialPackage = packages.some((p) => p.slug === fromQuery)
    ? fromQuery
    : "unsure";

  const emptyValues: Values = {
    name: "",
    business: "",
    contact: "",
    package: initialPackage,
    details: "",
  };

  const [values, setValues] = useState<Values>(emptyValues);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [website, setWebsite] = useState(""); // honeypot
  const successRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  function update<K extends keyof Values>(key: K, value: Values[K]) {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function onText(key: "name" | "business" | "contact" | "details") {
    return (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      update(key, e.target.value);
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "sending") return;

    // Bots fill the hidden field. Pretend it worked and send nothing.
    if (website) {
      setStatus("success");
      return;
    }

    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof Values;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      document.getElementById(Object.keys(next)[0])?.focus();
      return;
    }

    setStatus("sending");

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const autoReplyTemplateId = import.meta.env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      // A missing key is a failure, never a fake success.
      if (!serviceId || !templateId || !publicKey) {
        throw new Error("EmailJS is not configured");
      }

      const { default: emailjs } = await import("@emailjs/browser");
      const packageLabel = labelFor(parsed.data.package);
      const isEmail = emailPattern.test(parsed.data.contact);

      // Rejects on any non-200 response, so success below is real.
      await emailjs.send(
        serviceId,
        templateId,
        {
          name: parsed.data.name,
          business: parsed.data.business,
          contact: parsed.data.contact,
          contact_type: isEmail ? "Email" : "WhatsApp / phone",
          reply_link: buildReplyLink(parsed.data.contact),
          package: packageLabel,
          // Kept so the old template still shows something until it's updated
          service: packageLabel,
          details: parsed.data.details || "Not given",
        },
        { publicKey },
      );

      // Best effort: never blocks or breaks the real lead
      if (autoReplyTemplateId && isEmail) {
        emailjs
          .send(
            serviceId,
            autoReplyTemplateId,
            {
              to_email: parsed.data.contact,
              name: parsed.data.name,
              // The client only needs the package name, not both currencies
              service: packages.find((p) => p.slug === parsed.data.package)?.name ?? "Help choosing a package",
            },
            { publicKey },
          )
          .catch((error) => console.error("Auto-reply failed:", error));
      }

      setStatus("success");
    } catch (error) {
      console.error("Enquiry form failed:", error);
      setStatus("error");
    }
  }

  function reset() {
    setValues(emptyValues);
    setErrors({});
    setWebsite("");
    setStatus("idle");
  }

  if (status === "success") {
    return (
      <div className="py-4">
        <p className="flex items-center gap-2 text-sm font-semibold text-yellow">
          <Check size={18} aria-hidden="true" />
          Sent
        </p>
        <h3
          ref={successRef}
          tabIndex={-1}
          className="mt-3 text-3xl outline-none"
        >
          Thanks, we've got it<span className="text-yellow">.</span>
        </h3>
        <p className="mt-3 max-w-md text-base leading-relaxed text-mint">
          You'll hear back within one working day with a fixed price. If you don't, message us
          on WhatsApp.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Button href={whatsappLink(whatsappMessages.general)} variant="secondary">
            Chat on WhatsApp
          </Button>
          <Button type="button" variant="text" onClick={reset}>
            Send another
          </Button>
        </div>
      </div>
    );
  }

  const border = (key: keyof Values) => (errors[key] ? "border-danger" : "border-ice/15");

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="name" label="Your name" error={errors.name}>
          <input
            id="name"
            name="name"
            type="text"
            value={values.name}
            onChange={onText("name")}
            placeholder="Ada Okafor"
            autoComplete="name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={cn(inputBase, border("name"))}
          />
        </Field>
        <Field id="business" label="Business name" error={errors.business}>
          <input
            id="business"
            name="business"
            type="text"
            value={values.business}
            onChange={onText("business")}
            placeholder="Ada's Kitchen"
            autoComplete="organization"
            aria-invalid={!!errors.business}
            aria-describedby={errors.business ? "business-error" : undefined}
            className={cn(inputBase, border("business"))}
          />
        </Field>
      </div>

      <Field id="contact" label="WhatsApp number or email" error={errors.contact}>
        <input
          id="contact"
          name="contact"
          type="text"
          value={values.contact}
          onChange={onText("contact")}
          placeholder="0803 000 0000"
          aria-invalid={!!errors.contact}
          aria-describedby={errors.contact ? "contact-error" : undefined}
          className={cn(inputBase, border("contact"))}
        />
      </Field>

      <Field id="package" label="What do you need?">
        <select
          id="package"
          name="package"
          value={values.package}
          onChange={(e) => update("package", e.target.value)}
          className={cn(inputBase, "border-ice/15 bg-noir")}
        >
          {packageOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </Field>

      {showDetails && (
        <Field id="details" label="Anything else we should know? (optional)">
          <textarea
            id="details"
            name="details"
            rows={4}
            maxLength={2000}
            value={values.details}
            onChange={onText("details")}
            placeholder="For example: I run a bakery and want people to order cakes online."
            className={cn(inputBase, "border-ice/15")}
          />
        </Field>
      )}

      {/* Honeypot: hidden from people, visible to bots */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label>
          Leave this field empty
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </label>
      </div>

      {status === "error" && (
        <div role="alert" className="rounded-base border border-danger/40 bg-danger/10 p-4">
          <p className="font-semibold text-danger">We couldn't send that.</p>
          <p className="mt-1 text-[0.9375rem] text-mint">
            Your details are still here. Try again, or send them on WhatsApp instead.
          </p>
          <Button
            href={whatsappLink(buildWhatsappMessage(values))}
            variant="secondary"
            className="mt-3 px-5 py-2.5"
          >
            Send on WhatsApp
          </Button>
        </div>
      )}

      <Button
        type="submit"
        disabled={status === "sending"}
        className="mt-2 w-full py-4 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send, and get my price →"}
      </Button>
      <p className="text-[0.8125rem] text-mute">
        We only use your details to reply. See our{" "}
        <Link to="/privacy" className="underline underline-offset-4 hover:text-ice">
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}