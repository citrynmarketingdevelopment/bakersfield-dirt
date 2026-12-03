import type { Metadata } from "next";
import { company } from "./company";

export const siteOrigin = "https://bakersfielddirt.com";
export const shareImage = "/images/loader-truck.webp";

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const shareTitle = path === "/" ? title : `${title} | ${company.name}`;
  return {
    title: { absolute: shareTitle }, description,
    alternates: { canonical: path },
    openGraph: {
      type: "website", siteName: company.name, locale: "en_US", url: path,
      title: shareTitle, description, images: [{ url: shareImage, alt: "Excavator loading a haul truck on a dirt jobsite" }],
    },
    twitter: { card: "summary_large_image", title: shareTitle, description, images: [shareImage] },
  };
}
