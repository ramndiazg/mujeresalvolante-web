"use server";

import { signIn } from "@/auth";
import { AuthError } from "next-auth";
import { redirect } from "next/navigation";
import connectDB from "@/lib/db/mongoose";
import { Usuario } from "@/lib/models";

export type LoginState = {
  error?: string;
};

const RUTAS_POR_ROL: Record<string, string> = {
  alumna: "/dashboard",
  admin: "/admin",
  fundadora: "/contabilidad",
};

export async function loginAction(
  _prevState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = formData.get("email");
  const password = formData.get("password");

  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email ||
    !password
  ) {
    return { error: "Completa tu correo y contraseña." };
  }

  const emailNormalizado = email.toLowerCase().trim();

  try {
    await signIn("credentials", {
      email: emailNormalizado,
      password,
      redirect: false,
    });
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return { error: "Correo o contraseña incorrectos." };
        default:
          return { error: "No pudimos iniciar tu sesión. Intenta de nuevo." };
      }
    }
    throw error;
  }

  // Consultamos el rol directamente en la BD en vez de leerlo de auth(),
  // ya que la sesión recién creada no está disponible de forma síncrona
  // dentro del mismo Server Action.
  await connectDB();
  const usuario = await Usuario.findOne({ email: emailNormalizado }).lean();

  redirect(RUTAS_POR_ROL[usuario?.rol ?? ""] ?? "/login");
}
