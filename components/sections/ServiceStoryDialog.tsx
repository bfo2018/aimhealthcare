"use client";

import { useState } from "react";
import { Play, X } from "lucide-react";
import { Dialog } from "radix-ui";
import { ServiceStory } from "@/components/sections/ServiceStory";
import { StoryPoster } from "@/components/story/StoryPoster";
import { Button } from "@/components/ui/button";
import { servicesPage, type AccentColor, type ServiceId } from "@/lib/data";
import { cn } from "@/lib/utils";

/**
 * Opens the service "How it works" animation in a premium dialog.
 * Trigger sits on the How it works / Key benefits card header.
 */
export function ServiceStoryDialog({
  serviceId,
  serviceTitle,
  accent,
  steps,
  emergency = false,
}: {
  serviceId: ServiceId;
  serviceTitle: string;
  accent: AccentColor;
  steps: string[];
  emergency?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const titleId = `${serviceId}-story-dialog-title`;

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <Button
          type="button"
          size="sm"
          className={cn(
            "h-9 shrink-0 gap-1.5 rounded-full px-3.5 text-xs font-semibold shadow-soft hover:brightness-110",
            "bg-tone-solid text-tone-on",
          )}
        >
          <Play aria-hidden="true" className="size-3.5 fill-current" />
          {servicesPage.storyOpenLabel}
        </Button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 motion-reduce:animate-none" />
        <Dialog.Content
          aria-labelledby={titleId}
          data-accent={accent}
          className={cn(
            "fixed inset-x-3 top-[4vh] z-50 flex max-h-[92dvh] w-auto flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-lift outline-none",
            "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
            "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
            "motion-reduce:animate-none",
            "sm:inset-x-auto sm:top-1/2 sm:left-1/2 sm:w-[min(100%-2rem,56rem)] sm:-translate-x-1/2 sm:-translate-y-1/2",
            emergency && "emergency-glow",
          )}
        >
          <div className="flex items-start justify-between gap-4 border-b border-border px-4 py-3.5 sm:px-6 sm:py-4">
            <div className="min-w-0">
              <Dialog.Title
                id={titleId}
                className="text-lg font-extrabold sm:text-xl"
              >
                {servicesPage.stepsHeading}
              </Dialog.Title>
              <Dialog.Description className="mt-0.5 truncate text-sm text-muted-foreground">
                {serviceTitle}
              </Dialog.Description>
            </div>
            <Dialog.Close
              aria-label={servicesPage.storyCloseLabel}
              className="-mt-0.5 -mr-1.5 flex size-10 shrink-0 items-center justify-center rounded-full text-muted-foreground outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <X aria-hidden="true" className="size-5" />
            </Dialog.Close>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto p-3 sm:p-5">
            {open ? (
              <ServiceStory
                serviceId={serviceId}
                steps={steps}
                heading={servicesPage.stepsHeading}
              >
                <StoryPoster serviceId={serviceId} />
              </ServiceStory>
            ) : null}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
