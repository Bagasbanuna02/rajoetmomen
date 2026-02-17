/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  apiCreatedInvitation,
  apiGetCategories,
} from "@/lib/fecthingAPI/fetch-setup";
import { routerPage } from "@/lib/routerPage";
import {
  Alert,
  Anchor,
  Box,
  Button,
  Group,
  Paper,
  Select,
  SimpleGrid,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { IconCheck, IconInfoCircle, IconX } from "@tabler/icons-react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function CreateInvitationComponent() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [category, setCategory] = useState<any[] | null>(null);

  useEffect(() => {
    apiGetCategories().then((res) => {
      setCategory(res);
    });
  }, []);

  const form = useForm({
    initialValues: {
      title: "",
      slug: "",
      categoryId: "1",
    },
    // validate: {
    //   title: (value) => (value.length < 3 ? "Judul minimal 3 karakter" : null),
    //   slug: (value) => {
    //     if (value.length < 3) return "Link minimal 3 karakter";
    //     if (!/^[a-z0-9-]+$/.test(value))
    //       return "Hanya boleh huruf kecil, angka, dan tanda hubung";
    //     return null;
    //   },
    // },
  });

  const handleSubmit = async (values: typeof form.values) => {
    try {
      if (!session?.user?.id) {
        router.push("/auth/signin");
        return;
      }

      const response = await apiCreatedInvitation({
        data: {
          ...values,
          userId: session.user.id,
        },
      });

      if (response.success) {
        router.back()
        console.log("Save and continue clicked");
      }

      if (!response.success) {
        console.log("Failed to create invitation");
      }

      console.log("response", response);
    } catch (error) {
      console.log("error", error);
    }
  };

  const [linkStatus, setLinkStatus] = useState<
    "available" | "unavailable" | "checking" | null
  >(null);

  return (
    <>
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
        <Paper
          radius="md"
          p="xl"
          withBorder
          shadow="md"
          maw={{ base: 420, md: 500 }}
          w="100%"
        >
          <Box mb={30}>
            <Text size="lg" fw={600} c={"black"} mb={5}>
              Hi, Bagas Nusantara Nabillah
            </Text>
            <Text size="sm" c={"black"}>
              Buat undanganmu sekarang dengan mudah. Lengkapi data berikut!
            </Text>
          </Box>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              console.log("form submitted", form.values);
            }}
          >
            <Stack gap="lg">
              <TextInput
                label="Judul Undangan"
                placeholder="Bagas & Nita"
                // required
                {...form.getInputProps("title")}
                styles={{
                  label: { color: "black", fontWeight: 500 },
                }}
              />

              <Select
                label="Kategori"
                placeholder="Pilih Kategori"
                data={category?.map((item) => ({
                  value: item.id,
                  label: item.name,
                }))}
                styles={{
                  label: { color: "black", fontWeight: 500 },
                }}
                onChange={(value: any) => {
                  console.log("VAL:", value);
                  form.setFieldValue("categoryId", value);
                }}
                clearable
              />

              <Box>
                <Text size="sm" fw={500} c="black" mb={5}>
                  Link Undangan{" "}
                  <Text span c="red">
                    *
                  </Text>
                </Text>
                <Text size="xs" c="red" mb={8}>
                  Link bersifat permanen & tidak bisa diganti. Jangan asal
                  mengisi data!
                </Text>

                <SimpleGrid
                  cols={{ base: 1, sm: 2 }}
                  spacing={0}
                  style={{
                    backgroundColor: "#e9ecef",
                    border: `1px solid #ced4da`,
                    borderRadius: "4px",
                    // padding: "5px 12px",
                    fontSize: "14px",
                  }}
                >
                  <Box
                    style={{
                      backgroundColor: "#ced4da",
                      fontWeight: "bold",
                      alignContent: "center",
                      textAlign: "center",
                      padding: "8px",
                      color: "#6c757d",
                    }}
                  >
                    https://rajutmomen.com/
                  </Box>
                  <TextInput
                    styles={{
                      input: {
                        background: "transparent",
                        border: "none",
                        outline: "none",
                      },
                    }}
                    placeholder="bagas-nita"
                    // required
                    {...form.getInputProps("slug")}
                  />
                </SimpleGrid>

                {linkStatus === "checking" && (
                  <Text size="xs" c="blue" mt={5}>
                    Mengecek ketersediaan link...
                  </Text>
                )}

                {linkStatus === "available" && (
                  <Group gap={4} mt={5}>
                    <IconCheck size={14} color="green" />
                    <Text size="xs" c="green">
                      Link tersedia!
                    </Text>
                  </Group>
                )}

                {linkStatus === "unavailable" && (
                  <Group gap={4} mt={5}>
                    <IconX size={14} color="red" />
                    <Text size="xs" c="red">
                      Tidak tersedia atau sudah digunakan!
                    </Text>
                  </Group>
                )}
              </Box>

              {/* <Select
                label="Bahasa dalam Undangan"
                // required
                data={[
                  { value: "id", label: "Bahasa Indonesia" },
                  { value: "en", label: "English" },
                  { value: "jv", label: "Bahasa Jawa" },
                  { value: "sd", label: "Bahasa Sunda" },
                ]}
                {...form.getInputProps("language")}
                styles={{
                  label: { color: COLOR.black, fontWeight: 500 },
                }}
              /> */}

              <Alert
                icon={<IconInfoCircle size={16} />}
                color="blue"
                variant="light"
                mt="md"
              >
                <Text size="sm">
                  Pastikan semua data sudah benar sebelum melanjutkan. Link
                  undangan tidak dapat diubah setelah disimpan.
                </Text>
              </Alert>

              <Button
                // type="submit"
                fullWidth
                mt="xl"
                radius="md"
                style={{ backgroundColor: "#e64980" }}
                size="md"
                onClick={() => {
                  handleSubmit(form.values);
                }}
              >
                Simpan dan Lanjutkan
              </Button>

              <Box ta="center">
                <Anchor
                  size="sm"
                  c="red"
                  onClick={() => {
                    router.push("/");
                  }}
                  style={{ cursor: "pointer" }}
                >
                  Logout
                </Anchor>
              </Box>
            </Stack>
          </form>
        </Paper>
      </Box>
    </>
  );
}
