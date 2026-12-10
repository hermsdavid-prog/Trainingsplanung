import { expect, it } from "vitest";
import { circuitBaseName, patternAnimation } from "@/lib/item-animations";

it("strips circuit prefixes, sides and remarks", () => {
  expect(circuitBaseName("Stabi-Zirkel 3: Pallof Press")).toBe("Pallof Press");
  expect(circuitBaseName("Zirkel 1: Kurzhantel Reißen links")).toBe("Kurzhantel Reißen");
  expect(circuitBaseName("Core-Zirkel 5: Seitstütz")).toBe("Seitstütz");
  expect(circuitBaseName("Sprungzirkel 1: Pogo Jumps / Tibialis Übung")).toBe("Pogo Jumps / Tibialis Übung");
  expect(circuitBaseName("Zirkel 4: Vorgebeugtes Rudern")).toBe("Vorgebeugtes Rudern");
  expect(circuitBaseName("Bulgarian Split Squat (hinterer Fuß auf der Bank)")).toBe("Bulgarian Split Squat");
  expect(circuitBaseName("Kniebeuge")).toBe("Kniebeuge");
  expect(circuitBaseName("EE: Pogo Jumps")).toBe("EE: Pogo Jumps");
});

it("matches name variants by pattern", () => {
  expect(patternAnimation("Stabi-Zirkel 1: TRX Rudern")).toBe("trx-rudern");
  expect(patternAnimation("Core-Zirkel 4: Holzhacker am Kabelzug")).toBe("holzhacker");
  expect(patternAnimation("EE: Medball Rotationswurf links")).toBe("medizinball-rotationswurf");
  expect(patternAnimation("Warm Up zum Rotationswurf")).toBeUndefined();
  expect(patternAnimation("Core-Zirkel 1: Plank mit Schulterantippen")).toBe("plank-schulterantippen");
  expect(patternAnimation("Core-Zirkel 1: Woodchopper abwärts (stehend)")).toBe("holzhacker");
  expect(patternAnimation("Core-Zirkel 2: Woodchopper aufwärts (stehend)")).toBe("holzhacker-aufwaerts");
  expect(patternAnimation("Core-Zirkel 3: Cable Crunches")).toBe("cable-crunch");
  expect(patternAnimation("Kniebeuge")).toBeUndefined();
});
