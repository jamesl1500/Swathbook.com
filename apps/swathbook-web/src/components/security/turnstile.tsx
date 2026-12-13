"use client";

import { useEffect, useRef } from "react";

const SCRIPT_URL = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

type TurnstileApi = {
  render: (container: HTMLElement, options: Record<string, unknown>) => string;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

let loading: Promise<TurnstileApi> | null = null;

/** Loads Cloudflare's script once, for however many widgets ask. */
function loadTurnstile() {
  loading ??= new Promise<TurnstileApi>((resolve, reject) => {
    if (window.turnstile) return resolve(window.turnstile);
    const script = document.createElement("script");
    script.src = SCRIPT_URL;
    script.async = true;
    script.onload = () => resolve(window.turnstile!);
    script.onerror = () => {
      // Let the next widget try again.
      loading = null;
      script.remove();
      reject(new Error("Turnstile didn't load"));
    };
    document.head.appendChild(script);
  });
  return loading;
}

/**
 * The Cloudflare Turnstile widget. Inside a <form> it adds the hidden
 * cf-turnstile-response field itself; forms that submit from state use
 * onToken. Renders nothing when there's no site key.
 *
 * A token works once, so pass something that changes after every submit
 * (the action's state, say) as resetKey to get a fresh one.
 */
export function Turnstile({ resetKey, onToken }: { resetKey?: unknown; onToken?: (token: string) => void }) {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const container = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);
  const report = useRef(onToken);
  const lastResetKey = useRef(resetKey);

  useEffect(() => {
    report.current = onToken;
  }, [onToken]);

  useEffect(() => {
    if (!siteKey) return;
    let cancelled = false;
    loadTurnstile()
      .then((turnstile) => {
        if (cancelled || !container.current) return;
        widget.current = turnstile.render(container.current, {
          sitekey: siteKey,
          size: "flexible",
          theme: "light",
          callback: (token: string) => report.current?.(token),
          "expired-callback": () => report.current?.(""),
          "error-callback": () => report.current?.(""),
        });
      })
      .catch((error) => console.error("[turnstile]", error));
    return () => {
      cancelled = true;
      if (widget.current) window.turnstile?.remove(widget.current);
      widget.current = null;
    };
  }, [siteKey]);

  useEffect(() => {
    if (Object.is(lastResetKey.current, resetKey)) return;
    lastResetKey.current = resetKey;
    report.current?.("");
    if (widget.current) window.turnstile?.reset(widget.current);
  }, [resetKey]);

  if (!siteKey) return null;
  return <div ref={container} className="min-h-[65px]" data-testid="turnstile" />;
}
