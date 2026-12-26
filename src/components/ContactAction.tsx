import { Button } from "./Button";
import { OtherWays } from "./OtherWays";
import { cn } from "../lib/cn";

type Props = {
  // The ready-written WhatsApp message
  message: string;
  // Where the button goes. Use startProjectLink() to fill in part of the form.
  to?: string;
  className?: string;
};

// "Start a project", with WhatsApp, email and a call written underneath
export function ContactAction({ message, to = "/start-project", className }: Props) {
  return (
    <div className={cn("flex flex-col items-start gap-3", className)}>
      <Button to={to}>Start a project &rarr;</Button>
      <OtherWays message={message} className="max-w-sm" />
    </div>
  );
}
