// src/routes/ess/documents.tsx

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
import { EssAppShell } from "@/features/shared/components/ess-app-shell";
import { DownloadSimpleIcon, FilesIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";

const DOCUMENT_ITEMS = [
  {
    id: "doc-1",
    name: "Kontrak Kerja PKWT 2026",
    category: "Kontrak",
    updatedAt: "10 Jan 2026",
    size: "420 KB",
    status: "Aktif",
    colorPalette: "green",
  },
  {
    id: "doc-2",
    name: "Surat Keterangan Kerja",
    category: "Administrasi",
    updatedAt: "18 Agu 2026",
    size: "180 KB",
    status: "Terverifikasi",
    colorPalette: "blue",
  },
  {
    id: "doc-3",
    name: "Sertifikat Pelatihan K3",
    category: "Sertifikat",
    updatedAt: "04 Nov 2026",
    size: "1.2 MB",
    status: "Terverifikasi",
    colorPalette: "blue",
  },
] as const;

export const Route = createFileRoute("/ess/documents")({
  component: RouteComponent,
});

function RouteComponent() {
  // Stores
  const radii = useThemeRadii();

  return (
    <EssAppShell canAccessHr={true}>
      <VStack gap={6} p={{ base: 4, md: 6 }} w={"full"} minH={"full"}>
        <VStack gap={1}>
          <Heading size={"xl"}>{"Dokumen"}</Heading>

          <P color={"fg.muted"}>
            {
              "Akses kontrak kerja, surat keterangan, dan sertifikat pribadi Anda."
            }
          </P>
        </VStack>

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

              <P fontWeight={"semibold"}>{"Daftar Dokumen"}</P>
            </HStack>

            <P fontSize={"xs"} color={"fg.subtle"}>
              {"Dummy data"}
            </P>
          </HStack>

          <Separator />

          <VStack>
            {DOCUMENT_ITEMS.map((item, index) => (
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
                  <VStack minW={"220px"}>
                    <P fontWeight={"medium"}>{item.name}</P>

                    <P fontSize={"xs"} color={"fg.subtle"}>
                      {`${item.category} • ${item.size} • ${item.updatedAt}`}
                    </P>
                  </VStack>

                  <Badge variant={"subtle"} colorPalette={item.colorPalette}>
                    {item.status}
                  </Badge>

                  <Button variant={"outline"} size={"sm"}>
                    <AppIcon icon={DownloadSimpleIcon} />

                    {"Unduh"}
                  </Button>
                </HStack>
              </VStack>
            ))}
          </VStack>
        </VStack>
      </VStack>
    </EssAppShell>
  );
}
