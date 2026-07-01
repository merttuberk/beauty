import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WorldPage } from "@/components/WorldPage";
import { WORLDS, worldBySlug } from "@/lib/i18n";

export function generateStaticParams() {
  return WORLDS.map((w) => ({ world: w.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ world: string }>;
}): Promise<Metadata> {
  const { world } = await params;
  const w = worldBySlug(world);
  if (!w) return {};
  return {
    title: `${w.name.tr}, Beauty House`,
    description: w.tagline.tr,
  };
}

export default async function WorldRoute({
  params,
}: {
  params: Promise<{ world: string }>;
}) {
  const { world } = await params;
  if (!worldBySlug(world)) notFound();
  return <WorldPage slug={world} />;
}
