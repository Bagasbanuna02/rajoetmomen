"use client";

import {
  Box,
  Button,
  Divider,
  Flex,
  Grid,
  Group,
  Select,
  Text,
  TextInput,
  Textarea,
} from "@mantine/core";
import { DatePickerInput, TimeInput } from "@mantine/dates";
import { IconArrowLeft, IconCheck, IconTrash } from "@tabler/icons-react";

export default function AcaraPage() {
  // Mock data (bisa diganti dengan state/form)
  const initialEvent = {
    name: "Akad Nikah",
    venue: "Kediaman mempelai wanita",
    address: "Jl. Soekarno-Hatta, No.1",
    date: new Date(),
    startTime: "09:00",
    endTime: "10:30",
    timezone: "WIB",
    mapLink: "https://www.google.com/maps/place/Alun-Alun+Kota+Bandung/@-6",
  };

  // Fungsi dummy save
  const handleSave = () => {
    console.log("Simpan jadwal acara:", initialEvent);
  };

  // Fungsi kosongi waktu
  const handleClearTime = () => {
    console.log("Kosongi waktu");
    // Di sini bisa reset state waktu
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
        {/* <Group gap="xs">
          <Button
            variant="light"
            size="sm"
            leftSection={<IconDeviceMobile size={16} />}
            color="gray"
          >
            Preview
          </Button>
          <Button
            variant="filled"
            size="sm"
            leftSection={<IconLanguage size={16} />}
            style={{
              backgroundColor: "#9C276B",
              color: "white",
            }}
          >
            BN
          </Button>
        </Group> */}
      </Group>

      {/* Info Konfigurasi Hitung Mundur */}
      <Box
        style={{
          backgroundColor: "#f8f9fa",
          padding: "16px",
          borderRadius: "8px",
          border: "1px solid #e0e0e0",
          marginBottom: "24px",
        }}
      >
        <Text fw={600} mb="xs">
          Konfigurasi hitung mundur otomatis
        </Text>
        <Text size="sm" c="dimmed">
          Tanggal pada cover undangan & hitung mundur otomatis akan disesuaikan
          dengan jadwal acara pertama.
        </Text>
      </Box>

      {/* Form Jadwal Acara */}
      <Box
        style={{
          backgroundColor: "white",
          padding: "24px",
          borderRadius: "12px",
          border: "1px solid #e0e0e0",
        }}
      >
        <Text fw={600} mb="lg">
          Tambahkan Jadwal Acara
        </Text>

        <Grid gutter="md">
          <Grid.Col span={{ base: 12, sm: 6 }}>
            <TextInput
              label="Nama Acara *"
              placeholder="Akad Nikah"
              required
              mb="sm"
            />
          </Grid.Col>

          <Grid.Col span={{ base: 12, sm: 6 }}>
            <TextInput
              label="Nama Lokasi/Gedung/Venue *"
              placeholder="Kediaman mempelai wanita"
              required
              mb="sm"
            />
          </Grid.Col>

          <Grid.Col span={12}>
            <Textarea
              label="Alamat *"
              placeholder="Jl. Soekarno-Hatta, No.1"
              //   value={initialEvent.address}
              required
              minRows={3}
              mb="sm"
            />
          </Grid.Col>

          <Grid.Col span={{ base: 12, sm: 6 }}>
            <DatePickerInput
              label="Tanggal Acara *"
              placeholder="dd/mm/yyyy"
              //   value={initialEvent.date}
              required
              clearable
              mb="sm"
            />
          </Grid.Col>

          <Grid.Col span={{ base: 6, sm: 3 }}>
            <TimeInput
              label="Jam Mulai *"
              //   value={initialEvent.startTime}
              required
              mb="sm"
            />
          </Grid.Col>

          <Grid.Col span={{ base: 6, sm: 3 }}>
            <Group align="flex-end" h="100%">
              <TimeInput
                label="Jam Selesai"
                // value={initialEvent.endTime}
                mb="sm"
              />
              <Button
                variant="subtle"
                size="xs"
                color="red"
                leftSection={<IconTrash size={14} />}
                onClick={handleClearTime}
              >
                Kosongi
              </Button>
            </Group>
          </Grid.Col>

          <Grid.Col span={{ base: 12, sm: 6 }}>
            <Select
              label="Zona Waktu *"
              placeholder="Pilih zona waktu"
              data={["WIB", "WITA", "WIT"]}
              //   value={initialEvent.timezone}
              required
              mb="sm"
            />
          </Grid.Col>

          <Grid.Col span={12}>
            <TextInput
              label="Link Navigasi Map (Opsional)"
              placeholder="https://www.google.com/maps/place/Alun-Alun+Kota+Bandung/@-6"
              //   value={initialEvent.mapLink}
              mb="sm"
            />
          </Grid.Col>
        </Grid>

        {/* Tombol Simpan */}
        <Divider my="lg" />
        <Flex justify="flex-end" mt="lg">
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
        </Flex>
      </Box>
    </Box>
  );
}
