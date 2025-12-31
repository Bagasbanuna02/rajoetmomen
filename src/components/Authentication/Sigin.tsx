"use client";

import { routerPage } from "@/lib/routerPage";
import {
  Anchor,
  Box,
  Button,
  Group,
  Paper,
  PasswordInput,
  Text,
  TextInput,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { IconLock, IconUser } from "@tabler/icons-react";
import { useRouter } from "next/navigation";

export default function SigninComponent() {
  const router = useRouter();

  const form = useForm({
    initialValues: {
      username: "",
      password: "",
    },
    validate: {
      username: (value) =>
        value.trim().length < 3 ? "Username minimal 3 karakter" : null,
      password: (value) =>
        value.length < 6 ? "Password minimal 6 karakter" : null,
    },
  });

  const handleSubmit = (values: typeof form.values) => {
    console.log("Login data:", values);
    // Anda bisa tambahkan logika autentikasi di sini (API call, dll.)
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
          Masuk ke Akun Anda
        </Text>

        <form onSubmit={form.onSubmit(handleSubmit)}>
          <TextInput
            label="Username"
            placeholder="Masukkan username"
            leftSection={<IconUser size={16} />}
            key={form.key("username")}
            {...form.getInputProps("username")}
            mb="sm"
          />

          <PasswordInput
            label="Password"
            placeholder="Masukkan password"
            leftSection={<IconLock size={16} />}
            key={form.key("password")}
            {...form.getInputProps("password")}
            mb="xs"
          />

          <Group justify="right" mb="md">
            <Anchor
              component="button"
              type="button"
              size="sm"
              onClick={() => router.push(routerPage.forgetPassword)}
              c="dimmed"
            >
              Lupa password?
            </Anchor>
          </Group>

          <Button
            type="submit"
            fullWidth
            mb="md"
            onClick={() => router.push(routerPage.createInvitation)}
          >
            Masuk
          </Button>
        </form>

        <Text ta="center" size="sm" c="dimmed">
          Jika belum memiliki akun, silahkan{" "}
          <Anchor
            component="button"
            type="button"
            size="sm"
            onClick={() => router.push(routerPage.signup)}
            underline="always"
          >
            Registrasi
          </Anchor>
        </Text>
      </Paper>
    </Box>
  );
}
