/** The one Node built-in used here (nodejs_compat). It encodes attachments far faster than btoa does. */
declare module "node:buffer" {
  export const Buffer: { from(bytes: ArrayBuffer): { toString(encoding: "base64"): string } };
}
