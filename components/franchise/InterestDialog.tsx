"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, X } from "lucide-react";
import { Dialog } from "radix-ui";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { zoneInterestContent } from "@/lib/franchise-content";
import {
  interestFieldsSchema,
  type InterestFieldsValues,
  type InterestResponse,
} from "@/lib/zone-interest-schema";
import { fill, zoneTitle } from "@/lib/zone-utils";
import type { Zone } from "@/lib/zones";

const copy = zoneInterestContent;

/** Groups zones as "City, State" for display. */
export function groupByCity(zones: Zone[]): { label: string; zones: Zone[] }[] {
  const groups = new Map<string, Zone[]>();
  for (const zone of zones) {
    const label = `${zone.city}, ${zone.state}`;
    groups.set(label, [...(groups.get(label) ?? []), zone]);
  }
  return [...groups.entries()]
    .sort(([a], [b]) => a.localeCompare(b, "en", { sensitivity: "base" }))
    .map(([label, list]) => ({
      label,
      zones: [...list].sort((a, b) =>
        a.name.localeCompare(b.name, "en", { numeric: true }),
      ),
    }));
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="text-sm text-destructive">
      {message}
    </p>
  );
}

export interface InterestDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** The selected, currently available zones. */
  zones: Zone[];
  onRemoveZone: (zone: Zone) => void;
  /** Called after a successful submit so the page can clear the selection. */
  onSubmitted: () => void;
}

/**
 * The interest form: an accessible dialog on desktop, a bottom sheet on
 * mobile (same Radix dialog, different layout classes).
 */
export function InterestDialog({
  open,
  onOpenChange,
  zones,
  onRemoveZone,
  onSubmitted,
}: InterestDialogProps) {
  const baseId = useId();
  const startedAt = useRef(0);
  const honeypot = useRef<HTMLInputElement>(null);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [result, setResult] = useState<InterestResponse | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<InterestFieldsValues>({
    resolver: zodResolver(interestFieldsSchema),
    defaultValues: { name: "", mobile: "", email: "", note: "", consent: false },
  });

  // Start the "too fast" timer whenever the form is opened.
  useEffect(() => {
    if (open) startedAt.current = Date.now();
  }, [open]);

  const groups = useMemo(() => groupByCity(zones), [zones]);

  const close = (next: boolean) => {
    onOpenChange(next);
    if (!next) {
      setServerError(null);
      if (result) {
        setResult(null);
        reset();
      }
    }
  };

  const onSubmit = async (values: InterestFieldsValues) => {
    if (zones.length === 0 || submitting) return;
    setSubmitting(true);
    setServerError(null);
    try {
      const response = await fetch("/api/franchise/interest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          selectedZoneIds: zones.map((zone) => zone.id),
          website: honeypot.current?.value ?? "",
          startedAt: startedAt.current,
        }),
      });
      const data = (await response.json()) as InterestResponse;
      if (response.ok && data.ok) {
        setResult(data);
        onSubmitted();
        reset();
      } else {
        setServerError(data.message ?? copy.apiMessages.generic);
      }
    } catch {
      setServerError(copy.apiMessages.generic);
    } finally {
      setSubmitting(false);
    }
  };

  const f = copy.form;
  const ids = {
    name: `${baseId}-name`,
    mobile: `${baseId}-mobile`,
    email: `${baseId}-email`,
    note: `${baseId}-note`,
    consent: `${baseId}-consent`,
  };

  return (
    <Dialog.Root open={open} onOpenChange={close}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/40 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 motion-reduce:animate-none" />
        <Dialog.Content
          className="fixed inset-x-0 bottom-0 z-50 flex max-h-[92dvh] flex-col rounded-t-2xl border border-border bg-card shadow-lift outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:slide-out-to-bottom-8 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-bottom-8 motion-reduce:animate-none md:inset-auto md:top-1/2 md:left-1/2 md:max-h-[90dvh] md:w-[calc(100%-2rem)] md:max-w-xl md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-2xl md:data-[state=closed]:slide-out-to-bottom-0 md:data-[state=open]:slide-in-from-bottom-0"
        >
          <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-4 sm:px-6">
            <div>
              <Dialog.Title className="text-xl font-extrabold">
                {result ? copy.success.title : f.title}
              </Dialog.Title>
              <Dialog.Description className="mt-1 text-sm text-muted-foreground">
                {result ? copy.success.next : f.description}
              </Dialog.Description>
            </div>
            <Dialog.Close
              aria-label={f.close}
              className="-mt-1 -mr-2 flex size-11 shrink-0 items-center justify-center rounded-full text-muted-foreground outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <X aria-hidden="true" className="size-5" />
            </Dialog.Close>
          </div>

          <div className="overflow-y-auto px-5 py-5 sm:px-6">
            {result ? (
              <div className="space-y-5">
                <p className="flex items-center gap-2 text-success">
                  <CheckCircle2 aria-hidden="true" className="size-5" />
                  <span className="sr-only">{copy.success.title}</span>
                </p>
                {[
                  { heading: copy.success.addedHeading, list: result.added },
                  {
                    heading: copy.success.alreadyHeading,
                    list: result.alreadyRequested,
                  },
                  {
                    heading: copy.success.unavailableHeading,
                    list: result.noLongerAvailable,
                  },
                ]
                  .filter((block) => block.list && block.list.length > 0)
                  .map((block) => (
                    <div key={block.heading}>
                      <h3 className="text-sm font-bold">{block.heading}</h3>
                      <ul className="mt-2 flex flex-wrap gap-2">
                        {block.list?.map((name) => (
                          <li
                            key={name}
                            className="rounded-full bg-muted px-3 py-1.5 text-sm font-medium"
                          >
                            {name}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                <Button
                  type="button"
                  onClick={() => close(false)}
                  className="h-11 rounded-full bg-brand-gradient px-6 text-sm font-semibold text-primary-foreground shadow-soft hover:brightness-110"
                >
                  {copy.success.done}
                </Button>
              </div>
            ) : (
              <form
                onSubmit={(event) => {
                  void handleSubmit(onSubmit)(event);
                }}
                noValidate
                className="space-y-5"
              >
                <div>
                  <h3 className="text-sm font-bold">{f.zonesHeading}</h3>
                  {groups.length === 0 ? (
                    <p className="mt-2 text-sm text-muted-foreground">
                      {f.noZones}
                    </p>
                  ) : (
                    <div className="mt-2 space-y-3">
                      {groups.map((group) => (
                        <div key={group.label}>
                          <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                            {group.label}
                          </p>
                          <ul className="mt-1.5 flex flex-wrap gap-2">
                            {group.zones.map((zone) => (
                              <li
                                key={zone.id}
                                className="inline-flex items-center gap-1 rounded-full bg-primary-soft py-1 pr-1 pl-3 text-sm font-semibold text-secondary-foreground"
                              >
                                {zone.name}
                                <button
                                  type="button"
                                  aria-label={fill(f.removeZone, {
                                    zone: zoneTitle(zone),
                                  })}
                                  onClick={() => onRemoveZone(zone)}
                                  className="flex size-8 items-center justify-center rounded-full outline-none hover:bg-black/10 focus-visible:ring-3 focus-visible:ring-ring/50"
                                >
                                  <X aria-hidden="true" className="size-4" />
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor={ids.name}>{f.nameLabel}</Label>
                  <Input
                    id={ids.name}
                    autoComplete="name"
                    maxLength={80}
                    aria-invalid={errors.name ? true : undefined}
                    aria-describedby={errors.name ? `${ids.name}-error` : undefined}
                    {...register("name")}
                  />
                  <FieldError id={`${ids.name}-error`} message={errors.name?.message} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor={ids.mobile}>{f.mobileLabel}</Label>
                  <Input
                    id={ids.mobile}
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    maxLength={16}
                    aria-invalid={errors.mobile ? true : undefined}
                    aria-describedby={
                      errors.mobile ? `${ids.mobile}-error` : `${ids.mobile}-hint`
                    }
                    {...register("mobile")}
                  />
                  {errors.mobile ? (
                    <FieldError id={`${ids.mobile}-error`} message={errors.mobile.message} />
                  ) : (
                    <p id={`${ids.mobile}-hint`} className="text-xs text-muted-foreground">
                      {f.mobileHint}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor={ids.email}>{f.emailLabel}</Label>
                  <Input
                    id={ids.email}
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    aria-invalid={errors.email ? true : undefined}
                    aria-describedby={errors.email ? `${ids.email}-error` : undefined}
                    {...register("email")}
                  />
                  <FieldError id={`${ids.email}-error`} message={errors.email?.message} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor={ids.note}>{f.messageLabel}</Label>
                  <Textarea
                    id={ids.note}
                    rows={3}
                    maxLength={300}
                    placeholder={f.messagePlaceholder}
                    aria-invalid={errors.note ? true : undefined}
                    aria-describedby={errors.note ? `${ids.note}-error` : undefined}
                    className="min-h-24"
                    {...register("note")}
                  />
                  <FieldError id={`${ids.note}-error`} message={errors.note?.message} />
                </div>

                {/* Honeypot: hidden from people and screen readers. */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                  <label>
                    Website
                    <input
                      ref={honeypot}
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      defaultValue=""
                    />
                  </label>
                </div>

                <div className="space-y-2">
                  <div className="flex items-start gap-3">
                    <input
                      id={ids.consent}
                      type="checkbox"
                      className="mt-0.5 size-5 shrink-0 accent-[var(--primary)]"
                      aria-invalid={errors.consent ? true : undefined}
                      aria-describedby={errors.consent ? `${ids.consent}-error` : undefined}
                      {...register("consent")}
                    />
                    <Label htmlFor={ids.consent} className="text-sm leading-snug font-medium">
                      {f.consent}
                    </Label>
                  </div>
                  <FieldError id={`${ids.consent}-error`} message={errors.consent?.message} />
                  {/* No /privacy route exists yet (see docs/owner-confirmation.md), so this is plain text. */}
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {f.privacy}
                  </p>
                </div>

                {serverError && (
                  <p
                    role="alert"
                    className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
                  >
                    {serverError}
                  </p>
                )}

                <Button
                  type="submit"
                  disabled={submitting || zones.length === 0}
                  className="h-12 w-full rounded-full bg-brand-gradient text-sm font-semibold text-primary-foreground shadow-soft hover:brightness-110"
                >
                  {submitting && (
                    <Loader2 aria-hidden="true" className="animate-spin motion-reduce:animate-none" />
                  )}
                  {submitting ? f.submitting : f.submit}
                </Button>
              </form>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
