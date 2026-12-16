"use client";

import type { ShowcaseProject } from "@/lib/site";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import Image from "next/image";

function ChevronRight({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 128 128" fill="currentColor" aria-hidden>
      <path d="M44 108a4 4 0 0 1-2.8-1.2 4 4 0 0 1 0-5.6L78.3 64 41.2 26.8a4 4 0 1 1 5.6-5.6l40 40a4 4 0 0 1 0 5.6l-40 40A4 4 0 0 1 44 108z" />
    </svg>
  );
}

type Props = {
  project: ShowcaseProject;
  className?: string;
};

export function ProjectCard({ project, className = "" }: Props) {
  const t = useTranslations("showcase");
  const tCommon = useTranslations("common");
  const { href, image, id } = project;
  const title = t(`${id}.title`);

  return (
    <article id={`project-${project.id}`} className={className}>
      <div
        className="rounded-[18px] p-3 shadow-[0_0_10px_rgba(148,148,148,0.5)] sm:p-4 md:p-5 lg:p-6"
        style={{
          background: "linear-gradient(180deg, #FCFCFC 0%, #EBEBEB 100%)",
        }}
      >
        <div className="group/card relative overflow-hidden rounded-2xl">
          <Link href={href} className="relative block">
            <div className="relative h-[255px] overflow-hidden sm:h-[300px] md:h-[378px] lg:h-[420px] xl:h-[500px]">
              <Image
                src={image}
                alt={title}
                fill
                className="object-cover brightness-[0.82] transition duration-300 ease-out group-hover/card:scale-110"
                sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
                quality={90}
              />
            </div>
          </Link>

          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 bg-linear-to-t from-black/70 via-black/35 to-transparent px-5 pb-5 pt-16 sm:px-6 sm:pb-6 sm:pt-20 md:px-8 md:pb-8 max-[880px]:relative max-[880px]:bg-white max-[880px]:from-transparent max-[880px]:via-transparent max-[880px]:to-transparent max-[880px]:px-5 max-[880px]:pb-5 max-[880px]:pt-5">
            <h3 className="text-lg font-normal leading-snug text-white max-[880px]:text-brand-navy sm:text-[19px] lg:text-[22px]">
              <Link href={href} className="transition hover:opacity-90">
                {title}
              </Link>
            </h3>
            <div className="opacity-100 transition-all duration-300 ease-out max-[880px]:opacity-100 md:translate-y-2 md:opacity-0 md:group-hover/card:translate-y-0 md:group-hover/card:opacity-100">
              <Link
                href={href}
                className="inline-flex items-center gap-1 text-[15px] font-light text-white max-[880px]:text-brand-navy md:group-hover/card:text-white"
              >
                <span>{tCommon("viewProject")}</span>
                <ChevronRight className="h-3.5 w-3.5 max-[880px]:text-brand-navy md:text-white" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
