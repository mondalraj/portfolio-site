"use client";

import { useState, type FormEvent } from "react";

// EmailJS identifiers are public by design; they only allow sending this template.
const EMAILJS = {
  service_id: "service_o8kyvkr",
  template_id: "template_86htrws",
  user_id: "user_Ne3ZYCjoIJybtjQLJDref",
};

type Status = "idle" | "sending" | "sent" | "failed";

export function ContactForm({
  fallback,
}: {
  fallback: { href: string; label: string };
}) {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch(
        "https://api.emailjs.com/api/v1.0/email/send",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...EMAILJS,
            template_params: Object.fromEntries(new FormData(form)),
          }),
          signal: AbortSignal.timeout(15000),
        },
      );
      if (!response.ok) throw new Error(`EmailJS: ${response.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <label>
        Your name
        <input name="name" autoComplete="name" required maxLength={100} />
      </label>
      <label>
        Your email
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={200}
        />
      </label>
      <label>
        Message
        <textarea name="message" rows={6} required maxLength={5000} />
      </label>
      <button
        className="button"
        type="submit"
        aria-disabled={status === "sending"}
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      <p role="status" className="form-status">
        {status === "sent" && "Message sent. I’ll reply by email."}
        {status === "failed" && (
          <>
            Your message didn’t send, but it’s still in the form. Try again, or{" "}
            <a href={fallback.href}>{fallback.label}</a>.
          </>
        )}
      </p>
    </form>
  );
}
