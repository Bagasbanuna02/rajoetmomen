"use client";

import {
    Box,
    Button,
    Divider,
    Flex,
    Grid,
    Group,
    Image,
    Modal,
    Text
} from "@mantine/core";
import {
    IconArrowLeft,
    IconCheck,
    IconPlus,
    IconTrash,
    IconZoom
} from "@tabler/icons-react";
import { useState } from "react";

// Mock data galeri
const initialGallery = [
  {
    id: "1",
    url: "https://via.placeholder.com/300x300/FF69B4/FFFFFF?text=SKIP+BOSQU!",
    ratio: "1:1",
    alt: "Contoh foto galeri",
  },
];

export default function GaleriPage() {
  const [opened, setOpened] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [cropRatio, setCropRatio] = useState<"1:1" | "3:4" | "9:16" | "Free">(
    "1:1"
  );
  const [gallery, setGallery] = useState(initialGallery);

  // Fungsi dummy upload
  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = URL.createObjectURL(e.target.files[0]);
      setSelectedImage(file);
      setOpened(true);
    }
  };

  // Simpan foto ke galeri
  const handleSaveCrop = () => {
    if (!selectedImage) return;

    const newPhoto = {
      id: Date.now().toString(),
      url: selectedImage,
      ratio: cropRatio,
      alt: `Foto galeri ${gallery.length + 1}`,
    };

    setGallery((prev) => [...prev, newPhoto]);
    setOpened(false);
    setSelectedImage(null);
    setCropRatio("1:1");
  };

  // Hapus foto
  const handleDelete = (id: string) => {
    setGallery((prev) => prev.filter((item) => item.id !== id));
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

      {/* Tombol Tambah Galeri */}
      <Box
        style={{
          backgroundColor: "white",
          padding: "24px",
          borderRadius: "12px",
          border: "1px solid #e0e0e0",
          textAlign: "center",
          marginBottom: "24px",
        }}
      >
        <label htmlFor="upload-galeri">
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
            onClick={() => setOpened(true)}
          >
            Tambah Galeri
          </Button>
          <input
            id="upload-galeri"
            type="file"
            accept="image/*"
            onChange={handleUpload}
            style={{ display: "none" }}
          />
        </label>
        <Text size="xs" c="red" mt="xs">
          (Foto Max 2MB)
        </Text>
      </Box>

      {/* Galeri Foto */}
      <Grid gutter="xl">
        {gallery.map((item) => (
          <Grid.Col key={item.id} span={{ base: 12, sm: 6, md: 4 }}>
            <Box
              style={{
                backgroundColor: "white",
                borderRadius: "12px",
                border: "1px solid #e0e0e0",
                overflow: "hidden",
                transition: "transform 0.2s ease",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "scale(1.02)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            >
              <Image
                src={item.url}
                alt={item.alt}
                height={200}
                fit="cover"
                style={{
                  width: "100%",
                  objectPosition: "center",
                }}
              />

              <Flex justify="space-around" align="center" p="xs" bg="#f8f9fa">
                <Button
                  variant="light"
                  size="xs"
                  leftSection={<IconZoom size={14} />}
                  color="gray"
                  onClick={() => window.open(item.url, "_blank")}
                >
                  Preview
                </Button>
                <Button
                  variant="light"
                  size="xs"
                  leftSection={<IconTrash size={14} />}
                  color="red"
                  onClick={() => handleDelete(item.id)}
                >
                  Hapus
                </Button>
              </Flex>
            </Box>
          </Grid.Col>
        ))}
      </Grid>

      {/* Modal Crop Foto */}
      <Modal
        opened={opened}
        onClose={() => setOpened(false)}
        title="Crop Foto"
        centered
        size="lg"
      >
        <Group mb="md">
          {(["1:1", "3:4", "9:16", "Free"] as const).map((ratio) => (
            <Button
              key={ratio}
              variant={cropRatio === ratio ? "filled" : "light"}
              size="xs"
              onClick={() => setCropRatio(ratio)}
              style={{
                backgroundColor:
                  cropRatio === ratio ? "#9C276B" : "transparent",
                color: cropRatio === ratio ? "white" : "dimmed",
                fontWeight: 500,
              }}
            >
              {ratio}
            </Button>
          ))}
        </Group>

        <Box
          style={{
            position: "relative",
            width: "100%",
            height: "300px",
            backgroundColor: "#f0f0f0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "2px dashed #ccc",
            borderRadius: "8px",
          }}
        >
          {selectedImage ? (
            <Image
              src={selectedImage}
              alt="Preview crop"
              height={250}
              fit="contain"
            />
          ) : (
            <Text c="dimmed">No file chosen</Text>
          )}
        </Box>

        <Divider my="md" />

        <Group justify="flex-end">
          <Button variant="light" onClick={() => setOpened(false)}>
            Close
          </Button>
          <Button
            leftSection={<IconCheck size={16} />}
            style={{
              backgroundColor: "#9C276B",
              color: "white",
            }}
            onClick={handleSaveCrop}
          >
            Simpan
          </Button>
        </Group>
      </Modal>
    </Box>
  );
}
