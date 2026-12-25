"use client";
import { applyContent, type Snapshot } from "@/content/apply";

/** Hands the published content to the browser copy of the content modules. Renders nothing. */
export default function ContentSync({ data }: { data?: Snapshot }) {
  if (data) applyContent(data);
  return null;
}
