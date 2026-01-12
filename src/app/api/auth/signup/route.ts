// src/app/api/auth/signup/route.ts
import { NextRequest, NextResponse } from "next/server";
import { hash } from "bcryptjs"; // install: bun add bcryptjs
import { prisma } from "@/lib/prisma"; // ← sesuaikan dengan setup DB Anda

// Jika belum pakai Prisma, ganti dengan mock atau ganti logika

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();
    console.log("DATA", email, password)

    // Validasi input
    if (!email || !password) {
      return NextResponse.json(
        { error: "Nama, email, dan password wajib diisi" },
        { status: 400 }
      );
    }

    // Cek apakah email sudah terdaftar
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: "Email sudah digunakan" },
        { status: 409 }
      );
    }

    // Hash password
    const hashedPassword = await hash(password, 12);

    // Simpan user baru
    await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
      },
    });

    // ✅ Berhasil
    return NextResponse.json(
      { message: "Akun berhasil dibuat. Silakan login." },
      { status: 201 }
    );
  } catch (error) {
    console.error("Signup error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan saat registrasi" },
      { status: 500 }
    );
  }
}
