import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/supabase/types";

// Circuit rows are often named "Stabi-Zirkel 3: Pallof Press" or
// "Zirkel 1: Kurzhantel Reißen links" and carry no exercise link (cardio rows
// never do). Stripping the circuit prefix, the side and a trailing remark
// leaves the plain exercise name the animation library knows.
export function circuitBaseName(name: string): string {
  return name
    .replace(/^[^:]{0,40}(zirkel|station|technik|warm-?up)[^:]*:\s*/i, "")
    .replace(/\s*\([^)]*\)\s*$/, "")
    .replace(/\s+(links|rechts|li\.?|re\.?)$/i, "")
    .trim();
}

// Case-insensitive, and tolerant of doubled letters ("Palloff" vs. "Pallof").
function nameKey(name: string): string {
  return name.trim().toLowerCase().replace(/\s+/g, " ").replace(/(.)\1+/g, "$1");
}

// Rows whose exercise is not in the library under a plain name ("TRX Rudern"
// lives only as "Stabi-Zirkel 1: TRX Rudern", "Medball" is short for
// "Medizinball"): matched by pattern as the last resort.
const NAME_PATTERNS: [RegExp, string][] = [
  [/\btrx[- ]?rudern\b/i, "trx-rudern"],
  [/\b(holzhacker|woodchopp?er)\b.*\b(aufwärts|aufwaerts|low[- ]to[- ]high)\b/i, "holzhacker-aufwaerts"],
  [/\b(holzhacker|woodchopp?er)\b/i, "holzhacker"],
  [/\b(cable|kabel)[- ]?crunch(es)?\b/i, "cable-crunch"],
  [/\b(medball|medizinball)[- ]?rotationswurf\b/i, "medizinball-rotationswurf"],
  [/\bcopenhagen[- ]adduktion\b/i, "copenhagen-adduktion"],
  [/\b(schulter ?antippen|shoulder ?taps?)\b/i, "plank-schulterantippen"],
];

export function patternAnimation(name: string): string | undefined {
  return NAME_PATTERNS.find(([re]) => re.test(name))?.[1];
}

type ItemRef = { id: string; exercise_id: string | null; exercise_name: string };

// Animation key per plan item: the linked exercise's animation, otherwise the
// one of the exercise whose name matches the row's plain name.
export async function animationsForItems(
  supabase: SupabaseClient<Database>,
  items: ItemRef[]
): Promise<Record<string, string>> {
  if (items.length === 0) return {};
  const { data: animated } = await supabase.from("exercises").select("id, name, animation").not("animation", "is", null);
  const byId = new Map<string, string>();
  const byName = new Map<string, string>();
  for (const e of animated ?? []) {
    if (!e.animation) continue;
    byId.set(e.id, e.animation);
    byName.set(nameKey(e.name), e.animation);
  }
  const result: Record<string, string> = {};
  for (const item of items) {
    const anim =
      (item.exercise_id ? byId.get(item.exercise_id) : undefined) ??
      byName.get(nameKey(item.exercise_name)) ??
      byName.get(nameKey(circuitBaseName(item.exercise_name))) ??
      patternAnimation(item.exercise_name);
    if (anim) result[item.id] = anim;
  }
  return result;
}
