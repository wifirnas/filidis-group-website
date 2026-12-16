"use client";

import { Link } from "@/i18n/navigation";
import { pushToDataLayer, type ContactClickLocation } from "@/lib/analytics";
import type { ComponentPropsWithoutRef } from "react";

type TrackedContactLinkProps = Omit<ComponentPropsWithoutRef<typeof Link>, "href"> & {
  href: string;
  location: ContactClickLocation;
};

export function TrackedContactLink({
  href,
  location,
  onClick,
  children,
  ...props
}: TrackedContactLinkProps) {
  return (
    <Link
      href={href}
      onClick={(e) => {
        if (href.startsWith("/epikoinonia") || href.startsWith("/ektimisi")) {
          pushToDataLayer("contact_click", {
            location,
            destination: href,
          });
        }
        onClick?.(e);
      }}
      {...props}
    >
      {children}
    </Link>
  );
}
