"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, type ContactFormValues } from "@/lib/contact-schema";
import { contactPage } from "@/lib/data";

const { form: content } = contactPage;

const selectClasses =
  "h-11 w-full min-w-0 rounded-xl border border-input bg-background px-3.5 py-2 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm";

function Field({
  id,
  label,
  optional,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>
        {label}
        {optional && (
          <span className="font-normal text-muted-foreground">
            ({content.optionalLabel})
          </span>
        )}
      </Label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const successRef = useRef<HTMLHeadingElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      // Nothing chosen yet; the schema rejects "" with a friendly message.
      role: "" as ContactFormValues["role"],
      message: "",
      consent: false,
    },
  });

  // Move focus to the confirmation so keyboard and screen-reader users land on it.
  useEffect(() => {
    if (submitted) successRef.current?.focus();
  }, [submitted]);

  // PLACEHOLDER submit handler: there is no backend yet, so nothing is sent.
  // Replace the delay below with a request (route handler, server action, or a
  // third-party form service) and handle its errors here.
  async function onSubmit(values: ContactFormValues) {
    void values;
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="flex flex-col items-center rounded-2xl border border-success/30 bg-success-soft p-8 text-center sm:p-12"
      >
        <CheckCircle2 aria-hidden="true" className="size-12 text-success" />
        <h3
          ref={successRef}
          tabIndex={-1}
          className="mt-4 text-xl font-bold outline-none"
        >
          {content.success.title}
        </h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
          {content.success.body}
        </p>
        <Button
          type="button"
          variant="outline"
          size="lg"
          className="mt-6 h-11 rounded-full px-6"
          onClick={() => {
            reset();
            setSubmitted(false);
          }}
        >
          {content.success.resetLabel}
        </Button>
      </div>
    );
  }

  const describe = (name: keyof ContactFormValues) =>
    errors[name] ? `${name}-error` : undefined;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <p className="text-sm text-muted-foreground">{content.requiredNote}</p>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="name"
          label={content.fields.name.label}
          error={errors.name?.message}
        >
          <Input
            id="name"
            autoComplete="name"
            placeholder={content.fields.name.placeholder}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describe("name")}
            {...register("name")}
          />
        </Field>
        <Field
          id="email"
          label={content.fields.email.label}
          error={errors.email?.message}
        >
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder={content.fields.email.placeholder}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describe("email")}
            {...register("email")}
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="phone"
          label={content.fields.phone.label}
          optional
          error={errors.phone?.message}
        >
          <Input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder={content.fields.phone.placeholder}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={describe("phone")}
            {...register("phone")}
          />
        </Field>
        <Field
          id="role"
          label={content.fields.role.label}
          error={errors.role?.message}
        >
          <select
            id="role"
            className={selectClasses}
            aria-invalid={errors.role ? true : undefined}
            aria-describedby={describe("role")}
            {...register("role")}
          >
            <option value="">{content.fields.role.placeholder}</option>
            {content.roleOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field
        id="message"
        label={content.fields.message.label}
        error={errors.message?.message}
      >
        <Textarea
          id="message"
          rows={6}
          placeholder={content.fields.message.placeholder}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={describe("message")}
          {...register("message")}
        />
      </Field>

      <div className="space-y-2">
        <div className="flex items-start gap-3">
          <input
            id="consent"
            type="checkbox"
            className="mt-0.5 size-5 shrink-0 rounded border-input accent-primary"
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={describe("consent")}
            {...register("consent")}
          />
          <Label
            htmlFor="consent"
            className="items-start leading-snug font-normal"
          >
            {content.consentLabel}
          </Label>
        </div>
        {errors.consent?.message && (
          <p
            id="consent-error"
            role="alert"
            className="text-sm text-destructive"
          >
            {errors.consent.message}
          </p>
        )}
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={isSubmitting}
        className="h-12 w-full rounded-full bg-brand-gradient px-8 text-sm font-semibold text-primary-foreground shadow-soft hover:brightness-110 sm:w-auto"
      >
        {isSubmitting ? (
          <>
            <Loader2
              aria-hidden="true"
              className="animate-spin motion-reduce:animate-none"
            />
            {content.submittingLabel}
          </>
        ) : (
          <>
            <Send aria-hidden="true" />
            {content.submitLabel}
          </>
        )}
      </Button>
    </form>
  );
}
