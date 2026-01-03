import type { PreviewRequest } from "./types";

export function buildPrompt(req: PreviewRequest) {
  const { target, colorName, colorHex, finish } = req;

  const finishLine =
    finish ? `Finish: ${finish}.` : "";

  if (target === "cabinets") {
    return `
Edit the uploaded photo by repainting ONLY the kitchen cabinets to "${colorName}" (${colorHex}).
${finishLine}

Important:
- Keep the exact same cabinet style, door profiles, layout, and hardware
- Preserve all lighting, shadows, reflections, and natural highlights
- Do NOT change countertops, backsplash, floors, appliances, walls, or ceiling
- Professional cabinet repaint ONLY (not a remodel)
- Realistic paint texture with subtle sheen (satin / semi-satin), not glossy or plastic
- Keep edges, grooves, and panel details crisp and accurate
- Photorealistic, iPhone-style realism (not staged, not over-polished)
`.trim();
  }

  // walls
  return `
Edit the uploaded photo by repainting ONLY the interior wall surfaces to "${colorName}" (${colorHex}).
${finishLine}

Important:
- Paint ONLY walls (no ceiling, no trim, no doors, no cabinets, no floors)
- Preserve all lighting, shadows, and natural highlights
- Maintain realistic wall paint texture (subtle roller texture), matte/eggshell finish
- Ensure clean, sharp cut lines at ceiling edges, corners, and trim
- Do NOT add, remove, or replace any objects
- Photorealistic, iPhone-style realism (not staged, not over-polished)
`.trim();
}




// import type { PreviewRequest } from "./types";

// export function buildPrompt(req: PreviewRequest) {
//   const { target, colorName, colorHex, finish } = req;

//   const finishLine =
//     finish ? `Finish: ${finish}.` : "Finish: Professional satin/eggshell.";

//   if (target === "cabinets") {
//     return `
// Edit the uploaded photo by repainting ONLY the kitchen cabinets to "${colorName}" (${colorHex}).
// ${finishLine}

// Important:
// - Keep the exact same cabinet style, door profiles, layout, and hardware
// - Preserve all lighting, shadows, reflections, and natural highlights
// - Do NOT change countertops, backsplash, floors, appliances, walls, or ceiling
// - Professional cabinet repaint ONLY (not a remodel)
// - Realistic paint texture with subtle sheen (satin / semi-satin), not glossy or plastic
// - Keep edges, grooves, and panel details crisp and accurate
// - Photorealistic, iPhone-style realism (not staged, not over-polished)
// `.trim();
//   }

//   // walls
//   return `
// Photorealistic architectural edit: Repaint the interior wall surfaces to "${colorName}" (${colorHex}).
// ${finishLine}

// Strict Directives for Realism:
// - Texture: Apply a realistic wall paint finish with subtle orange-peel or roller nap texture. Avoid perfectly smooth, CGI-looking surfaces.
// - Light Interaction: Accurately preserve how light washes across the walls, including soft gradients in corners and shadows from furniture.
// - Clean Edges: Ensure razor-sharp cut lines at the ceiling, baseboards, and trim without color bleeding.
// - Environment: Keep all furniture, decor, and flooring exactly as they are. Only modify the wall pigment.
// - Photographic Style: Maintain a candid, non-staged appearance. Use natural room lighting and avoid artificial sharpening or oversaturation.
// `.trim();
// }