/** Server configuration: import only from Server Components and route handlers. */
export function getContactDestination(): URL | null {
  const value = process.env.CONTACT_WEBHOOK_URL;
  if (!value) return null;

  try {
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol) ? url : null;
  } catch {
    return null;
  }
}
