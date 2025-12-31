"use client";

import { Text } from "@mantine/core";

export default function SummaryPage() {
  return (
    <div>
      <Text size="xl" fw={700}>Ringkasan Dashboard</Text>
      <Text mt="sm" c="dimmed">Ini adalah halaman ringkasan statistik undangan Anda.</Text>
    </div>
  );
}