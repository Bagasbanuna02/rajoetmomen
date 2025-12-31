/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import {
  Box,
  Text,
  Button,
  Group,
  Badge,
  Switch,
  Card,
  Grid,
  Avatar,
  Flex,
  Divider,
} from "@mantine/core";
import { useResponsive } from "@/lib/responsiveSet";
import {
  IconArrowLeft,
  IconLink,
  IconCheck,
  IconX,
  IconUser,
} from "@tabler/icons-react";
import { routerPage } from "@/lib/routerPage";
import { useRouter } from "next/navigation";
import path from "path";

// Mock data
const invitation = {
  id: "d1d24d10-3e08-46bb-b74c-1be966d3aee9",
  coupleName: "Bagas & Nita",
  url: "https://wevitation.com/nita-bagas",
  status: "AKTIF",
  stats: {
    tamu: 0,
    akanHadir: 0,
    ucapan: 0,
  },
  accessCode: "25361333",
};

export default function InvitationDetailPage() {
  const { isMobile, isTablet } = useResponsive();
  const router = useRouter();

  // Fungsi untuk render tombol fitur
  const FeatureButton = ({
    icon,
    label,
    color = "white",
    onClick,
  }: {
    icon: React.ReactNode;
    label: string;
    color?: string;
    onClick?: () => void;
  }) => (
    <Button
      variant="light"
      fullWidth
      p="lg"
      radius="md"
      style={{
        backgroundColor: "#9C276B", // maroon
        color: color,
        fontWeight: 500,
        fontSize: "12px",
        display: "flex",
        flexDirection: "column",
        gap: "8px",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        transition: "transform 0.2s ease",
      }}
      leftSection={icon}
      onClick={onClick}
    >
      {label}
    </Button>
  );

  return (
    <Box p="md">
      {/* Header Bar */}
      <Group justify="space-between" mb="md">
        <Button
          variant="subtle"
          size="sm"
          leftSection={<IconArrowLeft size={16} />}
          c="#9C276B"
          onClick={() => window.history.back()}
        >
          Kembali
        </Button>
        <Text fw={600} size="sm" c="dimmed">
          Gratisan
        </Text>
      </Group>

      {/* Main Card */}
      <Card
        shadow="sm"
        padding="xl"
        radius="lg"
        style={{
          backgroundColor: "#9C276B",
          color: "white",
        }}
      >
        <Flex justify="space-between" align="center" mb="xs">
          <Text fw={700} size="lg">
            {invitation.coupleName}
          </Text>
          <Switch
            checked={invitation.status === "AKTIF"}
            onChange={() => {}}
            onLabel={<IconCheck size={12} />}
            offLabel={<IconX size={12} />}
            color="teal"
            size="md"
          />
        </Flex>

        <Group align="center" mb="sm">
          <IconLink size={16} />
          <Text size="xs" c="white" opacity={0.8}>
            {invitation.url}
          </Text>
        </Group>

        {/* Stats Row */}
        <Group justify="space-around" mt="md" mb="lg">
          {[
            { label: "Tamu", value: invitation.stats.tamu },
            { label: "Akan Hadir", value: invitation.stats.akanHadir },
            { label: "Ucapan", value: invitation.stats.ucapan },
          ].map((stat, i) => (
            <Box key={i} ta="center">
              <Text fw={700} size="xl">
                {stat.value}
              </Text>
              <Text size="xs" c="white" opacity={0.8}>
                {stat.label}
              </Text>
            </Box>
          ))}
        </Group>

        {/* Tambah Pengelola */}
        <Button
          variant="white"
          fullWidth
          size="xs"
          leftSection={<IconUser size={14} />}
          style={{
            color: "#9C276B",
            fontWeight: 500,
            marginBottom: "12px",
          }}
        >
          Tambah Pengelola
        </Button>

        {/* Kode Akses */}
        <Divider my="sm" color="white" opacity={0.2} />
        <Text size="xs" c="white" opacity={0.8} ta="center" mb="xs">
          Kode Akses Undangan
        </Text>
        <Badge
          size="lg"
          variant="filled"
          color="dark"
          style={{
            width: "100%",
            textAlign: "center",
            fontSize: "16px",
            fontWeight: 700,
          }}
        >
          {invitation.accessCode}
        </Badge>

        {/* Buka Layar Penerima Tamu */}
        <Button
          variant="filled"
          fullWidth
          mt="md"
          size="sm"
          leftSection={<IconUser size={14} />}
          style={{
            backgroundColor: "#1E1E2F",
            color: "white",
            fontWeight: 500,
          }}
        >
          Buka Layar Penerima Tamu
        </Button>
      </Card>

      {/* Fitur Grid */}
      <Grid mt="xl" gutter="md">
        {[
          {
            label: "Pengantin",
            icon: <Avatar size="sm">👫</Avatar>,
            path: routerPage.detailInvitationBrideGroom({ id: invitation.id }),
          },
          {
            label: "Tema",
            icon: <Avatar size="sm">🎨</Avatar>,
            path: routerPage.detailInvitationTheme({ id: invitation.id }),
          },
          {
            label: "Acara",
            icon: <Avatar size="sm">📅</Avatar>,
            path: routerPage.detailInvitationSchedule({ id: invitation.id }),
          },
          {
            label: "Galeri",
            icon: <Avatar size="sm">🖼️</Avatar>,
            path: routerPage.detailInvitationGallery({ id: invitation.id }),
          },
          {
            label: "Musik",
            icon: <Avatar size="sm">🎵</Avatar>,
            path: routerPage.detailInvitationMusic({ id: invitation.id }),
          },
          {
            label: "Ucapan",
            icon: <Avatar size="sm">💬</Avatar>,
            path: routerPage.detailInvitationWish({ id: invitation.id }),
          },
          {
            label: "Kado",
            icon: <Avatar size="sm">🎁</Avatar>,
            path: routerPage.detailInvitationGift({ id: invitation.id }),
          },
          {
            label: "RSVP",
            icon: <Avatar size="sm">💌</Avatar>,
            path: routerPage.detailInvitationRsvp({ id: invitation.id }),
          },
          {
            label: "Streaming",
            icon: <Avatar size="sm">📺</Avatar>,
            path: routerPage.detailInvitationStreaming({ id: invitation.id }),
          },
          {
            label: "Kisah Cinta",
            icon: <Avatar size="sm">💘</Avatar>,
            path: routerPage.detailInvitationLoveStory({ id: invitation.id }),
          },
          {
            label: "Story IG",
            icon: <Avatar size="sm">📱</Avatar>,
            path: routerPage.detailInvitationInstagramStory({
              id: invitation.id,
            }),
          },
          {
            label: "Quote",
            icon: <Avatar size="sm">🗨️</Avatar>,
            path: routerPage.detailInvitationQuote({ id: invitation.id }),
          },
          {
            label: "Setting",
            icon: <Avatar size="sm">⚙️</Avatar>,
            path: routerPage.detailInvitationSetting({ id: invitation.id }),
          },
          {
            label: "Buku Tamu",
            icon: <Avatar size="sm">📝</Avatar>,
            path: routerPage.detailInvitationGuestBook({ id: invitation.id }),
          },
          {
            label: "Kirim",
            icon: (
              <Avatar size="sm" color="yellow">
                ✈️
              </Avatar>
            ),
            path: ""
          },
        ].map((item, index) => (
          <Grid.Col
            key={index}
            span={{ base: 12, xs: 6, sm: 4 }} // responsive: 1 col mobile, 2 col tablet, 3 col desktop
          >
            <FeatureButton
              icon={item.icon}
              label={item.label}
              color="white"
              onClick={() => item.path && router.push(item.path)}
            />
          </Grid.Col>
        ))}
      </Grid>
    </Box>
  );
}
