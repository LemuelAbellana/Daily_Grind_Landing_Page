// node --env-file=.env.local scripts/nano-layers.mjs /tmp/raw/fade-1.jpg /tmp/layers fade
// Not run yet: needs a paid GEMINI_API_KEY in .env.local (never committed).
// Until then scripts/make-layers.mjs makes stand-in layers from the fade-2 photo.
import { GoogleGenAI } from "@google/genai";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const [input, outDir, prefix] = process.argv.slice(2);
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const prompt =
  "Decompose this photo into layers, back to front: background plate with the person removed and the gap filled; " +
  "head, face and shoulders without hair; base haircut; faded sides; styled top; product shine. " +
  "Keep the exact framing and size for every layer. Each foreground layer isolated on a transparent background.";

const res = await ai.models.generateContent({
  model: "gemini-nano-banana-3",
  contents: [
    {
      role: "user",
      parts: [
        {
          inlineData: {
            mimeType: "image/jpeg",
            data: (await readFile(input)).toString("base64"),
          },
        },
        { text: prompt },
      ],
    },
  ],
  config: {
    responseModalities: ["IMAGE"],
    // VERIFY AGAINST CURRENT DOCS: field names for transparency, format and size are not confirmed.
    imageConfig: {
      background: "transparent",
      outputMimeType: "image/png",
      imageSize: "2K",
      aspectRatio: "4:5",
    },
  },
});

await mkdir(outDir, { recursive: true });
let i = 0;
for (const part of res.candidates?.[0]?.content?.parts ?? []) {
  if (!part.inlineData?.data) continue;
  const out = path.join(outDir, `${prefix}-layer${i++}.png`);
  await writeFile(out, Buffer.from(part.inlineData.data, "base64"));
  console.warn(`ok ${out}`);
}
