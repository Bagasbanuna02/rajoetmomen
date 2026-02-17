/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import { apiGetInvitation } from "@/lib/fecthingAPI/fetch-invitation";
import { routerPage } from "@/lib/routerPage";
import {
  Avatar,
  Badge,
  Box,
  Button,
  Flex,
  Group,
  Skeleton,
  Text,
} from "@mantine/core";
import { IconHeart } from "@tabler/icons-react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function InvitationMainView() {
  const now = new Date();
  const router = useRouter();
  const { data: session, status } = useSession();
  const [listData, setListData] = useState<any[] | null>(null);

  useEffect(() => {
    fetchDdata();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session?.user.id]);

  const fetchDdata = () => {
    try {
      const userId = session?.user.id;
      if (userId) {
        apiGetInvitation({ id: userId }).then((res) => {
          console.log("[DATA >>]", res);
          setListData(res.data);
        });
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Box>
      {/* Banner Info Akun Gratis */}
      <Box
        style={{
          backgroundColor: "#f5f0e6", // warna beige muda (putih kecoklatan)
          padding: "12px 16px",
          borderRadius: "8px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "16px",
          border: "1px solid #e0d5cc",
        }}
      >
        <Text size="sm" c="dimmed">
          Kamu masih pakai akun gratisan!
        </Text>
        <Button
          variant="filled"
          size="xs"
          leftSection={<IconHeart size={14} />}
          style={{
            backgroundColor: "#7a5b4b", // coklat tua
            color: "white",
            fontWeight: 500,
            fontSize: "12px",
            padding: "4px 12px",
          }}
        >
          Upgrade Akun
        </Button>
      </Box>

      <Button
        mb={"md"}
        onClick={() => router.push(routerPage.createInvitation)}
      >
        Buat baru
      </Button>

      {/* Kartu Acara */}
      {!listData ? (
        <Skeleton h={100} w={"100%"} />
      ) : (
        listData &&
        listData?.map((e) => (
          <Box
            key={e.id}
            style={{
              backgroundColor: "white",
              padding: "16px",
              borderRadius: "8px",
              border: "1px solid #e0e0e0",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "16px",
              marginBottom: "16px",
            }}
          >
            <Flex align="center" gap="md">
              {/* <Avatar
                style={{
                  backgroundColor: "#f8e9f0", // pink muda
                  color: "#a64a6a", // pink tua
                  fontWeight: 600,
                }}
                size="lg"
              >
                👫
              </Avatar> */}
              <div>
                <Text fw={600} size="sm">
                  {e?.title}
                </Text>
                <Badge>{e?.category?.name}</Badge>

                {/* <Text size="xs" c="dimmed">
                  {JSON.stringify(now).toString()}
                </Text> */}
              </div>
            </Flex>

            <Group gap="sm">
              <Button
                formTarget="_blank"
                variant="light"
                size="xs"
                style={{
                  backgroundColor: "#7a5b4b", // coklat tua
                  color: "white",
                  fontWeight: 500,
                  fontSize: "12px",
                  padding: "4px 12px",
                }}
                onClick={() => {
                  window.open(routerPage.invitationPage({ slug: e.slug }));
                }}
              >
                Lihat Web
              </Button>
              <Button
                onClick={() => {
                  router.push(routerPage.detailInvitation({ id: "123" }));
                }}
                variant="filled"
                size="xs"
                style={{
                  backgroundColor: "#a64a6a", // pink tua
                  color: "white",
                  fontWeight: 500,
                  fontSize: "12px",
                  padding: "4px 12px",
                }}
              >
                Kelola
              </Button>
            </Group>
          </Box>
        ))
      )}
    </Box>
  );
}
