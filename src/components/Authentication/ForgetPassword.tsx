"use client";

import { routerPage } from "@/lib/routerPage";
import { Paper, TextInput, Button, Text, Anchor, Box } from "@mantine/core";
import { useForm } from "@mantine/form";
import { IconAt } from "@tabler/icons-react";
import { useRouter } from "next/navigation";

export default function ForgotPasswordComponent() {
  const router = useRouter();

  const form = useForm({
    initialValues: {
      email: "",
    },
    validate: {
      email: (value) =>
        !value.trim()
          ? "Email wajib diisi"
          : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
          ? "Format email tidak valid"
          : null,
    },
  });

  const handleSubmit = (values: typeof form.values) => {
    console.log("Mengirim permintaan reset ke:", values.email);
    // Gantilah dengan API call ke backend Anda, misal:
    // await api.post('/auth/forgot-password', { email: values.email });
    // Lalu tampilkan notifikasi sukses
  };

  return (
    <Box
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f8f9fa",
        padding: "1rem",
      }}
    >
      <Paper radius="md" p="xl" withBorder shadow="md" maw={400} w="100%">
        <Text size="lg" fw={600} ta="center" mb="md">
          Lupa Password?
        </Text>

        <Text size="sm" c="dimmed" ta="center" mb="xl">
          Masukkan email akun Anda. Kami akan mengirim tautan untuk mengatur
          ulang password.
        </Text>

        <form onSubmit={form.onSubmit(handleSubmit)}>
          <TextInput
            label="Email"
            placeholder="contoh@email.com"
            leftSection={<IconAt size={16} />}
            key={form.key("email")}
            {...form.getInputProps("email")}
            mb="md"
          />

          <Button type="submit" fullWidth mb="md">
            Kirim Link Reset
          </Button>
        </form>

        <Text ta="center" size="sm" c="dimmed">
          Ingat password?{" "}
          <Anchor
            component="button"
            type="button"
            size="sm"
            onClick={() => router.push(routerPage.signin)}
            underline="always"
          >
            Kembali ke halaman Sign In
          </Anchor>
        </Text>
      </Paper>
    </Box>
  );
}
