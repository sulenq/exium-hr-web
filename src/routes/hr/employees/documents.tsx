// src/routes/hr/employees/documents.tsx

import { Button } from "@/design-system/components/button/button/button";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { Separator } from "@/design-system/components/layout/separator/separator";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { Heading } from "@/design-system/components/typography/heading/heading";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { HrAppShell } from "@/features/shared/components/hr-app-shell";
import { FilesIcon, UploadSimpleIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";

const DOCUMENT_RECORDS = [
  {
    id: "edoc-1",
    employee: "Alya Putri Rahma",
    document: "Kontrak Kerja PKWTT",
    expiry: "Permanen",
    status: "Aktif",
    colorPalette: "green",
  },
  {
    id: "edoc-2",
    employee: "Dimas Saputra",
    document: "Kontrak Kerja PKWT 1 Tahun",
    expiry: "31 Jan 2027",
    status: "Akan Berakhir",
    colorPalette: "orange",
  },
] as const;

export const Route = createFileRoute("/hr/employees/documents")({
  component: RouteComponent,
});

function RouteComponent() {
  // Stores
  const radii = useThemeRadii();

  return (
    <HrAppShell showSwitchToEss={true}>
      <VStack gap={6} p={{ base: 4, md: 6 }} w={"full"} minH={"full"}>
        <HStack
          justify={"space-between"}
          align={"center"}
          flexWrap={"wrap"}
          gap={3}
        >
          <VStack gap={1}>
            <Heading size={"xl"}>{"Dokumen & Kontrak"}</Heading>

            <P color={"fg.muted"}>
              {"Arsip kontrak kerja, SK, dan dokumen kepatuhan karyawan."}
            </P>
          </VStack>

          <Button primary={true}>
            <AppIcon icon={UploadSimpleIcon} />

            {"Unggah Dokumen"}
          </Button>
        </HStack>

        <VStack
          rounded={radii.container}
          bg={"bg.body"}
          border={"1px solid"}
          borderColor={"border.subtle"}
          overflow={"hidden"}
        >
          <HStack px={5} py={4} justify={"space-between"} align={"center"}>
            <HStack gap={2} align={"center"}>
              <AppIcon icon={FilesIcon} color={"fg.muted"} />

              <P fontWeight={"semibold"}>{"Arsip Dokumen Karyawan"}</P>
            </HStack>

            <P fontSize={"xs"} color={"fg.subtle"}>
              {"Dummy data"}
            </P>
          </HStack>

          <Separator />

          <VStack>
            {DOCUMENT_RECORDS.map((item, index) => (
              <VStack key={item.id}>
                {index > 0 && <Separator />}

                <HStack
                  px={5}
                  py={3}
                  justify={"space-between"}
                  align={"center"}
                  flexWrap={"wrap"}
                  gap={3}
                >
                  <VStack minW={"180px"}>
                    <P fontWeight={"medium"}>{item.document}</P>

                    <P fontSize={"xs"} color={"fg.subtle"}>
                      {item.employee}
                    </P>
                  </VStack>

                  <P fontSize={"sm"} color={"fg.muted"}>
                    {`Berlaku s/d: ${item.expiry}`}
                  </P>

                  <Badge variant={"subtle"} colorPalette={item.colorPalette}>
                    {item.status}
                  </Badge>
                </HStack>
              </VStack>
            ))}
          </VStack>
        </VStack>
      </VStack>
    </HrAppShell>
  );
}

