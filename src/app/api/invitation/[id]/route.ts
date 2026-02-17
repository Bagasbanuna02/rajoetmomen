import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const { id } = params;
  console.log("ID", id);

  try {
    const data = await prisma.invitation.findMany({
      orderBy: { createdAt: "desc" },
      where: { userId: id },
      include: {
        category: true
      }
    });

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
