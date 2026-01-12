// Import styles of packages that you've installed.
// All packages except `@mantine/hooks` require styles imports
import "@mantine/core/styles.css";
import "@mantine/dates/styles.css";
import "@mantine/notifications/styles.css";

import { ColorSchemeScript, mantineHtmlProps } from "@mantine/core";
import { ServiceProvider } from "@/service/provider";

export const metadata = {
  title: "Rajoet Momen",
  description: "Aplikasi manajemen momen spesial untuk keluarga dan perayaan",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript />
      </head>
      <body suppressHydrationWarning>
        <ServiceProvider>{children}</ServiceProvider>
      </body>
    </html>
  );
}
