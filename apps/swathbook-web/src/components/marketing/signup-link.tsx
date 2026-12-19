"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { SIGNUP_SOURCE_PARAM, signupPath, signupSource, type SignupPlacement } from "@/libs/marketing/signup-source";

/** A link to signup that says which page and button it was. */
export function SignupLink({ placement, ...props }: Omit<ComponentProps<typeof Link>, "href"> & { placement: SignupPlacement }) {
  return <Link {...props} href={signupPath(usePathname(), placement)} />;
}

/** The same for forms that submit to signup. */
export function SignupSourceInput({ placement }: { placement: SignupPlacement }) {
  return <input type="hidden" name={SIGNUP_SOURCE_PARAM} value={signupSource(usePathname(), placement)} />;
}
