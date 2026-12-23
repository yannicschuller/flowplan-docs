import type { NextConfig } from "next";
import { SECURITY_HEADERS } from "./lib/csp";

// The first docs addresses were German; old links keep working.
const renamed = [
  ["anmeldung-oidc", "sign-in"],
  ["ansichten", "views"],
  ["api-und-webhooks", "api-and-webhooks"],
  ["arbeitsbereiche-und-rechte", "workspaces-and-permissions"],
  ["betrieb", "operations"],
  ["coolify-und-proxy", "coolify-and-proxy"],
  ["datenbanken", "databases"],
  ["dokumente", "documents"],
  ["eigenschaften-und-formeln", "properties-and-formulas"],
  ["erste-schritte", "first-steps"],
  ["formulare", "forms"],
  ["import-export-versionen", "import-export-versions"],
  ["konfiguration", "configuration"],
  ["offline-und-apps", "offline-and-apps"],
  ["seiten-und-bereiche", "pages-and-spaces"],
  ["speicher-und-sicherung", "storage-and-backups"],
  ["suche-und-benachrichtigungen", "search-and-notifications"],
  ["tastenkuerzel", "keyboard-shortcuts"],
  ["teilen", "sharing"],
  ["vorlagen", "templates"],
  ["zusammenarbeit", "collaboration"],
];

const config: NextConfig = {
  // The CI checks types; image builds there set FLOWPLAN_SKIP_TYPECHECK=1 so
  // the check does not run again per architecture.
  typescript: { ignoreBuildErrors: process.env.FLOWPLAN_SKIP_TYPECHECK === "1" },
  output: "standalone",
  poweredByHeader: false,
  // The pages are read from Markdown files at runtime, their commit dates
  // from content/last-modified.json (written before the build).
  outputFileTracingIncludes: { "/**": ["./content/docs/**/*.md", "./content/*.json", "./assets/share/*"] },
  // Referrer-Policy, nosniff, Permissions-Policy and X-Frame-Options on
  // every response; the Content Security Policy needs a nonce per response
  // and the addresses read at runtime, so proxy.ts sets it (lib/csp.ts).
  async headers() {
    return [{ source: "/:path*", headers: SECURITY_HEADERS }];
  },
  async redirects() {
    return [
      // docs.flowplan.org/docs/… (the old path under flowplan.org) → /…
      { source: "/docs", destination: "/", permanent: true },
      ...renamed.map(([from, to]) => ({ source: `/docs/${from}`, destination: `/${to}`, permanent: true })),
      { source: "/docs/:slug", destination: "/:slug", permanent: true },
      ...renamed.map(([from, to]) => ({ source: `/${from}`, destination: `/${to}`, permanent: true })),
      ...renamed.map(([from, to]) => ({ source: `/:lang(de|en)/${from}`, destination: `/:lang/${to}`, permanent: true })),
    ];
  },
};
export default config;
