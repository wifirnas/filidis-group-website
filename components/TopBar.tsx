import { SocialLinks } from "@/components/SocialLinks";
import { TrackedPhoneLink } from "@/components/TrackedPhoneLink";
import { SITE } from "@/lib/site";
import { Fragment } from "react";

export function TopBar() {
  return (
    <div className="bg-black text-[11px] text-white/95">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-4 py-1.5 sm:px-6 lg:px-8">
        <SocialLinks
          className="flex items-center gap-3 sm:gap-4"
          linkClassName="opacity-90 transition hover:opacity-100"
          iconClassName="h-3.5 w-3.5"
        />
        <div className="flex flex-wrap items-center justify-end gap-x-2 gap-y-0.5 text-[10px] sm:text-[11px]">
          <a href={`mailto:${SITE.email}`} className="hover:underline">
            {SITE.email}
          </a>
          <span className="hidden text-white/40 sm:inline">|</span>
          {SITE.phones.map((phone, i) => (
            <Fragment key={phone}>
              {i > 0 ? <span className="text-white/40">|</span> : null}
              <TrackedPhoneLink phone={phone} location="topbar" className="hover:underline" />
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
