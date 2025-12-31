"use client";

import { routerPage } from "@/lib/routerPage";
import { Avatar, Box, Button, Flex, Group, Text } from "@mantine/core";
import { IconHeart } from "@tabler/icons-react";
import { useRouter } from "next/navigation";

export default function InvitationMainView() {
  const router = useRouter();
  return (
    <Box>
      {/* Banner Info Akun Gratis */}
      <Box
        style={{
          backgroundColor: "#f5f0e6", // warna beige muda (putih kecoklatan)
          padding: "12px 16px",
          borderRadius: "8px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "16px",
          border: "1px solid #e0d5cc",
        }}
      >
        <Text size="sm" c="dimmed">
          Kamu masih pakai akun gratisan!
        </Text>
        <Button
          variant="filled"
          size="xs"
          leftSection={<IconHeart size={14} />}
          style={{
            backgroundColor: "#7a5b4b", // coklat tua
            color: "white",
            fontWeight: 500,
            fontSize: "12px",
            padding: "4px 12px",
          }}
        >
          Upgrade Akun
        </Button>
      </Box>

      {/* Kartu Acara */}
      <Box
        style={{
          backgroundColor: "white",
          padding: "16px",
          borderRadius: "8px",
          border: "1px solid #e0e0e0",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "16px",
        }}
      >
        {/* Bagian Kiri: Avatar + Teks */}
        <Flex align="center" gap="md">
          <Avatar
            style={{
              backgroundColor: "#f8e9f0", // pink muda
              color: "#a64a6a", // pink tua
              fontWeight: 600,
            }}
            size="lg"
          >
            👫
          </Avatar>
          <div>
            <Text fw={600} size="sm">
              Bagas & Nita
            </Text>
            <Text size="xs" c="dimmed">
              Rabu, 18 Juni 2025
            </Text>
          </div>
        </Flex>

        {/* Bagian Kanan: Tombol */}
        <Group gap="sm">
          <Button
            variant="light"
            size="xs"
            style={{
              backgroundColor: "#7a5b4b", // coklat tua
              color: "white",
              fontWeight: 500,
              fontSize: "12px",
              padding: "4px 12px",
            }}
          >
            Lihat Web
          </Button>
          <Button
            onClick={() => {
              router.push(routerPage.detailInvitation({ id: "123" }));
            }}
            variant="filled"
            size="xs"
            style={{
              backgroundColor: "#a64a6a", // pink tua
              color: "white",
              fontWeight: 500,
              fontSize: "12px",
              padding: "4px 12px",
            }}
          >
            Kelola
          </Button>
        </Group>
      </Box>
    </Box>
  );
}
