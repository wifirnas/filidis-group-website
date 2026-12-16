"use client";

import { pushToDataLayer, type PhoneClickLocation } from "@/lib/analytics";
import type { ComponentPropsWithoutRef } from "react";

type TrackedPhoneLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href"> & {
  phone: string;
  location: PhoneClickLocation;
};

export function TrackedPhoneLink({
  phone,
  location,
  onClick,
  children,
  ...props
}: TrackedPhoneLinkProps) {
  const href = `tel:${phone.replace(/\s/g, "")}`;

  return (
    <a
      href={href}
      onClick={(e) => {
        pushToDataLayer("phone_click", {
          phone_number: phone,
          location,
        });
        onClick?.(e);
      }}
      {...props}
    >
      {children ?? phone}
    </a>
  );
}
