import Image from "next/image";
import { PhoneFrame } from "@/components/sections/PhoneFrame";
import { hero, screenshotCaption } from "@/lib/data";

/**
 * Hero phone showing the real Patient app services hub. Decorative floating
 * chips stay outside this frame; the mockup itself is hidden from AT because
 * the hero copy carries the meaning.
 */
export function PhoneMockup() {
  const screen = hero.phoneScreen;

  return (
    <div className="flex flex-col items-center gap-3">
      <PhoneFrame
        aria-hidden="true"
        className="animate-float-slow motion-reduce:animate-none"
        screenClassName="relative"
      >
        <Image
          src={screen.src}
          alt=""
          fill
          sizes="(min-width: 640px) 272px, 248px"
          className="object-cover object-top"
          priority
        />
      </PhoneFrame>
      <p className="max-w-[17rem] text-center text-[11px] text-muted-foreground">
        {screenshotCaption}
      </p>
    </div>
  );
}
