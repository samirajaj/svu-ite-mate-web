export const productionOrigin = "https://svu-ite-mate.vercel.app";

export function publicOrigin(input: string | undefined, vercelEnv?: string) {
  // Inherit no public URL on preview builds, even if SITE_URL is shared.
  if (vercelEnv && vercelEnv !== "production") return undefined;
  if (!input?.trim())
    return vercelEnv === "production" ? productionOrigin : undefined;
  const url = new URL(input);
  if (
    url.protocol !== "https:" ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash
  )
    throw new Error(
      "SITE_URL must be a public HTTPS origin without credentials, paths, queries or fragments.",
    );
  return url.origin;
}
