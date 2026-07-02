import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import connectDB from "@/lib/db/mongoose";
import { Usuario } from "@/lib/models";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { nombre, email, password, telefono, cedula } = body as {
      nombre?: string;
      email?: string;
      password?: string;
      telefono?: string;
      cedula?: string;
    };

    if (!nombre || !email || !password) {
      return NextResponse.json(
        { error: "Nombre, correo y contraseña son obligatorios." },
        { status: 400 },
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { error: "La contraseña debe tener al menos 8 caracteres." },
        { status: 400 },
      );
    }

    const emailNormalizado = email.trim().toLowerCase();

    await connectDB();

    const existente = await Usuario.findOne({ email: emailNormalizado }).lean();
    if (existente) {
      return NextResponse.json(
        { error: "Ya existe una cuenta con ese correo." },
        { status: 409 },
      );
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const usuario = await Usuario.create({
      nombre,
      email: emailNormalizado,
      password: passwordHash,
      telefono: telefono || undefined,
      cedula: cedula || undefined,
      rol: "alumna",
      estado: "activo",
    });

    return NextResponse.json({ id: usuario._id.toString() }, { status: 201 });
  } catch (error) {
    console.error("Error en /api/registro:", error);
    return NextResponse.json(
      { error: "No pudimos crear tu cuenta. Intenta de nuevo." },
      { status: 500 },
    );
  }
}
