// app/guests/SendInvitationModal.tsx

"use client";

import {
  Box,
  Button,
  Divider,
  Group,
  Modal,
  Text,
  TextInput,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { IconBrandWhatsapp } from "@tabler/icons-react";
import { useState } from "react";

interface SendInvitationModalProps {
  opened: boolean;
  onClose: () => void;
  // Optional: jika ingin pre-fill data dari tamu yang dipilih
  guestName?: string;
  groupName?: string;
}

export default function SendInvitationModal({
  opened,
  onClose,
  guestName = "",
  groupName = "",
}: SendInvitationModalProps) {
  const [formData, setFormData] = useState({
    name: guestName,
    group: groupName,
    event: "", // Pilih Acara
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

    // Simulasi pengiriman WhatsApp
    console.log("Sending invitation to:", formData);

    // Contoh URL WhatsApp (untuk produksi, gunakan API atau deep link)
    const message = encodeURIComponent(
      `Halo ${
        formData.name
      },\n\nAnda diundang ke acara kami!\n\nSilakan kunjungi: https://example.com/invitation/${
        formData.event || "default"
      }\n\nTerima kasih!`
    );
    const whatsappUrl = `https://wa.me/?text=${message}`;

    // Buka WhatsApp Web / Mobile
    window.open(whatsappUrl, "_blank");

    notifications.show({
      title: "Berhasil",
      message: `Pesan undangan telah dikirim ke ${formData.name} via WhatsApp!`,
      color: "green",
    });

    // Reset form dan tutup modal
    setFormData({
      name: "",
      group: "",
      event: "",
    });
    onClose();
  };

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title="Kirim Undangan Via WhatsApp"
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
            Nama Group
          </Text>
          <TextInput
            placeholder=""
            value={formData.group}
            onChange={(e) =>
              setFormData({ ...formData, group: e.currentTarget.value })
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
          <Button
            type="submit"
            leftSection={<IconBrandWhatsapp size={16} />}
            bg="#00bfa5"
          >
            Kirim
          </Button>
        </Group>
      </form>
    </Modal>
  );
}
