"use client";

import {
    Box,
    Button,
    Group,
    Text,
    TextInput
} from "@mantine/core";
import { IconArrowLeft, IconCheck } from "@tabler/icons-react";
import { useState } from "react";

export default function StreamingPage() {

  // State dummy (tidak digunakan, hanya placeholder)
  const [streamingLink, setStreamingLink] = useState("");

  // Fungsi dummy save
  const handleSave = () => {
    console.log("Simpan link streaming:", streamingLink);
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

      {/* Card Form Streaming */}
      <Box
        style={{
          backgroundColor: "white",
          padding: "24px",
          borderRadius: "12px",
          border: "1px solid #e0e0e0",
        }}
      >
        <Text fw={600} mb="md">
          Link Streaming
        </Text>

        <TextInput
          placeholder="https://youtube.com/watch?1234"
          value={streamingLink}
          onChange={(e) => setStreamingLink(e.target.value)}
          mb="md"
        />

        <Button
          size="md"
          leftSection={<IconCheck size={16} />}
          style={{
            backgroundColor: "#9C276B",
            color: "white",
            fontWeight: 500,
            fontSize: "14px",
            padding: "8px 24px",
          }}
          onClick={handleSave}
        >
          Simpan
        </Button>
      </Box>
    </Box>
  );
}
