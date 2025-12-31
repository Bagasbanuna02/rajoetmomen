"use client";

import {
  Avatar,
  Box,
  Button,
  Divider,
  Flex,
  Group,
  Modal,
  Text,
  TextInput,
  Textarea,
} from "@mantine/core";
import {
  IconArrowLeft,
  IconCheck,
  IconHeart,
  IconPlus,
  IconTrash,
  IconUpload,
} from "@tabler/icons-react";
import { useState } from "react";

// Mock data kisah cinta
const initialStories = [
  {
    id: "1",
    title: "Pertama kali bertemu",
    story:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce et tincidunt nunc, id auctor ligula. Proin rutrum porta pharetra. Duis ut velit lacus. Fusce laoreet arcu sit amet arcu vulputate, egestas molestie risus imperdiet. Quisque cursus a ipsum quis pellentesque. Maecenas molestie felis leo, at pulvinar purus pellentesque laoreet. Quisque non tellus quis augue consectetur aliquam tincidunt vel neque. Fusce faucibus nunc vitae ante egestas venenatis. Nulla facilisi. Aliquam et mattis risus. Etiam bibendum enim sed magna molestie dapibus. Fusce feugiat ex et sagittis consequat. Vivamus ac tincidunt erat, non pharetra elit. Mauris condimentum eu mi in ornare. Nunc eu libero enim. Duis iaculis ac dui vitae consequat.",
    photo: null, // bisa URL atau File
  },
];

export default function KisahCintaPage() {
  // State untuk modal
  const [modalOpened, setModalOpened] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // State form
  const [title, setTitle] = useState("");
  const [story, setStory] = useState("");

  // State daftar kisah
  const [stories, setStories] = useState(initialStories);

  // Fungsi tambah kisah
  const handleAddStory = () => {
    if (!title || !story) return;

    const newStory = {
      id: Date.now().toString(),
      title,
      story,
      photo: null,
    };

    setStories((prev) => [...prev, newStory]);
    setModalOpened(false);
    setTitle("");
    setStory("");
  };

  // Fungsi edit kisah
  const handleEditStory = () => {
    if (!title || !story || !editingId) return;

    setStories((prev) =>
      prev.map((item) =>
        item.id === editingId ? { ...item, title, story } : item
      )
    );

    setModalOpened(false);
    setEditMode(false);
    setEditingId(null);
    setTitle("");
    setStory("");
  };

  // Fungsi hapus kisah
  const handleDeleteStory = (id: string) => {
    setStories((prev) => prev.filter((item) => item.id !== id));
  };

  // Buka modal tambah
  const openAddModal = () => {
    setEditMode(false);
    setEditingId(null);
    setTitle("");
    setStory("");
    setModalOpened(true);
  };

  // Buka modal edit
  const openEditModal = (id: string) => {
    const story = stories.find((s) => s.id === id);
    if (!story) return;

    setEditMode(true);
    setEditingId(id);
    setTitle(story.title);
    setStory(story.story);
    setModalOpened(true);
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

      {/* Jika belum ada kisah, tampilkan tombol Tambah saja */}
      {stories.length === 0 ? (
        <Box
          style={{
            backgroundColor: "white",
            padding: "24px",
            borderRadius: "12px",
            border: "1px solid #e0e0e0",
            textAlign: "center",
          }}
        >
          <Button
            size="md"
            leftSection={<IconPlus size={16} />}
            style={{
              backgroundColor: "#9C276B",
              color: "white",
              fontWeight: 500,
              fontSize: "14px",
              padding: "8px 24px",
            }}
            onClick={openAddModal}
          >
            Tambah
          </Button>
        </Box>
      ) : (
        // Jika sudah ada kisah, tampilkan semua card
        <Box>
          {stories.map((item) => (
            <Box
              key={item.id}
              style={{
                backgroundColor: "white",
                padding: "24px",
                borderRadius: "12px",
                border: "1px solid #e0e0e0",
                marginBottom: "16px",
              }}
            >
              {/* Foto Placeholder */}
              <Flex align="center" gap="md" mb="md">
                <Avatar size="lg" radius="md" src={item.photo}>
                  <IconHeart size={24} color="#9C276B" />
                </Avatar>
                <Box>
                  <Text size="xs" c="dimmed">
                    (Foto Max 2MB)
                  </Text>
                  <Button
                    variant="light"
                    size="xs"
                    leftSection={<IconUpload size={14} />}
                    color="gray"
                    mt="xs"
                  >
                    Upload Gambar
                  </Button>
                </Box>
              </Flex>

              {/* Judul & Cerita */}
              <Text fw={600} mb="xs">
                {item.title}
              </Text>
              <Text size="sm" mb="md">
                {item.story}
              </Text>

              {/* Edit | Hapus */}
              <Group>
                <Button
                  variant="subtle"
                  size="xs"
                  color="pink"
                  onClick={() => openEditModal(item.id)}
                >
                  Edit
                </Button>
                <Text c="dimmed">|</Text>
                <Button
                  variant="subtle"
                  size="xs"
                  color="red"
                  leftSection={<IconTrash size={14} />}
                  onClick={() => handleDeleteStory(item.id)}
                >
                  Hapus
                </Button>
              </Group>
            </Box>
          ))}

          {/* Tombol Tambah di bawah */}
          <Button
            size="md"
            leftSection={<IconPlus size={16} />}
            style={{
              backgroundColor: "#9C276B",
              color: "white",
              fontWeight: 500,
              fontSize: "14px",
              padding: "8px 24px",
            }}
            onClick={openAddModal}
          >
            Tambah
          </Button>
        </Box>
      )}

      {/* Modal Tambah/Edit Kisah Cinta */}
      <Modal
        opened={modalOpened}
        onClose={() => setModalOpened(false)}
        title={editMode ? "Edit Kisah Cinta" : "Tambah Kisah Cinta"}
        centered
        size="lg"
      >
        <TextInput
          label="Judul *"
          placeholder="Pertemuan Pertama"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          mb="sm"
        />

        <Textarea
          label="Cerita"
          placeholder="Kisah ini berawal dari pertemuan pertama pada tahun 2020"
          value={story}
          onChange={(e) => setStory(e.target.value)}
          minRows={6}
          mb="sm"
        />

        <Divider my="md" />

        <Group justify="flex-end">
          <Button variant="light" onClick={() => setModalOpened(false)}>
            Close
          </Button>
          <Button
            leftSection={<IconCheck size={16} />}
            style={{
              backgroundColor: "#9C276B",
              color: "white",
            }}
            onClick={editMode ? handleEditStory : handleAddStory}
          >
            {editMode ? "Save" : "Save"}
          </Button>
        </Group>
      </Modal>
    </Box>
  );
}
