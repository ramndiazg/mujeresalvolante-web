import Link from "next/link";

// TODO: Reemplazar con testimonios reales de alumnas antes de producción.
const testimonios = [
  {
    nombre: "Alumna — Josefina Carvajal",
    cita:
      "aprender a manejar me dio la confianza para moverme sola por primera vez.",
  },
  {
    nombre: "Alumna — Eusebia del Castillo",
    cita:
      "el proceso fue claro, paso a paso, y las instructoras siempre tuvieron paciencia.",
  },
  {
    nombre: "Alumna — Juana Marte",
    cita:
      "hoy puedo llevar a mis hijos al colegio yo misma, algo que antes dependía de otros.",
  },
];

const linea_tiempo = [
  {
    fecha: "Octubre 2017",
    titulo: "Fundación",
    descripcion:
      "María Díaz funda Mujeres al Volante RD con la misión de enseñar a manejar a mujeres dominicanas.",
  },
  {
    fecha: "Expansión CNTU",
    titulo: "Alianza nacional",
    descripcion:
      "Se establece la alianza con la CNTU, llevando el programa a más de 12 provincias del país.",
  },
  {
    fecha: "Hoy",
    titulo: "50,000+ mujeres capacitadas",
    descripcion:
      "La fundación continúa creciendo, con presencia activa en Santo Domingo, Santiago, La Romana y más.",
  },
];

const valores = [
  {
    titulo: "Misión",
    descripcion:
      "Enseñar a conducir y ayudar a mujeres dominicanas a obtener su licencia, con acceso real y acompañamiento hasta el final del proceso.",
  },
  {
    titulo: "Visión",
    descripcion:
      "Ser la referencia nacional en educación vial para mujeres, presente en cada provincia del país.",
  },
  {
    titulo: "Valores",
    descripcion:
      "Seguridad, paciencia, independencia y comunidad — cada alumna avanza a su propio ritmo, sin juicios.",
  },
];

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sobre nosotros",
  description:
    "Conoce la historia de Mujeres al Volante RD, fundada por María Díaz en 2017. Nuestra misión, valores e impacto en más de 12 provincias del país.",
  openGraph: {
    title: "Sobre nosotros · Mujeres al Volante RD",
    description:
      "La historia detrás de la fundación que ha capacitado a más de 50,000 mujeres dominicanas.",
    url: "/sobre-nosotros",
  },
};

export default function SobreNosotrosPage() {
  return (
    <div>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-20 pb-16">
        <p className="text-sm font-medium tracking-widest uppercase text-[#B5792F]">
          Sobre nosotros
        </p>
        <h1 className="mt-4 text-4xl sm:text-5xl font-semibold tracking-tight text-neutral-900 leading-[1.1] max-w-2xl">
          Aprendiendo a conducir, porque queremos avanzar.
        </h1>
        <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-6">
          <div>
            <dt className="text-sm text-neutral-500">Mujeres capacitadas</dt>
            <dd className="mt-1 text-2xl font-semibold text-[#7A2048]">
              50,000+
            </dd>
          </div>
          <div>
            <dt className="text-sm text-neutral-500">Desde</dt>
            <dd className="mt-1 text-2xl font-semibold text-[#7A2048]">2017</dd>
          </div>
          <div>
            <dt className="text-sm text-neutral-500">Alcance</dt>
            <dd className="mt-1 text-2xl font-semibold text-[#7A2048]">
              Nacional
            </dd>
          </div>
        </dl>
      </section>

      {/* Nuestra historia — línea de tiempo */}
      <section className="bg-white border-y border-[#7A2048]/10">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-2xl font-semibold text-neutral-900">
            Nuestra historia
          </h2>

          <div className="mt-12 relative">
            <div
              aria-hidden="true"
              className="absolute left-[7px] top-2 bottom-2 w-px bg-[#7A2048]/15"
            />
            <ol className="space-y-10">
              {linea_tiempo.map((evento) => (
                <li key={evento.titulo} className="relative pl-8">
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full bg-[#E8A93C] ring-4 ring-white"
                  />
                  <p className="text-sm font-medium text-[#B5792F]">
                    {evento.fecha}
                  </p>
                  <h3 className="mt-1 font-semibold text-neutral-900">
                    {evento.titulo}
                  </h3>
                  <p className="mt-1 text-sm text-neutral-600 max-w-xl leading-relaxed">
                    {evento.descripcion}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Misión, visión, valores */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid sm:grid-cols-3 gap-10">
          {valores.map((item) => (
            <div key={item.titulo}>
              <h3 className="font-semibold text-[#7A2048]">{item.titulo}</h3>
              <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                {item.descripcion}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* María Díaz — sección destacada */}
      <section className="bg-[#7A2048] text-white">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="text-sm font-medium tracking-widest uppercase text-white/60">
            Nuestra fundadora
          </p>
          <blockquote className="mt-6 max-w-2xl">
            <p className="text-2xl sm:text-3xl font-medium leading-snug">
              Conducir es una experiencia que trae cambios en tu vida:
              independencia, seguridad y la libertad de moverte a donde
              quieras.
            </p>
          </blockquote>
          <div className="mt-6">
            <p className="font-semibold">María Díaz</p>
            <p className="text-sm text-white/60">
              Contable, Administradora, Master en Tráfico, Transporte y
              Seguridad Vial
            </p>
          </div>
        </div>
      </section>

      {/* Presencia nacional */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-2xl font-semibold text-neutral-900">
          Presencia nacional
        </h2>
        <p className="mt-2 text-neutral-600 max-w-xl">
          Vía nuestra alianza con la CNTU, llegamos a mujeres en más de 12
          provincias del país.
        </p>
        <ul className="mt-8 flex flex-wrap gap-3">
          {[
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
          ].map((ciudad) => (
            <li
              key={ciudad}
              className="rounded-full border border-[#7A2048]/15 px-4 py-1.5 text-sm text-neutral-700"
            >
              {ciudad}
            </li>
          ))}
        </ul>
      </section>

      {/* Testimonios */}
      <section className="bg-white border-y border-[#7A2048]/10">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-2xl font-semibold text-neutral-900">
            Lo que dicen nuestras alumnas
          </h2>


          <div className="mt-10 grid sm:grid-cols-3 gap-8">
            {testimonios.map((testimonio, indice) => (
              <blockquote
                key={indice}
                className="rounded-xl border border-[#7A2048]/10 p-6"
              >
                <p className="text-sm text-neutral-700 leading-relaxed">
                  {testimonio.cita}
                </p>
                <footer className="mt-4 text-sm font-medium text-[#7A2048]">
                  {testimonio.nombre}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="mx-auto max-w-6xl px-6 py-24 text-center">
        <h2 className="text-3xl font-semibold text-neutral-900">
          Súmate a las mujeres que ya tomaron el volante.
        </h2>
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