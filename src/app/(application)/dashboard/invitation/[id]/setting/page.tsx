/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import {
    Box,
    Button,
    Divider,
    Flex,
    Grid,
    Group,
    NumberInput,
    Select,
    Switch,
    Text,
    Textarea,
    TextInput
} from "@mantine/core";
import { IconArrowLeft, IconCheck, IconUpload } from "@tabler/icons-react";
import { useState } from "react";

export default function SettingPage() {

  // State dummy (hanya placeholder)
  const [title, setTitle] = useState("Bagas & Nita");
  const [labelType, setLabelType] = useState("Undangan Pernikahan");
  const [language, setLanguage] = useState("Bahasa Indonesia");
  const [link, setLink] = useState("https://wevitation.com/nita-bagas");
  const [fontHeading, setFontHeading] = useState("");
  const [fontContent, setFontContent] = useState("");
  const [heading1, setHeading1] = useState(32);
  const [heading2, setHeading2] = useState(28);
  const [content, setContent] = useState(14);
  const [caption, setCaption] = useState(12);

  // Teks undangan
  const [openingText, setOpeningText] = useState(
    "Kami mohon do'a & restunya atas pernikahan kami"
  );
  const [eventText, setEventText] = useState(
    "Kami bermaksud untuk mengundang saudara/(i) dalam acara pernikahan kami pada:"
  );
  const [closingText, setClosingText] = useState(
    "Atas kehadiran saudara/(i) & Do'a restunya, kami ucapkan terimakasih"
  );
  const [giftText, setGiftText] = useState(
    "Doa restu anda merupakan karunia yang sangat berarti bagi kedua mempelai. Namun jika memberi adalah ungkapan tanda kasih anda, anda dapat menggunakan fitur berikut"
  );
  const [addressGiftText, setAddressGiftText] = useState(
    "Anda juga dapat mengirimkan melalui alamat berikut"
  );
  const [listGiftText, setListGiftText] = useState(
    "Kami telah menyiapkan daftar hadiah sebagai referensi bagi yang ingin berbagi kebahagiaan. Kehadiran Anda adalah hadiah terindah bagi kami"
  );

  // Gambar cover
  const [cover1File, setCover1File] = useState<File | null>(null);
  const [cover2File, setCover2File] = useState<File | null>(null);

  // Format WhatsApp
  const [whatsappFormat, setWhatsappFormat] =
    useState(`Kepada {{gelar}} {{guest_name}},
Kami mengundang saudara/(i) untuk menghadiri acara pernikahan kami
*{{bride1_name}} & {{bride2_name}}*

Pesan ini merupakan undangan resmi dari kami. Silahkan kunjungi link berikut untuk membuka undangan anda:
{{guest_link}}

Atas kehadiran & doa restu dari saudara, kami ucapkan terimakasih.`);

  // Lain-lain
  const [autoScroll, setAutoScroll] = useState(false);
  const [healthProtocol, setHealthProtocol] = useState(false);
  const [additionalInfo, setAdditionalInfo] = useState("");
  const [hormatKami, setHormatKami] = useState("Bagas & Nita");
  const [turutMengundang, setTurutMengundang] = useState("");

  // Fungsi dummy save
  const handleSave = () => {
    console.log({
      title,
      labelType,
      language,
      link,
      fontHeading,
      fontContent,
      heading1,
      heading2,
      content,
      caption,
      openingText,
      eventText,
      closingText,
      giftText,
      addressGiftText,
      listGiftText,
      cover1File,
      cover2File,
      whatsappFormat,
      autoScroll,
      healthProtocol,
      additionalInfo,
      hormatKami,
      turutMengundang,
    });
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

      {/* Judul & Bahasa */}
      <Box
        style={{
          backgroundColor: "white",
          padding: "24px",
          borderRadius: "12px",
          border: "1px solid #e0e0e0",
          marginBottom: "24px",
        }}
      >
        <Text fw={600} mb="md">
          Judul & Bahasa
        </Text>
        <Grid gutter="md">
          <Grid.Col span={{ base: 12, sm: 4 }}>
            <TextInput
              label="Judul Undangan"
              placeholder="Bagas & Nita"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              mb="sm"
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 4 }}>
            <TextInput
              label="Label Jenis Undangan"
              placeholder="Undangan Pernikahan"
              value={labelType}
              onChange={(e) => setLabelType(e.target.value)}
              mb="sm"
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 4 }}>
            <Select
              label="Bahasa"
              placeholder="Pilih bahasa"
              data={["Bahasa Indonesia", "English"]}
              value={language}
              onChange={(value) => setLanguage(value ?? "")}
              mb="sm"
            />
          </Grid.Col>
        </Grid>
      </Box>

      {/* Link Undangan */}
      <Box
        style={{
          backgroundColor: "white",
          padding: "24px",
          borderRadius: "12px",
          border: "1px solid #e0e0e0",
          marginBottom: "24px",
        }}
      >
        <Text fw={600} mb="md">
          Link Undangan
        </Text>
        <Text size="xs" c="red" mb="xs">
          (Hanya bisa diganti 1x. Pastikan sudah benar!)
        </Text>
        <Group>
          <TextInput
            placeholder="https://wevitation.com/nita-bagas"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            w="100%"
            mb="sm"
          />
          <Button
            size="md"
            style={{
              backgroundColor: "#9C276B",
              color: "white",
            }}
          >
            Ganti Link
          </Button>
        </Group>
      </Box>

      {/* Font & Ukuran Font */}
      <Box
        style={{
          backgroundColor: "white",
          padding: "24px",
          borderRadius: "12px",
          border: "1px solid #e0e0e0",
          marginBottom: "24px",
        }}
      >
        <Text fw={600} mb="md">
          Font
        </Text>
        <Grid gutter="md">
          <Grid.Col span={{ base: 12, sm: 6 }}>
            <Select
              label="Font Heading"
              placeholder="Pilih Font Heading"
              data={["Default", "Playfair Display", "Montserrat", "Poppins"]}
              value={fontHeading}
              onChange={(value) => setFontHeading(value ?? "")}
              mb="sm"
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6 }}>
            <Select
              label="Font Content"
              placeholder="Pilih Font Content"
              data={["Default", "Open Sans", "Roboto", "Lato"]}
              value={fontContent}
              onChange={(value) => setFontContent(value ?? "")}
              mb="sm"
            />
          </Grid.Col>
        </Grid>

        <Text fw={600} mt="lg" mb="md">
          Ukuran Font
        </Text>
        <Grid gutter="md">
          <Grid.Col span={{ base: 6, sm: 3 }}>
            <NumberInput
              label="Heading 1"
              value={heading1}
              onChange={(val) => setHeading1(typeof val === 'number' ? val : 12)}
              min={12}
              max={72}
              mb="sm"
            />
          </Grid.Col>
          <Grid.Col span={{ base: 6, sm: 3 }}>
            <NumberInput
              label="Heading 2"
              value={heading2}
              onChange={(val) => setHeading2(typeof val === 'number' ? val : 12)}
              min={12}
              max={72}
              mb="sm"
            />
          </Grid.Col>
          <Grid.Col span={{ base: 6, sm: 3 }}>
            <NumberInput
              label="Content"
              value={content}
              onChange={(val) => setContent(typeof val === 'number' ? val : 12)}
              min={10}
              max={36}
              mb="sm"
            />
          </Grid.Col>
          <Grid.Col span={{ base: 6, sm: 3 }}>
            <NumberInput
              label="Caption"
              value={caption}
              onChange={(val) => setCaption(typeof val === 'number' ? val : 10)}
              min={8}
              max={24}
              mb="sm"
            />
          </Grid.Col>
        </Grid>
      </Box>

      {/* Teks Undangan */}
      <Box
        style={{
          backgroundColor: "white",
          padding: "24px",
          borderRadius: "12px",
          border: "1px solid #e0e0e0",
          marginBottom: "24px",
        }}
      >
        <Text fw={600} mb="md">
          Teks Undangan
        </Text>
        <Grid gutter="md">
          <Grid.Col span={{ base: 12, sm: 4 }}>
            <Textarea
              label="Teks Pembuka"
              placeholder="Kami mohon do'a & restunya atas pernikahan kami"
              value={openingText}
              onChange={(e) => setOpeningText(e.target.value)}
              minRows={4}
              mb="sm"
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 4 }}>
            <Textarea
              label="Teks Acara"
              placeholder="Kami bermaksud untuk mengundang saudara/(i) dalam acara pernikahan kami pada:"
              value={eventText}
              onChange={(e) => setEventText(e.target.value)}
              minRows={4}
              mb="sm"
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 4 }}>
            <Textarea
              label="Teks Penutup"
              placeholder="Atas kehadiran saudara/(i) & Do'a restunya, kami ucapkan terimakasih"
              value={closingText}
              onChange={(e) => setClosingText(e.target.value)}
              minRows={4}
              mb="sm"
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 4 }}>
            <Textarea
              label="Teks Bagian Kirim Kado"
              placeholder="Doa restu anda merupakan karunia yang sangat berarti bagi kedua mempelai..."
              value={giftText}
              onChange={(e) => setGiftText(e.target.value)}
              minRows={4}
              mb="sm"
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 4 }}>
            <Textarea
              label="Teks Bagian Alamat Kirim Kado"
              placeholder="Anda juga dapat mengirimkan melalui alamat berikut"
              value={addressGiftText}
              onChange={(e) => setAddressGiftText(e.target.value)}
              minRows={4}
              mb="sm"
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 4 }}>
            <Textarea
              label="Teks Daftar Kado"
              placeholder="Kami telah menyiapkan daftar hadiah sebagai referensi bagi yang ingin berbagi kebahagiaan..."
              value={listGiftText}
              onChange={(e) => setListGiftText(e.target.value)}
              minRows={4}
              mb="sm"
            />
          </Grid.Col>
        </Grid>
      </Box>

      {/* Gambar Cover */}
      <Box
        style={{
          backgroundColor: "white",
          padding: "24px",
          borderRadius: "12px",
          border: "1px solid #e0e0e0",
          marginBottom: "24px",
        }}
      >
        <Text fw={600} mb="md">
          Gambar Cover
        </Text>
        <Grid gutter="xl">
          <Grid.Col span={{ base: 12, sm: 6 }}>
            <Box
              style={{
                textAlign: "center",
                padding: "16px",
                border: "1px dashed #ddd",
                borderRadius: "8px",
              }}
            >
              <Text size="sm" c="dimmed" mb="xs">
                Gambar 1
              </Text>
              <Text size="xs" c="dimmed" mb="xs">
                (Gambar di WhatsApp & Background Cover)
              </Text>
              <Text size="xs" c="red" mb="xs">
                (Foto Max 2MB)
              </Text>
              <Button
                variant="light"
                size="xs"
                leftSection={<IconUpload size={14} />}
                color="gray"
                mt="xs"
              >
                Upload
              </Button>
            </Box>
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6 }}>
            <Box
              style={{
                textAlign: "center",
                padding: "16px",
                border: "1px dashed #ddd",
                borderRadius: "8px",
              }}
            >
              <Text size="sm" c="dimmed" mb="xs">
                Gambar 2
              </Text>
              <Text size="xs" c="dimmed" mb="xs">
                (Gambar di Background Cover 2 (sesuai tema))
              </Text>
              <Text size="xs" c="red" mb="xs">
                (Foto Max 2MB)
              </Text>
              <Button
                variant="light"
                size="xs"
                leftSection={<IconUpload size={14} />}
                color="gray"
                mt="xs"
              >
                Upload
              </Button>
            </Box>
          </Grid.Col>
        </Grid>
      </Box>

      {/* Format WhatsApp */}
      <Box
        style={{
          backgroundColor: "white",
          padding: "24px",
          borderRadius: "12px",
          border: "1px solid #e0e0e0",
          marginBottom: "24px",
        }}
      >
        <Text fw={600} mb="md">
          Format WhatsApp
        </Text>
        <Flex gap="xl">
          <Box w="60%">
            <Text size="sm" c="dimmed" mb="xs">
              Format (Gunakan variabel dinamis untuk menyebut nama tamu secara
              otomatis)
            </Text>
            <Textarea
              placeholder="Kepada {{gelar}} {{guest_name}}, ..."
              value={whatsappFormat}
              onChange={(e) => setWhatsappFormat(e.target.value)}
              minRows={10}
              mb="sm"
            />
          </Box>
          <Box w="40%">
            <Text size="sm" fw={500} mb="xs">
              Variabel Dinamis
            </Text>
            <Text size="xs" c="dimmed" mb="sm">
              Merupakan variabel yang nilainya dapat berubah sesuai dengan
              fungsi dan data. Variabel yang dapat dipakai sebagai berikut:
            </Text>
            <Box
              style={{
                backgroundColor: "#fdf2f8",
                padding: "12px",
                borderRadius: "8px",
                border: "1px solid #f0d5e0",
              }}
            >
              {[
                {
                  var: "{{gelar}}",
                  desc: "Menampilkan gelar tamu secara otomatis",
                },
                {
                  var: "{{guest_name}}",
                  desc: "Menampilkan nama tamu secara otomatis",
                },
                {
                  var: "{{guest_code}}",
                  desc: "Menampilkan kode undangan tamu secara otomatis",
                },
                {
                  var: "{{guest_link}}",
                  desc: "Menampilkan link undangan khusus tamu secara otomatis",
                },
                { var: "{{bride1_name}}", desc: "Menampilkan nama mempelai 1" },
                { var: "{{bride2_name}}", desc: "Menampilkan nama mempelai 2" },
              ].map((item, i) => (
                <Box key={i} mb="xs">
                  <Text size="xs" c="#9C276B" fw={500}>
                    {item.var}
                  </Text>
                  <Text size="xs" c="dimmed">
                    {item.desc}
                  </Text>
                </Box>
              ))}
            </Box>
          </Box>
        </Flex>
      </Box>

      {/* Lain-Lain */}
      <Box
        style={{
          backgroundColor: "white",
          padding: "24px",
          borderRadius: "12px",
          border: "1px solid #e0e0e0",
        }}
      >
        <Text fw={600} mb="md">
          Lain-Lain
        </Text>

        <Group justify="space-between" align="flex-start" mb="md">
          <div>
            <Text fw={500}>Auto Scroll</Text>
            <Text size="xs" c="dimmed">
              Aktifkan untuk scroll otomatis saat buka undangan.
            </Text>
          </div>
          <Switch
            checked={autoScroll}
            onChange={(e) => setAutoScroll(e.currentTarget.checked)}
            color="teal"
            size="md"
          />
        </Group>

        <Group justify="space-between" align="flex-start" mb="md">
          <div>
            <Text fw={500}>Protokol Kesehatan</Text>
            <Text size="xs" c="dimmed">
              Tampilkan pesan protokol kesehatan di undangan.
            </Text>
          </div>
          <Switch
            checked={healthProtocol}
            onChange={(e) => setHealthProtocol(e.currentTarget.checked)}
            color="teal"
            size="md"
          />
        </Group>

        <Text fw={500} mb="xs">
          Informasi Tambahan
        </Text>
        <Textarea
          placeholder="Masukkan informasi tambahan yang ingin ditampilkan di undangan."
          value={additionalInfo}
          onChange={(e) => setAdditionalInfo(e.target.value)}
          minRows={6}
          mb="sm"
        />

        <Text fw={500} mb="xs">
          Hormat Kami:
        </Text>
        <TextInput
          placeholder="Bagas & Nita"
          value={hormatKami}
          onChange={(e) => setHormatKami(e.target.value)}
          mb="sm"
        />

        <Text fw={500} mb="xs">
          Turut Mengundang:
        </Text>
        <TextInput
          placeholder=""
          value={turutMengundang}
          onChange={(e) => setTurutMengundang(e.target.value)}
          mb="sm"
        />

        {/* Tombol Simpan */}
        <Divider my="lg" />
        <Group justify="flex-end">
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
    </Box>
  );
}
