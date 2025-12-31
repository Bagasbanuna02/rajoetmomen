"use client";

import {
    Avatar,
    Badge,
    Box,
    Button,
    Card,
    Flex,
    Grid,
    Group,
    Image,
    Select,
    Text
} from "@mantine/core";
import {
    IconArrowLeft,
    IconDeviceMobile,
    IconLanguage,
} from "@tabler/icons-react";

// Mock data tema
const themes = [
  {
    id: "minang",
    name: "Minang",
    category: "Culture",
    image:
      "https://via.placeholder.com/200x400/8B4513/FFFFFF?text=Minang+Theme",
    isPremium: true,
    isActive: false,
  },
  {
    id: "visual-journey",
    name: "Visual Journey",
    category: "Visual",
    image:
      "https://via.placeholder.com/200x400/F5DEB3/000000?text=Visual+Journey",
    isPremium: true,
    isActive: false,
  },
  {
    id: "wonderland",
    name: "Wonderland",
    category: "Fantasy",
    image: "https://via.placeholder.com/200x400/9370DB/FFFFFF?text=Wonderland",
    isPremium: true,
    isActive: false,
  },
  {
    id: "colorfun",
    name: "Colorfun",
    category: "Modern",
    image: "https://via.placeholder.com/200x400/FF69B4/FFFFFF?text=Colorfun",
    isPremium: true,
    isActive: false,
  },
  {
    id: "sunset-love",
    name: "Sunset Love",
    category: "Romantic",
    image: "https://via.placeholder.com/200x400/FFA500/FFFFFF?text=Sunset+Love",
    isPremium: true,
    isActive: false,
  },
  {
    id: "black-romance",
    name: "Black Romance",
    category: "Elegant",
    image:
      "https://via.placeholder.com/200x400/000000/FFFFFF?text=Black+Romance",
    isPremium: true,
    isActive: false,
  },
  {
    id: "ajeng-teddy",
    name: "Ajeng & Teddy",
    category: "Custom",
    image:
      "https://via.placeholder.com/200x400/FFD700/000000?text=Ajeng+%26+Teddy",
    isPremium: true,
    isActive: true, // ini tema aktif
  },
  {
    id: "baby-celebrate",
    name: "Baby Celebrate",
    category: "Kids",
    image:
      "https://via.placeholder.com/200x400/87CEEB/000000?text=Baby+Celebrate",
    isPremium: true,
    isActive: false,
  },
];

export default function TemaPage() {
 
  // Fungsi dummy
  const handleActivate = (id: string) => {
    console.log("Aktifkan tema:", id);
  };

  const handlePreview = (id: string) => {
    console.log("Lihat demo tema:", id);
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
        <Group gap="xs">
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
        </Group>
      </Group>

      {/* Info Tema Aktif */}
      <Card
        shadow="sm"
        padding="lg"
        radius="md"
        withBorder
        mb="lg"
        style={{
          backgroundColor: "white",
        }}
      >
        <Flex align="center" gap="md">
          <Avatar size="lg" src={themes.find((t) => t.isActive)?.image}>
            <IconDeviceMobile size={24} />
          </Avatar>
          <div>
            <Text fw={600}>Tema Aktif</Text>
            <Text c="dimmed" size="sm">
              {themes.find((t) => t.isActive)?.name || "Wevitation Signature"}
            </Text>
          </div>
        </Flex>
      </Card>

      {/* Filter & Urutkan */}
      <Grid gutter="md" mb="lg">
        <Grid.Col span={{ base: 12, sm: 6 }}>
          <Select
            placeholder="Filter"
            data={[
              { value: "all", label: "Semua Tema" },
              { value: "premium", label: "Premium Saja" },
              { value: "free", label: "Gratis" },
            ]}
            defaultValue="all"
            mb="sm"
          />
        </Grid.Col>
        <Grid.Col span={{ base: 12, sm: 6 }}>
          <Select
            placeholder="Urutkan"
            data={[
              { value: "newest", label: "Terbaru" },
              { value: "oldest", label: "Terlama" },
              { value: "alphabet", label: "A-Z" },
            ]}
            defaultValue="newest"
            mb="sm"
          />
        </Grid.Col>
      </Grid>

      {/* Grid Tema */}
      <Grid gutter="xl">
        {themes.map((t) => (
          <Grid.Col
            key={t.id}
            span={{ base: 12, sm: 6, md: 3 }} // responsif: 1 col mobile, 2 col tablet, 4 col desktop
          >
            <Card
              shadow="sm"
              padding="lg"
              radius="md"
              withBorder
              style={{
                backgroundColor: "white",
                transition: "transform 0.2s ease",
                cursor: "pointer",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "scale(1.02)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            >
              {/* Preview HP */}
              <Box
                style={{
                  position: "relative",
                  marginBottom: "12px",
                  textAlign: "center",
                }}
              >
                <Image
                  src={t.image}
                  alt={t.name}
                  style={{
                    width: "100%",
                    borderRadius: "12px",
                    border: "2px solid #ddd",
                  }}
                />
                {t.isPremium && (
                  <Badge
                    color="yellow"
                    size="xs"
                    style={{
                      position: "absolute",
                      top: "8px",
                      right: "8px",
                      fontSize: "10px",
                      fontWeight: 600,
                    }}
                  >
                    Premium
                  </Badge>
                )}
              </Box>

              {/* Nama & Kategori */}
              <Text fw={600} size="sm" mb="xs">
                {t.name}
              </Text>
              <Text size="xs" c="dimmed" mb="sm">
                {t.category}
              </Text>

              {/* Tombol */}
              <Group gap="sm" mt="xs">
                <Button
                  fullWidth
                  size="xs"
                  style={{
                    backgroundColor: t.isActive ? "#1E1E2F" : "#9C276B",
                    color: "white",
                    fontWeight: 500,
                  }}
                  onClick={() => handleActivate(t.id)}
                >
                  {t.isActive ? "Aktif" : "Aktifkan"}
                </Button>
                <Button
                  fullWidth
                  size="xs"
                  variant="light"
                  color="gray"
                  onClick={() => handlePreview(t.id)}
                >
                  Lihat Demo
                </Button>
              </Group>
            </Card>
          </Grid.Col>
        ))}
      </Grid>
    </Box>
  );
}
