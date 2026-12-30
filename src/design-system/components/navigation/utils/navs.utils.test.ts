// src/design-system/components/navigation/utils/navs.utils.test.ts

import { getActiveNavKeyFromGroups } from "@/design-system/components/navigation/utils/navs.utils";
import { ESS_NAV_GROUPS } from "@/shared/constants/ess.nav-groups";
import { ESS_NAVS } from "@/shared/constants/ess.navs";
import { describe, expect, it } from "vitest";

describe("getActiveNavKeyFromGroups", () => {
  it("highlights exact Snackbar item for primary ESS routes", () => {
    expect(
      getActiveNavKeyFromGroups(ESS_NAVS, ESS_NAV_GROUPS, "/ess/home"),
    ).toBe("ess_home");
    expect(
      getActiveNavKeyFromGroups(ESS_NAVS, ESS_NAV_GROUPS, "/ess/attendance"),
    ).toBe("ess_attendance");
    expect(
      getActiveNavKeyFromGroups(ESS_NAVS, ESS_NAV_GROUPS, "/ess/notifications"),
    ).toBe("ess_notifications");
  });

  it("keeps ess_home active for nested /ess/home/* grid routes", () => {
    expect(
      getActiveNavKeyFromGroups(
        ESS_NAVS,
        ESS_NAV_GROUPS,
        "/ess/home/shift-swap",
      ),
    ).toBe("ess_home");
    expect(
      getActiveNavKeyFromGroups(ESS_NAVS, ESS_NAV_GROUPS, "/ess/home/patrol"),
    ).toBe("ess_home");
    expect(
      getActiveNavKeyFromGroups(ESS_NAVS, ESS_NAV_GROUPS, "/ess/home/leave"),
    ).toBe("ess_home");
    expect(
      getActiveNavKeyFromGroups(ESS_NAVS, ESS_NAV_GROUPS, "/ess/home/payslips"),
    ).toBe("ess_home");
  });

  it("does not falsely match sibling prefixes", () => {
    expect(
      getActiveNavKeyFromGroups(ESS_NAVS, ESS_NAV_GROUPS, "/ess/home-other"),
    ).not.toBe("ess_home");
  });
});
