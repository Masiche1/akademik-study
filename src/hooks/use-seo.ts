import { useEffect } from "react";
import { SITE_NAME, SITE_URL } from "@/lib/levels.ts";

type SeoOptions = {
  title?: string;
  description?: string;
  /** Path for the canonical URL, e.g. "/upper-primary". */
  path?: string;
};

function setMeta(selector: string, attr: "content" | "href", value: string) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

/** Keeps the tab title, description and canonical link in sync with the current page. */
export function useSeo({ title, description, path }: SeoOptions) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | CBE and KCSE Revision for Kenyan Learners`;
    document.title = fullTitle;
    setMeta('meta[property="og:title"]', "content", fullTitle);
    if (description) {
      setMeta('meta[name="description"]', "content", description);
      setMeta('meta[property="og:description"]', "content", description);
    }
    if (path !== undefined) {
      setMeta('link[rel="canonical"]', "href", `${SITE_URL}${path}`);
      setMeta('meta[property="og:url"]', "content", `${SITE_URL}${path}`);
    }
  }, [title, description, path]);
}
