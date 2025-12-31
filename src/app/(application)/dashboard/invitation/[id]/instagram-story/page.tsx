"use client";

import {
    Avatar,
    Box,
    Button,
    Flex,
    Group,
    Switch,
    Text
} from "@mantine/core";
import { IconArrowLeft, IconBrandInstagram } from "@tabler/icons-react";
import { useState } from "react";

export default function InstagramStoryPage() {

  // State toggle
  const [downloadEnabled, setDownloadEnabled] = useState(false);

  // Fungsi dummy upgrade
  const handleUpgrade = () => {
    console.log("Upgrade untuk upload");
  };

  return (
    <Box p="md">
      {/* Header */}
      <Group justify="space-between" mb="lg">
        <Button
          variant="subtle"
          size="sm"
          leftSection={<IconArrowLeft size={16} />}
          c="#9C276B"
          onClick={() => window.history.back()}
        >
          Kembali
        </Button>
        <Text fw={500} size="sm" c="dimmed">
          Gratisan
        </Text>
      </Group>

      {/* Banner Info */}
      <Box
        style={{
          backgroundColor: "#f8e9f0", // pink muda
          padding: "16px",
          borderRadius: "8px",
          border: "1px solid #f0d5e0",
          marginBottom: "24px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}
      >
        <Avatar size="lg" radius="md" color="#9C276B">
          <IconBrandInstagram size={24} color="white" />
        </Avatar>
        <div>
          <Text fw={600}>Ramaikan Story Instagram Kamu</Text>
          <Text size="sm" c="dimmed">
            Kini teman-teman instagram kamu bisa update story dengan template
            pernikahan kamu loh!
          </Text>
        </div>
      </Box>

      {/* Card Toggle Download Template */}
      <Box
        style={{
          backgroundColor: "white",
          padding: "24px",
          borderRadius: "12px",
          border: "1px solid #e0e0e0",
          marginBottom: "24px",
        }}
      >
        <Group justify="space-between" align="center">
          <div>
            <Text fw={500}>Tamukan bisa Download Template IG Story</Text>
            <Text size="sm" c="dimmed">
              Fitur undangan premium
            </Text>
          </div>
          <Switch
            checked={downloadEnabled}
            onChange={(e) => setDownloadEnabled(e.currentTarget.checked)}
            color="teal"
            size="md"
          />
        </Group>
      </Box>

      {/* Template Story Preview */}
      <Box
        style={{
          backgroundColor: "white",
          padding: "24px",
          borderRadius: "12px",
          border: "1px solid #e0e0e0",
        }}
      >
        <Text fw={600} mb="md">
          Template Story
        </Text>

        {/* Preview Story */}
        <Box
          style={{
            position: "relative",
            width: "100%",
            maxWidth: 360,
            margin: "0 auto",
            backgroundColor: "#fdf2f8", // pink very light
            borderRadius: "12px",
            padding: "24px",
            textAlign: "center",
            boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
          }}
        >
          {/* Placeholder Foto */}
          <Box
            style={{
              height: 300,
              backgroundColor: "#fde6ed", // pink lebih terang
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "24px",
            }}
          >
            <Text c="#9C276B" size="sm">
              Upload foto terbaikmu
            </Text>
          </Box>

          {/* Nama Pasangan */}
          <Text
            size="xl"
            fw={700}
            c="#9C276B"
            style={{
              fontFamily: "cursive",
              marginBottom: "8px",
            }}
          >
            Bagas & Nita
          </Text>

          {/* Tanggal */}
          <Text size="xs" c="dimmed" mb="8px">
            28 • 12 • 2025
          </Text>

          {/* Wish */}
          <Text size="xs" c="dimmed" mb="16px">
            Wish
          </Text>

          {/* Input Placeholder */}
          <Box
            style={{
              backgroundColor: "#9C276B",
              color: "white",
              borderRadius: "8px",
              padding: "12px 16px",
              fontSize: "14px",
              textAlign: "left",
              marginBottom: "12px",
            }}
          >
            |
          </Box>

          {/* Footer */}
          <Flex justify="space-between" align="center" mt="xs">
            <Text size="xs" c="dimmed">
              www.wevitation.com
            </Text>
            <Text size="xs" c="dimmed">
              @wevitation
            </Text>
          </Flex>
        </Box>

        {/* Tombol Upgrade */}
        {!downloadEnabled && (
          <Button
            fullWidth
            size="md"
            mt="md"
            style={{
              backgroundColor: "#f59e0b", // kuning
              color: "white",
              fontWeight: 500,
              fontSize: "14px",
              padding: "8px 24px",
            }}
            onClick={handleUpgrade}
          >
            ↑ Upgrade untuk Upload
          </Button>
        )}
      </Box>
    </Box>
  );
}
