"use client";

import {
    Box,
    Button,
    Divider,
    Group,
    Switch,
    Text
} from "@mantine/core";
import { IconArrowLeft, IconCheck } from "@tabler/icons-react";
import { useState } from "react";

export default function UcapanPage() {
  // State untuk toggle
  const [featureEnabled, setFeatureEnabled] = useState(false);
  const [publicCanComment, setPublicCanComment] = useState(false);
  const [showResults, setShowResults] = useState(true);

  // Fungsi dummy save (bisa diganti dengan API call)
  const handleSave = () => {
    console.log({
      featureEnabled,
      publicCanComment,
      showResults,
    });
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

      {/* Card Settings */}
      <Box
        style={{
          backgroundColor: "white",
          padding: "24px",
          borderRadius: "12px",
          border: "1px solid #e0e0e0",
        }}
      >
        <Text fw={600} mb="lg">
          Fitur Ucapan & Doa
        </Text>

        <Divider my="sm" />

        {/* Toggle 1: Fitur Ucapan & Doa */}
        <Group justify="space-between" align="flex-start" mb="md">
          <div>
            <Text fw={500}>Fitur Ucapan & Doa</Text>
            <Text size="xs" c="dimmed">
              Aktifkan fitur ucapan dan doa untuk tamu undangan.
            </Text>
          </div>
          <Switch
            checked={featureEnabled}
            onChange={(e) => setFeatureEnabled(e.currentTarget.checked)}
            color="teal"
            size="md"
          />
        </Group>

        <Divider my="sm" />

        {/* Toggle 2: Publik bisa kirim ucapan */}
        <Group justify="space-between" align="flex-start" mb="md">
          <div>
            <Text fw={500}>Publik bisa kirim ucapan</Text>
            <Text size="xs" c="dimmed">
              Orang lain yang memiliki link undanganmu akan bisa berkomentar.
              Mohon dipertimbangkan, bisa saja orang tak diundang dapat
              berkomentar tidak baik.
            </Text>
          </div>
          <Switch
            checked={publicCanComment}
            onChange={(e) => setPublicCanComment(e.currentTarget.checked)}
            color="teal"
            size="md"
          />
        </Group>

        <Divider my="sm" />

        {/* Toggle 3: Tampilkan Hasil Ucapan */}
        <Group justify="space-between" align="flex-start" mb="md">
          <div>
            <Text fw={500}>Tampilkan Hasil Ucapan</Text>
            <Text size="xs" c="dimmed">
              Hasil Ucapan & Doa akan ditampilkan di undangan.
            </Text>
          </div>
          <Switch
            checked={showResults}
            onChange={(e) => setShowResults(e.currentTarget.checked)}
            color="teal"
            size="md"
          />
        </Group>

        {/* Tombol Simpan */}
        <Divider my="lg" />
        <Group justify="flex-end">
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
        </Group>
      </Box>
    </Box>
  );
}
