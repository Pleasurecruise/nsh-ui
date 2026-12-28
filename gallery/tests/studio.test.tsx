// The theme studio: every option of every choice makes a theme NSH takes
// (`setTheme` throws on one it does not, which fails the step), a choice
// makes the look the visitor's own, and a preset puts it back.

import { expect, open, test } from "nsh/test";
import { axes, axisNames, compose, decode, encode, looks, shuffle } from "../create";
import { FILTER, HEIGHT, TIMEOUT, WIDTH } from "./gallery";

test("a look's code gives the look and its density back", () => {
  let n = 7;
  // A fixed sequence, so a failure repeats.
  const random = () => (n = (n * 16807) % 2147483647) / 2147483647;
  for (const { choices } of looks) expect(decode(encode(choices))).toEqual({ choices, density: "default" });
  for (let i = 0; i < 200; i++) {
    const choices = shuffle(looks[0].choices, [], random);
    expect(decode(encode(choices, "compact"))).toEqual({ choices, density: "compact" });
  }
  // Every choice at its last option still fits.
  const last = Object.fromEntries(axisNames.map((axis) => [axis, axes[axis].options.at(-1)!.id])) as typeof looks[0]["choices"];
  expect(decode(encode(last, "compact"))).toEqual({ choices: last, density: "compact" });
  for (const code of ["", "a", "b0", "a-1", "azzzzzzzz", "a0000000000"]) expect(decode(code)).toBe(null);
});

test("the codes of links already shared stay", () => {
  expect(looks.map((l) => `${l.id} ${encode(l.choices)}`)).toEqual([
    "neutral a0",
    "nsh a1NFB",
    "longbridge a2CI",
    "violet a3Hv",
    "blue a9g59Oaa",
    "paper atR0",
    "mono a17GH",
  ]);
});

test("a shuffle keeps what is locked", () => {
  const { choices } = looks[2];
  expect(shuffle(choices, axisNames)).toEqual(choices);
  expect(shuffle(choices, ["accent"]).accent).toBe(choices.accent);
});

test("a chosen radius replaces every corner of the style", () => {
  const look = (id: string) => looks.find((l) => l.id === id)!.choices;
  const corners = (vars: ReturnType<typeof compose>) => Object.keys(vars.theme ?? {}).filter((name) => name.endsWith("radius"));
  // Sharp's square switch and badge, and Soft's capsules, go with it.
  expect(corners(compose({ ...look("mono"), radius: "large" }))).toEqual(["radius"]);
  expect(corners(compose({ ...look("violet"), radius: "small" }))).toEqual(["radius"]);
  expect(compose({ ...look("violet"), radius: "none" }).theme?.["card-radius"]).toBe("0px");
  expect(compose({ ...look("violet"), radius: "none" }).theme?.["switch-radius"]).toBe("0px");
  expect(compose({ ...look("violet"), button: "rounded" }).theme?.["button-radius"]).toBe("12px");
});

test("icons are as heavy as the style has them, until a weight is chosen", () => {
  const look = (id: string) => looks.find((l) => l.id === id)!.choices;
  const weight = (choices: ReturnType<typeof look>) => compose(choices).theme?.["icon-stroke-width"];
  expect(["neutral", "paper", "mono"].map((id) => weight(look(id)))).toEqual([undefined, "1.5", "2.5"]);
  expect(weight({ ...look("paper"), icon: "regular" })).toBe("2");
  expect(weight({ ...look("neutral"), icon: "bold" })).toBe("2.5");
});

test(
  "NSH takes every option, and a preset puts the look back",
  async () => {
    const app = await open("../App.tsx", { width: WIDTH, height: HEIGHT });
    await app.press("role:link[Browse components]");
    await app.waitFor(FILTER);
    await app.press("role:link[Theme Studio] >> nth=0");
    await app.waitFor("text:Make it yours.");
    for (const { label } of looks) await app.press(`role:radio[${label}] >> nth=0`);
    for (const axis of axisNames) {
      for (const option of axes[axis].options.slice(1)) {
        await app.press(`label:${axes[axis].label} >> nth=0`);
        await app.waitFor(`role:option[${option.label}]`);
        await app.press(`role:option[${option.label}]`);
        await app.waitUntil(() => app.count("role:option") === 0);
      }
    }
    await app.waitFor("text:Custom look");
    await app.press("role:button[Shuffle]");
    await app.press("role:radio[Neutral] >> nth=0");
    await app.waitFor("text:No changes");
  },
  TIMEOUT * 2,
);

test(
  "the link has the density, and a locked choice stays in a shuffle",
  async () => {
    const app = await open("../App.tsx", { width: WIDTH, height: HEIGHT });
    await app.press("role:link[Browse components]");
    await app.waitFor(FILTER);
    await app.press("role:link[Theme Studio] >> nth=0");
    await app.waitFor("text:Make it yours.");
    await app.press("role:radio[Violet] >> nth=0");
    await app.press("role:radio[Compact] >> nth=0");
    await app.press("role:button[Keep Style when shuffling]");
    await app.press("role:button[Keep Accent when shuffling]");
    const link = async () => {
      await app.press("role:button[Copy link]");
      await app.waitFor("text:Link copied");
      const look = decode(app.clipboard()!.split("look=")[1])!;
      await app.waitUntil(() => app.count("text:Copy link") === 1);
      return look;
    };
    expect(await link()).toEqual({ choices: looks.find((l) => l.id === "violet")!.choices, density: "compact" });
    for (let i = 0; i < 3; i++) await app.press("role:button[Shuffle]");
    const { choices, density } = await link();
    expect([choices.style, choices.accent, density]).toEqual(["soft", "violet", "compact"]);
  },
  TIMEOUT,
);
