import {
  Atom, Baby, Battery, Beaker, Bean, Bird, Bone, Box, Bubbles, Bug, Car, Cat, Check, Cloud, CloudFog, CloudLightning,
  CloudRain, Cog, Dam, Dog, Droplet, Droplets, Ear, Egg, Eye, Factory, Fish, Flame, Flower2, Fuel, Globe, Hand, Heart,
  House, Layers, Leaf, Lightbulb, Magnet, Microscope, Mountain, PawPrint, PersonStanding, Plug, Rabbit, Rat, Recycle,
  Ruler, Scale, Search, ShieldCheck, Shovel, Skull, Snail, Snowflake, Sprout, Sun, TestTube, Thermometer, Timer, Tractor,
  TreeDeciduous, Trees, TriangleAlert, Turtle, Users, Virus, Wheat, Wind, Worm, X, Zap,
  type LucideIcon,
} from "lucide-react";
import type { FlowIcon } from "@/convex/schema/diagram.ts";

/** Lucide icon for each named flow chart icon. */
export const FLOW_ICON: Record<FlowIcon, LucideIcon> = {
  sun: Sun, cloud: Cloud, rain: CloudRain, snow: Snowflake, wind: Wind, vapour: CloudFog, droplet: Droplet,
  droplets: Droplets, lightning: CloudLightning, leaf: Leaf, sprout: Sprout, tree: TreeDeciduous, trees: Trees,
  flower: Flower2, wheat: Wheat, bean: Bean, mountain: Mountain, layers: Layers, globe: Globe, factory: Factory,
  car: Car, flame: Flame, fuel: Fuel, house: House, tractor: Tractor, shovel: Shovel, recycle: Recycle,
  bacteria: Virus, rabbit: Rabbit, bird: Bird, fish: Fish, bug: Bug, rat: Rat, cat: Cat, dog: Dog, snail: Snail,
  worm: Worm, paw: PawPrint, turtle: Turtle, human: PersonStanding, people: Users, baby: Baby, egg: Egg,
  heart: Heart, bone: Bone, skull: Skull, microscope: Microscope, testTube: TestTube, beaker: Beaker,
  thermometer: Thermometer, zap: Zap, bulb: Lightbulb, battery: Battery, plug: Plug, dam: Dam, magnet: Magnet,
  atom: Atom, eye: Eye, ear: Ear, hand: Hand, search: Search, check: Check, cross: X, warning: TriangleAlert,
  shield: ShieldCheck, timer: Timer, scale: Scale, ruler: Ruler, cog: Cog, box: Box, bubbles: Bubbles,
};

/** Splits a label into lines of at most `max` characters, breaking at spaces. */
export function wrapLabel(text: string, max: number): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    if (line && (line + " " + word).length > max) {
      lines.push(line);
      line = word;
    } else line = line ? `${line} ${word}` : word;
  }
  if (line) lines.push(line);
  return lines;
}
