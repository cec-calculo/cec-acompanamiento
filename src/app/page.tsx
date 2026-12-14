import Image from "next/image";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { LogoCEC } from "@/components/logo";
import { GraficaHero } from "@/components/grafica-hero";
import { Reveal } from "@/components/reveal";
import { WhatsAppFlotante } from "@/components/whatsapp-flotante";
import { BASE_PATH, WHATSAPP_URL } from "@/lib/contacto";
import { testimonios } from "@/content/testimonios";

function BotonWhatsApp({
  children,
  className = "",
  grande = false,
}: {
  children: React.ReactNode;
  className?: string;
  grande?: boolean;
}) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`cec-press inline-flex items-center justify-center gap-3 rounded-full bg-botella font-semibold text-[#F4F2EC] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-salvia ${
        grande ? "min-h-14 px-6 text-base sm:px-8 sm:text-lg" : "min-h-11 px-5 text-sm"
      } ${className}`}
    >
      <MessageCircle aria-hidden="true" className={grande ? "size-5" : "size-4"} />
      {children}
      <span className="sr-only"> (se abre WhatsApp)</span>
    </a>
  );
}

const situaciones = [
  {
    titulo: "Empiezas de cero.",
    texto:
      "Te sientas en clase y no entiendes de dónde sale nada. Arrancamos desde donde estás tú, no desde donde va el profesor.",
  },
  {
    titulo: "Ya jalaste una vez.",
    texto:
      "Sabes lo que cuesta llevar el curso otra vez. Ahora vas con un método y con alguien que revisa tu avance cada semana.",
  },
  {
    titulo: "Trabajas y estudias.",
    texto:
      "Llegas cansado y con poco tiempo. Tienes sesiones grabadas tipo 1 a 1, explicadas como si estuvieras frente a mí, para que avances a tu hora.",
  },
  {
    titulo: "Ya tienes experiencia.",
    texto:
      "Tienes base y no te basta con un 11. Pulimos lo que te falta para que cierres el curso con nota alta y sobresalgas.",
  },
];

const incluye = [
  {
    titulo: "Sesiones grabadas tipo 1 a 1",
    texto:
      "Te explico como si estuvieras sentado frente a mí. Las pausas, las repites y vuelves a ellas antes del examen.",
  },
  {
    titulo: "Sesiones en vivo todos los jueves",
    texto:
      "A las 9:00 p. m., hora de Perú. Preguntas en el momento y sales con la duda resuelta, no con una más.",
  },
  {
    titulo: "Resolución de tus propios ejercicios",
    texto:
      "Me envías tu ejercicio y por la noche te entrego la resolución paso a paso, para que puedas guiarte mejor. Tus ejercicios, no unos sacados de un libro.",
  },
  {
    titulo: "Herramientas y aplicaciones para aprender más rápido",
    texto:
      "Según tu curso y tu nivel, te doy justo lo que te falta y apps para practicar y repasar en menos tiempo. Nada de material de relleno.",
  },
];

const pasos = [
  "Me escribes por WhatsApp con tu situación con Cálculo, en pocas palabras.",
  "Te llamo para conocer tu caso a fondo.",
  "Te digo cómo vamos a trabajar juntos. La oferta vale solo por ese día: las oportunidades se dan una sola vez.",
  "Empiezas ese mismo día.",
];

export default function Home() {
  const mostrarEjemplos =
    testimonios.length === 0 && process.env.NODE_ENV === "development";

  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-hueso focus:px-4 focus:py-2 focus:text-carbon"
      >
        Saltar al contenido
      </a>

      <header className="absolute inset-x-0 top-0 z-20">
        <nav
          aria-label="Principal"
          className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8"
        >
          <a
            href="#"
            className="flex items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-salvia"
          >
            <LogoCEC className="h-8 w-auto" />
            <span className="font-heading text-2xl font-semibold tracking-tight">
              CEC
            </span>
            <span className="sr-only">, inicio</span>
          </a>
          <div className="hidden sm:block">
            <BotonWhatsApp>Escríbeme</BotonWhatsApp>
          </div>
        </nav>
      </header>

      <main id="contenido">
        {/* HERO */}
        <section className="relative overflow-hidden pt-24 pb-12 sm:pt-28 lg:pb-16">
          <div className="cec-grid pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p
                className="cec-rise mb-6 text-xs font-semibold uppercase tracking-[0.22em] text-salvia"
                style={{ "--i": 0 } as React.CSSProperties}
              >
                Acompañamiento de Cálculo para universitarios
              </p>
              <h1
                className="cec-rise font-heading text-display font-medium tracking-[-0.02em] text-balance"
                style={{ "--i": 1, fontVariationSettings: '"opsz" 144, "SOFT" 30' } as React.CSSProperties}
              >
                Tu primera victoria{" "}
                <em className="font-normal text-salvia">inicia aquí.</em>
              </h1>
              <p
                className="cec-rise mt-7 max-w-xl text-lead text-hueso/80"
                style={{ "--i": 2 } as React.CSSProperties}
              >
                Te acompaño hasta que entiendas Cálculo y lo apruebes. Da igual si
                empiezas de cero, si ya jalaste o si estudias mientras trabajas.
              </p>
              <div
                className="cec-rise mt-8 flex flex-col items-start gap-4"
                style={{ "--i": 3 } as React.CSSProperties}
              >
                <BotonWhatsApp grande>Quiero mi acompañamiento</BotonWhatsApp>
                <p className="text-sm text-muted-foreground">
                  Te respondo yo, personalmente.
                </p>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <GraficaHero className="w-full" />
            </div>
          </div>
        </section>

        {/* PARA QUIÉN */}
        <section
          aria-labelledby="para-quien"
          className="border-t border-border py-12 sm:py-16"
        >
          <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
            <Reveal>
              <h2
                id="para-quien"
                className="font-heading text-title font-medium tracking-[-0.01em] text-balance"
              >
                Si te ves en alguna, esto es para ti.
              </h2>
              <p className="mt-5 max-w-sm text-muted-foreground">
                Estudiantes del Perú y de cualquier país que necesitan aprender
                Cálculo de verdad, no solo pasar la práctica.
              </p>
            </Reveal>

            <ol className="divide-y divide-border border-y border-border">
              {situaciones.map((s, i) => (
                <li key={s.titulo}>
                  <Reveal delay={i * 0.06} className="grid gap-2 py-6 sm:grid-cols-[4rem_1fr] sm:gap-6">
                    <span className="font-heading text-3xl italic text-salvia/70" aria-hidden="true">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="font-heading text-2xl font-medium">{s.titulo}</h3>
                      <p className="mt-2 max-w-lg text-hueso/75">{s.texto}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* QUÉ INCLUYE */}
        <section
          aria-labelledby="incluye"
          className="bg-superficie py-12 sm:py-16"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr]">
              <div className="lg:sticky lg:top-12 lg:self-start">
                <Reveal>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-salvia">
                    El acompañamiento
                  </p>
                  <h2
                    id="incluye"
                    className="mt-4 font-heading text-title font-medium tracking-[-0.01em] text-balance"
                  >
                    No te dejo solo con un video y una lista de ejercicios.
                  </h2>
                </Reveal>

                <Reveal delay={0.08} className="mt-8 rounded-lg border border-salvia/25 p-7">
                  <p className="text-sm text-muted-foreground">Sesión en vivo</p>
                  <p className="mt-1 font-heading text-3xl font-medium sm:text-4xl">
                    Jueves <span className="whitespace-nowrap italic text-salvia">9:00 p. m.</span>
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">Hora de Perú. Todas las semanas.</p>
                </Reveal>
              </div>

              <div>
                <ul className="divide-y divide-border">
                  {incluye.map((item, i) => (
                    <li key={item.titulo} className="py-5 first:pt-0">
                      <Reveal delay={i * 0.05}>
                        <h3 className="font-heading text-2xl font-medium">{item.titulo}</h3>
                        <p className="mt-2 text-hueso/75">{item.texto}</p>
                      </Reveal>
                    </li>
                  ))}
                </ul>

                <Reveal className="mt-6 flex flex-col gap-3 rounded-lg bg-botella/25 p-7 sm:flex-row sm:items-baseline sm:gap-6">
                  <p className="font-heading text-5xl font-medium text-salvia">+4</p>
                  <div>
                    <h3 className="font-heading text-2xl font-medium">
                      regalos exclusivos
                    </h3>
                    <p className="mt-2 text-hueso/80">
                      Elegidos para lo que más te cuesta, para que aprendas más rápido y
                      llegues al examen con ventaja.
                    </p>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* COMPROMISO */}
        <section aria-labelledby="compromiso" className="py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal className="grid gap-6 border-l-2 border-salvia pl-6 sm:pl-10 md:grid-cols-[0.9fr_1.1fr] md:gap-12">
              <h2
                id="compromiso"
                className="font-heading text-title font-medium tracking-[-0.01em] text-balance"
              >
                Esto no es <em className="text-salvia">para todos.</em>
              </h2>
              <div className="space-y-4 text-lead text-hueso/85">
                <p>
                  Yo pongo el método, las sesiones y mi tiempo para resolver tus
                  ejercicios. Tú pones el compromiso: ver las sesiones, practicar y
                  mantenerme al tanto de cómo vas avanzando.
                </p>
                <p>
                  Si haces tu parte, los resultados llegan. Si no estás dispuesto,
                  este acompañamiento no es para ti. Si lo estás, escríbeme hoy.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* CÓMO EMPIEZAS */}
        <section aria-labelledby="como" className="border-t border-border py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <h2
                id="como"
                className="max-w-2xl font-heading text-title font-medium tracking-[-0.01em] text-balance"
              >
                Empezar te toma un mensaje.
              </h2>
            </Reveal>
            <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 md:gap-8">
              {pasos.map((p, i) => (
                <li key={i}>
                  <Reveal delay={i * 0.07} className="border-t border-salvia/40 pt-6">
                    <span className="font-heading text-5xl italic text-salvia" aria-hidden="true">
                      {i + 1}
                    </span>
                    <p className="mt-4 text-hueso/85">{p}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* QUIÉN TE ENSEÑA */}
        <section aria-labelledby="quien" className="border-t border-border py-12 sm:py-16">
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 sm:px-8 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
            <Reveal className="relative mx-auto w-full max-w-sm md:max-w-none">
              <div className="overflow-hidden rounded-lg border border-salvia/20">
                <Image
                  src={`${BASE_PATH}/images/oswaldo-uni.webp`}
                  alt="Oswaldo, profesor de CEC, con toga y su diploma de graduación de Ingeniería Civil en la UNI"
                  width={960}
                  height={1200}
                  sizes="(min-width: 768px) 40vw, 90vw"
                  className="h-auto w-full"
                />
              </div>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-salvia">
                Quién te enseña
              </p>
              <h2
                id="quien"
                className="mt-4 font-heading text-title font-medium tracking-[-0.01em] text-balance"
              >
                Soy Oswaldo. Me formé en Ingeniería Civil en la <em className="text-salvia">UNI.</em>
              </h2>
              <div className="mt-5 max-w-xl space-y-4 text-hueso/80">
                <p>
                  Llevé los mismos cursos que tú, en una de las universidades más
                  exigentes del Perú. Sé en qué parte se traba casi todo el mundo y
                  cómo salir de ahí.
                </p>
                <p>
                  Por eso enseño Cálculo como me habría gustado que me lo enseñen,
                  sin dejarte solo antes del examen.
                </p>
              </div>
              <dl className="mt-8 grid max-w-xl grid-cols-2 gap-6 border-t border-border pt-6">
                <div>
                  <dt className="sr-only">Ingreso</dt>
                  <dd className="font-heading text-4xl font-medium text-salvia sm:text-5xl">1.<sup className="text-[0.55em]">er</sup> puesto</dd>
                  <dd className="mt-2 text-sm text-hueso/75">de ingreso en mi facultad, Ingeniería Civil de la UNI.</dd>
                </div>
                <div>
                  <dt className="sr-only">Egreso</dt>
                  <dd className="font-heading text-4xl font-medium text-salvia sm:text-5xl">Top 3</dd>
                  <dd className="mt-2 text-sm text-hueso/75">Egresé entre los tres primeros puestos.</dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </section>

        {/* TESTIMONIOS */}
        {(testimonios.length > 0 || mostrarEjemplos) && (
          <section
            aria-labelledby="alumnos"
            className="border-t border-border py-12 sm:py-16"
          >
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
              <Reveal>
                <h2
                  id="alumnos"
                  className="max-w-2xl font-heading text-title font-medium tracking-[-0.01em] text-balance"
                >
                  Ellos ya tuvieron su <em className="text-salvia">primera victoria.</em>
                </h2>
              </Reveal>
              <div className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3">
                {testimonios.map((t) => (
                  <figure key={t.src} className="mb-5 break-inside-avoid overflow-hidden rounded-lg border border-border">
                    <Image src={`${BASE_PATH}${t.src}`} alt={t.alt} width={t.ancho} height={t.alto} sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw" className="h-auto w-full" />
                  </figure>
                ))}
                {mostrarEjemplos &&
                  [260, 340, 220, 300, 240, 320].map((h, i) => (
                    <div
                      key={i}
                      style={{ height: h }}
                      className="mb-5 flex break-inside-avoid items-center justify-center rounded-lg border border-dashed border-salvia/30 text-sm text-muted-foreground"
                    >
                      Captura de alumno {i + 1}
                    </div>
                  ))}
              </div>
            </div>
          </section>
        )}

        {/* CIERRE */}
        <section className="relative overflow-hidden bg-superficie py-14 sm:py-20">
          <LogoCEC
            className="pointer-events-none absolute -right-24 -bottom-20 h-[26rem] w-auto opacity-[0.06]"
            claro="#ECEAE3"
            sombra="#9FD4B3"
          />
          <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <h2 className="max-w-3xl font-heading text-title font-medium tracking-[-0.01em] text-balance">
                Tu examen no va a cambiar de fecha.{" "}
                <em className="text-salvia">Lo que haces hoy, sí.</em>
              </h2>
              <div className="mt-8 flex flex-col items-start gap-4">
                <BotonWhatsApp grande>
                  Quiero mi acompañamiento
                  <ArrowUpRight aria-hidden="true" className="size-5" />
                </BotonWhatsApp>
                <p className="text-sm text-muted-foreground">
                  Si me escribes hoy, la oferta es válida solo por hoy.
                </p>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-border pt-10 pb-24 sm:pb-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex items-center gap-3">
            <LogoCEC className="h-6 w-auto" />
            <span className="font-heading text-lg">CEC</span>
            <span className="text-sm text-muted-foreground">Cálculo para universitarios</span>
          </div>
          <p className="text-sm text-muted-foreground">© 2026 CEC</p>
        </div>
      </footer>

      {/* WhatsApp flotante: acompaña todo el scroll */}
      <WhatsAppFlotante />
    </>
  );
}
