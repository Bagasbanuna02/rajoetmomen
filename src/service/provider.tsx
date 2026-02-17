"use client";

import { SessionProvider } from "next-auth/react";
import { MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import { mantineTheme } from "@/theme/mantine-theme";

export function ServiceProvider({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <MantineProvider theme={mantineTheme}>
        <Notifications />
        {children}
      </MantineProvider>
    </SessionProvider>
  );
}