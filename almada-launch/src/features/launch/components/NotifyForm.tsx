import { useId, useState, type FormEvent } from "react";
import type {
  NotifyFormProps,
  NotifyStatus,
} from "@/features/launch/types/launch.types";

export function NotifyForm({ onSubscribe }: NotifyFormProps) {
  const emailId = useId();
  const feedbackId = useId();

  const [status, setStatus] = useState<NotifyStatus>("idle");
  const [feedback, setFeedback] = useState("");

  const isSubmitting = status === "submitting";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);
    const email = String(formData.get("email") ?? "").trim();

    setStatus("submitting");
    setFeedback("");

    try {
      await onSubscribe(email);

      form.reset();
      setStatus("success");
      setFeedback("Pronto! Você receberá novidades sobre o lançamento.");
    } catch (error: unknown) {
      setStatus("error");
      setFeedback(
        error instanceof Error
          ? error.message
          : "Não foi possível cadastrar seu e-mail. Tente novamente.",
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Receber novidades do lançamento"
      aria-busy={isSubmitting}
      className="w-full max-w-notify"
    >
      <label htmlFor={emailId} className="sr-only">
        Seu e-mail
      </label>

      <div className="flex h-10 gap-1">
        <input
          id={emailId}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Enter Email Address"
          aria-describedby={feedback ? feedbackId : undefined}
          className="
          h-full min-w-0 flex-1 appearance-none
          rounded-none border-0 bg-muted px-3
          text-sm leading-[1.2] text-inverse
          placeholder:text-inverse/60
        "
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="
          flex h-full w-notify-button shrink-0
          cursor-pointer items-center justify-center
          whitespace-nowrap rounded-none bg-ink
          text-sm leading-[1.2] text-inverse
          disabled:cursor-wait disabled:opacity-60
        "
        >
          {isSubmitting ? "Sending..." : "Get Notified"}
        </button>
      </div>

      <p
        id={feedbackId}
        role="status"
        aria-atomic="true"
        className={feedback ? "mt-2 text-left text-sm text-muted" : "sr-only"}
      >
        {feedback}
      </p>
    </form>
  );
}
