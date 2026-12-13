import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Adha Rafi Nurfaiz — Fullstack Web Developer & UI/UX Designer",
    short_name: "RafiKuy",
    description:
      "Portofolio Adha Rafi Nurfaiz (RafiKuy) — pengembang web fullstack Laravel, Next.js, TypeScript, dan perancang UI/UX dari Purwokerto.",
    start_url: "/",
    display: "standalone",
    background_color: "#0c0c0e",
    theme_color: "#0c0c0e",
    icons: [
      {
        src: "/assets/images/tree-logo.png",
        sizes: "256x256",
        type: "image/png",
      },
    ],
  };
}
