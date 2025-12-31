"use client";

import {
    Box,
    Button,
    Divider,
    Group,
    Modal,
    Text,
    TextInput,
    Textarea
} from "@mantine/core";
import {
    IconArrowLeft,
    IconCheck,
    IconQuote,
    IconTrash,
} from "@tabler/icons-react";
import { useState } from "react";

// Mock data koleksi quote
const quoteCollection = [
  {
    id: "1",
    arabic: "وَمِنْ كُلِّ شَيْءٍ خَلَقْنَا زَوْجَيْنِ لَعَلَّكُمْ تَذَكَّرُونَ",
    translation:
      "Dan segala sesuatu Kami ciptakan berpasang-pasangan supaya kamu mengingat kebesaran Allah.",
    reference: "Adz Dzariyat: 49",
  },
  {
    id: "2",
    arabic:
      "وَإِذْكُرُوا إِذْ نَادَى رَبُّكُمْ لَئِنْ شَكَرْتُمْ لَأَزِيدَنَّكُمْ وَلَئِنْ كَفَرْتُمْ إِنَّ عَذَابِي لَشَدِيدٌ",
    translation:
      'Dan (ingatlah kisah) Zakaria, ketika dia berdoa kepada Tuhannya, "Ya Tuhanku, janganlah Engkau biarkan aku hidup seorang diri (tanpa keturunan) dan Engkaulah ahli waris yang terbaik."',
    reference: "Al Anbiya: 89",
  },
  {
    id: "3",
    arabic:
      "وَأَفْضَلُهُمْ رَجُلًا رَبَّنَا مِنْ ذُكْرٍ أَرْوَاحِنَا قُرَّةُ أَعْيُنِنَا وَأَحْبَابُنَا لِلْمُتَّقِينَ إِيمَانًا",
    translation:
      'Dan orang-orang yang berkata, "Ya Tuhan kami, anugerahkanlah kepada kami pasangan kami dan keturunan kami sebagai penyenang hati (kami), dan jadikanlah kami pemimpin bagi orang-orang yang bertakwa."',
    reference: "Al Furqan: 74",
  },
  {
    id: "4",
    arabic:
      "يَا أَيُّهَا النَّاسُ إِنَّا خَلَقْنَاكُمْ مِنْ ذَكَرٍ وَأُنْثَى وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا إِنَّ أَكْرَمَكُمْ عِنْدَ اللَّهِ أَتْقَاكُمْ إِنَّ اللَّهَ عَلِيمٌ خَبِيرٌ",
    translation:
      "Wahai manusia! Sungguh, Kami telah menciptakan kamu dari seorang laki-laki dan seorang perempuan, kemudian Kami jadikan kamu berbangsa-bangsa dan bersuku-suku agar kamu saling mengenal. Sesungguhnya yang paling mulia di antara kamu di sisi Allah ialah orang yang paling bertakwa. Sungguh, Allah Maha Mengetahui, Mahateliti.",
    reference: "Al Hujurat: 13",
  },
];

export default function QuotePage() {
  // State form
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");

  // State modal
  const [modalOpened, setModalOpened] = useState(false);

  // Fungsi dummy save
  const handleSave = () => {
    console.log("Simpan quote:", { quote, author });
  };

  // Fungsi hapus
  const handleDelete = () => {
    setQuote("");
    setAuthor("");
  };

  // Fungsi pilih quote dari koleksi
  const selectQuote = (text: string, authorText: string) => {
    setQuote(text);
    setAuthor(authorText);
    setModalOpened(false);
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

      {/* Card Form Quote */}
      <Box
        style={{
          backgroundColor: "white",
          padding: "24px",
          borderRadius: "12px",
          border: "1px solid #e0e0e0",
        }}
      >
        <Textarea
          placeholder="Tulis Quote"
          value={quote}
          onChange={(e) => setQuote(e.target.value)}
          minRows={6}
          mb="sm"
        />

        <TextInput
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          mb="sm"
        />

        {/* Button Lihat Koleksi Quote */}
        <Button
          variant="light"
          fullWidth
          size="xs"
          leftSection={<IconQuote size={14} />}
          color="pink"
          mb="md"
          onClick={() => setModalOpened(true)}
        >
          Lihat Koleksi Quote
        </Button>

        {/* Tombol Hapus & Simpan */}
        <Group justify="flex-end">
          <Button
            variant="light"
            size="md"
            leftSection={<IconTrash size={16} />}
            color="red"
            onClick={handleDelete}
          >
            Hapus
          </Button>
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
        </Group>
      </Box>

      {/* Modal Koleksi Quote */}
      <Modal
        opened={modalOpened}
        onClose={() => setModalOpened(false)}
        title="Koleksi Quote"
        centered
        size="lg"
      >
        {quoteCollection.map((item) => (
          <Box
            key={item.id}
            style={{
              padding: "16px",
              border: "1px solid #eee",
              borderRadius: "8px",
              marginBottom: "16px",
              backgroundColor: "#fdf2f8", // pink very light
            }}
          >
            <Text size="sm" c="dimmed" mb="xs" style={{ fontFamily: "serif" }}>
              {item.arabic}
            </Text>
            <Text size="sm" mb="xs">
              {item.translation}
            </Text>
            <Text size="xs" c="dimmed" mb="xs">
              {item.reference}
            </Text>
            <Button
              fullWidth
              size="xs"
              variant="light"
              color="pink"
              onClick={() => selectQuote(item.translation, item.reference)}
            >
              Gunakan quote ini
            </Button>
          </Box>
        ))}

        <Divider my="md" />
        <Group justify="flex-end">
          <Button variant="light" onClick={() => setModalOpened(false)}>
            Close
          </Button>
        </Group>
      </Modal>
    </Box>
  );
}
