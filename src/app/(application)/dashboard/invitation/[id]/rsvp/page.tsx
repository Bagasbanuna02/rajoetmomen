"use client";

import {
  Box,
  Text,
  Button,
  Group,
  Switch,
  Divider,
  TextInput,
  Flex,
  Badge,
  NumberInput,
  Grid,
  Select,
} from "@mantine/core";
import { IconArrowLeft, IconCheck } from "@tabler/icons-react";
import { useState } from "react";

// Mock data tamu
const guests = [
  {
    id: "1",
    name: "Lukman & Keluarga",
    people: "-",
    status: "Belum Konfirmasi",
  },
];

export default function RsvpPage() {

  // State toggle
  const [rsvpEnabled, setRsvpEnabled] = useState(true);

  // State max orang
  const [maxPeople, setMaxPeople] = useState(2);

  // State pesan
  const [messageAttending, setMessageAttending] = useState(
    "Pesan konfirmasi jika tamu hadir"
  );
  const [messageNotAttending, setMessageNotAttending] = useState(
    "Pesan konfirmasi jika tamu tidak hadir"
  );

  // Fungsi dummy save
  const handleSave = () => {
    console.log({
      rsvpEnabled,
      maxPeople,
      messageAttending,
      messageNotAttending,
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

      {/* Card RSVP Settings */}
      <Box
        style={{
          backgroundColor: "white",
          padding: "24px",
          borderRadius: "12px",
          border: "1px solid #e0e0e0",
          marginBottom: "24px",
        }}
      >
        <Text fw={600} mb="lg">
          RSVP (Konfirmasi Kehadiran Tamu)
        </Text>

        <Divider my="sm" />

        {/* Toggle Fitur RSVP */}
        <Group justify="space-between" align="flex-start" mb="md">
          <div>
            <Text fw={500}>Fitur RSVP</Text>
            <Text size="xs" c="dimmed">
              Aktifkan fitur konfirmasi kehadiran tamu.
            </Text>
          </div>
          <Switch
            checked={rsvpEnabled}
            onChange={(e) => setRsvpEnabled(e.currentTarget.checked)}
            color="teal"
            size="md"
          />
        </Group>

        <Divider my="sm" />

        {/* Max Orang per Undangan */}
        <Group justify="space-between" align="center" mb="md">
          <Text fw={500}>Max Orang per Undangan</Text>
          <NumberInput
            value={maxPeople}
            onChange={(val) => {
              const num = typeof val === 'string' ? parseInt(val) : val;
              if (typeof num === 'number' && !isNaN(num)) {
                setMaxPeople(num);
              }
            }}
            min={1}
            max={10}
            w={100}
            styles={{
              input: {
                textAlign: "center",
                fontWeight: 500,
              },
            }}
          />
        </Group>

        {/* Pesan Konfirmasi */}
        <Grid gutter="md" mb="md">
          <Grid.Col span={{ base: 12, sm: 6 }}>
            <TextInput
              label="Pesan Konfirmasi Jika Tamu Hadir"
              placeholder="Pesan untuk konfirmasi kehadiran"
              value={messageAttending}
              onChange={(e) => setMessageAttending(e.target.value)}
              mb="sm"
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6 }}>
            <TextInput
              label="Pesan Konfirmasi Jika Tamu Tidak Hadir"
              placeholder="Pesan untuk konfirmasi ketidakhadiran"
              value={messageNotAttending}
              onChange={(e) => setMessageNotAttending(e.target.value)}
              mb="sm"
            />
          </Grid.Col>
        </Grid>

        {/* Tombol Simpan */}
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

      {/* Statistik & Estimasi */}
      <Grid gutter="xl" mb="xl">
        {/* Donut Chart Mock */}
        <Grid.Col span={{ base: 12, sm: 6 }}>
          <Box
            style={{
              backgroundColor: "white",
              padding: "24px",
              borderRadius: "12px",
              border: "1px solid #e0e0e0",
              textAlign: "center",
            }}
          >
            <Flex justify="center" align="center" gap="md" mb="md">
              <Box
                style={{
                  width: "100px",
                  height: "100px",
                  borderRadius: "50%",
                  border: "12px solid #6b7280",
                  position: "relative",
                }}
              >
                <Box
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    fontSize: "20px",
                    fontWeight: 600,
                  }}
                >
                  100.0%
                </Box>
              </Box>
            </Flex>

            <Group justify="center" gap="xs" mt="md">
              <Box
                style={{ display: "flex", alignItems: "center", gap: "4px" }}
              >
                <Box
                  style={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "50%",
                    backgroundColor: "#10b981", // green
                  }}
                />
                <Text size="xs">Hadir</Text>
              </Box>
              <Box
                style={{ display: "flex", alignItems: "center", gap: "4px" }}
              >
                <Box
                  style={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "50%",
                    backgroundColor: "#ef4444", // red
                  }}
                />
                <Text size="xs">Tidak Hadir</Text>
              </Box>
              <Box
                style={{ display: "flex", alignItems: "center", gap: "4px" }}
              >
                <Box
                  style={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "50%",
                    backgroundColor: "#6b7280", // gray
                  }}
                />
                <Text size="xs">Belum Konfirmasi</Text>
              </Box>
            </Group>
          </Box>
        </Grid.Col>

        {/* Estimasi Jumlah Orang */}
        <Grid.Col span={{ base: 12, sm: 6 }}>
          <Box
            style={{
              backgroundColor: "#9c745d", // brown
              padding: "24px",
              borderRadius: "12px",
              textAlign: "center",
              color: "white",
            }}
          >
            <Text size="xl" fw={700}>
              0
            </Text>
            <Text size="sm" opacity={0.8}>
              Estimasi Jumlah Orang
            </Text>
          </Box>
        </Grid.Col>
      </Grid>

      {/* List Tamu */}
      <Box
        style={{
          backgroundColor: "white",
          padding: "24px",
          borderRadius: "12px",
          border: "1px solid #e0e0e0",
        }}
      >
        <Flex justify="space-between" align="center" mb="md">
          <Text fw={600}>List Tamu</Text>
          <Select
            placeholder="Filter"
            data={["Semua", "Hadir", "Tidak Hadir", "Belum Konfirmasi"]}
            defaultValue="Semua"
            w={120}
          />
        </Flex>

        <Box
          style={{
            border: "1px dashed #ddd",
            borderRadius: "8px",
            overflow: "hidden",
          }}
        >
          <Flex
            justify="space-between"
            align="center"
            bg="#f8f9fa"
            px="md"
            py="xs"
            style={{
              fontSize: "12px",
              fontWeight: 500,
              color: "dimmed",
            }}
          >
            <Text>Nama</Text>
            <Text>Orang</Text>
            <Text>Status</Text>
          </Flex>

          {guests.map((guest) => (
            <Flex
              key={guest.id}
              justify="space-between"
              align="center"
              px="md"
              py="xs"
              style={{
                borderBottom: "1px solid #eee",
              }}
            >
              <Text>{guest.name}</Text>
              <Text>{guest.people}</Text>
              <Badge
                color={
                  guest.status === "Belum Konfirmasi"
                    ? "gray"
                    : guest.status === "Hadir"
                    ? "green"
                    : "red"
                }
                size="sm"
              >
                {guest.status}
              </Badge>
            </Flex>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
