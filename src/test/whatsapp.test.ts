import { describe, expect, it } from "vitest";

import {
  GENERIC_WHATSAPP_MESSAGE,
  buildWhatsAppUrl,
  getWhatsAppMessageForPath,
  getWhatsAppUrlForPath,
} from "@/lib/whatsapp";

describe("WhatsApp URL and message helpers", () => {
  it("returns service-specific messages for service routes", () => {
    expect(getWhatsAppMessageForPath("/nikah-in-home")).toBe(
      "Assalam-o-Alaikum, I am inquiring about *Nikah In Home* service.",
    );
    expect(getWhatsAppMessageForPath("/court-marriage")).toBe(
      "Assalam-o-Alaikum, I am inquiring about *Court Marriage* service.",
    );
    expect(getWhatsAppMessageForPath("/online-nikah-worldwide")).toBe(
      "Assalam-o-Alaikum, I am inquiring about *Online Nikah Worldwide* service.",
    );
    expect(getWhatsAppMessageForPath("/nikah-in-makkah")).toBe(
      "Assalam-o-Alaikum, I am inquiring about *Nikah In Makkah* service.",
    );
    expect(getWhatsAppMessageForPath("/nikah-in-madinah")).toBe(
      "Assalam-o-Alaikum, I am inquiring about *Nikah In Madinah* service.",
    );
    expect(getWhatsAppMessageForPath("/nikah-in-madinh")).toBe(
      "Assalam-o-Alaikum, I am inquiring about *Nikah In Madinah* service.",
    );
    expect(getWhatsAppMessageForPath("/nikah-in-hall/")).toBe(
      "Assalam-o-Alaikum, I am inquiring about *Nikah In Hall* service.",
    );
  });

  it("returns blog-specific message on blog detail routes", () => {
    const msg = getWhatsAppMessageForPath(
      "/blogs/best-mosques-for-nikah-in-karachi-permissions-timings-etiquette",
    );
    expect(msg).toContain("Best Mosques for Nikah in Karachi");
  });

  it("returns the generic Nikah inquiry message for generic pages", () => {
    for (const path of [
      "/",
      "/about-us",
      "/contact-us",
      "/blogs",
      "/q-and-a",
      "/feedback-reviews",
      "/google-reviews",
      "/nikah-videos",
      "/nikah-khawan-islamic-scholar-photos",
      "/non-existent",
    ]) {
      expect(getWhatsAppMessageForPath(path)).toBe(GENERIC_WHATSAPP_MESSAGE);
    }
  });

  it("encodes the message into a valid wa.me URL", () => {
    expect(buildWhatsAppUrl()).toBe(
      `https://wa.me/923032924813?text=${encodeURIComponent(GENERIC_WHATSAPP_MESSAGE)}`,
    );
    expect(getWhatsAppUrlForPath("/nikah-in-mosque")).toBe(
      `https://wa.me/923032924813?text=${encodeURIComponent(
        "Assalam-o-Alaikum, I am inquiring about *Nikah In Mosque* service.",
      )}`,
    );
  });
});
