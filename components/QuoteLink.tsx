"use client";

import Link from "next/link";
import type { ComponentPropsWithoutRef, MouseEvent, ReactNode } from "react";
import { parseQuoteHref, saveQuoteIntent } from "@/lib/quote-intent";

interface QuoteLinkProps extends Omit<ComponentPropsWithoutRef<typeof Link>, "href"> {
  children: ReactNode;
  href?: string;
  service?: string;
  source?: string;
}

export function QuoteLink({
  children,
  href,
  onClick,
  service,
  source,
  ...rest
}: QuoteLinkProps) {
  const parsed = href ? parseQuoteHref(href) : {};
  const resolvedService = service ?? parsed.service;
  const resolvedSource = source ?? parsed.source;

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (resolvedSource) {
      saveQuoteIntent({
        fromPath: typeof window !== "undefined" ? window.location.pathname : undefined,
        service: resolvedService,
        source: resolvedSource,
      });
    }
    onClick?.(event);
  };

  return (
    <Link
      href="/#quote"
      data-quote-service={resolvedService}
      data-quote-source={resolvedSource}
      onClick={handleClick}
      {...rest}
    >
      {children}
    </Link>
  );
}
