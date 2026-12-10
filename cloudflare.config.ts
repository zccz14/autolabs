import { bindings, defineConfig, triggers } from "cf/config";
import entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "autolabs",
    entrypoint,
    compatibilityDate: "2026-10-25",
    observability: { enabled: true },
    assets: {
      runWorkerFirst: true,
      notFoundHandling: "none",
    },
    env: {
      ASSETS: bindings.assets(),
      DB: bindings.d1({
        name: "autolabs",
        id: "d15440ca-6a1e-4d4f-afb2-228061bffb5a",
      }),
      BLOBS: bindings.r2({ name: "autolabs-blobs" }),
      AUTH_ISSUER: bindings.text("https://auth.ntnl.io"),
      AUTH_AUDIENCE: bindings.text("autolabs.ntnl.io"),
      FIRMAMENT_BASE_URL: bindings.text("https://firma.ntnl.io"),
      CYBION_BASE_URL: bindings.text("https://cybion.ntnl.io"),
      APP_ORIGIN: bindings.text("https://autolabs.ntnl.io"),
      EXE_BASE_URL: bindings.text("https://exe.ntnl.io"),
    },
    domains: ["autolabs.ntnl.io"],
    triggers: [triggers.scheduled({ schedule: "* * * * *" })],
  },
});
