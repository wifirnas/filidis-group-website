import { notFound } from "next/navigation";

/** Catch unknown paths under a locale and render `[locale]/not-found.tsx`. */
export default function CatchAllPage() {
  notFound();
}
