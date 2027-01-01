// src/features/hr/components/employee-select/employee-select.preview.tsx

import {
  Button,
  IconButton,
} from "@/design-system/components/button/button/button";
import { StateNoResult } from "@/design-system/components/feedback/state-no-result/state.no-result";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { useFieldContextValue } from "@/design-system/components/input/context/field.context";
import { SearchInput } from "@/design-system/components/input/search-input/search-input";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { VScrollContainer } from "@/design-system/components/layout/scroll-container/scroll-container";
import { Avatar } from "@/design-system/components/media/avatar/avatar";
import { usePopDisclosure } from "@/design-system/components/overlay/hooks/use-pop-disclosure";
import { Modal } from "@/design-system/components/overlay/modal/modal";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeStore } from "@/design-system/stores/theme-store";
import type { EmployeeSelectPreviewTriggerProps } from "@/features/hr/types/employee-select.type";
import { isEmptyArray } from "@/shared/utils/data/array";
import { EyeIcon } from "@phosphor-icons/react";
import { useMemo, useState } from "react";

/**
 * Self-contained read-only preview modal trigger for reviewing selected employees.
 */
export const EmployeeSelectPreviewTrigger = (
  props: EmployeeSelectPreviewTriggerProps,
) => {
  // Props
  const { modalKey, selected, size, floatingLabel } = props;

  // Contexts
  const fieldContext = useFieldContextValue();

  // Stores
  const themeColorPalette = useThemeStore((s) => s.theme.colorPalette);

  // Hooks
  const {
    modalKey: effectiveModalKey,
    isOpen,
    open,
    close,
  } = usePopDisclosure({ modalKey });

  // States
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [prevIsOpen, setPrevIsOpen] = useState<boolean>(isOpen);

  // Reset search on reopen (no useEffect setState)
  if (isOpen !== prevIsOpen) {
    setPrevIsOpen(isOpen);
    if (isOpen) {
      setSearchQuery("");
    }
  }

  // Derived Values
  const isFloatingField =
    floatingLabel &&
    fieldContext?.variant === "floating" &&
    Boolean(fieldContext?.label);
  const triggerHeight = isFloatingField
    ? "48px"
    : size === "sm"
      ? 8
      : size === "lg"
        ? 12
        : 10;

  const filteredSelected = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return selected;
    return selected.filter(
      (emp) =>
        emp.name.toLowerCase().includes(query) ||
        emp.nip.toLowerCase().includes(query) ||
        emp.role.toLowerCase().includes(query) ||
        emp.department.toLowerCase().includes(query) ||
        emp.branch.toLowerCase().includes(query),
    );
  }, [selected, searchQuery]);

  if (isEmptyArray(selected)) return null;

  return (
    <Modal.Root
      modalKey={effectiveModalKey}
      opened={isOpen}
      open={open}
      close={close}
      size={"xl"}
    >
      <Modal.Trigger asChild={true}>
        <IconButton
          variant={"outline"}
          h={triggerHeight}
          w={triggerHeight}
          flexShrink={0}
          aria-label={`Lihat ${selected.length} karyawan terpilih`}
          tooltip={`Lihat ${selected.length} karyawan terpilih`}
        >
          <AppIcon icon={EyeIcon} />
        </IconButton>
      </Modal.Trigger>

      <Modal.Content maxH={{ base: "86dvh", md: "80vh" }}>
        <Modal.Header>
          <Modal.Title>{`Karyawan Terpilih (${selected.length})`}</Modal.Title>

          <Modal.CloseButton />
        </Modal.Header>

        <Modal.Body p={0} overflow={"hidden"}>
          <VStack flex={1} minH={0} h={"full"} overflow={"hidden"}>
            <VStack px={4} pt={1} pb={3} w={"full"} flexShrink={0}>
              <SearchInput
                value={searchQuery}
                onValueChange={setSearchQuery}
                placeholder={"Cari nama, NIP, jabatan, unit, cabang..."}
                debounceMs={120}
                w={"full"}
              />
            </VStack>

            <VScrollContainer flex={1} minH={"200px"} px={4} pb={4} w={"full"}>
              {isEmptyArray(filteredSelected) && (
                <StateNoResult
                  title={"Tidak ada karyawan yang cocok"}
                  query={searchQuery.trim() || "..."}
                />
              )}

              {!isEmptyArray(filteredSelected) && (
                <VStack gap={2} w={"full"}>
                  {filteredSelected.map((emp) => {
                    const roleLine = [emp.role, emp.department]
                      .filter(Boolean)
                      .join(" · ");
                    const metaLine = [emp.nip, emp.branch]
                      .filter(Boolean)
                      .join(" · ");

                    return (
                      <HStack
                        key={emp.id}
                        gap={3}
                        py={2}
                        align={"center"}
                        w={"full"}
                        minW={0}
                      >
                        <Avatar
                          name={emp.name}
                          size={"sm"}
                          colorPalette={themeColorPalette}
                          flexShrink={0}
                        />

                        <VStack flex={1} minW={0} gap={0.5}>
                          <HStack gap={2} align={"center"} minW={0}>
                            <P fontWeight={"medium"} lineClamp={1} minW={0}>
                              {emp.name}
                            </P>

                            <Badge
                              variant={"subtle"}
                              colorPalette={emp.colorPalette || "neutral"}
                              flexShrink={0}
                            >
                              {emp.statusLabel}
                            </Badge>
                          </HStack>

                          <HStack
                            gap={2}
                            justify={"space-between"}
                            align={"center"}
                            minW={0}
                            w={"full"}
                          >
                            <P
                              fontSize={"sm"}
                              color={"fg.subtle"}
                              lineClamp={1}
                              minW={0}
                            >
                              {roleLine}
                            </P>

                            {metaLine && (
                              <P
                                fontSize={"xs"}
                                color={"fg.muted"}
                                lineClamp={1}
                                flexShrink={0}
                              >
                                {metaLine}
                              </P>
                            )}
                          </HStack>
                        </VStack>
                      </HStack>
                    );
                  })}
                </VStack>
              )}
            </VScrollContainer>
          </VStack>
        </Modal.Body>

        <Modal.Footer>
          <HStack gap={2} justify={"space-between"} align={"center"} w={"full"}>
            <P fontSize={"sm"} color={"fg.subtle"}>
              {`Menampilkan ${filteredSelected.length} dari ${selected.length} karyawan terpilih`}
            </P>

            <Button variant={"subtle"} onClick={close}>
              {"Tutup"}
            </Button>
          </HStack>
        </Modal.Footer>
      </Modal.Content>
    </Modal.Root>
  );
};
