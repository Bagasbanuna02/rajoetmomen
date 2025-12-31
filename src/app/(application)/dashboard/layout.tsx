"use client";

import { routerPage } from "@/lib/routerPage";
import {
  ActionIcon,
  AppShell,
  AppShellNavbar,
  Button,
  Group,
  Text,
  rem,
  useMantineTheme,
} from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import {
  IconCalendarEvent,
  IconHeadset,
  IconLayoutDashboard,
  IconReceipt,
} from "@tabler/icons-react";
import { usePathname, useRouter } from "next/navigation";

// Komponen item navigasi (reusable untuk Navbar & Footer)
const NavItem = ({
  label,
  icon,
  active,
  onClick,
  isFooter = false,
}: {
  label: string;
  icon: React.ReactNode;
  active: boolean;
  onClick: () => void;
  isFooter?: boolean;
}) => {
  const theme = useMantineTheme();
  const activeStyle = {
    backgroundColor: theme.colors[theme.primaryColor][6],
    color: theme.white,
    fontWeight: 600,
  };

  return (
    <Button
      variant={isFooter ? "subtle" : "transparent"}
      justify={isFooter ? "center" : "flex-start"}
      leftSection={isFooter ? null : icon}
      size={isFooter ? "lg" : "md"}
      onClick={onClick}
      style={active ? activeStyle : {}}
      w={isFooter ? "100%" : "auto"}
      h={isFooter ? rem(60) : "auto"}
    >
      {isFooter ? icon : label}
    </Button>
  );
};

export default function DashboardPage({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const theme = useMantineTheme();
  const isMobile = useMediaQuery(`(max-width: ${theme.breakpoints.md})`);
  const pathname = usePathname(); // opsional: deteksi active state berdasarkan route

  const normalizePath = (path: string) => path.replace(/\/+$/, "");
  // Simulasi active berdasarkan path (Anda bisa ganti logikanya)
  const isActive = (name: string) => {
    const routeMap: Record<string, string> = {
      Summary: routerPage.dashboardSummary, // misal: '/dashboard'
      Undangan: routerPage.dashboardInvitation, // misal: '/dashboard/undangan'
      Transaksi: routerPage.dashboardTransaction, // misal: '/dashboard/transaksi'
      "Customer Service": routerPage.dashboardCustomerService, // misal: '/dashboard/cs'
    };
    const normalizedTargetPath = normalizePath(routeMap[name]);
    if (!normalizedTargetPath) return false;

    // ✅ Prefix match: cek apakah pathname dimulai dengan path target
    // Contoh:
    //   pathname = '/dashboard/undangan/123'
    //   targetPath = '/dashboard/undangan'
    //   → true
    return pathname === normalizedTargetPath || pathname.startsWith(`${normalizedTargetPath}/`);
  };

  // Navigasi handler (ganti dengan router.push jika perlu)
  const handleNav = (path: string) => {
    router.push(path);
  };

  // Daftar menu
  const menuItems = [
    {
      name: "Summary",
      label: "Ringkasan",
      icon: <IconLayoutDashboard size={18} />,
      path: routerPage.dashboardSummary,
    },
    {
      name: "Undangan",
      label: "Undangan",
      icon: <IconCalendarEvent size={18} />,
      path: routerPage.dashboardInvitation,
    },
    {
      name: "Transaksi",
      label: "Transaksi",
      icon: <IconReceipt size={18} />,
      path: routerPage.dashboardTransaction,
    },
    {
      name: "Customer Service",
      label: "Bantuan",
      icon: <IconHeadset size={18} />,
      path: routerPage.dashboardCustomerService,
    },
  ];

  return (
    <AppShell
      navbar={{ width: 260, breakpoint: "md", collapsed: { mobile: true } }}
      footer={{ height: isMobile ? 60 : 0 }}
      padding="md"
    >
      {/* Navbar (hanya muncul ≥ md) */}
      <AppShellNavbar p="xs" hidden={isMobile}>
        <Text size="sm" fw={600} px="md" mb="xs" c="dimmed">
          MENU
        </Text>
        <Group justify="column" gap={4} px="md">
          {menuItems.map((item) => (
            <NavItem
              key={item.name}
              label={item.label}
              icon={item.icon}
              active={isActive(item.name)}
              onClick={() => handleNav(item.path)}
            />
          ))}
        </Group>
      </AppShellNavbar>

      {/* Konten Utama */}
      <AppShell.Main>{children}</AppShell.Main>

      {/* Footer (hanya muncul di mobile/tablet kecil) */}
      {isMobile && (
        <AppShell.Footer p={0} h={60} bg={"gray"} >
          <Group justify="space-around" h="100%" px="xs">
            {menuItems.map((item) => (
              //   <NavItem
              //     key={item.name}
              //     label={item.label}
              //     icon={item.icon}
              //     active={isActive(item.name)}
              //     onClick={() => handleNav(item.path)}
              //     isFooter
              //   />

              <ActionIcon key={item.name} onClick={() => handleNav(item.path)}>
                {item.icon}
              </ActionIcon>
            ))}
          </Group>
        </AppShell.Footer>
      )}
    </AppShell>
  );
}
