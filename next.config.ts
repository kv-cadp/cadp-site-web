import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/dating",
        destination: "/entreprises/alternance-dating",
        permanent: true,
      },
      {
        source: "/rentree-2026",
        destination: "/rentree",
        permanent: true,
      },
      // BTS AMRH ouvert à la place du BTS GTLA (27/11/2026)
      {
        source: "/formations/bts-gtla",
        destination: "/formations/bts-amrh",
        permanent: true,
      },
      {
        source: "/blog/bts-gtla-transport-logistique-alternance",
        destination: "/formations/bts-amrh",
        permanent: true,
      },
      {
        source: "/blog/inscription-cadp-rentree-2026",
        destination: "/blog/inscription-cadp-rentree-2027",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
