"use client";
import { useDisclosure } from "@mantine/hooks";
import classes from "./LandingPage.module.css";
import {
  AppShell,
  Group,
  Burger,
  UnstyledButton,
  Text,
  Box,
} from "@mantine/core";
import { useRouter } from "next/navigation";
import { routerPage } from "@/lib/routerPage";

export function LandingPage() {
  const router = useRouter();
  const [opened, { toggle }] = useDisclosure();

  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{
        width: 300,
        breakpoint: "sm",
        collapsed: { desktop: true, mobile: !opened },
      }}
      // padding="md"
    >
      <AppShell.Header>
        <Group h="100%" px="md">
          <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
          <Group justify="space-between" style={{ flex: 1 }}>
            <Text fw={700} size="xl">
              Rajoetmomen
            </Text>
            <Group ml="xl" gap={0} visibleFrom="sm">
              <UnstyledButton className={classes.control}>Home</UnstyledButton>
              <UnstyledButton className={classes.control}>
                Price List
              </UnstyledButton>
              <UnstyledButton className={classes.control}>
                Contacts
              </UnstyledButton>
              <UnstyledButton className={classes.control}>
                Support
              </UnstyledButton>
              <UnstyledButton
                onClick={() => router.push(routerPage.signin)}
                className={classes.control}
              >
                Login
              </UnstyledButton>
            </Group>
          </Group>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar py="md" px={4}>
        <UnstyledButton className={classes.control}>Home</UnstyledButton>
        <UnstyledButton className={classes.control}>Price List</UnstyledButton>
        <UnstyledButton className={classes.control}>Contacts</UnstyledButton>
        <UnstyledButton className={classes.control}>Support</UnstyledButton>
        <UnstyledButton className={classes.control}>Login</UnstyledButton>
      </AppShell.Navbar>

      <AppShell.Main>
        <Box m={"auto"} bg={"gray"} h={"100vh"}>COOMING SOON</Box>
      </AppShell.Main>
    </AppShell>
  );
}
