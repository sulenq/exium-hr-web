// src/shared/constants/navs.icons.test.ts

import { ESS_NAVS } from "@/shared/constants/ess.navs";
import { HR_NAVS } from "@/shared/constants/hr.navs";
import { describe, expect, it } from "vitest";

const findDuplicateIcons = (navs: Record<string, { icon?: unknown }>) => {
  const seen = new Map<unknown, string[]>();
  for (const [key, item] of Object.entries(navs)) {
    if (!item.icon) continue;
    const keys = seen.get(item.icon) ?? [];
    keys.push(key);
    seen.set(item.icon, keys);
  }
  return [...seen.values()].filter((keys) => keys.length > 1);
};

describe("Navigation icon uniqueness", () => {
  it("ESS_NAVS has no duplicate icons", () => {
    expect(findDuplicateIcons(ESS_NAVS)).toEqual([]);
  });

  it("HR_NAVS has no duplicate icons", () => {
    expect(findDuplicateIcons(HR_NAVS)).toEqual([]);
  });
});

