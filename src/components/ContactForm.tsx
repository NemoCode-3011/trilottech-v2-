import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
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
import type { ProjectType } from "../lib/contact";

const projectTypes: { value: ProjectType; label: string }[] = [
  { value: "website", label: "Website" },
  { value: "store", label: "Online store" },
  { value: "software", label: "Custom software" },
  { value: "unsure", label: "Not sure" },
];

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
  contact: z
    .string()
    .trim()
    .refine(isEmailOrPhone, "Enter a valid email or WhatsApp number."),
  type: z.string().min(1, "Choose the closest one."),
  details: z.string().trim().min(5, "Tell us a little about what you need."),
  business: z.string().trim(),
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

// What the enquiry is about, in words, e.g. "Website (Growth Site package)"
function describeProject(type: string, packageName?: string) {
  const label = projectTypes.find((t) => t.value === type)?.label ?? "Not sure";
  return packageName ? `${label} (${packageName} package)` : label;
}

// If sending fails, the same details go to WhatsApp instead, so the lead isn't lost
function buildWhatsappMessage(values: Values, packageName?: string) {
  return [
    "Hi Trilot, I'd like to talk about a project.",
    `Name: ${values.name}`,
    values.business && `Business: ${values.business}`,
    `Reply to: ${values.contact}`,
    `Project: ${describeProject(values.type, packageName)}`,
    `Details: ${values.details.slice(0, 800)}`,
  ]
    .filter(Boolean)
    .join("\n");
}

const noChanges = () => () => {};

// The page is pre-rendered without knowing the link someone used, so the form starts empty
// and restarts with the right project type filled in once we're in the browser.
export function ContactForm() {
  const inBrowser = useSyncExternalStore(noChanges, () => true, () => false);
  const [params] = useSearchParams();
  const type = inBrowser ? params.get("type") : null;
  const packageSlug = inBrowser ? params.get("package") : null;

  return <EnquiryForm key={`${type}-${packageSlug}`} type={type} packageSlug={packageSlug} />;
}

type EnquiryFormProps = { type: string | null; packageSlug: string | null };

function EnquiryForm({ type, packageSlug }: EnquiryFormProps) {
  // Links can fill in part of the form, e.g. /start-project?type=website&package=growth
  const chosenPackage = packages.find((p) => p.slug === packageSlug);
  const linkedType = projectTypes.find((t) => t.value === type)?.value;
  // Older links only carry the package
  const packageType = chosenPackage && (chosenPackage.slug === "commerce" ? "store" : "website");
  const initialType = linkedType ?? packageType ?? "";

  const emptyValues: Values = {
    name: "",
    contact: "",
    type: initialType,
    details: "",
    business: "",
  };

  const [values, setValues] = useState<Values>(emptyValues);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [website, setWebsite] = useState(""); // honeypot
  const successRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  // If they change the project type, the package they came from no longer applies
  const packageName = values.type === initialType ? chosenPackage?.name : undefined;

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
      const project = describeProject(parsed.data.type, packageName);
      const isEmail = emailPattern.test(parsed.data.contact);

      // Rejects on any non-200 response, so success below is real.
      await emailjs.send(
        serviceId,
        templateId,
        {
          name: parsed.data.name,
          business: parsed.data.business || "Not given",
          contact: parsed.data.contact,
          contact_type: isEmail ? "Email" : "WhatsApp / phone",
          reply_link: buildReplyLink(parsed.data.contact),
          // The email template calls this "package", so the name stays the same
          package: project,
          service: project,
          details: parsed.data.details,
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
              service: project,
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
          We'll reply within one working day with questions or next steps.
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
            autoComplete="name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={cn(inputBase, border("name"))}
          />
        </Field>
        <Field id="contact" label="Email or WhatsApp number" error={errors.contact}>
          <input
            id="contact"
            name="contact"
            type="text"
            value={values.contact}
            onChange={onText("contact")}
            aria-invalid={!!errors.contact}
            aria-describedby={errors.contact ? "contact-error" : undefined}
            className={cn(inputBase, border("contact"))}
          />
        </Field>
      </div>

      <Field id="type" label="Project type" error={errors.type}>
        <select
          id="type"
          name="type"
          value={values.type}
          onChange={(e) => update("type", e.target.value)}
          aria-invalid={!!errors.type}
          aria-describedby={errors.type ? "type-error" : undefined}
          className={cn(inputBase, "bg-noir", border("type"))}
        >
          <option value="" disabled>
            Choose one
          </option>
          {projectTypes.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
        {packageName && (
          <p className="mt-2 text-sm text-mint">You're asking about the {packageName} package.</p>
        )}
      </Field>

      <Field id="details" label="What do you need?" error={errors.details}>
        <textarea
          id="details"
          name="details"
          rows={4}
          maxLength={2000}
          value={values.details}
          onChange={onText("details")}
          placeholder="A sentence or two is enough."
          aria-invalid={!!errors.details}
          aria-describedby={errors.details ? "details-error" : undefined}
          className={cn(inputBase, border("details"))}
        />
      </Field>

      <Field id="business" label="Business name (optional)">
        <input
          id="business"
          name="business"
          type="text"
          value={values.business}
          onChange={onText("business")}
          autoComplete="organization"
          className={cn(inputBase, border("business"))}
        />
      </Field>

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
            href={whatsappLink(buildWhatsappMessage(values, packageName))}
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
        {status === "sending" ? "Sending…" : "Send enquiry"}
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