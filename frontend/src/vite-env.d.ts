
// Fix: Replaced the non-resolving vite/client type reference with manual definitions
// for import.meta.env to resolve both TypeScript errors.
interface ImportMetaEnv {
  readonly VITE_API_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}