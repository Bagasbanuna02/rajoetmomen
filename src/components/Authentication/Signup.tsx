"use client";

import { routerPage } from "@/lib/routerPage";
import {
    Anchor,
    Box,
    Button,
    Paper,
    PasswordInput,
    Text,
    TextInput
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { IconAt, IconLock, IconUser } from "@tabler/icons-react";

export default function SignupComponent() {
  const form = useForm({
    initialValues: {
      identifier: "", // bisa email atau username
      password: "",
      confirmPassword: "",
    },
    validate: {
      identifier: (value) =>
        value.trim().length === 0
          ? "Email atau username wajib diisi"
          : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) &&
            !/^[a-zA-Z0-9_]{3,20}$/.test(value)
          ? "Masukkan email yang valid atau username (3–20 karakter, alfanumerik & underscore)"
          : null,
      password: (value) =>
        value.length < 6 ? "Password minimal 6 karakter" : null,
      confirmPassword: (value, values) =>
        value !== values.password ? "Password tidak cocok" : null,
    },
  });

  const handleSubmit = (values: typeof form.values) => {
    console.log("Registrasi data:", values);
    // Gantilah dengan API call ke backend Anda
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
      <Paper radius="md" p="xl" withBorder shadow="md" maw={420} w="100%">
        <Text size="lg" fw={600} ta="center" mb="md">
          Buat Akun Baru
        </Text>

        <form onSubmit={form.onSubmit(handleSubmit)}>
          <TextInput
            label="Email atau Username"
            placeholder="contoh@email.com atau john_doe"
            leftSection={
              form.values.identifier.includes("@") ? (
                <IconAt size={16} />
              ) : (
                <IconUser size={16} />
              )
            }
            key={form.key("identifier")}
            {...form.getInputProps("identifier")}
            mb="sm"
          />

          <PasswordInput
            label="Password"
            placeholder="Masukkan password"
            leftSection={<IconLock size={16} />}
            key={form.key("password")}
            {...form.getInputProps("password")}
            mb="sm"
          />

          <PasswordInput
            label="Konfirmasi Password"
            placeholder="Ulangi password"
            leftSection={<IconLock size={16} />}
            key={form.key("confirmPassword")}
            {...form.getInputProps("confirmPassword")}
            mb="md"
          />

          <Button type="submit" fullWidth mb="md">
            Daftar
          </Button>
        </form>

        <Text ta="center" size="sm" c="dimmed">
          Sudah memiliki akun?{" "}
          <Anchor
            component="button"
            type="button"
            size="sm"
            onClick={() => {
              // Ganti dengan router.push('/login') jika pakai next/navigation
              window.location.href = routerPage.signin;
            }}
            underline="always"
          >
            Kembali ke halaman Sign In
          </Anchor>
        </Text>
      </Paper>
    </Box>
  );
}
