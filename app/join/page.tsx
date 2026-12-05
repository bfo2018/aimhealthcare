import type { Metadata } from "next";
import { JoinHub } from "@/components/join/JoinHub";
import { joinHub } from "@/lib/join-content";
import { titledMetadata } from "@/lib/metadata";

export const metadata: Metadata = titledMetadata(joinHub.meta, "/join");

export default function JoinPage() {
  return <JoinHub content={joinHub} />;
}
