"use client";

import { Link } from "@/i18n/navigation";
import {
  serviceAreaPath,
  type ServiceAreaSlug,
} from "@/lib/service-areas";
import { useTranslations } from "next-intl";

const PROJECT_TO_AREA: Record<string, ServiceAreaSlug> = {
  "nikaia-loft-55": "nikaia",
  "glyfada-odontiatriki": "glyfada",
  "glyfada-promytheos-49": "glyfada",
  "peiraeas-kamina-thiras-45": "peiraias",
  "peiraeas-odysea-androutsou-72": "peiraias",
  "kallithea-irakleous-81": "kallithea",
  "palaio-faliro-euripidou-85": "palaio-faliro",
  "athens-tsiller-28": "athina",
  "akadimia-platonos-1200": "athina",
  "athens-mavili-60": "athina",
  "peuki-kolokotroni-90": "perioxes-athinon",
  "marousi-mesologgiou-112": "perioxes-athinon",
  "aigaleo-mpanio-4": "perioxes-athinon",
  "athens-gkizi-lokridos-68": "athina",
  "nikaia-filonos-40": "nikaia",
};

type Props = {
  projectId: string;
  className?: string;
};

export function ProjectAreaLink({ projectId, className = "" }: Props) {
  const area = PROJECT_TO_AREA[projectId];
  const t = useTranslations("perioxes");
  if (!area) return null;

  return (
    <p className={`text-center text-sm text-[#555] ${className}`}>
      <Link
        href={serviceAreaPath(area)}
        className="font-medium text-[#04124d] underline-offset-2 transition hover:text-brand-gold hover:underline"
      >
        {t(`areas.${area}.heading`)}
      </Link>
    </p>
  );
}
