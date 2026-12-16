import { SITE_CONFIG } from "@/config/site";
import { getBlogBySlug } from "@/data/blogs";

export const GENERIC_WHATSAPP_MESSAGE = "Assalam-o-Alaikum, I want to inquire about the Nikah.";

const SERVICE_TITLE_BY_PATH: Record<string, string> = {
  ...Object.fromEntries(SITE_CONFIG.services.map((item) => [item.href, item.title])),
  ...Object.fromEntries(SITE_CONFIG.international.map((item) => [item.href, item.title])),
  "/nikah-in-madinh": "Nikah In Madinah",
};

function normalizePath(pathname: string): string {
  if (!pathname || pathname === "/") {
    return "/";
  }
  return pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
}

export function buildWhatsAppUrl(message: string = GENERIC_WHATSAPP_MESSAGE): string {
  return `${SITE_CONFIG.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export function getWhatsAppMessageForPath(pathname: string): string {
  const cleanPath = normalizePath(pathname);

  const serviceTitle = SERVICE_TITLE_BY_PATH[cleanPath];
  if (serviceTitle) {
    return `Assalam-o-Alaikum, I am inquiring about *${serviceTitle}* service.`;
  }

  if (cleanPath.startsWith("/blogs/")) {
    const slug = cleanPath.slice("/blogs/".length);
    const post = getBlogBySlug(slug);
    if (post) {
      return `Assalam-o-Alaikum, I have a question regarding your blog article: "${post.title}".`;
    }
  }

  return GENERIC_WHATSAPP_MESSAGE;
}

export function getWhatsAppUrlForPath(pathname: string): string {
  return buildWhatsAppUrl(getWhatsAppMessageForPath(pathname));
}
