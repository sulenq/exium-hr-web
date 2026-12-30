// src/design-system/components/navigation/h-navs/h-navs.tsx

import { HScrollContainer } from "@/design-system/components/layout/scroll-container/scroll-container";
import { HNavsContext } from "@/design-system/components/navigation/h-navs/h-navs.context";
import { HNavGroup } from "@/design-system/components/navigation/h-navs/h-navs.group";
import { HNavLeaf } from "@/design-system/components/navigation/h-navs/h-navs.leaf";
import type {
  HNavModeProps,
  HNavsContextValue,
  HNavsProps,
} from "@/design-system/components/navigation/h-navs/h-navs.type";
import {
  filterNavNodesByPermission,
  findActivePath,
} from "@/design-system/components/navigation/utils/navs.utils";
import { t } from "@/shared/libs/i18n";
import type { NavItem, NavNode } from "@/shared/types/nav.type";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";

// Persists horizontal scroll position across route remounts (keyed by nav node signature)
const scrollPositionsByKey = new Map<string, number>();

export const HNavs = <TNavKey extends string>(props: HNavsProps<TNavKey>) => {
  // Props
  const {
    navs,
    navKeys,
    items,
    activeKey,
    hasPermission,
    showChildrenNodeIcon = false,
    onNavClick,
    ...restProps
  } = props;

  // Refs
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Derived Values - Build normalized & permission-filtered nodes array
  const nodes = useMemo<NavNode<TNavKey>[]>(() => {
    const raw =
      items && items.length > 0
        ? items
        : navKeys && navKeys.length > 0
          ? navKeys.map((key) => ({ key }))
          : [];
    return filterNavNodesByPermission(raw, navs, hasPermission);
  }, [items, navKeys, navs, hasPermission]);

  const scrollKey = useMemo(
    () => nodes.map((node) => node.key).join("|"),
    [nodes],
  );

  const activePathKeys = useMemo(() => {
    if (!activeKey) return new Set<string>();
    const path = findActivePath(nodes, activeKey);
    return path ? new Set<string>(path) : new Set<string>();
  }, [nodes, activeKey]);

  const contextValue = useMemo<HNavsContextValue>(
    () => ({
      navs: navs as Record<string, NavItem>,
      activeKey,
      activePathKeys,
      showChildrenNodeIcon,
      onNavClick: onNavClick as ((key: string) => void) | undefined,
    }),
    [navs, activeKey, activePathKeys, showChildrenNodeIcon, onNavClick],
  );

  // Effects — restore horizontal scroll position before paint across route remounts
  useLayoutEffect(() => {
    const el = scrollContainerRef.current;
    if (!el || !scrollKey) return;

    const saved = scrollPositionsByKey.get(scrollKey);
    if (saved !== undefined) {
      el.scrollLeft = saved;
    }
  }, [scrollKey]);

  // Effects — persist horizontal scroll position on scroll
  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el || !scrollKey) return;

    const handleScroll = () => {
      scrollPositionsByKey.set(scrollKey, el.scrollLeft);
    };

    el.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      scrollPositionsByKey.set(scrollKey, el.scrollLeft);
      el.removeEventListener("scroll", handleScroll);
    };
  }, [scrollKey]);

  return (
    <HNavsContext.Provider value={contextValue}>
      <HScrollContainer
        ref={scrollContainerRef}
        className={"noScrollbar"}
        align={"center"}
        css={{ justifyContent: "safe center" }}
        gap={2}
        w={"full"}
        {...restProps}
      >
        {nodes.map((node) => {
          const nav = navs[node.key];
          if (!nav) return null;

          const hasChildren = !!node.children?.length;
          const isActive = activeKey === node.key;
          const isAncestorActive = activePathKeys.has(node.key);
          const isHighlighted = isActive || isAncestorActive;
          const label = nav.title || (nav.titleKey ? t[nav.titleKey]() : "");

          const modeProps: HNavModeProps = {
            node,
            nav,
            label,
            isActive,
            isHighlighted,
          };

          if (hasChildren) {
            return <HNavGroup key={node.key} {...modeProps} />;
          }

          return <HNavLeaf key={node.key} {...modeProps} />;
        })}
      </HScrollContainer>
    </HNavsContext.Provider>
  );
};
