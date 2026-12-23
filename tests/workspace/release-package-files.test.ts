import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { allowedPackageFile } from "../../scripts/release/package-files.mjs";

describe("release preflight UI assets", () => {
  const font = "dist/ui/PretendardVariable.woff2";
  const bytes = readFileSync(new URL("../../packages/ui/src/PretendardVariable.woff2", import.meta.url));
  const digest = createHash("sha256").update(bytes).digest("hex");

  it("accepts the bundled font only at the shipped path with the reviewed bytes", () => {
    expect(allowedPackageFile(font, digest)).toBe(true);
    expect(allowedPackageFile(font, "0".repeat(64))).toBe(false);
    for (const name of ["dist/ui/Other.woff2", "dist/ui/sub/PretendardVariable.woff2", font + ".js", "dist/ui/app.js.map"]) {
      expect(allowedPackageFile(name, digest), name).toBe(false);
    }
  });

  it("retains the other UI entries", () => {
    for (const name of ["index.html", "app.css", "app.js"]) expect(allowedPackageFile("dist/ui/" + name, digest)).toBe(true);
  });
});
