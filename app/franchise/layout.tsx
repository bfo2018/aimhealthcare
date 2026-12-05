import type { ReactNode } from "react";
import { FranchiseSubNav } from "@/components/franchise/FranchiseSubNav";
import { franchiseSubNav } from "@/lib/franchise-content";

export default function FranchiseLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <FranchiseSubNav
        ariaLabel={franchiseSubNav.ariaLabel}
        items={franchiseSubNav.items}
      />
      {children}
    </>
  );
}
