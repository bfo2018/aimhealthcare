import type { ComponentProps } from "react";
import { iconMap, type IconName } from "@/lib/icons";

type IconProps = Omit<ComponentProps<"svg">, "ref"> & {
  /** Icon key from `lib/icons.ts`, as stored in `lib/data.ts`. */
  name: IconName;
  size?: number | string;
  strokeWidth?: number | string;
};

/**
 * Renders a lucide icon from the string name used in `lib/data.ts`.
 * Decorative by default (`aria-hidden`); pass `aria-label` to expose it.
 */
export function Icon({ name, ...props }: IconProps) {
  const Component = iconMap[name];
  const decorative = !props["aria-label"] && !props["aria-labelledby"];
  return <Component aria-hidden={decorative ? true : undefined} {...props} />;
}
