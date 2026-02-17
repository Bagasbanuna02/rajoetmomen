/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import { useDisclosure } from "@mantine/hooks";
import classes from "./LandingPage.module.css";
import {
  AppShell,
  Group,
  Burger,
  Button,
  Text,
  Box,
  Container,
  Flex,
  rem,
  Anchor,
} from "@mantine/core";
import { useRouter } from "next/navigation";
import { routerPage } from "@/lib/routerPage";

export function LandingPage() {
  const router = useRouter();
  const [opened, { toggle }] = useDisclosure();

  return (
    <AppShell
      header={{ height: 80 }}
      navbar={{
        width: 300,
        breakpoint: "sm",
        collapsed: { desktop: true, mobile: !opened },
      }}
    >
      <AppShell.Header
        bg="cream-soft"
        style={{
          position: "fixed",
          width: "100%",
          zIndex: 50,
          backdropFilter: "blur(4px)",
          borderBottom: "1px solid rgba(198, 167, 94, 0.1)", // soft-gold/10
        }}
      >
        <Container size="lg" px="md" h="100%">
          <Flex justify="space-between" align="center" h="100%">
            <Text fw={700} size="xl" c="soft-gold">
              RAJUT
              <span style={{ color: "var(--mantine-color-dark-brown)" }}>
                MOMEN
              </span>
            </Text>

            {/* Desktop Navigation */}
            <Group gap="xl" visibleFrom="md">
              <Anchor href="#keunggulan" c="dark-brown" fz="sm" fw={500}>
                Mengapa Kami
              </Anchor>
              <Anchor href="#desain" c="dark-brown" fz="sm" fw={500}>
                Desain
              </Anchor>
              <Anchor href="#harga" c="dark-brown" fz="sm" fw={500}>
                Daftar Harga
              </Anchor>
              <Anchor href="#faq" c="dark-brown" fz="sm" fw={500}>
                FAQ
              </Anchor>
            </Group>

            <Button
              visibleFrom="md"
              bg="soft-gold"
              c="white"
              fw={600}
              radius="lg"
              size="compact-md"
              onClick={() => router.push(routerPage.signup)}
              style={{ boxShadow: "0 4px 8px rgba(198, 167, 94, 0.2)" }}
            >
              Buat Undangan
            </Button>

            {/* Mobile Burger */}
            <Burger
              opened={opened}
              onClick={toggle}
              hiddenFrom="md"
              size="sm"
              color="dark-brown"
            />
          </Flex>
        </Container>
      </AppShell.Header>

      <AppShell.Navbar py="md" px={4}>
        <Anchor
          href="#keunggulan"
          className={classes.control}
          display="block"
          py="xs"
        >
          Mengapa Kami
        </Anchor>
        <Anchor
          href="#desain"
          className={classes.control}
          display="block"
          py="xs"
        >
          Desain
        </Anchor>
        <Anchor
          href="#harga"
          className={classes.control}
          display="block"
          py="xs"
        >
          Daftar Harga
        </Anchor>
        <Anchor href="#faq" className={classes.control} display="block" py="xs">
          FAQ
        </Anchor>
        <Button
          variant="outline"
          color="soft-gold"
          onClick={() => router.push(routerPage.signup)}
          fullWidth
          mt="md"
        >
          Mulai Buat Undangan
        </Button>
      </AppShell.Navbar>

      <AppShell.Main pt={rem(80)}>
        {/* Hero/Header Section */}
        <Box
          style={{
            position: "relative",
            paddingTop: rem(128),
            paddingBottom: rem(80),
            overflow: "hidden",
            background: "linear-gradient(135deg, #F6F1E9 0%, #e0c993 100%)", // cream-soft with gradient effect
          }}
        >
          <Container size="lg" px="md">
            <Flex
              justify="space-between"
              align="center"
              direction={{ base: "column", lg: "row" }}
              gap={{ base: rem(48), lg: rem(64) }}
            >
              {/* Text Content */}
              <Box style={{ zIndex: 10 }} w={{ lg: "50%" }}>
                <Box
                  component="span"
                  px="md"
                  py={rem(6)}
                  bg="rgba(198, 167, 94, 0.1)" // soft-gold/10
                  c="soft-gold"
                  fz="sm"
                  fw={700}
                  tt="uppercase"
                  style={{ borderRadius: rem(4) }}
                  mb="lg"
                >
                  Pengalaman Digital Premium
                </Box>

                <Text
                  fz={{ base: 40, lg: 64 }}
                  fw={700}
                  lh={1.1}
                  c="dark-brown"
                  mb="xl"
                >
                  Rayakan Momen{" "}
                  <Text
                    span
                    c="soft-gold"
                    inherit
                    fw={400}
                    style={{ fontStyle: "italic" }}
                  >
                    Berharga
                  </Text>{" "}
                  Anda
                </Text>

                <Text
                  fz="lg"
                  c="dark-brown"
                  opacity={0.7}
                  mb={rem(40)}
                  style={{ maxWidth: rem(640) }}
                >
                  Sentuhan kemewahan dalam teknologi. Ciptakan undangan digital
                  elegan yang mencerminkan keindahan perayaan paling istimewa
                  Anda. Ramah lingkungan, instan, dan tak terlupakan.
                </Text>

                <Flex gap="md" direction={{ base: "column", sm: "row" }}>
                  <Button
                    bg="soft-gold"
                    c="white"
                    fw={700}
                    fz="md"
                    px="xl"
                    py="lg"
                    radius="xl"
                    size="compact-lg"
                    style={{
                      boxShadow: "0 8px 16px rgba(198, 167, 94, 0.2)",
                      transition: "all 0.2s ease",
                      transform: "scale(1)",
                    }}
                    mah={rem(56)}
                    styles={(theme) => ({
                      root: {
                        "&:hover": {
                          backgroundColor: theme.colors["soft-gold"][6],
                          transform: "scale(0.98)",
                          boxShadow: "0 12px 24px rgba(198, 167, 94, 0.3)",
                        },
                        "&:active": {
                          transform: "scale(0.95)",
                        },
                      },
                    })}
                  >
                    Mulai Buat Undangan
                  </Button>

                  <Button
                    variant="outline"
                    color="soft-gold"
                    bg="transparent"
                    c="dark-brown"
                    fw={700}
                    fz="md"
                    px="xl"
                    py="lg"
                    radius="xl"
                    size="compact-lg"
                    mah={rem(56)}
                    styles={(theme) => ({
                      root: {
                        borderWidth: rem(2),
                        borderColor: "rgba(198, 167, 94, 0.2)", // soft-gold/20
                        "&:hover": {
                          backgroundColor: "rgba(198, 167, 94, 0.05)", // soft-gold/5
                        },
                      },
                    })}
                  >
                    Lihat Demo
                  </Button>
                </Flex>

                <Flex mt={rem(48)} align="center" gap="md">
                  <Flex gap={rem(-12)}>
                    {/* Placeholder for user images */}
                    <Box
                      w={rem(40)}
                      h={rem(40)}
                      bg="gray"
                      style={{
                        borderRadius: "50%",
                        border: `2px solid var(--mantine-color-cream-soft)`,
                      }}
                    />
                    <Box
                      w={rem(40)}
                      h={rem(40)}
                      bg="gray"
                      style={{
                        borderRadius: "50%",
                        border: `2px solid var(--mantine-color-cream-soft)`,
                      }}
                    />
                    <Box
                      w={rem(40)}
                      h={rem(40)}
                      bg="gray"
                      style={{
                        borderRadius: "50%",
                        border: `2px solid var(--mantine-color-cream-soft)`,
                      }}
                    />
                  </Flex>
                  <Text fz="sm" c="dark-brown" opacity={0.6}>
                    Dipercaya oleh{" "}
                    <Text span fw={700} c="dark-brown">
                      2.500+ pasangan
                    </Text>{" "}
                    tahun ini
                  </Text>
                </Flex>
              </Box>

              {/* Image Content */}
              <Box
                pos="relative"
                w={{ lg: "50%" }}
                style={{
                  perspective: rem(1000),
                }}
              >
                {/* Decorative glow element */}
                <Box
                  pos="absolute"
                  top="50%"
                  left="50%"
                  w="150%"
                  h="150%"
                  bg="rgba(198, 167, 94, 0.2)" // soft-gold/20
                  style={{
                    borderRadius: "50%",
                    filter: "blur(100px)",
                    transform: "translate(-50%, -50%)",
                    animation: "pulse 4s infinite",
                  }}
                  miw={rem(400)}
                  mih={rem(400)}
                />

                {/* Main image card */}
                <Box
                  style={{
                    position: "relative",
                    borderRadius: rem(16),
                    overflow: "hidden",
                    boxShadow: "0 24px 48px rgba(0, 0, 0, 0.1)",
                    border: `${rem(8)} solid white`,
                    transition: "transform 0.7s ease",
                    transform: "rotate(0deg)",
                    ":hover": {
                      transform: "rotate(3deg)",
                    },
                  }}
                >
                  {/* Placeholder for wedding showcase image */}
                  <Box
                    w="100%"
                    h={{ base: rem(400), lg: rem(500) }}
                    bg="gray"
                    style={{ aspectRatio: "4/5" }}
                  />

                  {/* Bottom overlay */}
                  <Box
                    pos="absolute"
                    bottom={rem(24)}
                    left={rem(24)}
                    right={rem(24)}
                    p="lg"
                    bg="rgba(255, 255, 255, 0.9)" // white/90
                    style={{
                      backdropFilter: "blur(4px)",
                      borderRadius: rem(12),
                      border: "1px solid rgba(198, 167, 94, 0.2)", // soft-gold/20
                    }}
                  >
                    <Flex align="center" gap="lg">
                      <Box
                        w={rem(48)}
                        h={rem(48)}
                        bg="soft-gold"
                        style={{ borderRadius: rem(8) }}
                        display="flex"
                      >
                        <Text c="white" fz="lg">
                          QR
                        </Text>
                      </Box>
                      <Box>
                        <Text fw={700} c="dark-brown">
                          Sistem RSVP Modern
                        </Text>
                        <Text fz="xs" c="dark-brown" opacity={0.6}>
                          Update instan kehadiran tamu Anda
                        </Text>
                      </Box>
                    </Flex>
                  </Box>
                </Box>
              </Box>
            </Flex>
          </Container>
        </Box>

        {/* Section Keunggulan */}
        <Box
          py={rem(96)}
          bg="rgba(255, 255, 255, 0.5)" // white/50
        >
          <Container size="lg" px="md">
            <Box
              ta="center"
              mb={rem(80)}
              style={{ maxWidth: rem(896), margin: "0 auto" }}
            >
              <Text fz="xs" fw={700} tt="uppercase" c="soft-gold" mb={rem(12)}>
                Keunggulan di Setiap Piksel
              </Text>
              <Text
                fz={{ base: 32, lg: 36 }}
                fw={700}
                c="dark-brown"
                mb={rem(24)}
              >
                Mengapa Pilih Kami?
              </Text>
              <Box
                w={rem(80)}
                h={rem(4)}
                bg="soft-gold"
                style={{ margin: "0 auto" }}
              />
            </Box>

            <Flex
              gap={rem(32)}
              direction={{ base: "column", md: "row" }}
              wrap="wrap"
            >
              {/* Card 1 */}
              <Box
                p="xl"
                bg="cream-soft"
                style={{
                  borderRadius: rem(16),
                  border: "1px solid rgba(198, 167, 94, 0.1)", // soft-gold/10
                  transition: "all 0.3s ease",
                  flex: 1,
                  minWidth: rem(280),
                }}
                mah={rem(320)}
                opacity={0.7}
              >
                <Box
                  w={rem(56)}
                  h={rem(56)}
                  bg="rgba(198, 167, 94, 0.1)" // soft-gold/10
                  style={{
                    borderRadius: rem(12),
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: rem(24),
                    transition: "all 0.3s ease",
                  }}
                  mah={rem(56)}
                >
                  <Text c="soft-gold" fz="lg">
                    🌿
                  </Text>
                </Box>
                <Text fz={rem(24)} fw={700} mb="lg" c="dark-brown">
                  Ramah Lingkungan
                </Text>
                <Text
                  fz="sm"
                  c="dark-brown"
                  opacity={0.6}
                  style={{ lineHeight: 1.6 }}
                >
                  Kurangi limbah kertas dengan undangan digital elegan yang
                  tetap terasa personal dan premium.
                </Text>
              </Box>

              {/* Card 2 */}
              <Box
                p="xl"
                bg="cream-soft"
                style={{
                  borderRadius: rem(16),
                  border: "1px solid rgba(198, 167, 94, 0.1)", // soft-gold/10
                  transition: "all 0.3s ease",
                  flex: 1,
                  minWidth: rem(280),
                }}
                mah={rem(320)}
                opacity={0.7}
              >
                <Box
                  w={rem(56)}
                  h={rem(56)}
                  bg="rgba(198, 167, 94, 0.1)" // soft-gold/10
                  style={{
                    borderRadius: rem(12),
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: rem(24),
                    transition: "all 0.3s ease",
                  }}
                  mah={rem(56)}
                >
                  <Text c="soft-gold" fz="lg">
                    ⏰
                  </Text>
                </Box>
                <Text fz={rem(24)} fw={700} mb="lg" c="dark-brown">
                  RSVP Real-time
                </Text>
                <Text
                  fz="sm"
                  c="dark-brown"
                  opacity={0.6}
                  style={{ lineHeight: 1.6 }}
                >
                  Kelola daftar tamu dengan mudah lewat notifikasi instan dan
                  data kehadiran otomatis.
                </Text>
              </Box>

              {/* Card 3 */}
              <Box
                p="xl"
                bg="cream-soft"
                style={{
                  borderRadius: rem(16),
                  border: "1px solid rgba(198, 167, 94, 0.1)", // soft-gold/10
                  transition: "all 0.3s ease",
                  flex: 1,
                  minWidth: rem(280),
                }}
                mah={rem(320)}
                opacity={0.7}
              >
                <Box
                  w={rem(56)}
                  h={rem(56)}
                  bg="rgba(198, 167, 94, 0.1)" // soft-gold/10
                  style={{
                    borderRadius: rem(12),
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: rem(24),
                    transition: "all 0.3s ease",
                  }}
                  mah={rem(56)}
                >
                  <Text c="soft-gold" fz="lg">
                    📍
                  </Text>
                </Box>
                <Text fz={rem(24)} fw={700} mb="lg" c="dark-brown">
                  Peta Pintar
                </Text>
                <Text
                  fz="sm"
                  c="dark-brown"
                  opacity={0.6}
                  style={{ lineHeight: 1.6 }}
                >
                  Bantu tamu sampai tepat waktu dengan integrasi Google Maps dan
                  pin lokasi acara yang presisi.
                </Text>
              </Box>

              {/* Card 4 */}
              <Box
                p="xl"
                bg="cream-soft"
                style={{
                  borderRadius: rem(16),
                  border: "1px solid rgba(198, 167, 94, 0.1)", // soft-gold/10
                  transition: "all 0.3s ease",
                  flex: 1,
                  minWidth: rem(280),
                }}
                mah={rem(320)}
                opacity={0.7}
              >
                <Box
                  w={rem(56)}
                  h={rem(56)}
                  bg="rgba(198, 167, 94, 0.1)" // soft-gold/10
                  style={{
                    borderRadius: rem(12),
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: rem(24),
                    transition: "all 0.3s ease",
                  }}
                  mah={rem(56)}
                >
                  <Text c="soft-gold" fz="lg">
                    🎵
                  </Text>
                </Box>
                <Text fz={rem(24)} fw={700} mb="lg" c="dark-brown">
                  Musik Latar
                </Text>
                <Text
                  fz="sm"
                  c="dark-brown"
                  opacity={0.6}
                  style={{ lineHeight: 1.6 }}
                >
                  Atur suasana dengan playlist pilihan yang langsung terputar
                  saat tamu membuka tautan undangan.
                </Text>
              </Box>
            </Flex>
          </Container>
        </Box>

        {/* Section Harga */}
        <Box py={rem(96)} bg="cream-soft">
          <Container size="lg" px="md">
            <Box ta="center" mb={rem(64)}>
              <Text
                fz={{ base: 32, lg: 36 }}
                fw={700}
                c="dark-brown"
                mb={rem(8)}
              >
                Daftar Harga
              </Text>
              <Text c="dark-brown" opacity={0.6}>
                Pilih paket terbaik untuk momen perayaan spesial Anda
              </Text>
            </Box>

            <Flex
              gap={rem(32)}
              direction={{ base: "column", md: "row" }}
              justify="stretch"
            >
              {/* Package 1 - Elegance Lite */}
              <Box
                bg="white"
                p="xl"
                style={{
                  borderRadius: rem(16),
                  border: "1px solid rgba(198, 167, 94, 0.1)", // soft-gold/10
                  transition: "all 0.3s ease",
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                }}
                mah={rem(600)}
              >
                <Text fz={rem(24)} fw={700} mb="xs" c="dark-brown">
                  Elegance Lite
                </Text>
                <Text
                  fz="sm"
                  c="dark-brown"
                  opacity={0.5}
                  mb={rem(24)}
                  fw={500}
                >
                  Untuk acara intim & keluarga
                </Text>

                <Box mb={rem(32)}>
                  <Text span fw={700} c="dark-brown" fz={rem(32)}>
                    Rp 99rb
                  </Text>
                  <Text span fz="sm" c="dark-brown" opacity={0.5}>
                    /acara
                  </Text>
                </Box>

                <Box component="ul" style={{ flex: 1 }} mb={rem(40)}>
                  <Box
                    component="li"
                    fz="sm"
                    c="dark-brown"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: rem(12),
                      marginBottom: rem(16),
                    }}
                  >
                    <Text c="soft-gold" fz="sm">
                      ✓
                    </Text>{" "}
                    5 Tema Dasar
                  </Box>
                  <Box
                    component="li"
                    fz="sm"
                    c="dark-brown"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: rem(12),
                      marginBottom: rem(16),
                    }}
                  >
                    <Text c="soft-gold" fz="sm">
                      ✓
                    </Text>{" "}
                    Daftar Tamu Tak Terbatas
                  </Box>
                  <Box
                    component="li"
                    fz="sm"
                    c="dark-brown"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: rem(12),
                      marginBottom: rem(16),
                    }}
                  >
                    <Text c="soft-gold" fz="sm">
                      ✓
                    </Text>{" "}
                    Integrasi Musik
                  </Box>
                  <Box
                    component="li"
                    fz="sm"
                    c="dark-brown"
                    opacity={0.3}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: rem(12),
                      marginBottom: rem(16),
                    }}
                  >
                    <Text fz="sm">×</Text> Domain Kustom
                  </Box>
                </Box>

                <Button
                  variant="outline"
                  color="soft-gold"
                  bg="transparent"
                  c="soft-gold"
                  fw={700}
                  fz="md"
                  px="xl"
                  py="md"
                  radius="xl"
                  mah={rem(50)}
                  styles={(theme) => ({
                    root: {
                      borderWidth: rem(2),
                      borderColor: "rgba(198, 167, 94, 0.2)", // soft-gold/20
                      "&:hover": {
                        backgroundColor: "rgba(198, 167, 94, 0.05)", // soft-gold/5
                      },
                    },
                  })}
                >
                  Pilih Paket
                </Button>
              </Box>

              {/* Package 2 - Royal Signature (Popular) */}
              <Box
                bg="white"
                p="xl"
                style={{
                  borderRadius: rem(16),
                  border: `${rem(4)} solid var(--mantine-color-soft-gold)`,
                  transition: "all 0.3s ease",
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  position: "relative",
                  transform: "scale(1.05)",
                  zIndex: 10,
                  boxShadow: "0 24px 48px rgba(0, 0, 0, 0.1)",
                }}
                mah={rem(650)}
              >
                <Box
                  pos="absolute"
                  top={rem(-10)}
                  left="50%"
                  style={{
                    transform: "translateX(-50%)",
                    backgroundColor: "var(--mantine-color-soft-gold)",
                    color: "white",
                    px: rem(24),
                    py: rem(4),
                    textTransform: "uppercase",
                    fontSize: "0.75rem",
                    fontWeight: "bold",
                    letterSpacing: "0.05em",
                    borderRadius: rem(50),
                  }}
                >
                  Paling Populer
                </Box>

                <Text fz={rem(24)} fw={700} mb="xs" c="dark-brown" mt={rem(20)}>
                  Royal Signature
                </Text>
                <Text
                  fz="sm"
                  c="dark-brown"
                  opacity={0.5}
                  mb={rem(24)}
                  fw={500}
                >
                  Pengalaman pernikahan lengkap
                </Text>

                <Box mb={rem(32)}>
                  <Text span fw={700} c="dark-brown" fz={rem(32)}>
                    Rp 249rb
                  </Text>
                  <Text span fz="sm" c="dark-brown" opacity={0.5}>
                    /acara
                  </Text>
                </Box>

                <Box component="ul" style={{ flex: 1 }} mb={rem(40)}>
                  <Box
                    component="li"
                    fz="sm"
                    c="dark-brown"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: rem(12),
                      marginBottom: rem(16),
                    }}
                  >
                    <Text c="soft-gold" fz="sm" fw={700}>
                      ✓
                    </Text>{" "}
                    Akses Semua Tema
                  </Box>
                  <Box
                    component="li"
                    fz="sm"
                    c="dark-brown"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: rem(12),
                      marginBottom: rem(16),
                    }}
                  >
                    <Text c="soft-gold" fz="sm">
                      ✓
                    </Text>{" "}
                    Dashboard RSVP Lanjutan
                  </Box>
                  <Box
                    component="li"
                    fz="sm"
                    c="dark-brown"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: rem(12),
                      marginBottom: rem(16),
                    }}
                  >
                    <Text c="soft-gold" fz="sm">
                      ✓
                    </Text>{" "}
                    Galeri Foto & Video
                  </Box>
                  <Box
                    component="li"
                    fz="sm"
                    c="dark-brown"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: rem(12),
                      marginBottom: rem(16),
                    }}
                  >
                    <Text c="soft-gold" fz="sm">
                      ✓
                    </Text>{" "}
                    Buku Tamu Digital
                  </Box>
                  <Box
                    component="li"
                    fz="sm"
                    c="dark-brown"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: rem(12),
                      marginBottom: rem(16),
                    }}
                  >
                    <Text c="soft-gold" fz="sm">
                      ✓
                    </Text>{" "}
                    Tautan Undangan Kustom
                  </Box>
                </Box>

                <Button
                  bg="soft-gold"
                  c="white"
                  fw={700}
                  fz="md"
                  px="xl"
                  py="md"
                  radius="xl"
                  mah={rem(50)}
                  style={{
                    boxShadow: "0 12px 24px rgba(198, 167, 94, 0.3)",
                  }}
                >
                  Pilih Premium
                </Button>
              </Box>

              {/* Package 3 - Heritage Bespoke */}
              <Box
                bg="white"
                p="xl"
                style={{
                  borderRadius: rem(16),
                  border: "1px solid rgba(198, 167, 94, 0.1)", // soft-gold/10
                  transition: "all 0.3s ease",
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                }}
                mah={rem(600)}
              >
                <Text fz={rem(24)} fw={700} mb="xs" c="dark-brown">
                  Heritage Bespoke
                </Text>
                <Text
                  fz="sm"
                  c="dark-brown"
                  opacity={0.5}
                  mb={rem(24)}
                  fw={500}
                >
                  Kebutuhan kustom penuh
                </Text>

                <Box mb={rem(32)}>
                  <Text span fw={700} c="dark-brown" fz={rem(32)}>
                    Rp 499rb
                  </Text>
                  <Text span fz="sm" c="dark-brown" opacity={0.5}>
                    /acara
                  </Text>
                </Box>

                <Box component="ul" style={{ flex: 1 }} mb={rem(40)}>
                  <Box
                    component="li"
                    fz="sm"
                    c="dark-brown"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: rem(12),
                      marginBottom: rem(16),
                    }}
                  >
                    <Text c="soft-gold" fz="sm">
                      ✓
                    </Text>{" "}
                    Permintaan Tema Kustom
                  </Box>
                  <Box
                    component="li"
                    fz="sm"
                    c="dark-brown"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: rem(12),
                      marginBottom: rem(16),
                    }}
                  >
                    <Text c="soft-gold" fz="sm">
                      ✓
                    </Text>{" "}
                    Nama Domain Kustom
                  </Box>
                  <Box
                    component="li"
                    fz="sm"
                    c="dark-brown"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: rem(12),
                      marginBottom: rem(16),
                    }}
                  >
                    <Text c="soft-gold" fz="sm">
                      ✓
                    </Text>{" "}
                    Dukungan Prioritas 24/7
                  </Box>
                  <Box
                    component="li"
                    fz="sm"
                    c="dark-brown"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: rem(12),
                      marginBottom: rem(16),
                    }}
                  >
                    <Text c="soft-gold" fz="sm">
                      ✓
                    </Text>{" "}
                    Branding White Label
                  </Box>
                </Box>

                <Button
                  variant="outline"
                  color="soft-gold"
                  bg="transparent"
                  c="soft-gold"
                  fw={700}
                  fz="md"
                  px="xl"
                  py="md"
                  radius="xl"
                  mah={rem(50)}
                  styles={(theme) => ({
                    root: {
                      borderWidth: rem(2),
                      borderColor: "rgba(198, 167, 94, 0.2)", // soft-gold/20
                      "&:hover": {
                        backgroundColor: "rgba(198, 167, 94, 0.05)", // soft-gold/5
                      },
                    },
                  })}
                >
                  Hubungi Sales
                </Button>
              </Box>
            </Flex>
          </Container>
        </Box>

        {/* Section Testimonial */}
        <Box
          py={rem(96)}
          bg="dark-brown"
          c="cream-soft"
          style={{ overflow: "hidden" }}
        >
          <Container size="lg" px="md">
            <Flex
              direction={{ base: "column", md: "row" }}
              justify="space-between"
              align="flex-end"
              gap={rem(40)}
              mb={rem(80)}
            >
              <Box style={{ maxWidth: rem(680) }}>
                <Text fz={{ base: 32, lg: 40 }} fw={700} mb={rem(24)}>
                  Momen Bersama,{" "}
                  <Text span style={{ display: "block" }}>
                    Kisah Tak Lekang Waktu
                  </Text>
                </Text>
                <Text opacity={0.6}>
                  Dengarkan apa yang dikatakan para pasangan bahagia kami
                  tentang perjalanan digital mereka bersama Rajutmomen.
                </Text>
              </Box>

              <Flex gap="md">
                <Button
                  variant="subtle"
                  color="cream-soft"
                  c="cream-soft"
                  size="lg"
                  style={{
                    border: "1px solid rgba(246, 241, 233, 0.2)", // cream-soft/20
                    padding: rem(12),
                  }}
                  mah={rem(48)}
                  styles={(theme) => ({
                    root: {
                      "&:hover": {
                        backgroundColor: "var(--mantine-color-soft-gold)",
                        borderColor: "var(--mantine-color-soft-gold)",
                      },
                    },
                  })}
                >
                  <Text fz="xl">&lt;</Text>
                </Button>
                <Button
                  variant="subtle"
                  color="cream-soft"
                  c="cream-soft"
                  size="lg"
                  style={{
                    border: "1px solid rgba(246, 241, 233, 0.2)", // cream-soft/20
                    padding: rem(12),
                  }}
                  mah={rem(48)}
                  styles={(theme) => ({
                    root: {
                      "&:hover": {
                        backgroundColor: "var(--mantine-color-soft-gold)",
                        borderColor: "var(--mantine-color-soft-gold)",
                      },
                    },
                  })}
                >
                  <Text fz="xl">&gt;</Text>
                </Button>
              </Flex>
            </Flex>

            <Flex gap={rem(48)} direction={{ base: "column", lg: "row" }}>
              {/* Testimonial Card */}
              <Box
                bg="rgba(246, 241, 233, 0.05)" // cream-soft/5
                p={rem(48)}
                style={{
                  borderRadius: rem(24),
                  backdropFilter: "blur(4px)",
                  border: "1px solid rgba(246, 241, 233, 0.1)", // cream-soft/10
                  flex: 1,
                }}
              >
                <Text fz="5xl" c="soft-gold" mb={rem(32)}>
                  ❝
                </Text>
                <Text
                  fz={{ base: 20, lg: 24 }}
                  style={{ fontStyle: "italic", fontWeight: 300 }}
                  mb={rem(40)}
                  lh={1.6}
                >
                  {`"Tema-temanya sungguh menakjubkan. Kami menerima begitu banyak pujian dari tamu tentang betapa elegan dan modernnya undangan digital kami. Ini membuat seluruh proses perencanaan jadi jauh lebih berkelas!"`}
                </Text>

                <Flex align="center" gap={rem(16)}>
                  <Box
                    w={rem(56)}
                    h={rem(56)}
                    bg="gray"
                    style={{
                      borderRadius: "50%",
                      border: `2px solid var(--mantine-color-soft-gold)`,
                    }}
                  />
                  <Box>
                    <Text fw={700} fz="lg">
                      Anisa & Rizky
                    </Text>
                    <Text fz="sm" opacity={0.4}>
                      Menikah Okt 2023
                    </Text>
                  </Box>
                </Flex>
              </Box>

              {/* Wedding Image - Hidden on mobile */}
              <Box
                style={{
                  borderRadius: rem(24),
                  overflow: "hidden",
                  flex: 1,
                  display: "none",
                  lg: { display: "block" },
                }}
              >
                <Box
                  w="100%"
                  h={rem(500)}
                  bg="gray"
                  style={{
                    objectFit: "cover",
                    opacity: 0.6,
                  }}
                />
                <Box
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, var(--mantine-color-dark-brown), transparent)",
                  }}
                />
              </Box>
            </Flex>
          </Container>
        </Box>

        {/* Section Studio */}
        <Box py={rem(96)} bg="cream-soft">
          <Container size="lg" px="md">
            <Box
              bg="rgba(255, 255, 255, 0.7)" // white/70
              style={{
                borderRadius: rem(24),
                overflow: "hidden",
                boxShadow: "0 1px 2px rgba(0, 0, 0, 0.05)",
                border: "1px solid rgba(198, 167, 94, 0.1)", // soft-gold/10
              }}
              mah={rem(500)}
            >
              <Flex direction={{ base: "column", lg: "row" }}>
                <Box p={rem(64)} style={{ flex: 1 }} mah={rem(500)}>
                  <Text fz={rem(32)} fw={700} mb={rem(24)} c="dark-brown">
                    Kunjungi Studio Kami
                  </Text>
                  <Text
                    c="dark-brown"
                    opacity={0.6}
                    mb={rem(32)}
                    style={{ lineHeight: 1.6 }}
                  >
                    Ingin mendiskusikan desain kustom secara langsung? Kunjungi
                    studio kreatif kami di jantung kota Jakarta. Kami akan
                    membantu merajut impian digital Anda menjadi nyata.
                  </Text>

                  <Box mb={rem(32)}>
                    <Flex align="flex-start" gap={rem(16)} mb="md">
                      <Text c="soft-gold" fz="lg">
                        📍
                      </Text>
                      <Text fz="sm">
                        Jalan Senopati No. 42, Kebayoran Baru, Jakarta Selatan
                      </Text>
                    </Flex>
                    <Flex align="flex-start" gap={rem(16)}>
                      <Text c="soft-gold" fz="lg">
                        📞
                      </Text>
                      <Text fz="sm">+62 21 5550 1234</Text>
                    </Flex>
                  </Box>

                  <Button
                    bg="soft-gold"
                    c="white"
                    fw={700}
                    fz="md"
                    px="xl"
                    py="md"
                    radius="lg"
                    mah={rem(48)}
                    style={{
                      boxShadow: "0 4px 16px rgba(198, 167, 94, 0.2)",
                    }}
                    styles={(theme) => ({
                      root: {
                        "&:hover": {
                          backgroundColor: theme.colors["soft-gold"][6],
                        },
                      },
                    })}
                  >
                    Dapatkan Petunjuk Arah
                  </Button>
                </Box>

                <Box
                  style={{
                    flex: 1,
                    minHeight: rem(400),
                    maxHeight: rem(500),
                    overflow: "hidden",
                  }}
                >
                  <Box
                    w="100%"
                    h="100%"
                    bg="gray"
                    style={{
                      objectFit: "cover",
                    }}
                  />
                </Box>
              </Flex>
            </Box>
          </Container>
        </Box>

        {/* Footer */}
        <Box
          pt={rem(80)}
          pb={rem(40)}
          bg="cream-soft"
          style={{ borderTop: "1px solid rgba(198, 167, 94, 0.1)" }} // soft-gold/10
        >
          <Container size="lg" px="md">
            <Box>
              <Flex
                direction={{ base: "column", md: "row" }}
                gap={rem(48)}
                mb={rem(64)}
              >
                {/* Company Info */}
                <Box style={{ flex: 1 }}>
                  <Text fw={700} size="xl" c="soft-gold" mb={rem(24)}>
                    RAJUT
                    <span style={{ color: "var(--mantine-color-dark-brown)" }}>
                      MOMEN
                    </span>
                  </Text>
                  <Text
                    fz="sm"
                    c="dark-brown"
                    opacity={0.6}
                    mb={rem(32)}
                    style={{ lineHeight: 1.6, maxWidth: rem(300) }}
                  >
                    Melestarikan keindahan perayaan Anda melalui pengalaman
                    undangan digital premium.
                  </Text>

                  <Flex gap="md">
                    <Button
                      variant="subtle"
                      color="soft-gold"
                      c="soft-gold"
                      size="md"
                      style={{
                        backgroundColor: "rgba(198, 167, 94, 0.1)", // soft-gold/10
                        padding: rem(10),
                        borderRadius: rem(50),
                      }}
                      mah={rem(40)}
                      styles={(theme) => ({
                        root: {
                          "&:hover": {
                            backgroundColor: "var(--mantine-color-soft-gold)",
                            color: "white",
                          },
                        },
                      })}
                    >
                      f
                    </Button>
                    <Button
                      variant="subtle"
                      color="soft-gold"
                      c="soft-gold"
                      size="md"
                      style={{
                        backgroundColor: "rgba(198, 167, 94, 0.1)", // soft-gold/10
                        padding: rem(10),
                        borderRadius: rem(50),
                      }}
                      mah={rem(40)}
                      styles={(theme) => ({
                        root: {
                          "&:hover": {
                            backgroundColor: "var(--mantine-color-soft-gold)",
                            color: "white",
                          },
                        },
                      })}
                    >
                      ig
                    </Button>
                    <Button
                      variant="subtle"
                      color="soft-gold"
                      c="soft-gold"
                      size="md"
                      style={{
                        backgroundColor: "rgba(198, 167, 94, 0.1)", // soft-gold/10
                        padding: rem(10),
                        borderRadius: rem(50),
                      }}
                      mah={rem(40)}
                      styles={(theme) => ({
                        root: {
                          "&:hover": {
                            backgroundColor: "var(--mantine-color-soft-gold)",
                            color: "white",
                          },
                        },
                      })}
                    >
                      ✉
                    </Button>
                  </Flex>
                </Box>

                {/* Links Columns */}
                <Flex
                  direction={{ base: "column", lg: "row" }}
                  gap={rem(48)}
                  style={{ flex: 2 }}
                >
                  {/* Company Links */}
                  <Box>
                    <Text fw={700} mb={rem(24)} c="dark-brown">
                      Perusahaan
                    </Text>
                    <Box
                      component="ul"
                      style={{ listStyle: "none", padding: 0 }}
                    >
                      <Box component="li" mb="md">
                        <Anchor
                          c="dark-brown"
                          opacity={0.6}
                          fz="sm"
                          href="#"
                          style={{ display: "block" }}
                        >
                          Tentang Kami
                        </Anchor>
                      </Box>
                      <Box component="li" mb="md">
                        <Anchor
                          c="dark-brown"
                          opacity={0.6}
                          fz="sm"
                          href="#"
                          style={{ display: "block" }}
                        >
                          Proses Kami
                        </Anchor>
                      </Box>
                      <Box component="li" mb="md">
                        <Anchor
                          c="dark-brown"
                          opacity={0.6}
                          fz="sm"
                          href="#"
                          style={{ display: "block" }}
                        >
                          Karir
                        </Anchor>
                      </Box>
                      <Box component="li" mb="md">
                        <Anchor
                          c="dark-brown"
                          opacity={0.6}
                          fz="sm"
                          href="#"
                          style={{ display: "block" }}
                        >
                          Kontak
                        </Anchor>
                      </Box>
                    </Box>
                  </Box>

                  {/* Resources Links */}
                  <Box>
                    <Text fw={700} mb={rem(24)} c="dark-brown">
                      Sumber Daya
                    </Text>
                    <Box
                      component="ul"
                      style={{ listStyle: "none", padding: 0 }}
                    >
                      <Box component="li" mb="md">
                        <Anchor
                          c="dark-brown"
                          opacity={0.6}
                          fz="sm"
                          href="#"
                          style={{ display: "block" }}
                        >
                          Galeri Tema
                        </Anchor>
                      </Box>
                      <Box component="li" mb="md">
                        <Anchor
                          c="dark-brown"
                          opacity={0.6}
                          fz="sm"
                          href="#"
                          style={{ display: "block" }}
                        >
                          Dokumentasi
                        </Anchor>
                      </Box>
                      <Box component="li" mb="md">
                        <Anchor
                          c="dark-brown"
                          opacity={0.6}
                          fz="sm"
                          href="#"
                          style={{ display: "block" }}
                        >
                          Detail Harga
                        </Anchor>
                      </Box>
                      <Box component="li" mb="md">
                        <Anchor
                          c="dark-brown"
                          opacity={0.6}
                          fz="sm"
                          href="#"
                          style={{ display: "block" }}
                        >
                          Program Afiliasi
                        </Anchor>
                      </Box>
                    </Box>
                  </Box>

                  {/* Newsletter */}
                  <Box style={{ maxWidth: rem(300) }}>
                    <Text fw={700} mb={rem(24)} c="dark-brown">
                      Newsletter
                    </Text>
                    <Text fz="sm" c="dark-brown" opacity={0.6} mb={rem(16)}>
                      Dapatkan update tema terbaru dan tips pernikahan.
                    </Text>

                    <Box component="form" style={{ spaceY: rem(12) }}>
                      <input
                        type="email"
                        placeholder="Alamat Email"
                        style={{
                          width: "100%",
                          padding: `${rem(12)} ${rem(16)}`,
                          borderRadius: rem(8),
                          border: "1px solid rgba(198, 167, 94, 0.1)", // soft-gold/10
                          backgroundColor: "white",
                          fontSize: "0.875rem",
                          color: "var(--mantine-color-dark-brown)",
                        }}
                      />
                      <Button
                        bg="soft-gold"
                        c="white"
                        fw={700}
                        fz="sm"
                        w="100%"
                        py={rem(12)}
                        radius="lg"
                        style={{
                          boxShadow: "0 4px 8px rgba(198, 167, 94, 0.2)",
                        }}
                        styles={(theme) => ({
                          root: {
                            "&:hover": {
                              backgroundColor: theme.colors["soft-gold"][6],
                            },
                          },
                        })}
                      >
                        Berlangganan
                      </Button>
                    </Box>
                  </Box>
                </Flex>
              </Flex>

              <Box
                pt={rem(32)}
                style={{ borderTop: "1px solid rgba(198, 167, 94, 0.05)" }}
                ta="center"
              >
                <Text fz="xs" c="dark-brown" opacity={0.4} fw={500}>
                  © 2024 Rajutmomen. Dibuat dengan keanggunan untuk kisah abadi
                  Anda.
                </Text>
              </Box>
            </Box>
          </Container>
        </Box>
      </AppShell.Main>
    </AppShell>
  );
}
