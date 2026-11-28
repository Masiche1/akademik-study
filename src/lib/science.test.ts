import { describe, expect, it } from "vitest";
import { afterBoiling, bubbleRate, circuit, electronShells, enzymeActivity, floatsIn, heatingCurve, indicatorColour, ionCharge, isDenatured, liquidPressure, massRemaining, mirrorImage, moments, osmosisFlow, phNature, shadowHeight, slopeEffort, solidPressure, waveSpeed } from "./science.ts";

describe("mirrorImage", () => {
  it("concave, object beyond C: real, inverted, diminished", () => {
    const img = mirrorImage("concave", 10, 30);
    if (img.atInfinity) throw new Error("unexpected");
    expect(img.v).toBeCloseTo(15);
    expect(img.m).toBeCloseTo(-0.5);
    expect([img.real, img.upright, img.size]).toEqual([true, false, "diminished"]);
  });

  it("concave, object at C: same size", () => {
    const img = mirrorImage("concave", 10, 20);
    if (img.atInfinity) throw new Error("unexpected");
    expect(img.v).toBeCloseTo(20);
    expect(img.size).toBe("same size");
  });

  it("concave, object inside F: virtual, upright, magnified", () => {
    const img = mirrorImage("concave", 10, 5);
    if (img.atInfinity) throw new Error("unexpected");
    expect(img.v).toBeCloseTo(-10);
    expect([img.real, img.upright, img.size]).toEqual([false, true, "magnified"]);
  });

  it("concave, object at F: image at infinity", () => {
    expect(mirrorImage("concave", 10, 10).atInfinity).toBe(true);
  });

  it("convex: always virtual, upright, diminished", () => {
    const img = mirrorImage("convex", 10, 15);
    if (img.atInfinity) throw new Error("unexpected");
    expect(img.v).toBeCloseTo(-6);
    expect(img.m).toBeCloseTo(0.4);
    expect([img.real, img.upright, img.size]).toEqual([false, true, "diminished"]);
  });
});

describe("atoms", () => {
  it("fills shells 2, 8, 8, then the fourth", () => {
    expect(electronShells(1)).toEqual([1]);
    expect(electronShells(11)).toEqual([2, 8, 1]);
    expect(electronShells(18)).toEqual([2, 8, 8]);
    expect(electronShells(20)).toEqual([2, 8, 8, 2]);
    expect(electronShells(0)).toEqual([]);
  });

  it("gives ion charges", () => {
    expect(ionCharge(11, 10)).toBe("+");
    expect(ionCharge(12, 10)).toBe("2+");
    expect(ionCharge(8, 10)).toBe("2−");
    expect(ionCharge(6, 6)).toBe("0 (neutral atom)");
  });
});

describe("other models", () => {
  it("wave speed is f times wavelength", () => {
    expect(waveSpeed(5, 4)).toBe(20);
  });
  it("closer lamp gives more bubbles", () => {
    expect(bubbleRate(10)).toBeGreaterThan(bubbleRate(20));
    expect(bubbleRate(10)).toBe(48);
  });
  it("boiling removes temporary hardness only", () => {
    expect(afterBoiling("temporary", true)).toBe("soft");
    expect(afterBoiling("permanent", true)).toBe("permanent");
    expect(afterBoiling("temporary", false)).toBe("temporary");
  });
});

describe("circuits", () => {
  it("one cell, one bulb is the reference brightness", () => {
    expect(circuit(1, 1, "series")).toEqual({ volts: 1.5, totalCurrent: 0.5, bulbCurrent: 0.5, bulbVolts: 1.5, brightness: 1 });
  });
  it("two bulbs in series share the voltage and are dimmer", () => {
    const r = circuit(1, 2, "series");
    expect(r.bulbVolts).toBe(0.75);
    expect(r.totalCurrent).toBe(0.25);
    expect(r.brightness).toBe(0.25);
  });
  it("bulbs in parallel each get the full voltage", () => {
    const r = circuit(2, 2, "parallel");
    expect(r.bulbVolts).toBe(3);
    expect(r.bulbCurrent).toBe(1);
    expect(r.totalCurrent).toBe(2);
    expect(r.brightness).toBe(4);
  });
  it("an open switch stops the current", () => {
    expect(circuit(2, 1, "series", false).totalCurrent).toBe(0);
  });
});

describe("indicators", () => {
  it("classifies pH", () => {
    expect(phNature(1)).toBe("Strong acid");
    expect(phNature(5)).toBe("Weak acid");
    expect(phNature(7)).toBe("Neutral");
    expect(phNature(9)).toBe("Weak base");
    expect(phNature(13)).toBe("Strong base");
  });
  it("gives school indicator colours", () => {
    expect(indicatorColour("litmus", 2).name).toBe("Red");
    expect(indicatorColour("litmus", 12).name).toBe("Blue");
    expect(indicatorColour("phenolphthalein", 3).name).toBe("Colourless");
    expect(indicatorColour("phenolphthalein", 12).name).toBe("Pink");
    expect(indicatorColour("methylOrange", 2).name).toBe("Red");
    expect(indicatorColour("methylOrange", 10).name).toBe("Yellow");
    expect(indicatorColour("universal", 7).name).toBe("Green");
    expect(indicatorColour("universal", 1).name).toBe("Red");
    expect(indicatorColour("universal", 14).name).toBe("Purple");
  });
});

describe("pressure", () => {
  it("solid pressure is force over area", () => {
    expect(solidPressure(600, 0.03)).toBe(20000);
  });
  it("liquid pressure is depth x density x g", () => {
    expect(liquidPressure(5, 1000)).toBe(50000);
  });
});

describe("moments", () => {
  it("balances when the moments are equal", () => {
    expect(moments(4, 30, 6, 20)).toEqual({ anticlockwise: 120, clockwise: 120, state: "balanced" });
  });
  it("tips towards the larger moment", () => {
    expect(moments(5, 40, 6, 20).state).toBe("tips left");
    expect(moments(2, 10, 3, 20).state).toBe("tips right");
  });
});

describe("half-life", () => {
  it("halves the mass every half-life", () => {
    expect(massRemaining(80, 8, 0)).toBe(80);
    expect(massRemaining(80, 8, 8)).toBe(40);
    expect(massRemaining(80, 8, 24)).toBe(10);
  });
});

describe("enzymes", () => {
  it("peaks at the optimum and falls on either side", () => {
    expect(enzymeActivity("temperature", 37, 37)).toBe(100);
    expect(enzymeActivity("temperature", 20, 37)).toBeLessThan(100);
    expect(enzymeActivity("temperature", 60, 37)).toBeLessThan(enzymeActivity("temperature", 20, 37));
    expect(enzymeActivity("pH", 2, 2)).toBe(100);
  });
  it("is denatured well above the optimum temperature", () => {
    expect(isDenatured("temperature", 60, 37)).toBe(true);
    expect(isDenatured("temperature", 10, 37)).toBe(false);
  });
});

describe("osmosis", () => {
  it("moves water towards the more concentrated solution", () => {
    expect(osmosisFlow(10, 0)).toBe("into the tubing");
    expect(osmosisFlow(2, 15)).toBe("out of the tubing");
    expect(osmosisFlow(5, 5)).toBe("no net movement");
  });
});

describe("primary science models", () => {
  it("floats only when less dense than the liquid", () => {
    expect(floatsIn(0.6, "water")).toBe(true);
    expect(floatsIn(1.1, "water")).toBe(false);
    expect(floatsIn(1.1, "saltWater")).toBe(true);
    expect(floatsIn(0.95, "oil")).toBe(false);
    expect(floatsIn(1, "water")).toBe(false);
  });

  it("shadow grows as the object nears the torch", () => {
    expect(shadowHeight(30)).toBe(10);
    expect(shadowHeight(10)).toBe(30);
    expect(shadowHeight(50)).toBe(6);
  });

  it("ice heating curve has flat melting and boiling stretches", () => {
    expect(heatingCurve(0)).toEqual({ temperature: -10, state: "solid (ice)" });
    expect(heatingCurve(4)).toEqual({ temperature: 0, state: "melting" });
    expect(heatingCurve(10)).toEqual({ temperature: 50, state: "liquid (water)" });
    expect(heatingCurve(16)).toEqual({ temperature: 100, state: "boiling" });
  });

  it("slope effort = load × height ÷ length", () => {
    expect(slopeEffort(600, 1, 4)).toBe(150);
    expect(slopeEffort(200, 2, 5)).toBe(80);
  });
});
