/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import { Text } from "@mantine/core";
import { signOut, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function CustomerServicePage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/signin");
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }
  return (
    <div>
      <Text size="xl" fw={700}>
        Customer Service
      </Text>
      <Text mt="sm" c="dimmed">
        Kelola bantuan dan dukungan pelanggan di sini.
      </Text>

      <div className="min-h-screen bg-gray-100 p-8">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">
          <p className="text-gray-600 mb-6">
            Selamat datang,{" "}
            <span className="font-semibold">{session?.user?.name}</span>!
          </p>
          <p className="text-gray-600 mb-6">Email: {session?.user?.email}</p>

          <button
            onClick={() => signOut({ callbackUrl: "/auth/signin" })}
            className="bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
