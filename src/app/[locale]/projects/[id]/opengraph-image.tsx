import { getProject } from "@/lib/data";
import { OG_CONTENT_TYPE, OG_SIZE, renderOg } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Project by Corentin D'haeyere";

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  const project = await getProject(id, locale);
  return renderOg({
    title: project?.name ?? "Project",
    subtitle: project?.description ?? "",
    god: project?.god
      ? { id: project.god.id, greek: project.god.greek }
      : undefined,
    footer: "nitroc.xyz · Corentin D'haeyere",
  });
}
