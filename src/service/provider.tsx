"use client";

import { SessionProvider } from "next-auth/react";
import { MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";

export function ServiceProvider({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <MantineProvider>
        <Notifications />
        {children}
      </MantineProvider>
    </SessionProvider>
  );
}