const allow = /^(package\.json|README\.md|LICENSE|dist\/THIRD_PARTY_NOTICES\.md|dist\/runtime-tree\.json|dist\/duoctl\.js|dist\/cli-[A-Z0-9]+\.js|dist\/grammars\/(tree-sitter-[a-z_]+\.wasm|LICENSE-tree-sitter-[a-z-]+|grammars\.json)|dist\/ui\/(index\.html|app\.js|app\.css))$/u;

// The offline UI ships exactly the reviewed Pretendard 1.3.9 asset (OFL-1.1).
export const uiFont = "dist/ui/PretendardVariable.woff2";
const fontDigest = "9599f12fd42fc0bce1cd50b47a0c022e108d7aa64dd0d1bb0ed44f3282d900b4";

/** Applies to first-party files only. The runtime tree checks bundled dependencies separately. */
export function allowedPackageFile(name, sha256) {
  return name === uiFont ? sha256 === fontDigest : allow.test(name);
}
