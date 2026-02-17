"use client"
// app/[slug]/page.tsx

import InvitationContent from "@/components/InvitationContent/InvitationContentView";
import { Box } from "@mantine/core";

export default function PublicInvitationPage({
  params,
}: {
  params: { slug: string };
}) {
  return (
    <Box
      // Force mobile view even on desktop
      style={{
        width: "100%",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        overflow: "auto",
        backgroundColor: "#f5f5f5",
        // padding: "16px 0",
      }}
    >
      <Box
        // Mobile frame simulation
        w={500}
        maw="100%"
        style={{
          minHeight: "100%",
          border: "1px solid #e0e0e0",
        //   borderRadius: "16px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
          overflow: "hidden",
          backgroundColor: "white",
        }}
      >
        <InvitationContent slug={params.slug} />
      </Box>
    </Box>
  );
}
