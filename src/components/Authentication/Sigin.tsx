/* eslint-disable @typescript-eslint/no-unused-vars */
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
import { signIn, useSession } from "next-auth/react";
import { notifications } from "@mantine/notifications";
import { useEffect } from "react";
export default function SigninComponent() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // 🔁 Redirect jika sudah login (client-side fallback)
  useEffect(() => {
    if (status === "authenticated") {
      router.replace(routerPage.dashboardSummary);
    }
  }, [status, router]);

  const form = useForm({
    initialValues: {
      email: "",
      password: "",
    },
    validate: {
      email: (value) =>
        value.trim().length < 3 ? "Email minimal 3 karakter" : null,
      password: (value) =>
        value.length < 3 ? "Password minimal 3 karakter" : null,
    },
  });

  const handleSubmit = async (values: { email: string; password: string }) => {
    const result = await signIn("credentials", {
      redirect: false,
      email: values.email,
      password: values.password,
    });

    if (result?.error) {
      notifications.show({
        title: "Login Gagal",
        message: "Email atau password salah",
        color: "red",
      });
    } else {
      router.replace(routerPage.dashboardSummary); // redirect manual karena App Router + NextAuth v4
    }
  };

  if (status === "loading") {
    return <p>Loading...</p>;
  }

  if (status === "authenticated") {
    return null; // atau loading spinner
  }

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
            label="Email"
            placeholder="Masukkan email"
            leftSection={<IconUser size={16} />}
            key={form.key("email")}
            {...form.getInputProps("email")}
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

          <Button type="submit" fullWidth mb="md" loading={false}>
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
