"use client";

import {
  type FormEvent,
  type InvalidEvent,
  useActionState,
  useRef,
  useState,
} from "react";

import { fieldLine, fieldText } from "@/components/ui/field-line";
import { StandardSubmitButton } from "@/components/ui/standard-button";
import { cn } from "@/lib/utils";

import { sendContactMessage, type ContactState } from "./actions";

/*
 * The fields (Figma 711:1421): each on the site's field line (fieldLine),
 * 16px in, its label as Figtree Bold Obsidian text in the field
 * (the placeholder, the shared field's light grey at rest and Obsidian
 * while focused; a visually hidden <label> names it), what's typed in
 * Figtree Medium. 16px on phones (so iOS doesn't zoom into the field),
 * Figma's 14px from tablet.
 */
const FIELD = cn("flex h-14 items-center p-4", fieldLine);
/* The message: one line at rest (Figma's 50 tall), growing as it's typed. */
const MESSAGE_FIELD = cn("flex p-4", fieldLine);
const inputClass = cn(
  "block w-full min-w-0 bg-transparent text-body font-medium text-brand-obsidian outline-none placeholder:font-bold md:text-nav",
  fieldText,
);

type FieldName = "team" | "name" | "email" | "message";
type Errors = Partial<Record<FieldName, string>>;

const REQUIRED = "* This field is required";
const INVALID_EMAIL = "* Please enter a valid email address";

/** A field's inline error: small Figtree in System Danger, under it. */
function FieldError({ id, message }: { id: string; message?: string }) {
  return message ? (
    <p
      id={id}
      className="mt-2 text-article-meta font-semibold text-system-danger"
    >
      {message}
    </p>
  ) : null;
}

/**
 * The contact form (Aqib's Resend form: `sendContactMessage` in
 * actions.ts validates and sends; the fields, what's required and the
 * honeypot are his). Inline errors surface the same rules per field:
 * on submit, each empty required field (the side, name, email, message;
 * blank after trimming, as the server checks) or an email the browser
 * rejects shows "* This field is required" (or the email message) under
 * it, the first such field takes focus, and nothing is sent; an error
 * clears as soon as its field is filled. The browser's own bubbles are
 * suppressed (their `invalid` events are taken), so the inline message is
 * the only one. The server's reply still shows below the button.
 */
export function ContactForm() {
  const [state, action, pending] = useActionState<ContactState, FormData>(
    sendContactMessage,
    {
      status: "idle",
      message: "",
    },
  );
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [team, setTeam] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  // The first invalid field of one submit attempt takes focus.
  const focusedRef = useRef(false);

  const setError = (field: FieldName, message?: string) =>
    setErrors((current) =>
      current[field] === message ? current : { ...current, [field]: message },
    );

  const onInvalid =
    (field: FieldName) =>
    (event: InvalidEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      event.preventDefault();
      const { validity } = event.currentTarget;
      setError(field, validity.valueMissing ? REQUIRED : INVALID_EMAIL);
      if (!focusedRef.current) {
        focusedRef.current = true;
        event.currentTarget.focus();
        requestAnimationFrame(() => (focusedRef.current = false));
      }
    };

  // Only runs once the browser's checks pass: catch what it lets through
  // and the server would refuse (a field of nothing but spaces).
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    const blank = (["name", "email", "message"] as const).filter(
      (field) => !values[field].trim(),
    );
    if (blank.length === 0) return;
    event.preventDefault();
    setErrors((current) => ({
      ...current,
      ...Object.fromEntries(blank.map((field) => [field, REQUIRED])),
    }));
    event.currentTarget
      .querySelector<HTMLElement>(`[name="${blank[0]}"]`)
      ?.focus();
  };

  const update =
    (field: "name" | "email" | "message") =>
    (event: { target: { value: string } }) => {
      const value = event.target.value;
      setValues({ ...values, [field]: value });
      if (value.trim()) setError(field, undefined);
    };

  const describe = (field: FieldName) =>
    errors[field]
      ? { "aria-invalid": true, "aria-describedby": `contact-${field}-error` }
      : {};

  return (
    <div data-contact-form-slot>
      {state.status !== "success" && (
        <form
          action={action}
          onSubmit={onSubmit}
          className="flex flex-col gap-16"
          aria-busy={pending}
        >
          <div className="flex flex-col gap-10">
            <fieldset
              aria-describedby={errors.team ? "contact-team-error" : undefined}
            >
              <legend className="mb-6 text-body font-bold text-brand-obsidian md:text-article-title">
                Who would you like to contact?
              </legend>
              <div className="grid grid-cols-2 gap-4 md:gap-10">
                {(["brothers", "sisters"] as const).map((option) => (
                  <label key={option} className="relative cursor-pointer">
                    <input
                      type="radio"
                      name="team"
                      value={option}
                      required
                      checked={team === option}
                      onChange={() => {
                        setTeam(option);
                        setError("team", undefined);
                      }}
                      onInvalid={onInvalid("team")}
                      className="peer sr-only"
                    />
                    <span
                      className={cn(
                        "block border border-brand-obsidian/50 bg-brand-warm-snow p-4 text-center text-body font-bold text-brand-obsidian transition-colors peer-checked:text-brand-warm-snow peer-focus-visible:ring-2 peer-focus-visible:ring-brand-royal peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-brand-warm-snow motion-reduce:transition-none md:text-article-title pointer-fine:hover:border-brand-obsidian",
                        // The chosen side fills with its signature colour.
                        option === "brothers"
                          ? "peer-checked:border-brand-royal peer-checked:bg-brand-royal"
                          : "peer-checked:border-brand-jade peer-checked:bg-brand-jade",
                      )}
                    >
                      {option === "brothers" ? "Brothers" : "Sisters"}
                    </span>
                  </label>
                ))}
              </div>
              <FieldError id="contact-team-error" message={errors.team} />
            </fieldset>
            <div className="grid gap-10 md:grid-cols-2">
              <div>
                <div className={FIELD}>
                  <label htmlFor="contact-name" className="sr-only">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    autoComplete="name"
                    required
                    maxLength={100}
                    placeholder="Name (required)"
                    className={inputClass}
                    value={values.name}
                    onChange={update("name")}
                    onInvalid={onInvalid("name")}
                    {...describe("name")}
                  />
                </div>
                <FieldError id="contact-name-error" message={errors.name} />
              </div>
              <div>
                <div className={FIELD}>
                  <label htmlFor="contact-email" className="sr-only">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={254}
                    placeholder="Email (required)"
                    className={inputClass}
                    value={values.email}
                    onChange={update("email")}
                    onInvalid={onInvalid("email")}
                    {...describe("email")}
                  />
                </div>
                <FieldError id="contact-email-error" message={errors.email} />
              </div>
            </div>
            <div>
              <div className={MESSAGE_FIELD}>
                <label htmlFor="contact-message" className="sr-only">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  maxLength={5000}
                  rows={1}
                  placeholder="Message (required)"
                  // One line, as in Figma, growing with the message.
                  className={cn(
                    inputClass,
                    "field-sizing-content max-h-80 resize-none",
                  )}
                  value={values.message}
                  onChange={update("message")}
                  onInvalid={onInvalid("message")}
                  {...describe("message")}
                />
              </div>
              <FieldError id="contact-message-error" message={errors.message} />
            </div>
            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-website">Leave this field empty</label>
              <input
                id="contact-website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>
          </div>
          <StandardSubmitButton
            disabled={pending}
            label={pending ? "Sending…" : "Submit"}
            className="self-start max-md:self-stretch"
          />
        </form>
      )}
      <p
        role="status"
        aria-live="polite"
        className={cn(
          "text-body font-medium text-brand-obsidian empty:hidden md:text-article-title",
          state.status !== "success" && "mt-6",
        )}
      >
        {state.message}
      </p>
    </div>
  );
}
