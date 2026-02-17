/* eslint-disable @typescript-eslint/no-unused-vars */
// components/InvitationContent.tsx
import { Stack, Title, Text, Image, Button, Group } from "@mantine/core";
import { IconCalendar, IconMapPin } from "@tabler/icons-react";

export default function InvitationContent({ slug }: { slug: string }) {
  console.log("SLUG", slug);
  // Mock data — ganti dengan fetch dari API nanti
  const eventData = {
    title: "Undangan Pernikahan",
    couple: "Bagas & Nita",
    date: "Sabtu, 24 Januari 2026",
    time: "Pukul 10.00 - Selesai",
    location: "Gedung Graha Krida, Jakarta Selatan",
    image: "/placeholder-couple.jpg", // Ganti dengan URL gambar asli
  };

  return (
    <Stack p="md" gap="xl">
      <Image
        src={eventData.image}
        alt="Couple"
        h={200}
        fit="cover"
        radius="md"
        fallbackSrc="/fallback-image.png"
      />

      <Stack ta="center" gap="xs">
        <Title order={2} size="h3" fw={700}>
          {eventData.couple}
        </Title>
        <Text c="dimmed">{eventData.title}</Text>
      </Stack>

      <Group justify="center" gap="xs">
        <IconCalendar size={18} />
        <Text>{eventData.date}</Text>
      </Group>

      <Group justify="center" gap="xs">
        <IconMapPin size={18} />
        <Text>{eventData.location}</Text>
      </Group>

      <Button
        fullWidth
        variant="filled"
        color="pink"
        onClick={() => {
          // Handle RSVP or open modal
          alert("RSVP clicked!");
        }}
      >
        Konfirmasi Kehadiran
      </Button>
    </Stack>
  );
}
