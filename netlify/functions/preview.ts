import { buildPrompt } from "../_shared/prompts";
import { validateRequest } from "../_shared/validate";
import type { PreviewResponse } from "../_shared/types";

function dataUrlToBlob(dataUrl: string): { blob: Blob; mime: string } {
  const [header, b64] = dataUrl.split(",");
  const mime = header.match(/data:(.*?);base64/)?.[1] || "image/jpeg";
  const bytes = Buffer.from(b64, "base64");
  const blob = new Blob([bytes], { type: mime });
  return { blob, mime };
}

export const handler = async (event: any) => {
  try {
    if (event.httpMethod !== "POST") {
      return { statusCode: 405, body: "Method Not Allowed" };
    }

    if (!process.env.OPENAI_API_KEY) {
      return { statusCode: 500, body: JSON.stringify({ error: "Missing OPENAI_API_KEY." }) };
    }

    const parsed = validateRequest(JSON.parse(event.body || "{}"));
    if (!parsed.ok) {
      return { statusCode: 400, body: JSON.stringify({ error: parsed.error }) };
    }

    const req = parsed.value;
    const prompt = buildPrompt(req);

    const { blob } = dataUrlToBlob(req.imageBase64);

    const form = new FormData();
    form.append("model", "gpt-image-1");
    form.append("prompt", prompt);
    form.append("size", "1024x1024");
    form.append("image", blob, "upload.jpg");

    const resp = await fetch("https://api.openai.com/v1/images/edits", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: form,
    });

    const json = await resp.json();
    if (!resp.ok) {
      return { statusCode: resp.status, body: JSON.stringify({ error: json?.error?.message || "OpenAI error" }) };
    }

    const b64 = json?.data?.[0]?.b64_json;
    if (!b64) throw new Error("No image returned.");

    const body: PreviewResponse = { outputBase64: `data:image/png;base64,${b64}` };

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    };
  } catch (err: any) {
    return { statusCode: 500, body: JSON.stringify({ error: err?.message || "Server error" }) };
  }
};
