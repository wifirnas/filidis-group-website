import { ProjectCreativeWorkJsonLd } from "@/components/JsonLd";
import { localizedAbsoluteUrl } from "@/lib/metadata";
import { SHOWCASE_PROJECTS } from "@/lib/site";
import { getTranslations } from "next-intl/server";

/** Maps showcase project id → i18n key under messages.*.projects.* */
const PROJECT_I18N_NS: Record<string, string> = {
  "nikaia-loft-55": "projects.nikaia",
  "glyfada-odontiatriki": "projects.glyfada",
  "peiraeas-kamina-thiras-45": "projects.kamina",
  "peiraeas-odysea-androutsou-72": "projects.androutsou",
  "kallithea-irakleous-81": "projects.kalithea",
  "athens-tsiller-28": "projects.tsiller",
  "palaio-faliro-euripidou-85": "projects.euripidou",
  "peuki-kolokotroni-90": "projects.peukiKolokotroni",
  "glyfada-promytheos-49": "projects.promytheos",
  "akadimia-platonos-1200": "projects.akadimia",
  "athens-mavili-60": "projects.mavili",
  "marousi-mesologgiou-112": "projects.marousi",
  "aigaleo-mpanio-4": "projects.aigaleoMpanio",
  "athens-gkizi-lokridos-68": "projects.gkizi",
  "nikaia-filonos-40": "projects.filonos",
};

type Props = {
  projectId: string;
  locale: string;
};

export async function ShowcaseProjectJsonLd({ projectId, locale }: Props) {
  const project = SHOWCASE_PROJECTS.find((p) => p.id === projectId);
  if (!project) return null;

  const ns = PROJECT_I18N_NS[projectId];
  const tShowcase = await getTranslations({ locale, namespace: "showcase" });
  let name = tShowcase(`${projectId}.title`);
  let description = tShowcase(`${projectId}.description`);
  const locality = tShowcase(`${projectId}.location`);

  if (ns) {
    try {
      const t = await getTranslations({ locale, namespace: ns });
      name = t("metaTitle");
      description = t("metaDescription");
    } catch {
      /* keep showcase fallbacks */
    }
  }

  return (
    <ProjectCreativeWorkJsonLd
      name={name}
      description={description}
      url={localizedAbsoluteUrl(locale, project.href)}
      image={project.image}
      locality={locality}
    />
  );
}
