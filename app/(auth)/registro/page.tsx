"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegistroPage() {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsPending(true);

    const formData = new FormData(event.currentTarget);
    const body = {
      nombre: formData.get("nombre"),
      email: formData.get("email"),
      password: formData.get("password"),
      telefono: formData.get("telefono") || undefined,
      cedula: formData.get("cedula") || undefined,
    };

    try {
      const res = await fetch("/api/registro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        setError(data?.error ?? "No pudimos crear tu cuenta. Intenta de nuevo.");
        setIsPending(false);
        return;
      }

      router.push("/login?registrado=1");
    } catch {
      setError("No pudimos conectar con el servidor. Intenta de nuevo.");
      setIsPending(false);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-neutral-900">
          Crea tu cuenta
        </h1>
        <p className="mt-1 text-sm text-neutral-500">
          Regístrate para comenzar tu proceso de inscripción.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-1.5">
          <label htmlFor="nombre" className="text-sm font-medium text-neutral-700">
            Nombre completo
          </label>
          <input
            id="nombre"
            name="nombre"
            type="text"
            required
            autoComplete="name"
            className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-[#7A2048] focus:ring-2 focus:ring-[#7A2048]/20"
            placeholder="María Pérez"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="email" className="text-sm font-medium text-neutral-700">
            Correo electrónico
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-[#7A2048] focus:ring-2 focus:ring-[#7A2048]/20"
            placeholder="tucorreo@ejemplo.com"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="password" className="text-sm font-medium text-neutral-700">
            Contraseña
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-[#7A2048] focus:ring-2 focus:ring-[#7A2048]/20"
            placeholder="Mínimo 8 caracteres"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label htmlFor="telefono" className="text-sm font-medium text-neutral-700">
              Teléfono <span className="text-neutral-400">(opcional)</span>
            </label>
            <input
              id="telefono"
              name="telefono"
              type="tel"
              autoComplete="tel"
              className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-[#7A2048] focus:ring-2 focus:ring-[#7A2048]/20"
              placeholder="809-000-0000"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="cedula" className="text-sm font-medium text-neutral-700">
              Cédula <span className="text-neutral-400">(opcional)</span>
            </label>
            <input
              id="cedula"
              name="cedula"
              type="text"
              className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-[#7A2048] focus:ring-2 focus:ring-[#7A2048]/20"
              placeholder="000-0000000-0"
            />
          </div>
        </div>

        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="w-full rounded-lg bg-[#7A2048] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#671b3d] disabled:opacity-60"
        >
          {isPending ? "Creando cuenta..." : "Crear cuenta"}
        </button>
      </form>

      <p className="text-center text-sm text-neutral-500">
        ¿Ya tienes cuenta?{" "}
        <Link href="/login" className="font-medium text-[#7A2048] hover:underline">
          Inicia sesión
        </Link>
      </p>
    </div>
  );
}