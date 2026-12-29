import { routes, type VercelConfig } from "@vercel/config/v1";

export const config: VercelConfig = {
  framework: "nextjs",
  buildCommand: "npm run build",
  headers: [
    routes.cacheControl("/images/(.*)", {
      public: true,
      maxAge: "30 days",
      staleWhileRevalidate: "7 days",
    }),
  ],
};
