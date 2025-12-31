/* eslint-disable @typescript-eslint/no-explicit-any */
// app/guests/AddGuestModal.tsx

"use client";

import {
    Box,
    Button,
    Divider,
    Group,
    Modal,
    Switch,
    Text,
    TextInput,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { IconBrandWhatsapp } from "@tabler/icons-react";
import { useState } from "react";

interface AddGuestModalProps {
  opened: boolean;
  onClose: () => void;
}

export default function AddGuestModal({ opened, onClose }: AddGuestModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    title: "",
    useTitle: true,
    groupName: "",
    event: "", // Pilih Acara (jika diperlukan)
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      notifications.show({
        title: "Error",
        message: "Nama Tamu Undangan wajib diisi.",
        color: "red",
      });
      return;
    }

    // Simulate save
    console.log("Saving guest:", formData);

    notifications.show({
      title: "Berhasil",
      message: "Tamu berhasil ditambahkan!",
      color: "green",
    });

    // Reset form and close
    setFormData({
      name: "",
      title: "",
      useTitle: true,
      groupName: "",
      event: "",
    });
    onClose();
  };

  const handleSendAndSave = () => {
    handleSubmit(new Event("submit") as any); // Trigger submit logic
    // Here you can add logic to send via WhatsApp
    console.log("Sending via WhatsApp...");
    notifications.show({
      title: "WhatsApp",
      message: "Pesan undangan telah dikirim via WhatsApp!",
      color: "green",
    });
  };

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title="Tambah Tamu"
      centered
      size="lg"
      overlayProps={{
        backgroundOpacity: 0.55,
        blur: 3,
      }}
    >
      <form onSubmit={handleSubmit}>
        <Box mb="md">
          <Text fw={600} mb="xs">
            Nama Tamu Undangan *
          </Text>
          <Text c="dimmed" fz="sm" mb="xs">
            Nama ini akan muncul di undangan tamu.
          </Text>
          <TextInput
            placeholder="Contoh: Keysha Ananta"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.currentTarget.value })
            }
            required
          />
        </Box>

        <Box mb="md">
          <Text fw={600} mb="xs">
            Gunakan Gelar *
          </Text>
          <Text c="dimmed" fz="sm" mb="xs">
            Gelar ini akan muncul di undangan tamu.
          </Text>
          <Group>
            <Switch
              checked={formData.useTitle}
              onChange={(e) =>
                setFormData({ ...formData, useTitle: e.currentTarget.checked })
              }
              label="Yes"
              size="md"
            />
            <TextInput
              placeholder="Saudara"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.currentTarget.value })
              }
              disabled={!formData.useTitle}
              style={{ flex: 1 }}
            />
          </Group>
          <Text c="dimmed" fz="xs" mt="xs">
            Contoh: Dr., Prof., Bang, Kak.
          </Text>
        </Box>

        <Box mb="md">
          <Text fw={600} mb="xs">
            Nama Group
          </Text>
          <TextInput
            placeholder=""
            value={formData.groupName}
            onChange={(e) =>
              setFormData({ ...formData, groupName: e.currentTarget.value })
            }
          />
        </Box>

        <Box mb="md">
          <Text fw={600} mb="xs">
            Pilih Acara
          </Text>
          <Text c="dimmed" fz="sm" mb="xs">
            Untuk mengatur format pesan WhatsApp, buka menu{" "}
            <Text component="span" c="pink" fw={500}>
              Setting
            </Text>
          </Text>
          {/* Placeholder for event selection */}
          <TextInput placeholder="Pilih acara..." disabled />
        </Box>

        <Divider my="lg" />

        <Group justify="end">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button type="submit" bg="#9c156e">
            Simpan
          </Button>
          <Button
            leftSection={<IconBrandWhatsapp size={16} />}
            bg="#00bfa5"
            onClick={handleSendAndSave}
          >
            Simpan & Kirim
          </Button>
        </Group>
      </form>
    </Modal>
  );
}
