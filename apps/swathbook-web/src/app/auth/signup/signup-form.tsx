"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useActionState } from "react";
import { Link2 } from "lucide-react";
import { Turnstile } from "@/components/security/turnstile";
import { Field, FormMessage, Input } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";
import { siteConfig } from "@/libs/globals/site";
import { SIGNUP_SOURCE_PARAM } from "@/libs/marketing/signup-source";
import { slugify } from "@/libs/utils";
import { signUp, type AuthFormState } from "../actions";
import { PasswordInput } from "../_components/password-input";
import { HiddenParamInput } from "../_components/search-params";

export function SignupForm() {
  const [state, formAction] = useActionState<AuthFormState, FormData>(signUp, {});
  const errors = state.fieldErrors ?? {};

  return (
    <form action={formAction} className="space-y-5" noValidate>
      <Suspense>
        <ClaimedSlug fallback={state.values?.slug} />
        <HiddenParamInput name="next" />
        <HiddenParamInput name="trade" />
        <HiddenParamInput name={SIGNUP_SOURCE_PARAM} />
      </Suspense>

      <FormMessage>{state.error}</FormMessage>

      <Field label="Your name" htmlFor="fullName" error={errors.fullName?.[0]}>
        <Input
          id="fullName"
          name="fullName"
          autoComplete="name"
          required
          defaultValue={state.values?.fullName}
          aria-invalid={Boolean(errors.fullName) || undefined}
          aria-describedby={errors.fullName ? "fullName-error" : undefined}
        />
      </Field>

      <Field label="Email" htmlFor="email" error={errors.email?.[0]}>
        <Suspense fallback={<EmailInput defaultValue={state.values?.email} invalid={Boolean(errors.email)} />}>
          <EmailFromLink fallback={state.values?.email} invalid={Boolean(errors.email)} />
        </Suspense>
      </Field>

      <Field label="Password" htmlFor="password" hint="At least 8 characters." error={errors.password?.[0]}>
        <PasswordInput
          id="password"
          name="password"
          autoComplete="new-password"
          required
          minLength={8}
          aria-invalid={Boolean(errors.password) || undefined}
          aria-describedby={errors.password ? "password-error" : undefined}
        />
      </Field>

      <Turnstile resetKey={state} />

      <SubmitButton size="lg" className="w-full" pendingLabel="Creating your account…">
        Create account
      </SubmitButton>
    </form>
  );
}

/**
 * Carries what they typed on the landing page through signup: the link, and the
 * business name when it was one ("Joe's Lawn Care", but not "joes-lawn-care").
 */
function ClaimedSlug({ fallback }: { fallback?: string }) {
  const params = useSearchParams();
  const typed = params.get("business") ?? params.get("slug") ?? fallback ?? "";
  const slug = slugify(typed);
  const name = typed.trim() === slug ? "" : typed.trim();
  if (!slug) return null;

  return (
    <div className="flex items-center gap-3 rounded-xl border border-brand-200 bg-brand-50 px-4 py-3 text-sm">
      <Link2 className="size-4 shrink-0 text-brand-600" aria-hidden="true" />
      <span className="min-w-0">
        Saving <strong className="font-mono">{siteConfig.bookingLinkPrefix}{slug}</strong> for you
      </span>
      <input type="hidden" name="slug" value={slug} />
      {name ? <input type="hidden" name="business" value={name} /> : null}
    </div>
  );
}

function EmailInput({ defaultValue, invalid }: { defaultValue?: string; invalid: boolean }) {
  return (
    <Input
      id="email"
      name="email"
      type="email"
      autoComplete="email"
      required
      defaultValue={defaultValue}
      aria-invalid={invalid || undefined}
      aria-describedby={invalid ? "email-error" : undefined}
    />
  );
}

/** Team invites link here with ?email=, so the invitee signs up with the invited address. */
function EmailFromLink({ fallback, invalid }: { fallback?: string; invalid: boolean }) {
  const fromLink = useSearchParams().get("email") ?? undefined;
  return <EmailInput defaultValue={fallback ?? fromLink} invalid={invalid} />;
}
