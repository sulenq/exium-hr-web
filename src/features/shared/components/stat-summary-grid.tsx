// src/features/shared/components/stat-summary-grid.tsx

import { Sparkline } from "@/design-system/components/chart/sparkline/sparkline";
import { Progress } from "@/design-system/components/feedback/progress/progress";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { useThemeColorPalette } from "@/design-system/stores/theme-store";
import { StatCard } from "@/features/shared/components/stat-card";
import type { StatSummaryGridProps } from "@/features/shared/types/stat-card.type";
import { pickChartPalettes } from "@/shared/utils/style/chart-palette.utils";

export const StatSummaryGrid = (props: StatSummaryGridProps) => {
  // Props
  const { items, minChildWidth = "220px", gap = 2, ...restProps } = props;

  // Stores
  const themeColorPalette = useThemeColorPalette();

  // Derived Values
  const palettes = pickChartPalettes(themeColorPalette, items.length);

  return (
    <SimpleGrid
      minChildWidth={minChildWidth}
      gap={gap}
      w={"full"}
      {...restProps}
    >
      {items.map((item, index) => {
        const isHero = index === 0;
        const cardPalette = palettes[index] ?? themeColorPalette;

        return (
          <StatCard.Root
            key={item.label}
            variant={isHero ? "solid" : "default"}
            primary={isHero}
          >
            <StatCard.Header>
              <StatCard.Label>{item.label}</StatCard.Label>

              {item.badge && (
                <Badge
                  variant={"subtle"}
                  bg={
                    isHero
                      ? `color-mix(in srgb, var(--chakra-colors-${themeColorPalette}-contrast) 18%, transparent)`
                      : undefined
                  }
                  color={isHero ? `${themeColorPalette}.contrast` : undefined}
                  colorPalette={isHero ? undefined : "neutral"}
                >
                  {item.badge}
                </Badge>
              )}
            </StatCard.Header>

            <StatCard.Body>
              <StatCard.Value>{item.value}</StatCard.Value>

              {item.helper && <StatCard.Helper>{item.helper}</StatCard.Helper>}
            </StatCard.Body>

            {(item.progress !== undefined || item.trend) && (
              <StatCard.Footer flexDir={"column"} align={"stretch"} gap={2}>
                {item.progress !== undefined && (
                  <Progress.Root
                    value={item.progress}
                    colorPalette={isHero ? undefined : cardPalette}
                    w={"full"}
                  >
                    <Progress.Track
                      bg={
                        isHero
                          ? `color-mix(in srgb, var(--chakra-colors-${themeColorPalette}-contrast) 22%, transparent)`
                          : undefined
                      }
                    >
                      <Progress.Range
                        bg={
                          isHero ? `${themeColorPalette}.contrast` : undefined
                        }
                      />
                    </Progress.Track>
                  </Progress.Root>
                )}

                {item.trend && (
                  <Sparkline
                    data={[...item.trend]}
                    dataKey={"value"}
                    color={
                      isHero
                        ? `${themeColorPalette}.contrast`
                        : `${cardPalette}.solid`
                    }
                    width={"full"}
                    height={"36px"}
                  />
                )}
              </StatCard.Footer>
            )}
          </StatCard.Root>
        );
      })}
    </SimpleGrid>
  );
};
