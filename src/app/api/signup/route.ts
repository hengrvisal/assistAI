import { hash } from "bcryptjs";
import { NextResponse } from "next/server";

import { db } from "~/server/db";

export async function POST(request: Request) {
  const { email, password, name } = (await request.json()) as {
    email?: string;
    password?: string;
    name?: string;
  };

  if (!email || !password) {
    return NextResponse.json(
      { message: "Email and password are required." },
      { status: 400 },
    );
  }

  const existingUser = await db.user.findUnique({ where: { email } });
  if (existingUser) {
    return NextResponse.json(
      { message: "An account with that email already exists." },
      { status: 409 },
    );
  }

  const passwordHash = await hash(password, 12);

  await db.user.create({
    data: {
      email,
      name,
      passwordHash,
    },
  });

  return NextResponse.json({ success: true });
}
