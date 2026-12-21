import { cp, mkdir } from "node:fs/promises";

await mkdir("../pages", { recursive: true });
await cp("out", "../pages", { recursive: true, force: true });

console.log("Exportação copiada de out/ para ../pages/.");
