import type { NextAuthConfig } from "next-auth";

export const authConfig: NextAuthConfig = {
  pages: {
    signIn: "/login",
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const path = nextUrl.pathname;

      const rutasAlumna =
        path.startsWith("/dashboard") || path.startsWith("/aula");
      const rutasAdmin = path.startsWith("/admin");
      const rutasFundadora = path.startsWith("/contabilidad");

      if (rutasFundadora) {
        return isLoggedIn && auth?.user?.rol === "fundadora";
      }
      if (rutasAdmin) {
        return (
          isLoggedIn &&
          (auth?.user?.rol === "admin" || auth?.user?.rol === "fundadora")
        );
      }
      if (rutasAlumna) {
        return isLoggedIn;
      }
      return true;
    },
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.rol = (user as { id?: string; rol?: string }).rol;
      }
      return token;
    },
    session({ session, token }) {
      if (token) {
        session.user.id = token.id as string;
        session.user.rol = token.rol as string;
      }
      return session;
    },
  },
  providers: [],
};
