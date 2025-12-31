// app/guests/page.tsx

"use client";

import {
  ActionIcon,
  Alert,
  Box,
  Button,
  Card,
  Container,
  Divider,
  Flex,
  Group,
  Menu,
  rem,
  Text,
  TextInput,
} from "@mantine/core";
import {
  IconArrowLeft,
  IconBrandWhatsapp,
  IconCheck,
  IconDotsVertical,
  IconDownload,
  IconPlus,
  IconPrinter,
  IconSearch,
  IconShare,
  IconTrash,
  IconUpload,
  IconX,
} from "@tabler/icons-react";
import { useState } from "react";
import AddGuestModal from "./AddGuestModal";

export default function GuestsPage() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [guests, setGuests] = useState([
    {
      id: 1,
      name: "Lukman & Keluarga",
      title: "Saudara",
      group: "BIP",
      code: "26B2FBCRR",
      checkedIn: false,
      checkedOut: false,
    },
  ]);

  // Mock function for actions
  const handleCheckIn = (id: number) => {
    setGuests((prev) =>
      prev.map((g) => (g.id === id ? { ...g, checkedIn: true } : g))
    );
  };

  const handleCheckOut = (id: number) => {
    setGuests((prev) =>
      prev.map((g) => (g.id === id ? { ...g, checkedOut: true } : g))
    );
  };

  const handleEdit = (id: number) => {
    console.log("Edit guest:", id);
    // Open edit modal or navigate to edit form
  };

  const handleDelete = (id: number) => {
    setGuests((prev) => prev.filter((g) => g.id !== id));
  };

  return (
    <Container size="xl" py="xl">
      {/* Header */}
      <Group justify="space-between" mb="lg">
        <Button
          variant="subtle"
          leftSection={<IconArrowLeft size={16} />}
          onClick={() => window.history.back()}
          color="pink"
        >
          Kembali
        </Button>
        <Text c="dimmed" fz="sm">
          Gratisan
        </Text>
      </Group>

      {/* Privacy Alert */}
      <Alert
        icon={<IconCheck size="1rem" />}
        title="Keamanan Privasi Data"
        color="green"
        mb="lg"
      >
        Demi menjaga privasi, kami tidak menyimpan nomor telepon undangan!
      </Alert>

      {/* Action Buttons */}
      <Group mb="lg">
        <TextInput
          placeholder="Cari"
          leftSection={
            <IconSearch style={{ width: rem(16), height: rem(16) }} />
          }
          w={240}
        />
        <Button
          leftSection={<IconPlus size={16} />}
          onClick={() => setIsAddModalOpen(true)}
          bg="#9c156e"
        >
          Tambah Tamu
        </Button>
        <Button
          leftSection={<IconUpload size={16} />}
          variant="light"
          color="pink"
        >
          Import Data Tamu
        </Button>
        <Button
          leftSection={<IconPrinter size={16} />}
          variant="light"
          color="gray"
        >
          Cetak QR
        </Button>
        <Button
          leftSection={<IconDownload size={16} />}
          variant="light"
          color="green"
        >
          Export Data
        </Button>
      </Group>

      {/* Guest List */}
      {guests.map((guest) => (
        <Card
          key={guest.id}
          shadow="sm"
          padding="lg"
          radius="md"
          withBorder
          mb="md"
        >
          <Flex justify="space-between" align="flex-start">
            <Box>
              <Text fw={700}>{guest.name}</Text>
              <Text c="dimmed" fz="sm">
                Gelar: {guest.title}
              </Text>
              <Text c="dimmed" fz="sm">
                Group: {guest.group}
              </Text>
              <Text c="dimmed" fz="sm">
                Kode: {guest.code}
              </Text>
            </Box>
            <Group>
              {/* Share Button */}
              <ActionIcon variant="light" color="gray">
                <IconShare size={18} />
              </ActionIcon>
              {/* WhatsApp Button */}
              <ActionIcon variant="light" color="green">
                <IconBrandWhatsapp size={18} />
              </ActionIcon>
              {/* More Actions Menu */}
              <Menu position="bottom-end">
                <Menu.Target>
                  <ActionIcon variant="filled" color="pink">
                    <IconDotsVertical size={18} />
                  </ActionIcon>
                </Menu.Target>
                <Menu.Dropdown>
                  <Menu.Item
                    leftSection={<IconShare size={16} />}
                    onClick={() => console.log("Lihat Undangan")}
                  >
                    Lihat Undangan
                  </Menu.Item>
                  <Menu.Item
                    leftSection={<IconCheck size={16} />}
                    onClick={() => handleCheckIn(guest.id)}
                    disabled={guest.checkedIn}
                  >
                    Check-in
                  </Menu.Item>
                  <Menu.Item
                    leftSection={<IconX size={16} />}
                    onClick={() => handleCheckOut(guest.id)}
                    disabled={guest.checkedOut}
                  >
                    Check-out
                  </Menu.Item>
                  <Divider />
                  <Menu.Item
                    leftSection={<IconCheck size={16} />}
                    onClick={() => handleEdit(guest.id)}
                  >
                    Edit
                  </Menu.Item>
                  <Menu.Item
                    leftSection={<IconTrash size={16} />}
                    color="red"
                    onClick={() => handleDelete(guest.id)}
                  >
                    Hapus
                  </Menu.Item>
                </Menu.Dropdown>
              </Menu>
            </Group>
          </Flex>
        </Card>
      ))}

      {/* Footer */}
      <Divider my="lg" />
      <Flex justify="space-between" align="center" mt="lg">
        <Text c="dimmed" fz="sm">
          Made with ❤️ for your Moment | Powered by Wevitation
        </Text>
        <Text c="dimmed" fz="sm">
          Version: 1.2
        </Text>
      </Flex>

      {/* Modal Tambah Tamu */}
      <AddGuestModal
        opened={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />
    </Container>
  );
}
