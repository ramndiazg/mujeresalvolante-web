import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { authConfig } from "./auth.config";
import connectDB from "@/lib/db/mongoose";
import { Usuario } from "@/lib/models";

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      async authorize(credentials) {
        const { email, password } = credentials as {
          email: string;
          password: string;
        };

        if (!email || !password) return null;

        await connectDB();
        const usuario = await Usuario.findOne({
          email: email.toLowerCase().trim(),
        }).lean();

        if (!usuario) return null;

        const passwordValido = await bcrypt.compare(password, usuario.password);
        if (!passwordValido) return null;

        if (usuario.estado !== "activo") return null;

        return {
          id: usuario._id.toString(),
          name: usuario.nombre,
          email: usuario.email,
          rol: usuario.rol,
        } as { id: string; name: string; email: string; rol: string };
      },
    }),
  ],
});
