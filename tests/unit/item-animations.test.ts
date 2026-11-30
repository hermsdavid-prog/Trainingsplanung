import { expect, it } from "vitest";
import { circuitBaseName } from "@/lib/item-animations";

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
