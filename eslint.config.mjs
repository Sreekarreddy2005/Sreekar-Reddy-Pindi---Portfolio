import next from "eslint-config-next/core-web-vitals";
import ts from "eslint-config-next/typescript";

const config = [
  { ignores: [".next/**", "out/**", "node_modules/**", "next-env.d.ts"] },
  ...next,
  ...ts,
  // Images are pre-sized by scripts/images.mjs and served with <picture>.
  { rules: { "@next/next/no-img-element": "off" } },
];
export default config;
