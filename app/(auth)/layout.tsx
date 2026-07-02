import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Panel de marca */}
      <div className="hidden lg:flex flex-col justify-between bg-[#7A2048] text-white p-12">
        <span className="text-sm tracking-widest uppercase text-white/70">
          Mujeres al Volante RD
        </span>

        <div className="space-y-4 max-w-md">
          <p className="text-3xl font-semibold leading-snug">
            Aprendiendo a conducir, porque queremos avanzar.
          </p>
          <p className="text-white/70">
            Desde 2017, más de 50,000 mujeres dominicanas han tomado el
            volante de su vida.
          </p>
        </div>

        <p className="text-xs text-white/50">
          Fundación Mujeres al Volante RD · Alcance nacional
        </p>
      </div>

      {/* Panel de formulario */}
      <div className="flex items-center justify-center p-6 sm:p-12 bg-white">
        <div className="w-full max-w-sm">{children}</div>
      </div>
    </div>
  );
}