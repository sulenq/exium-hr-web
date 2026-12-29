// src/design-system/components/overlay/tooltip/tooltip.tsx

import type { TooltipProps } from "@/design-system/components/overlay/tooltip/tooltip.type";
import { Tooltip as ChakraTooltip, Portal, useTooltip } from "@chakra-ui/react";
import {
  forwardRef,
  useEffect,
  useId,
  useRef,
  type MouseEvent,
  type PointerEvent,
} from "react";

const LONG_PRESS_MS = 500;
const TOUCH_VISIBLE_MS = 1500;

const TOOLTIP_MACHINE_PROP_KEYS = new Set([
  "aria-label",
  "closeDelay",
  "closeOnClick",
  "closeOnEscape",
  "closeOnPointerDown",
  "closeOnScroll",
  "defaultOpen",
  "defaultTriggerValue",
  "dir",
  "disabled",
  "getRootNode",
  "id",
  "ids",
  "interactive",
  "onOpenChange",
  "onTriggerValueChange",
  "open",
  "openDelay",
  "positioning",
  "triggerValue",
]);

const TOOLTIP_RENDER_PROP_KEYS = new Set([
  "lazyMount",
  "unmountOnExit",
  "present",
  "immediate",
]);

const UNPOSITIONED_COORDS_CSS = {
  "--x": "-9999px",
  "--y": "-9999px",
} as const;

/**
 * Opens on hover and focus. On touch devices it opens on long-press (500 ms) and
 * hides itself after 1.5 s; a normal tap still triggers the element's action.
 * For information people must read on mobile without discovering a gesture,
 * use `ToggleTip` instead.
 */
export const Tooltip = forwardRef<HTMLDivElement, TooltipProps>(
  function Tooltip(props, ref) {
    // Props
    const {
      showArrow,
      children,
      disabled,
      portalled = true,
      content,
      contentProps,
      portalRef,
      w,
      width,
      minW,
      minWidth,
      openDelay = 300,
      closeOnScroll = true,
      lazyMount = true,
      unmountOnExit = true,
      open: openProp,
      onOpenChange,
      positioning: positioningProp,
      id: idProp,
      ...restProps
    } = props;

    // Hooks
    const generatedId = useId();

    // Refs
    const longPressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const suppressClick = useRef(false);

    // Derived Values
    const machineProps: Record<string, unknown> = {
      id: idProp ?? generatedId,
      disabled,
      openDelay,
      closeOnScroll,
      onOpenChange,
      positioning: {
        strategy: "fixed",
        hideWhenDetached: true,
        ...positioningProp,
      },
    };
    if (openProp !== undefined) {
      machineProps.open = openProp;
    }

    const renderProps: Record<string, unknown> = {
      lazyMount,
      unmountOnExit,
    };
    const triggerProps: Record<string, unknown> = {};

    for (const [key, value] of Object.entries(restProps)) {
      if (TOOLTIP_MACHINE_PROP_KEYS.has(key)) {
        machineProps[key] = value;
      } else if (TOOLTIP_RENDER_PROP_KEYS.has(key)) {
        renderProps[key] = value;
      } else {
        triggerProps[key] = value;
      }
    }

    const tooltip = useTooltip(machineProps);

    // Utils
    function clearTimers() {
      if (longPressTimer.current) clearTimeout(longPressTimer.current);
      if (hideTimer.current) clearTimeout(hideTimer.current);
      longPressTimer.current = null;
      hideTimer.current = null;
    }

    // Handlers
    function handlePointerDown(event: PointerEvent) {
      if (event.pointerType !== "touch") return;
      clearTimers();
      longPressTimer.current = setTimeout(() => {
        suppressClick.current = true;
        tooltip.setOpen(true);
        hideTimer.current = setTimeout(
          () => tooltip.setOpen(false),
          TOUCH_VISIBLE_MS,
        );
      }, LONG_PRESS_MS);
    }

    function handlePointerEnd(event: PointerEvent) {
      if (event.pointerType !== "touch") return;
      if (longPressTimer.current) clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }

    function handleClickCapture(event: MouseEvent) {
      if (!suppressClick.current) return;
      // The long-press only revealed the tooltip; do not also trigger the action
      suppressClick.current = false;
      event.preventDefault();
      event.stopPropagation();
    }

    function handleContextMenu(event: MouseEvent) {
      // Long-press on mobile opens the native context menu; the tooltip replaces it
      if (suppressClick.current || longPressTimer.current)
        event.preventDefault();
    }

    // Effects
    useEffect(() => clearTimers, []);

    if (disabled) return children;

    return (
      <ChakraTooltip.RootProvider value={tooltip} {...renderProps}>
        <ChakraTooltip.Trigger
          asChild={true}
          w={w ?? width}
          minW={minW ?? minWidth}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onPointerLeave={handlePointerEnd}
          onClickCapture={handleClickCapture}
          onContextMenu={handleContextMenu}
          {...triggerProps}
        >
          {children}
        </ChakraTooltip.Trigger>

        <Portal disabled={!portalled} container={portalRef}>
          <ChakraTooltip.Positioner zIndex={9999} css={UNPOSITIONED_COORDS_CSS}>
            <ChakraTooltip.Content
              ref={ref}
              bg={"bg.contrast"}
              zIndex={9999}
              {...contentProps}
            >
              {showArrow && (
                <ChakraTooltip.Arrow>
                  <ChakraTooltip.ArrowTip />
                </ChakraTooltip.Arrow>
              )}

              {content}
            </ChakraTooltip.Content>
          </ChakraTooltip.Positioner>
        </Portal>
      </ChakraTooltip.RootProvider>
    );
  },
);
