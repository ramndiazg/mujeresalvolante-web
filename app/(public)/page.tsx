import Link from "next/link";

const pasos = [
  {
    numero: "01",
    titulo: "Te inscribes",
    descripcion:
      "Completa tu registro en línea. El pago es en efectivo, directamente en la institución.",
  },
  {
    numero: "02",
    titulo: "Avanzas por 3 sesiones",
    descripcion:
      "Contenido teórico en el aula virtual, en el orden pensado para que realmente aprendas a manejar con seguridad.",
  },
  {
    numero: "03",
    titulo: "Presentas tu examen",
    descripcion:
      "Evaluación presencial en la institución. Al aprobar las 3 sesiones, recibes tu título digital.",
  },
];

const presencia = [
  "Santo Domingo",
  "Santiago",
  "Higüey",
  "La Romana",
  "Mao",
  "Monte Plata",
  "Puerto Plata",
  "Navarrete",
  "Yamasá",
  "Sabana Perdida",
  "Villa Faro",
];

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Inicio",
  description:
    "Enseñamos a manejar a mujeres dominicanas y las acompañamos hasta obtener su licencia de conducir. Más de 50,000 mujeres capacitadas desde 2017, con alcance nacional.",
  openGraph: {
    title: "Mujeres al Volante RD",
    description:
      "Enseñamos a manejar a mujeres dominicanas y las acompañamos hasta obtener su licencia de conducir.",
    url: "/",
  },
};

export default function LandingPage() {
  return (
    <div>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-20 pb-24">
        <div className="max-w-2xl">
          <p className="text-sm font-medium tracking-widest uppercase text-[#B5792F]">
            Fundación sin fines de lucro · Desde 2017
          </p>
          <h1 className="mt-4 text-4xl sm:text-5xl font-semibold tracking-tight text-neutral-900 leading-[1.1]">
            Aprendiendo a conducir, porque queremos avanzar.
          </h1>
          <p className="mt-6 text-lg text-neutral-600 leading-relaxed">
            Enseñamos a mujeres dominicanas a manejar y las acompañamos hasta
            obtener su licencia de conducir. Con alcance nacional y una
            metodología pensada para que aprendas a tu propio ritmo, con
            seguridad y confianza.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/registro"
              className="rounded-full bg-[#7A2048] px-6 py-3 text-sm font-medium text-white hover:bg-[#671b3d] transition"
            >
              Inscríbete ahora
            </Link>
            <Link
              href="/sobre-nosotros"
              className="rounded-full border border-[#7A2048]/20 px-6 py-3 text-sm font-medium text-[#7A2048] hover:bg-[#7A2048]/5 transition"
            >
              Conoce nuestra historia
            </Link>
          </div>
        </div>

        <dl className="mt-16 grid grid-cols-2 sm:grid-cols-3 gap-8 max-w-2xl border-t border-[#7A2048]/10 pt-10">
          <div>
            <dt className="text-sm text-neutral-500">Mujeres capacitadas</dt>
            <dd className="mt-1 text-3xl font-semibold text-[#7A2048]">
              50,000+
            </dd>
          </div>
          <div>
            <dt className="text-sm text-neutral-500">Enseñando desde</dt>
            <dd className="mt-1 text-3xl font-semibold text-[#7A2048]">2017</dd>
          </div>
          <div>
            <dt className="text-sm text-neutral-500">Alcance</dt>
            <dd className="mt-1 text-3xl font-semibold text-[#7A2048]">
              Nacional
            </dd>
          </div>
        </dl>
      </section>

      {/* Cómo funciona */}
      <section className="bg-white border-y border-[#7A2048]/10">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-2xl font-semibold text-neutral-900">
            Cómo funciona
          </h2>
          <p className="mt-2 text-neutral-600 max-w-xl">
            Un recorrido claro, en tres sesiones, hasta que tengas tu título
            en mano.
          </p>

          <div className="mt-12 grid sm:grid-cols-3 gap-10">
            {pasos.map((paso) => (
              <div key={paso.numero}>
                <span className="text-sm font-semibold text-[#E8A93C]">
                  {paso.numero}
                </span>
                <h3 className="mt-2 font-semibold text-neutral-900">
                  {paso.titulo}
                </h3>
                <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                  {paso.descripcion}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cita de la fundadora */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <blockquote className="max-w-2xl">
          <p className="text-2xl font-medium text-neutral-900 leading-snug">
            Conducir es una experiencia que trae cambios en tu vida:
            independencia, seguridad y la libertad de moverte a donde
            quieras.
          </p>
          <footer className="mt-4 text-sm text-neutral-500">
            María Díaz — Fundadora, Mujeres al Volante RD
          </footer>
        </blockquote>
      </section>

      {/* Presencia nacional */}
      <section className="bg-white border-y border-[#7A2048]/10">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="text-2xl font-semibold text-neutral-900">
            Presencia nacional
          </h2>
          <p className="mt-2 text-neutral-600 max-w-xl">
            Junto a la CNTU, llegamos a más de 12 provincias del país.
          </p>
          <ul className="mt-8 flex flex-wrap gap-3">
            {presencia.map((ciudad) => (
              <li
                key={ciudad}
                className="rounded-full border border-[#7A2048]/15 px-4 py-1.5 text-sm text-neutral-700"
              >
                {ciudad}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA final */}
      <section className="mx-auto max-w-6xl px-6 py-24 text-center">
        <h2 className="text-3xl font-semibold text-neutral-900">
          Tu licencia empieza con un registro.
        </h2>
        <p className="mt-3 text-neutral-600">
          Únete a las miles de mujeres que ya tomaron el volante de su vida.
        </p>
        <Link
          href="/registro"
          className="mt-8 inline-block rounded-full bg-[#7A2048] px-8 py-3.5 text-sm font-medium text-white hover:bg-[#671b3d] transition"
        >
          Inscríbete ahora
        </Link>
      </section>
    </div>
  );
}