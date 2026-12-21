import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Só no modo dev: permite abrir o site pelo IP da rede local (ex.: no celular).
  allowedDevOrigins: ["127.0.0.1", "192.168.*.*"],
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  /* Endereços do site anterior: preservam links já publicados e indexados. */
  async redirects() {
    return [
      { source: "/o-escritorio", destination: "/#escritorio", permanent: true },
      { source: "/equipe", destination: "/#equipe", permanent: true },
      { source: "/areas-de-atuacao", destination: "/#atuacao", permanent: true },
      { source: "/links-uteis", destination: "/#links-uteis", permanent: true },
      { source: "/fale-conosco", destination: "/#contato", permanent: true },
    ];
  },
};

export default nextConfig;
