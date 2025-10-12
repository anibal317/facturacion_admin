import { prisma } from "@/lib/prisma";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

const passwordSchema = z.object({
  username: z.string().nonempty(),
  newPassword: z.string().min(6),
});

export async function POST(req: Request) {
  try {
    const { username, newPassword } = passwordSchema.parse(await req.json());

    const user = await prisma.user.findUnique({ where: { username } });
    if (!user) return NextResponse.json({ error: "Usuario no encontrado" }, { status: 404 });

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await prisma.user.update({
      where: { username },
      data: { password: hashedPassword },
    });

    return NextResponse.json({ message: "Contraseña actualizada correctamente" });
  } catch (error) {
    if (error instanceof z.ZodError) return NextResponse.json({ error: error.errors }, { status: 400 });
    console.error(error);
    return NextResponse.json({ error: "Error actualizando contraseña" }, { status: 500 });
  }
}
