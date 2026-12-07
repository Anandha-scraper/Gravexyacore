import type { MetadataRoute } from "next";
import { servicesData } from "@/data/servicesData";
import { projectsData } from "@/data/projectsData";
import { blogsData } from "@/data/blogsData";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/services",
    "/how-it-works",
    "/portfolio",
    "/blog",
    "/about",
    "/contact",
    "/lets-connect",
    ...servicesData.map((v) => `/services/${v.slug}`),
    ...projectsData.map((v) => `/portfolio/${v.slug}`),
    ...blogsData.map((v) => `/blog/${v.slug}`),
  ].map((path) => ({ url: `https://www.gravexyacore.com${path}` }));
}
