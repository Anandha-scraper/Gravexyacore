// Web3Forms uses a public access key in browser-submitted forms.
const accessKey =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ||
  "81b667ba-30ea-44e5-a43c-ce4fd5103904";
export async function submitInquiry(fields: Record<string, string>) {
  const payload = new FormData();
  payload.set("access_key", accessKey);
  Object.entries(fields).forEach(([key, value]) => payload.set(key, value));
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    body: payload,
  });
  const data = await response.json();
  if (!response.ok || !data.success)
    throw new Error(
      "Your message could not be sent. Please try again, or email us directly.",
    );
}
