/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import {
  Avatar,
  Box,
  Button,
  Flex,
  Grid,
  Group,
  Text,
  TextInput,
} from "@mantine/core";
import {
  IconArrowLeft,
  IconCheck,
  IconTrash,
  IconUpload,
} from "@tabler/icons-react";

// Mock data
const initialData = {
  mempelai1: {
    name: "Leo Wijaya, S.T.",
    subtitle: "Putra Bpk. H. Syamsudin & Hj. Sutini",
    instagram: "https://instagram.com/wevitation",
    facebook: "https://facebook.com/wevitation",
    x: "https://x.com/wevitation",
    youtube: "https://youtube.com/wevitation",
    photo: null, // bisa URL atau File
  },
  mempelai2: {
    name: "Tiara Sukma, S.E.",
    subtitle: "Putri Bpk. H. Syamsudin & Hj. Sutini",
    instagram: "https://instagram.com/wevitation",
    facebook: "https://facebook.com/wevitation",
    x: "https://x.com/wevitation",
    youtube: "https://youtube.com/wevitation",
    photo: null,
  },
};

export default function MempelaiFormPage() {
  // Fungsi dummy upload/delete
  const handleUpload = (mempelai: "1" | "2") => {
    console.log(`Upload foto mempelai ${mempelai}`);
  };

  const handleDelete = (mempelai: "1" | "2") => {
    console.log(`Hapus foto mempelai ${mempelai}`);
  };

  const handleSubmit = () => {
    console.log("Form disimpan");
    // Tambahkan logika API call di sini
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

      {/* Form Mempelai */}
      <Grid gutter="xl">
        {/* Kolom Mempelai 1 */}
        <Grid.Col span={{ base: 12, sm: 6 }}>
          <Box
            style={{
              backgroundColor: "white",
              padding: "24px",
              borderRadius: "12px",
              border: "1px solid #e0e0e0",
            }}
          >
            <Text fw={600} mb="sm">
              Nama Mempelai 1 *
            </Text>

            {/* Foto */}
            <Flex align="center" gap="md" mb="md">
              <Avatar size="lg" radius="md" src={null}>
                👤
              </Avatar>
              <Box>
                <Text size="xs" c="dimmed">
                  (Max 2MB)
                </Text>
                <Group mt="xs">
                  <Button
                    variant="light"
                    size="xs"
                    leftSection={<IconUpload size={14} />}
                    color="gray"
                    onClick={() => handleUpload("1")}
                  >
                    Upload
                  </Button>
                  <Button
                    variant="filled"
                    size="xs"
                    leftSection={<IconTrash size={14} />}
                    color="red"
                    onClick={() => handleDelete("1")}
                  >
                    Delete
                  </Button>
                </Group>
              </Box>
            </Flex>

            {/* Form Fields */}
            <TextInput
              label="Nama Lengkap"
              placeholder="Leo Wijaya, S.T."
              mb="sm"
              required
            />

            <TextInput
              label="Subtitle *"
              placeholder="Putra Bpk. H. Syamsudin & Hj. Sutini"
              mb="sm"
              required
            />

            <TextInput
              label="Link Instagram (Opsional)"
              placeholder="https://instagram.com/wevitation"
              mb="sm"
            />

            <TextInput
              label="Link Facebook (Opsional)"
              placeholder="https://facebook.com/wevitation"
              mb="sm"
            />

            <TextInput
              label="Link X (Opsional)"
              placeholder="https://x.com/wevitation"
              mb="sm"
            />

            <TextInput
              label="Link Youtube (Opsional)"
              placeholder="https://youtube.com/wevitation"
              mb="sm"
            />
          </Box>
        </Grid.Col>

        {/* Kolom Mempelai 2 */}
        <Grid.Col span={{ base: 12, sm: 6 }}>
          <Box
            style={{
              backgroundColor: "white",
              padding: "24px",
              borderRadius: "12px",
              border: "1px solid #e0e0e0",
            }}
          >
            <Text fw={600} mb="sm">
              Nama Mempelai 2 *
            </Text>

            {/* Foto */}
            <Flex align="center" gap="md" mb="md">
              <Avatar size="lg" radius="md" src={null}>
                👤
              </Avatar>
              <Box>
                <Text size="xs" c="dimmed">
                  (Max 2MB)
                </Text>
                <Group mt="xs">
                  <Button
                    variant="light"
                    size="xs"
                    leftSection={<IconUpload size={14} />}
                    color="gray"
                    onClick={() => handleUpload("2")}
                  >
                    Upload
                  </Button>
                  <Button
                    variant="filled"
                    size="xs"
                    leftSection={<IconTrash size={14} />}
                    color="red"
                    onClick={() => handleDelete("2")}
                  >
                    Delete
                  </Button>
                </Group>
              </Box>
            </Flex>

            {/* Form Fields */}
            <TextInput
              label="Nama Lengkap"
              placeholder="Tiara Sukma, S.E."
              mb="sm"
              required
            />

            <TextInput
              label="Subtitle *"
              placeholder="Putri Bpk. H. Syamsudin & Hj. Sutini"
              mb="sm"
              required
            />

            <TextInput
              label="Link Instagram (Opsional)"
              placeholder="https://instagram.com/wevitation"
              mb="sm"
            />

            <TextInput
              label="Link Facebook (Opsional)"
              placeholder="https://facebook.com/wevitation"
              mb="sm"
            />

            <TextInput
              label="Link X (Opsional)"
              placeholder="https://x.com/wevitation"
              mb="sm"
            />

            <TextInput
              label="Link Youtube (Opsional)"
              placeholder="https://youtube.com/wevitation"
              mb="sm"
            />
          </Box>
        </Grid.Col>
      </Grid>

      {/* Tombol Simpan */}
      <Box mt="xl" ta="center">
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
          onClick={handleSubmit}
        >
          Simpan
        </Button>
      </Box>
    </Box>
  );
}
