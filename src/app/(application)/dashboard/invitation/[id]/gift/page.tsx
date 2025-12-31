"use client";

import {
    Box,
    Button,
    Divider,
    FileInput,
    Group,
    Modal,
    Switch,
    Text,
    TextInput,
    Textarea
} from "@mantine/core";
import { IconArrowLeft, IconCheck, IconPlus } from "@tabler/icons-react";
import { useState } from "react";

export default function KadoPage() {

  // State toggle
  const [cashlessEnabled, setCashlessEnabled] = useState(false);
  const [publicVisible, setPublicVisible] = useState(false);
  const [hideBankInfoInitially, setHideBankInfoInitially] = useState(false);

  // State alamat
  const [address, setAddress] = useState("Jl. ABCD, No. 1, Jakarta");

  // State modal
  const [modalOpened, setModalOpened] = useState(false);
  const [bank, setBank] = useState("");
  const [accountName, setAccountName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [qrFile, setQrFile] = useState<File | null>(null);

  // Mock data rekening (jika perlu ditampilkan nanti)
  const [rekenings, setRekenings] = useState<
    { id: string; bank: string; name: string; number: string }[]
  >([]);

  // Fungsi dummy save
  const handleSaveAddress = () => {
    console.log("Simpan alamat:", address);
  };

  const handleAddRekening = () => {
    if (!cashlessEnabled) return;

    setModalOpened(true);
  };

  const handleSaveRekening = () => {
    if (!bank || !accountName || !accountNumber) {
      alert("Harap isi semua field wajib!");
      return;
    }

    const newRekening = {
      id: Date.now().toString(),
      bank,
      name: accountName,
      number: accountNumber,
    };

    setRekenings((prev) => [...prev, newRekening]);
    setModalOpened(false);

    // Reset form
    setBank("");
    setAccountName("");
    setAccountNumber("");
    setQrFile(null);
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

      {/* Card Fitur Kado */}
      <Box
        style={{
          backgroundColor: "white",
          padding: "24px",
          borderRadius: "12px",
          border: "1px solid #e0e0e0",
          marginBottom: "24px",
        }}
      >
        <Text fw={600} mb="lg">
          Fitur Kado
        </Text>

        <Divider my="sm" />

        {/* Toggle 1: Fitur Kado Cashless */}
        <Group justify="space-between" align="flex-start" mb="md">
          <div>
            <Text fw={500}>Fitur Kado Cashless</Text>
            <Text size="xs" c="dimmed">
              Aktifkan fitur transfer uang sebagai kado.
            </Text>
          </div>
          <Switch
            checked={cashlessEnabled}
            onChange={(e) => setCashlessEnabled(e.currentTarget.checked)}
            color="teal"
            size="md"
          />
        </Group>

        <Divider my="sm" />

        {/* Toggle 2: Terlihat Publik */}
        <Group justify="space-between" align="flex-start" mb="md">
          <div>
            <Text fw={500}>Terlihat Publik</Text>
            <Text size="xs" c="dimmed">
              Fitur terlihat oleh selain tamu undangan.
            </Text>
          </div>
          <Switch
            checked={publicVisible}
            onChange={(e) => setPublicVisible(e.currentTarget.checked)}
            color="teal"
            size="md"
          />
        </Group>

        <Divider my="sm" />

        {/* Toggle 3: Sembunyikan Informasi Rekening Diawal */}
        <Group justify="space-between" align="flex-start" mb="md">
          <div>
            <Text fw={500}>Sembunyikan Informasi Rekening Diawal</Text>
            <Text size="xs" c="dimmed">
              Rekening tidak langsung terlihat di halaman utama undangan.
            </Text>
          </div>
          <Switch
            checked={hideBankInfoInitially}
            onChange={(e) => setHideBankInfoInitially(e.currentTarget.checked)}
            color="teal"
            size="md"
          />
        </Group>

        <Divider my="sm" />

        {/* Toggle 4: Fitur Gift Registry (dihilangkan sesuai permintaan) */}
        {/* Tidak ditampilkan karena tidak diperlukan */}
      </Box>

      {/* Bagian Tambah Rekening */}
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
          Metode Kirim Kado
        </Text>

        <Button
          leftSection={<IconPlus size={16} />}
          size="md"
          fullWidth
          disabled={!cashlessEnabled}
          style={{
            backgroundColor: cashlessEnabled ? "#9C276B" : "#e0e0e0",
            color: cashlessEnabled ? "white" : "dimmed",
            fontWeight: 500,
            fontSize: "14px",
            padding: "8px 24px",
          }}
          onClick={handleAddRekening}
        >
          Tambah Rekening
        </Button>

        {!cashlessEnabled && (
          <Text size="sm" c="dimmed" mt="xs">
            Belum ada metode yang diaktifkan!
          </Text>
        )}

        {/* Daftar rekening (opsional, bisa ditampilkan nanti) */}
        {rekenings.length > 0 && (
          <Box mt="md">
            <Text size="sm" c="dimmed" mb="xs">
              Daftar Rekening:
            </Text>
            {rekenings.map((r) => (
              <Box
                key={r.id}
                style={{
                  padding: "8px",
                  border: "1px solid #eee",
                  borderRadius: "8px",
                  marginBottom: "8px",
                }}
              >
                <Text fw={500}>{r.bank}</Text>
                <Text size="sm" c="dimmed">
                  {r.name} — {r.number}
                </Text>
              </Box>
            ))}
          </Box>
        )}
      </Box>

      {/* Alamat Terima Kado */}
      <Box
        style={{
          backgroundColor: "white",
          padding: "24px",
          borderRadius: "12px",
          border: "1px solid #e0e0e0",
        }}
      >
        <Text fw={600} mb="md">
          Alamat Terima Kado
        </Text>
        <Text size="sm" c="dimmed" mb="md">
          Hati-hati dalam membagikan alamat ke tamu undangan yang tidak dikenal!
          Biarkan form ini kosong jika tidak ingin menerima kado secara fisik ke
          alamat anda!
        </Text>

        <Textarea
          placeholder="Jl. ABCD, No. 1, Jakarta"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          minRows={3}
          mb="md"
        />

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
            onClick={handleSaveAddress}
          >
            Simpan Alamat
          </Button>
        </Group>
      </Box>

      {/* Modal Tambah Metode Kirim Kado */}
      <Modal
        opened={modalOpened}
        onClose={() => setModalOpened(false)}
        title="Tambah Metode Kirim Kado"
        centered
        size="lg"
      >
        <TextInput
          label="Bank *"
          placeholder="Aladin"
          value={bank}
          onChange={(e) => setBank(e.target.value)}
          required
          mb="sm"
        />

        <TextInput
          label="Nama Akun/Rekening *"
          placeholder="Rangga Saputra"
          value={accountName}
          onChange={(e) => setAccountName(e.target.value)}
          required
          mb="sm"
        />

        <TextInput
          label="Nomor Akun/Rekening *"
          placeholder="1233432"
          value={accountNumber}
          onChange={(e) => setAccountNumber(e.target.value)}
          required
          mb="sm"
        />

        <FileInput
          label="QR/QRIS Bank (optional)"
          placeholder="Choose File"
          value={qrFile}
          onChange={setQrFile}
          mb="sm"
          rightSection={
            <Text size="xs" c="pink" onClick={() => alert("Tutorial QRIS")}>
              Lihat Tutorial
            </Text>
          }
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
            onClick={handleSaveRekening}
          >
            Save
          </Button>
        </Group>
      </Modal>
    </Box>
  );
}
