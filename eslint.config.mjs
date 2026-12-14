import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import eslintPluginPrettier from "eslint-plugin-prettier/recommended";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
  {
    rules: {
      "@typescript-eslint/no-unused-vars": "off",
      // Copy is kept verbatim from the original site; escaping quotes/apostrophes in JSX is not needed.
      "react/no-unescaped-entities": "off",
      // Images are rendered with plain <img> on purpose so markup/layout match the original exactly.
      "@next/next/no-img-element": "off",
    },
  },
  {
    // Vendored shadcn/ui code: the original project linted it with eslint-plugin-react-hooks v5,
    // which did not have these React Compiler rules.
    files: ["src/components/ui/**", "src/hooks/**"],
    rules: {
      "react-hooks/set-state-in-effect": "off",
      "react-hooks/purity": "off",
    },
  },
  eslintPluginPrettier,
]);
