export function publicOrigin(input: string | undefined) {
  if (!input?.trim()) return undefined;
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
