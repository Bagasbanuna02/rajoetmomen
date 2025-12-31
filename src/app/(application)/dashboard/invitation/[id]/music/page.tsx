"use client";

import {
    Box,
    Button,
    Card,
    Checkbox,
    Flex,
    Grid,
    Group,
    Pagination,
    ScrollArea,
    Select,
    Text,
    TextInput
} from "@mantine/core";
import {
    IconArrowLeft,
    IconBrandYoutube,
    IconSearch,
    IconX,
} from "@tabler/icons-react";
import { useState } from "react";

// Mock data musik
const musicList = [
  {
    id: 1,
    title: "Wedding Music Background",
    artist: "Asepirawan20",
    type: "Instrumental",
  },
  { id: 2, title: "Wedding", artist: "Alex_MakeMusic", type: "Instrumental" },
  { id: 3, title: "Wedding", artist: "Nesterouk", type: "Instrumental" },
  {
    id: 4,
    title: "Love Story Music (Romantic Piano Wedding Bright Background Intro)",
    artist: "BackgroundMusicForVideos",
    type: "Instrumental",
  },
  {
    id: 5,
    title: "Classical Royal British Music",
    artist: "HitsLab",
    type: "Instrumental",
  },
  { id: 6, title: "Love At First Shot", artist: "TadashiKeiji", type: "Other" },
  {
    id: 7,
    title: "Wahyuddin-123 cinta",
    artist: "DF_Wahyumusicproduction",
    type: "Other",
  },
  {
    id: 8,
    title: "Good Night - Lofi Cozy Chill Music",
    artist: "FASSounds",
    type: "Instrumental",
  },
  { id: 9, title: "Kita Masih Bersama", artist: "u_2qhlmug9ms", type: "Other" },
  {
    id: 10,
    title: "Forever Starts Today - A Wedding Song",
    artist: "Kaazoom",
    type: "Original",
  },
];

export default function MusikPage() {

  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    original: false,
    cover: false,
    instrumental: false,
    other: false,
  });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Fungsi dummy upload YouTube
  const handleUploadYouTube = () => {
    console.log("Sematkan musik dari YouTube");
  };

  // Fungsi toggle filter
  const toggleFilter = (key: keyof typeof filters) => {
    setFilters((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Filter musik berdasarkan search & checkbox
  const filteredMusic = musicList.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.artist.toLowerCase().includes(searchTerm.toLowerCase());

    if (
      !filters.original &&
      !filters.cover &&
      !filters.instrumental &&
      !filters.other
    ) {
      return matchesSearch; // jika semua filter off, tampilkan semua
    }

    const matchesType =
      (filters.original && item.type === "Original") ||
      (filters.cover && item.type === "Cover") ||
      (filters.instrumental && item.type === "Instrumental") ||
      (filters.other && item.type === "Other");

    return matchesSearch && matchesType;
  });

  // Paginasi
  const totalPages = Math.ceil(filteredMusic.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentMusic = filteredMusic.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  // Survey box state
  const [showSurvey, setShowSurvey] = useState(true);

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

      {/* Konten Utama */}
      <Grid gutter="xl">
        {/* Kolom Kiri: Info & Upload */}
        <Grid.Col span={{ base: 12, sm: 4 }}>
          <Card
            shadow="sm"
            padding="lg"
            radius="md"
            style={{
              backgroundColor: "#fff",
              border: "1px solid #e0e0e0",
              marginBottom: "16px",
            }}
          >
            <Text c="red" size="sm" ta="center" mb="xs">
              Kamu belum memilih musik
            </Text>
          </Card>

          <Card
            shadow="sm"
            padding="lg"
            radius="md"
            style={{
              backgroundColor: "#fdf2f8",
              border: "1px solid #fbcfe8",
            }}
          >
            <Text fw={600} mb="sm">
              Anda punya musik sendiri di YouTube?
            </Text>
            <Button
              leftSection={<IconBrandYoutube size={16} />}
              fullWidth
              size="md"
              style={{
                backgroundColor: "#ef4444",
                color: "white",
                fontWeight: 500,
              }}
              onClick={handleUploadYouTube}
            >
              Sematkan Musik Anda
            </Button>
          </Card>
        </Grid.Col>

        {/* Kolom Kanan: Daftar Musik */}
        <Grid.Col span={{ base: 12, sm: 8 }}>
          <Card
            shadow="sm"
            padding="lg"
            radius="md"
            style={{
              backgroundColor: "white",
              border: "1px solid #e0e0e0",
            }}
          >
            <Flex justify="space-between" align="center" mb="md">
              <Text fw={600}>Kumpulan Musik</Text>
              <Select
                placeholder="Urutkan"
                data={["Terbaru", "A-Z", "Z-A"]}
                defaultValue="Terbaru"
                w={120}
              />
            </Flex>

            {/* Pencarian & Filter */}
            <Group mb="md">
              <TextInput
                placeholder="Cari"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                leftSection={<IconSearch size={16} />}
                w="100%"
              />
              <Select
                placeholder="Judul"
                data={["Judul", "Artis", "Tipe"]}
                w={120}
              />
            </Group>

            <Text size="sm" c="dimmed" mb="xs">
              Filter
            </Text>
            <Group mb="md">
              {[
                { label: "Original", key: "original" },
                { label: "Cover", key: "cover" },
                { label: "Instrumental", key: "instrumental" },
                { label: "Other", key: "other" },
              ].map(({ label, key }) => (
                <Checkbox
                  key={key}
                  label={label}
                  checked={filters[key as keyof typeof filters]}
                  onChange={() => toggleFilter(key as keyof typeof filters)}
                />
              ))}
            </Group>

            {/* Daftar Musik */}
            <ScrollArea h={300} mb="md">
              {currentMusic.length > 0 ? (
                currentMusic.map((item) => (
                  <Box
                    key={item.id}
                    style={{
                      padding: "12px",
                      border: "1px solid #eee",
                      borderRadius: "8px",
                      marginBottom: "8px",
                      cursor: "pointer",
                      transition: "background-color 0.2s ease",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.backgroundColor = "#f8f9fa")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.backgroundColor = "white")
                    }
                  >
                    <Text fw={600} size="sm" c="#9C276B">
                      {item.title}
                    </Text>
                    <Text size="xs" c="dimmed">
                      {item.artist} · {item.type}
                    </Text>
                  </Box>
                ))
              ) : (
                <Text ta="center" c="dimmed" py="lg">
                  Tidak ada musik yang cocok.
                </Text>
              )}
            </ScrollArea>

            {/* Paginasi */}
            {totalPages > 1 && (
              <Pagination
                total={totalPages}
                value={currentPage}
                onChange={setCurrentPage}
                size="sm"
                siblings={1}
                boundaries={1}
                styles={{
                  control: {
                    "&[data-active]": {
                      backgroundColor: "#9C276B",
                      borderColor: "#9C276B",
                      color: "white",
                    },
                  },
                }}
              />
            )}
          </Card>
        </Grid.Col>
      </Grid>

      {/* Survey Box */}
      {showSurvey && (
        <Box
          mt="xl"
          style={{
            backgroundColor: "#fdf2f8",
            padding: "24px",
            borderRadius: "12px",
            border: "1px solid #fbcfe8",
            position: "relative",
          }}
        >
          <Button
            variant="subtle"
            size="xs"
            style={{
              position: "absolute",
              top: "8px",
              right: "8px",
              color: "#ef4444",
            }}
            onClick={() => setShowSurvey(false)}
          >
            <IconX size={16} />
          </Button>

          <Text fw={600} mb="xs">
            Survey Pengembangan Fitur Latar Musik (Backsound)
          </Text>
          <Text size="sm" c="dimmed" mb="md">
            Bantu kami dalam survey ini untuk meningkatkan fitur Musik Latar
            sesuai kebutuhan pengguna.
          </Text>
          <Button
            size="sm"
            style={{
              backgroundColor: "#9C276B",
              color: "white",
              fontWeight: 500,
            }}
          >
            Buka Survey
          </Button>
        </Box>
      )}
    </Box>
  );
}
