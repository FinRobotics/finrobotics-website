import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { defineConfig, loadEnv, type Plugin } from "vite";

/**
 * In development, serve /api/* with the same Vercel functions as production
 * (api/chat.ts), so `pnpm dev` is all you need. The AI Gateway credential (AI_GATEWAY_API_KEY, or
 * VERCEL_OIDC_TOKEN from `vercel env pull`) is read from .env or .env.local.
 */
function vercelApiInDev(): Plugin {
  return {
    name: "vercel-api-in-dev",
    apply: "serve",
    configureServer(server) {
      Object.assign(process.env, loadEnv("development", import.meta.dirname, ""));
      server.middlewares.use("/api", async (req, res) => {
        const name = (req.url ?? "/").split("?")[0].replace(/^\/+/, "");
        if (!/^[a-z-]+$/.test(name)) {
          res.statusCode = 404;
          return res.end();
        }
        let raw = "";
        for await (const chunk of req) raw += chunk;
        const vercelReq = Object.assign(req, { body: raw ? JSON.parse(raw) : {}, query: {}, cookies: {} });
        const vercelRes = Object.assign(res, {
          status(code: number) {
            res.statusCode = code;
            return vercelRes;
          },
          json(data: unknown) {
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify(data));
            return vercelRes;
          },
        });
        try {
          const mod = await server.ssrLoadModule(path.resolve(import.meta.dirname, "api", `${name}.ts`));
          await mod.default(vercelReq, vercelRes);
        } catch (error) {
          server.config.logger.error(`[api/${name}] ${String(error)}`);
          if (!res.headersSent) vercelRes.status(500).json({ error: "Dev API error" });
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), vercelApiInDev()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
    },
  },
  envDir: path.resolve(import.meta.dirname),
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
  },
  server: {
    port: 3000,
    strictPort: false, // Will find next available port if 3000 is busy
    host: true,
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
});
