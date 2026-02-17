/* eslint-disable @typescript-eslint/no-unused-vars */
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export { POST };

async function POST(request: Request, { params }: { params: { id: string } }) {
  const data = await request.json();
  console.log("DATA", data);

  const { title, slug, userId, categoryId } = data;

  try {
    const created = await prisma.invitation.create({
      data: {
        title: title,
        categoryId: categoryId,
        slug: slug,
        userId: userId,
      },
    });

    return NextResponse.json({ success: true, data: created });
  } catch (error) {
    console.log("Error Create Invitation");
    return NextResponse.json({ success: false, error: error });
  }
}
