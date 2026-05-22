import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const applications =
    await prisma.application.findMany();

  return NextResponse.json(applications);
}

export async function POST(req: Request) {
  const body = await req.json();

  const app = await prisma.application.create({
    data: {
      appName: body.appName,
      schemaJSON: body.schemaJSON,
    },
  });

  return NextResponse.json(app);
}
