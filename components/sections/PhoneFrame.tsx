import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/**
 * Pure-CSS device frame (body, side buttons, notch, screen). Children render
 * inside the screen. Decorative: callers decide on aria-hidden.
 */
export function PhoneFrame({
  children,
  className,
  screenClassName,
  ...props
}: ComponentProps<"div"> & { screenClassName?: string }) {
  return (
    <div
      className={cn(
        "relative mx-auto w-[15.5rem] select-none sm:w-[17rem]",
        className,
      )}
      {...props}
    >
      <div className="relative rounded-[2.6rem] bg-foreground p-2.5 shadow-lift ring-1 ring-foreground/20">
        {/* Side buttons */}
        <span className="absolute top-24 -left-[3px] h-8 w-[3px] rounded-l bg-foreground/80" />
        <span className="absolute top-36 -left-[3px] h-12 w-[3px] rounded-l bg-foreground/80" />
        <span className="absolute top-32 -right-[3px] h-16 w-[3px] rounded-r bg-foreground/80" />

        <div
          className={cn(
            "relative flex aspect-[9/18.5] flex-col overflow-hidden rounded-[2.1rem] bg-surface",
            screenClassName,
          )}
        >
          {/* Notch */}
          <span className="absolute top-2 left-1/2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-foreground" />
          {children}
        </div>
      </div>
    </div>
  );
}
