"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  FaWhatsapp,
  FaInstagram,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";
import Image from "next/image";

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path
        d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.45L3.5 20.5l1.4-4.25A8.5 8.5 0 1 1 20.5 11.7Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M8.3 7.9c.25-.55.5-.56.75-.57h.64c.2 0 .42.07.53.34l.75 1.8c.08.2.04.37-.08.55l-.55.68c-.15.17-.12.34-.03.5.45.78 1.05 1.47 1.78 2.02.66.5 1.33.84 1.76 1.03.2.08.36.07.5-.1l.83-1.02c.16-.2.34-.23.56-.15l1.7.8c.23.11.38.17.43.27.05.1.05.58-.13 1.13-.18.54-1.08 1.04-1.48 1.1-.38.07-.87.1-1.4-.07-.32-.1-.73-.24-1.25-.46a10.4 10.4 0 0 1-4.1-3.62c-.3-.4-.85-1.14-.85-2.18 0-1.04.54-1.55.73-1.76Z"
        fill="currentColor"
      />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ZoomIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <circle
        cx="10.5"
        cy="10.5"
        r="6.5"
        stroke="currentColor"
        strokeWidth="1.7"
      />

      <path
        d="m15.5 15.5 4 4"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />

      <path
        d="M10.5 8v5M8 10.5h5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function DecorativeLines({
  className,
}: {
  className: string;
}) {
  return (
    <svg
      viewBox="0 0 420 420"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {Array.from({ length: 8 }).map((_, index) => (
        <path
          key={index}
          d={`M ${-60 + index * 18} 420 C ${20 + index * 18
            } 260, ${80 + index * 16} 120, ${220 + index * 14} 0`}
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.18"
        />
      ))}
    </svg>
  );
}

function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const elementoRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const elemento = elementoRef.current;

    if (!elemento) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(elemento);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={elementoRef}
      className={`
        transform-gpu
        transition-all
        duration-700
        ease-out
        motion-reduce:transform-none
        motion-reduce:transition-none
        ${
          visible
            ? "translate-y-0 opacity-100"
            : "translate-y-5 opacity-0"
        }
        ${className}
      `}
    >
      {children}
    </div>
  );
}

export default function Home() {

  
  const [menuAbierto, setMenuAbierto] = useState(false);

  const imagenesGaleria = [
  {
    src: "/entrada-sentidos.jpg",
    alt: "Entrada de Sentidos",
  },
  {
    src: "/recepcion-sentidos.jpg",
    alt: "Recepción de Sentidos",
  },
  {
    src: "/sala-espera-1.jpg",
    alt: "Sala de espera de Sentidos",
  },
  {
    src: "/box-1-sentidos.jpg",
    alt: "Box profesional de Sentidos",
  },
  {
    src: "/box-2-sentidos.jpg",
    alt: "Segundo box profesional de Sentidos",
  },
  {
    src: "/sala-espera-2.jpg",
    alt: "Segunda sala de espera de Sentidos",
  },
  { src: "/box-nuevo-camilla-principal.jpg", alt: "Nuevo box de masajes con camilla y aire acondicionado" },
  { src: "/box-nuevo-camilla-segundo-angulo.jpg", alt: "Otra vista del nuevo box de masajes" },
  { src: "/box-nuevo-vista-equipamiento.jpg", alt: "Nuevo box con silla y carrito auxiliar" },
  { src: "/box-nuevo-cuadro-y-repisas.jpg", alt: "Cuadro y repisas del nuevo box" },
  { src: "/box-nuevo-detalles.jpg", alt: "Detalles decorativos del nuevo espacio" },
  {
    src: "/equipos/adss/adss-1.jpg",
    alt: "Equipo ADSS FG2000B de Sentidos",
  },
  {
    src: "/equipos/adss/adss-2.jpg",
    alt: "Cabezal del equipo ADSS FG2000B",
  },
  {
    src: "/equipos/adss/adss-3.jpg",
    alt: "Pantalla táctil del equipo ADSS FG2000B",
  },
  {
    src: "/equipos/velvet/velvet-1.jpg",
    alt: "Equipo Vela Velvet Max T2 de Sentidos",
  },
  {
    src: "/equipos/velvet/velvet-2.jpg",
    alt: "Aplicador del equipo Vela Velvet Max T2",
  },
  {
    src: "/equipos/velvet/velvet-3.jpg",
    alt: "Tecnología corporal Vela Velvet Max T2",
  },
];

const [imagenActiva, setImagenActiva] = useState<number | null>(null);
const [inicioDeslizamiento, setInicioDeslizamiento] = useState<number | null>(
  null
);

function cerrarLightbox() {
  setImagenActiva(null);
}

function mostrarAnterior() {
  setImagenActiva((actual) => {
    if (actual === null) return null;

    return actual === 0
      ? imagenesGaleria.length - 1
      : actual - 1;
  });
}

function mostrarSiguiente() {
  setImagenActiva((actual) => {
    if (actual === null) return null;

    return actual === imagenesGaleria.length - 1
      ? 0
      : actual + 1;
  });
}

function iniciarDeslizamiento(
  evento: React.TouchEvent<HTMLDivElement>
) {
  setInicioDeslizamiento(evento.touches[0].clientX);
}

function terminarDeslizamiento(
  evento: React.TouchEvent<HTMLDivElement>
) {
  if (inicioDeslizamiento === null) return;

  const posicionFinal = evento.changedTouches[0].clientX;
  const diferencia = inicioDeslizamiento - posicionFinal;

  if (diferencia > 50) {
    mostrarSiguiente();
  }

  if (diferencia < -50) {
    mostrarAnterior();
  }

  setInicioDeslizamiento(null);
}

useEffect(() => {
  if (imagenActiva === null) {
    document.body.style.overflow = "";
    return;
  }

  document.body.style.overflow = "hidden";

  function manejarTeclado(evento: KeyboardEvent) {
    if (evento.key === "Escape") {
      cerrarLightbox();
    }

    if (evento.key === "ArrowLeft") {
      mostrarAnterior();
    }

    if (evento.key === "ArrowRight") {
      mostrarSiguiente();
    }
  }

  window.addEventListener("keydown", manejarTeclado);

  return () => {
    window.removeEventListener("keydown", manejarTeclado);
    document.body.style.overflow = "";
  };
}, [imagenActiva]);

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#f8f5f1] text-[#292521]">
      {/* HEADER */}
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-black/10 bg-[#fbf9f6]/95 shadow-[0_4px_20px_rgba(0,0,0,0.04)] backdrop-blur-xl">
        <div className="mx-auto flex h-[92px] w-full max-w-[1500px] items-center justify-between gap-3 px-4 sm:h-[105px] sm:px-6 lg:h-[120px] lg:px-10">

          {/* Menú celular */}
          <button
  type="button"
  onClick={() => setMenuAbierto(!menuAbierto)}
  aria-label="Abrir menú"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d1b69f]/40 bg-white text-[#2b2622] shadow-[0_0_16px_rgba(209,182,159,0.34),0_6px_16px_rgba(43,38,34,0.10)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d1b69f] hover:shadow-[0_0_24px_rgba(209,182,159,0.55),0_8px_20px_rgba(43,38,34,0.14)]"
          >
            <MenuIcon />

            
          </button>

          {/* ÚNICO LOGO */}
          <Link
            href="#inicio"
            className="flex min-w-0 flex-1 items-center justify-center lg:flex-none lg:justify-start"
          >
            <Image
  src="/logo-sentidos-recortado.png"
  alt="Sentidos"
  width={580}
  height={210}
  priority
  sizes="(max-width: 640px) 155px, (max-width: 1024px) 220px, 290px"
  className="block h-auto w-[155px] object-contain sm:w-[220px] lg:max-h-[105px] lg:w-[290px]"
/>
          </Link>

          {/* Menú computadora */}
          <nav className="hidden items-center gap-8 text-[15px] lg:flex">
            <Link href="#inicio" className="transition hover:text-[#9d826c]">
              Inicio
            </Link>

            <Link href="#espacios" className="transition hover:text-[#9d826c]">
              Espacios
            </Link>

            <Link href="#boxes" className="transition hover:text-[#9d826c]">
              Boxes
            </Link>

            <Link href="#equipos" className="transition hover:text-[#9d826c]">
              Equipos
            </Link>

            <Link href="#galeria" className="transition hover:text-[#9d826c]">
  Galería
</Link>

            <Link href="#contacto" className="transition hover:text-[#9d826c]">
  Ubicación
</Link>

<Link href="#contacto-redes" className="transition hover:text-[#9d826c]">
  Contacto
</Link>

          </nav>

          {/* WhatsApp */}
<a
  href="https://wa.me/5493517510039"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Consultar por WhatsApp"
  className="group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full border border-[#d1b69f]/50 bg-white px-4 text-sm font-medium text-[#2b2622] no-underline shadow-[0_0_18px_rgba(209,182,159,0.38),0_8px_20px_rgba(43,38,34,0.12)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d1b69f] hover:bg-[#f8f5f2] hover:shadow-[0_0_26px_rgba(209,182,159,0.58),0_10px_24px_rgba(43,38,34,0.16)]"
>
  <WhatsAppIcon />

  <span className="hidden sm:inline">
    Consultar
  </span>
</a>
        </div>
      </header>

      {menuAbierto && (
  <div className="fixed top-[92px] left-4 right-4 z-40 rounded-[28px] border border-[#d1b69f]/20 bg-white shadow-[0_18px_45px_rgba(0,0,0,0.12)] lg:hidden">
    <nav className="flex flex-col gap-2 p-4">

  {[
    ["Inicio", "#inicio"],
    ["Espacios", "#espacios"],
    ["Boxes", "#boxes"],
    ["Equipos", "#equipos"],
    ["Galería", "#galeria"],
    ["Ubicación", "#contacto"],
    ["Contacto", "#contacto-redes"],
  ].map(([texto, link]) => (
    <a
      key={texto}
      href={link}
      onClick={() => setMenuAbierto(false)}
      className="
  group
  mx-auto
  flex
  w-[88%]
        items-center
        justify-between
  rounded-xl
  border
  border-[#d1b69f]/25
  bg-[#faf7f4]
  px-5
  py-3
  text-[15px]
  font-medium
  text-[#2b2622]
  shadow-[0_3px_10px_rgba(43,38,34,0.04)]
  transition-all
  duration-300
  hover:-translate-y-0.5
  hover:border-[#d1b69f]
  hover:bg-white
  hover:shadow-[0_0_14px_rgba(209,182,159,0.18)]
"
    >
      <span>{texto}</span>

      <span className="text-base text-[#b08f76] transition-transform duration-300 group-hover:translate-x-1">
  →
</span>
    </a>
  ))}

</nav>
  </div>
)}

      {/* PORTADA */}
      <section
        id="inicio"
        className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden px-5 pb-16 pt-[125px] sm:px-6 sm:pt-[145px]"
      >
        {/* Fondo */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(255,255,255,0.98),rgba(244,238,231,0.82)_55%,rgba(238,229,219,0.82)_100%)]" />

        <div className="absolute left-[14%] top-[22%] h-64 w-64 rounded-full bg-white/70 blur-3xl" />

        <div className="absolute right-[7%] top-[24%] hidden h-[390px] w-[270px] rounded-t-full border border-[#b69c88]/10 bg-white/20 opacity-60 sm:block" />

        <div className="absolute bottom-[12%] right-[12%] h-44 w-44 rounded-full bg-[#d9c7b7]/25 blur-3xl" />

        {/* Líneas decorativas */}
        <DecorativeLines className="absolute -bottom-12 -left-20 hidden h-[390px] w-[390px] text-[#a78e79] sm:block" />

        <DecorativeLines className="absolute -bottom-14 -right-24 hidden h-[430px] w-[430px] rotate-90 text-[#a78e79] sm:block" />

        {/* Contenido */}
        <div className="relative z-10 mx-auto w-full max-w-5xl text-center">
          <p className="mb-6 text-[10px] uppercase tracking-[0.42em] text-[#9f8169] sm:mb-7 sm:text-xs sm:tracking-[0.48em]">
            Córdoba Capital
          </p>

          <h1 className="font-title mx-auto max-w-full text-[43px] font-light leading-[1.03] tracking-[-0.04em] sm:text-7xl lg:text-[96px]">
            Tu espacio para

            <span className="mt-3 block italic text-[#9d846f] sm:mt-4">
              crecer
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-[820px] text-[15px] leading-7 text-black/65 sm:mt-9 sm:text-lg lg:text-xl lg:leading-8">
            Boxes equipados, tecnología estética y espacios pensados para
            profesionales que buscan trabajar con comodidad, privacidad y una
            imagen cuidada.
          </p>

          <div className="mx-auto mt-8 flex w-full flex-col items-center justify-center gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:gap-4">
            <a
              href="https://wa.me/5493517510039"
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full max-w-[320px] items-center justify-center gap-3 rounded-full bg-[#292521] px-6 py-4 text-sm text-white shadow-lg shadow-black/10 transition duration-300 hover:-translate-y-1 hover:bg-[#8e7460] sm:w-auto sm:min-w-[240px] sm:px-8"
            >
              <span className="text-white">
  <WhatsAppIcon />
</span>
              Consultar disponibilidad
            </a>

            <a
              href="#espacios"
              className="flex w-full max-w-[320px] items-center justify-center rounded-full border border-black/30 bg-white/20 px-6 py-4 text-sm backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-[#9d846f] hover:text-[#9d846f] sm:w-auto sm:min-w-[220px] sm:px-8"
            >
              Conocer el espacio
            </a>
          </div>
        </div>

        {/* Flecha */}
        <a
          href="#espacios"
          aria-label="Bajar a la siguiente sección"
          className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 transition hover:translate-y-1 sm:bottom-7"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-8 w-8 text-[#403a35] sm:h-9 sm:w-9"
          >
            <path
              d="m5 9 7 7 7-7"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </section>

      {/* SEGUNDA SECCIÓN */}
      <section
        id="espacios"
        className="bg-white px-5 py-20 sm:px-6 sm:py-28"
      >
        <Reveal className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-[11px] uppercase tracking-[0.42em] text-[#9d846f] sm:text-xs">
              Sentidos
            </p>

            <h2 className="font-title mt-5 text-4xl font-light leading-tight sm:text-5xl lg:text-6xl">
              Un espacio pensado para vos
            </h2>

            <div className="mx-auto mt-6 h-px w-16 bg-[#b89a82]" />

            <p className="mx-auto mt-7 max-w-2xl text-[15px] leading-7 text-black/60 sm:text-lg sm:leading-8">
              Diseñado para que trabajes con comodidad, privacidad y todo lo que
              necesitás para brindar lo mejor.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3 md:gap-6">
            {/* Tarjeta 1 */}
            <article className="group rounded-[28px] border border-black/10 bg-[#fcfaf7] p-7 shadow-[0_10px_35px_rgba(0,0,0,0.04)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_18px_45px_rgba(0,0,0,0.08)] sm:p-8">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#b89a82]/30 bg-white text-[#a9876f]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-7 w-7"
                  aria-hidden="true"
                >
                  <path
                    d="M5 21V4.8c0-.45.3-.84.74-.95l8-2A1 1 0 0 1 15 2.82V21"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M3 21h18M15 6h3.5a.5.5 0 0 1 .5.5V21"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <circle cx="11.5" cy="11.5" r=".8" fill="currentColor" />
                </svg>
              </div>

              <h3 className="font-title mt-6 text-2xl font-light">Espacios exclusivos</h3>

              <p className="mt-4 text-[15px] leading-7 text-black/60">
                Boxes individuales equipados para tu comodidad y la de tus clientes.
              </p>
            </article>

            {/* Tarjeta 2 */}
            <article className="group rounded-[28px] border border-black/10 bg-[#fcfaf7] p-7 shadow-[0_10px_35px_rgba(0,0,0,0.04)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_18px_45px_rgba(0,0,0,0.08)] sm:p-8">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#b89a82]/30 bg-white text-[#a9876f]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-7 w-7"
                  aria-hidden="true"
                >
                  <path
                    d="M12 21c-4.5-2.7-7-6-7-9.5A5 5 0 0 1 10 6c.65 0 1.3.12 2 .4.7-.28 1.35-.4 2-.4a5 5 0 0 1 5 5.5c0 3.5-2.5 6.8-7 9.5Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12 20V7M7.5 14.5 12 17l4.5-2.5M8 10l4 2.2 4-2.2"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <h3 className="font-title mt-6 text-2xl font-light">
  Tecnología estética
</h3>

              <p className="mt-4 text-[15px] leading-7 text-black/60">
                Equipos de última generación para potenciar tus tratamientos.
              </p>
            </article>

            {/* Tarjeta 3 */}
            <article className="group rounded-[28px] border border-black/10 bg-[#fcfaf7] p-7 shadow-[0_10px_35px_rgba(0,0,0,0.04)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_18px_45px_rgba(0,0,0,0.08)] sm:p-8">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#b89a82]/30 bg-white text-[#a9876f]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-7 w-7"
                  aria-hidden="true"
                >
                  <path
                    d="M12 3 5 6v5c0 4.6 2.8 8.1 7 10 4.2-1.9 7-5.4 7-10V6l-7-3Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <rect
                    x="9"
                    y="10"
                    width="6"
                    height="5"
                    rx="1"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                  <path
                    d="M10.5 10V8.8a1.5 1.5 0 0 1 3 0V10"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <h3 className="font-title mt-6 text-2xl font-light">
  Privacidad y comodidad
</h3>

              <p className="mt-4 text-[15px] leading-7 text-black/60">
                Ambiente profesional, tranquilo y seguro para vos y tus clientes.
              </p>
            </article>
          </div>
        </Reveal>
      </section>

      {/* GALERÍA DE ESPACIOS */}
      <section className="bg-[#f7f2ec] px-5 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-[11px] uppercase tracking-[0.42em] text-[#9d846f] sm:text-xs">
              Conocé nuestros espacios
            </p>

            <h2 className="mt-5 text-4xl font-light leading-tight sm:text-5xl lg:text-6xl">
              Ambientes que inspiran
            </h2>

            <p className="mx-auto mt-7 max-w-2xl text-[15px] leading-7 text-black/60 sm:text-lg sm:leading-8">
              Espacios cómodos, cuidados y pensados para que trabajes con una imagen profesional.
            </p>
          </div>

          <div className="mt-14 grid gap-5 lg:grid-cols-12">
            <article className="group relative overflow-hidden rounded-[28px] lg:col-span-7 lg:row-span-2">
              <img
                src="/espacio-1.jpg"
                alt="Espacio principal de Sentidos"
                className="h-[340px] w-full object-cover transition duration-700 group-hover:scale-105 sm:h-[460px] lg:h-full"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" />

              <div className="absolute bottom-0 left-0 p-6 text-white sm:p-8">
                <p className="text-xs uppercase tracking-[0.35em] text-white/75">
                  Sentidos
                </p>

                <h3 className="mt-3 text-3xl font-light">
                  Espacios con identidad
                </h3>
              </div>
            </article>

            <article className="group relative min-h-[280px] overflow-hidden rounded-[28px] sm:min-h-[340px] lg:col-span-5">
              <Image
  src="/espacio-3.jpg"
  alt="Recepción de Sentidos"
  fill
  sizes="(max-width: 1024px) 100vw, 42vw"
  className="bg-[#eee8e2] object-contain transition duration-700 group-hover:scale-[1.02]"
/>

              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 p-6 text-white">
                <h3 className="text-2xl font-light">Boxes equipados</h3>
              </div>
            </article>

            <article className="group relative min-h-[280px] overflow-hidden rounded-[28px] sm:min-h-[340px] lg:col-span-5">
              <Image
  src="/box-2-sentidos.jpg"
  alt="Recepción de Sentidos"
  fill
  sizes="(max-width: 1024px) 100vw, 42vw"
  className="bg-[#eee8e2] object-contain transition duration-700 group-hover:scale-[1.02]"
/>

              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 p-6 text-white">
                <h3 className="text-2xl font-light">Comodidad y privacidad</h3>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ALQUILER DE BOXES */}
<section
  id="boxes"
  className="bg-white px-5 py-20 sm:px-6 sm:py-28"
>
  <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
    {/* Texto */}
    <div>
      <p className="text-[11px] uppercase tracking-[0.42em] text-[#9d846f] sm:text-xs">
        Alquiler de boxes
      </p>

      <h2 className="font-title mt-5 text-4xl font-light leading-tight sm:text-5xl lg:text-6xl">
        Tu lugar de trabajo,
        <span className="block italic text-[#9d846f]">
          listo para recibirte
        </span>
      </h2>

      <p className="mt-7 max-w-xl text-[15px] leading-7 text-black/60 sm:text-lg sm:leading-8">
        Espacios equipados, cómodos y privados para que puedas atender a tus
        clientes en un entorno profesional, sin asumir los costos de un local
        propio.
      </p>

      <div className="mt-8 space-y-4">
        <div className="flex items-start gap-4">
          <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f1e8df] text-[#9d846f]">
            ✓
          </span>

          <p className="text-[15px] leading-7 text-black/70 sm:text-base">
            Boxes individuales y equipados.
          </p>
        </div>

        <div className="flex items-start gap-4">
          <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f1e8df] text-[#9d846f]">
            ✓
          </span>

          <p className="text-[15px] leading-7 text-black/70 sm:text-base">
            Ambiente climatizado, privado y tranquilo.
          </p>
        </div>

        <div className="flex items-start gap-4">
          <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f1e8df] text-[#9d846f]">
            ✓
          </span>

          <p className="text-[15px] leading-7 text-black/70 sm:text-base">
            Recepción, sala de espera, Wi-Fi y servicios incluidos.
          </p>
        </div>
      </div>

      {/* Modalidades de alquiler */}
      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {[
          {
            modalidad: "Por hora",
            precio: "$8.000",
            unidad: "por hora",
            detalle: "Mínimo 2 horas. Sujeto a disponibilidad. No incluye equipos estéticos.",
          },
          {
            modalidad: "Media jornada compartida",
            precio: "$20.000",
            unidad: "por profesional",
            detalle: "Dos profesionales comparten la jornada, sujeto a disponibilidad de la otra media jornada.",
          },
          {
            modalidad: "Jornada completa",
            precio: "$40.000",
            unidad: "por día",
            detalle: "De 8:00 a 22:00 hs. Alquiler individual del box.",
          },
        ].map((opcion) => (
          <article
            key={opcion.modalidad}
            className="rounded-[24px] border border-[#d1b69f]/35 bg-[#fcfaf7] p-5 shadow-sm"
          >
            <h3 className="text-sm font-medium text-[#6f5949]">{opcion.modalidad}</h3>
            <p className="font-title mt-3 text-3xl text-[#292521]">{opcion.precio}</p>
            <p className="mt-1 text-xs text-black/55">{opcion.unidad}</p>
            <p className="mt-4 text-sm leading-6 text-black/65">{opcion.detalle}</p>
          </article>
        ))}
      </div>

      <p className="mt-5 text-sm leading-6 text-black/60">
        Reserva con seña de $10.000. Coordinamos una visita previa para que conozcas el espacio.
      </p>

      <a
        href="https://wa.me/5493517510039"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-10 inline-flex items-center justify-center gap-3 rounded-full bg-[#292521] px-7 py-4 text-sm font-medium text-white shadow-lg shadow-black/10 transition duration-300 hover:-translate-y-1 hover:bg-[#8e7460]"
      >
        <WhatsAppIcon />
        Consultar disponibilidad
      </a>
    </div>

    {/* Tarjeta visual */}
    <div className="relative">
      <div className="overflow-hidden rounded-[32px]">
        <img
          src="/espacio-2.jpg"
          alt="Box profesional disponible en Sentidos"
          className="h-[420px] w-full object-cover sm:h-[520px]"
        />
      </div>

      <div className="absolute -bottom-6 left-5 right-5 rounded-[24px] border border-black/10 bg-white/95 p-5 shadow-[0_18px_50px_rgba(0,0,0,0.12)] backdrop-blur sm:left-8 sm:right-auto sm:w-[320px] sm:p-6">
        <p className="text-[10px] uppercase tracking-[0.35em] text-[#9d846f]">
          Jornada completa
        </p>

        <p className="font-title mt-3 text-3xl font-light">
          Box profesional
        </p>

        <p className="mt-3 text-sm leading-6 text-black/60">
          Un espacio listo para que llegues y empieces a trabajar.
        </p>
      </div>
    </div>
  </div>
</section>

{/* Nuevos boxes - subir previamente las imágenes de public/ incluidas en el ZIP */}
<section className="bg-[#f7f2ec] px-5 py-16 sm:px-6 sm:py-24">
  <div className="mx-auto max-w-7xl">
    <p className="text-center text-xs uppercase tracking-[0.35em] text-[#9d846f]">Nuevos espacios</p>
    <h2 className="font-title mt-4 text-center text-4xl font-light">Conocé nuestros nuevos boxes</h2>
    <p className="mx-auto mt-5 max-w-2xl text-center text-black/60">Ambientes privados, equipados y climatizados para trabajar con comodidad.</p>
    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {imagenesGaleria.slice(6, 11).map((foto, index) => (
        <button key={foto.src} type="button" onClick={() => setImagenActiva(6 + index)} className="group overflow-hidden rounded-[24px] bg-white text-left shadow-sm" aria-label={`Ampliar foto: ${foto.alt}`}>
          <img src={foto.src} alt={foto.alt} className="h-[280px] w-full object-cover transition group-hover:scale-105" />
          <p className="px-4 py-4 text-sm text-[#473a32]">{foto.alt}</p>
        </button>
      ))}
    </div>
  </div>
</section>

{/* EQUIPOS Y TECNOLOGÍA */}
<section
  id="equipos"
  className="bg-[#2d2824] px-5 py-20 text-white sm:px-6 sm:py-28"
>
  <div className="mx-auto max-w-7xl">
    {/* Encabezado */}
    <div className="max-w-3xl">
      <p className="text-[11px] uppercase tracking-[0.42em] text-[#d1b69f] sm:text-xs">
        Equipamiento
      </p>

      <h2 className="font-title mt-5 text-4xl font-light leading-tight sm:text-5xl lg:text-6xl">
        Tecnología que
        <span className="block italic text-[#d1b69f]">
          potencia tu trabajo
        </span>
      </h2>

      <p className="mt-7 max-w-2xl text-[15px] leading-7 text-white/65 sm:text-lg sm:leading-8">
        En Sentidos podés combinar el alquiler del box con equipos estéticos
        profesionales, según el servicio que brindes.
      </p>
    </div>

    {/* ADSS */}
    <div className="mt-16 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      {/* Texto ADSS */}
      <div>
        <p className="text-[10px] uppercase tracking-[0.35em] text-[#d1b69f]">
          Depilación definitiva
        </p>

        <h3 className="font-title mt-4 text-3xl font-light sm:text-4xl">
          Equipo ADSS FG2000B
        </h3>

        <p className="mt-5 max-w-xl text-[15px] leading-7 text-white/65 sm:text-base sm:leading-8">
          Equipo profesional de depilación definitiva con cuatro longitudes
          de onda, diseñado para trabajar distintos fototipos de piel y tipos
          de vello.
        </p>

        <div className="mt-7 grid gap-3">
          {[
            "Cuatro longitudes de onda",
            "Pantalla táctil integrada en el cabezal",
            "Trabajo rápido, cómodo y preciso",
            "Apto para distintos fototipos",
          ].map((item) => (
            <div
              key={item}
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#d1b69f]">
                ✓
              </span>

              <p className="text-sm leading-6 text-white/80">
                {item}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Galería ADSS */}
<div className="grid grid-cols-2 gap-4">
  {/* ADSS foto 1 */}
  <button
    type="button"
    onClick={() => setImagenActiva(11)}
    aria-label="Ampliar foto del equipo ADSS"
    className="group relative col-span-2 cursor-zoom-in overflow-hidden rounded-[28px]"
  >
    <img
      src="/equipos/adss/adss-1.jpg"
      alt="Equipo ADSS FG2000B de Sentidos"
      className="h-[300px] w-full object-cover transition duration-500 group-hover:scale-105 sm:h-[390px]"
    />

    <span className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white opacity-100 shadow-lg backdrop-blur transition duration-300 group-hover:scale-110 sm:opacity-0 sm:group-hover:opacity-100">
      <ZoomIcon />
    </span>
  </button>

  {/* ADSS foto 2 */}
  <button
    type="button"
    onClick={() => setImagenActiva(12)}
    aria-label="Ampliar foto del cabezal ADSS"
    className="group relative cursor-zoom-in overflow-hidden rounded-[24px]"
  >
    <img
      src="/equipos/adss/adss-2.jpg"
      alt="Cabezal del equipo ADSS FG2000B"
      className="h-[190px] w-full object-cover transition duration-500 group-hover:scale-105 sm:h-[240px]"
    />

    <span className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white opacity-100 shadow-lg backdrop-blur transition duration-300 group-hover:scale-110 sm:opacity-0 sm:group-hover:opacity-100">
      <ZoomIcon />
    </span>
  </button>

  {/* ADSS foto 3 */}
  <button
    type="button"
    onClick={() => setImagenActiva(13)}
    aria-label="Ampliar foto de la pantalla táctil ADSS"
    className="group relative cursor-zoom-in overflow-hidden rounded-[24px]"
  >
    <img
      src="/equipos/adss/adss-3.jpg"
      alt="Pantalla táctil del equipo ADSS FG2000B"
      className="h-[190px] w-full object-cover transition duration-500 group-hover:scale-105 sm:h-[240px]"
    />

    <span className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white opacity-100 shadow-lg backdrop-blur transition duration-300 group-hover:scale-110 sm:opacity-0 sm:group-hover:opacity-100">
      <ZoomIcon />
    </span>
  </button>
</div>

    {/* Separador */}
    <div className="my-20 h-px bg-white/10" />

    <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16"></div>

    {/* Galería Velvet */}
<div className="order-2 grid grid-cols-2 gap-4">
  {/* Velvet foto 1 */}
  <button
    type="button"
    onClick={() => setImagenActiva(14)}
    aria-label="Ampliar foto del equipo Vela Velvet"
    className="group relative col-span-2 cursor-zoom-in overflow-hidden rounded-[28px]"
  >
    <img
      src="/equipos/velvet/velvet-1.jpg"
      alt="Equipo Vela Velvet Max T2 de Sentidos"
      className="h-[300px] w-full object-cover transition duration-500 group-hover:scale-105 sm:h-[390px]"
    />

    <span className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white opacity-100 shadow-lg backdrop-blur transition duration-300 group-hover:scale-110 sm:opacity-0 sm:group-hover:opacity-100">
      <ZoomIcon />
    </span>
  </button>

  {/* Velvet foto 2 */}
  <button
    type="button"
    onClick={() => setImagenActiva(15)}
    aria-label="Ampliar foto del aplicador Vela Velvet"
    className="group relative cursor-zoom-in overflow-hidden rounded-[24px]"
  >
    <img
      src="/equipos/velvet/velvet-2.jpg"
      alt="Aplicador del equipo Vela Velvet Max T2"
      className="h-[190px] w-full object-cover transition duration-500 group-hover:scale-105 sm:h-[240px]"
    />

    <span className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white opacity-100 shadow-lg backdrop-blur transition duration-300 group-hover:scale-110 sm:opacity-0 sm:group-hover:opacity-100">
      <ZoomIcon />
    </span>
  </button>

  {/* Velvet foto 3 */}
  <button
    type="button"
    onClick={() => setImagenActiva(16)}
    aria-label="Ampliar foto de la tecnología Vela Velvet"
    className="group relative cursor-zoom-in overflow-hidden rounded-[24px]"
  >
    <img
      src="/equipos/velvet/velvet-3.jpg"
      alt="Tecnología corporal Vela Velvet Max T2"
      className="h-[190px] w-full object-cover transition duration-500 group-hover:scale-105 sm:h-[240px]"
    />

    <span className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white opacity-100 shadow-lg backdrop-blur transition duration-300 group-hover:scale-110 sm:opacity-0 sm:group-hover:opacity-100">
      <ZoomIcon />
    </span>
  </button>
</div>

      {/* Texto Velvet */}
      <div className="order-1">
        <p className="text-[10px] uppercase tracking-[0.35em] text-[#d1b69f]">
          Tratamientos corporales
        </p>

        <h3 className="font-title mt-4 text-3xl font-light sm:text-4xl">
          Vela Velvet Max T2
        </h3>

        <p className="mt-5 max-w-xl text-[15px] leading-7 text-white/65 sm:text-base sm:leading-8">
          Tecnología profesional para complementar tratamientos corporales,
          mejorar el aspecto de la piel y trabajar protocolos estéticos de
          manera cómoda y versátil.
        </p>

        <div className="mt-7 grid gap-3">
          {[
            "Tratamientos corporales profesionales",
            "Mejora el aspecto y la textura de la piel",
            "Ideal para protocolos reafirmantes",
            "Equipo versátil y cómodo de utilizar",
          ].map((item) => (
            <div
              key={item}
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#d1b69f]">
                ✓
              </span>

              <p className="text-sm leading-6 text-white/80">
                {item}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Comodidades */}
    <div className="mt-20 rounded-[30px] border border-white/10 bg-white/[0.04] p-6 sm:p-8">
      <p className="text-[10px] uppercase tracking-[0.35em] text-[#d1b69f]">
        Todo incluido
      </p>

      <h3 className="font-title mt-3 text-3xl font-light">
        Un espacio preparado para trabajar
      </h3>

      <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
  "Camillas profesionales",
  "Aire acondicionado",
  "Calefacción",
  "Wi-Fi disponible",
  "Sala de espera",
  "Agua fría y caliente",
  "Espacio de café",
].map((item) => (
          <div
            key={item}
            className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/10 px-4 py-4"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#d1b69f]">
              ✓
            </span>

            <p className="text-sm leading-6 text-white/80">
              {item}
            </p>
          </div>
        ))}
      </div>
    </div>

    {/* Botón */}
    <div className="mt-12 text-center">
      <a
        href="https://wa.me/5493517510039"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-medium text-[#292521] shadow-lg shadow-black/20 transition duration-300 hover:-translate-y-1 hover:bg-[#d1b69f]"
      >
        <WhatsAppIcon />
        Consultar equipos
      </a>
    </div>
  </div>
</section>

{/* GALERÍA COMPLETA */}
<section
  id="galeria"
  className="bg-[#f8f5f1] px-5 py-20 sm:px-6 sm:py-28"
>
  <div className="mx-auto max-w-7xl">
    {/* Encabezado */}
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-[11px] uppercase tracking-[0.42em] text-[#9d846f] sm:text-xs">
        Recorré Sentidos
      </p>

      <h2 className="font-title mt-5 text-4xl font-light leading-tight sm:text-5xl lg:text-6xl">
        Conocé cada
        <span className="block italic text-[#9d846f]">
          rincón del espacio
        </span>
      </h2>

      <p className="mx-auto mt-7 max-w-2xl text-[15px] leading-7 text-black/60 sm:text-lg sm:leading-8">
        Desde la entrada hasta los boxes, cada ambiente está pensado para
        recibir a profesionales y clientes con comodidad, privacidad y una
        imagen cuidada.
      </p>
    </div>

    {/* Collage */}
    <div className="mt-14 grid gap-5 lg:grid-cols-12 lg:grid-rows-2">
      {/* Entrada */}
      <button
  type="button"
  onClick={() => setImagenActiva(0)}
  aria-label="Ampliar foto de la entrada"
  className="group relative min-h-[340px] overflow-hidden rounded-[30px] text-left sm:min-h-[430px] lg:col-span-7 lg:row-span-2 lg:min-h-[760px]"
>
        <Image
  src="/entrada-sentidos.jpg"
  alt="Recepción de Sentidos"
  fill
  sizes="(max-width: 1024px) 100vw, 42vw"
  className="bg-[#eee8e2] object-contain transition duration-700 group-hover:scale-[1.02]"
/>
        <span className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white opacity-100 shadow-lg backdrop-blur transition duration-300 group-hover:scale-110 sm:opacity-0 sm:group-hover:opacity-100">
  <ZoomIcon />
</span>

        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent" />

        <div className="absolute bottom-0 left-0 p-6 text-white sm:p-8">
          <p className="text-[10px] uppercase tracking-[0.36em] text-white/70">
            Bienvenida
          </p>

          <h3 className="font-title mt-3 text-4xl font-light sm:text-5xl">
            Entrada
          </h3>

          <p className="mt-3 max-w-md text-sm leading-6 text-white/75 sm:text-base">
            Un ingreso cuidado que anticipa la experiencia de Sentidos.
          </p>
        </div>
      </button>

      {/* Recepción */}
      {/* Recepción */}
<button
  type="button"
  onClick={() => setImagenActiva(1)}
  aria-label="Ampliar foto de la recepción"
  className="group relative min-h-[300px] overflow-hidden rounded-[30px] text-left sm:min-h-[360px] lg:col-span-5"
>
        <Image
  src="/recepcion-sentidos.jpg"
  alt="Recepción de Sentidos"
  fill
  sizes="(max-width: 1024px) 100vw, 42vw"
  className="bg-[#eee8e2] object-contain transition duration-700 group-hover:scale-[1.02]"
/>
        <span className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white opacity-100 shadow-lg backdrop-blur transition duration-300 group-hover:scale-110 sm:opacity-0 sm:group-hover:opacity-100">
  <ZoomIcon />
</span>

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent" />

        <div className="absolute bottom-0 left-0 p-6 text-white">
          <p className="text-[10px] uppercase tracking-[0.34em] text-white/70">
            Primer contacto
          </p>

          <h3 className="font-title mt-2 text-3xl font-light sm:text-4xl">
            Recepción
          </h3>
        </div>
      </button>

      {/* Sala de espera */}
      <button
  type="button"
  onClick={() => setImagenActiva(2)}
  aria-label="Ampliar foto de la recepción"
  className="group relative min-h-[300px] overflow-hidden rounded-[30px] text-left sm:min-h-[360px] lg:col-span-5"
>
        <Image
  src="/sala-espera-1.jpg"
  alt="Recepción de Sentidos"
  fill
  sizes="(max-width: 1024px) 100vw, 42vw"
  className="bg-[#eee8e2] object-contain transition duration-700 group-hover:scale-[1.02]"
/>
        <span className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white opacity-100 shadow-lg backdrop-blur transition duration-300 group-hover:scale-110 sm:opacity-0 sm:group-hover:opacity-100">
  <ZoomIcon />
</span>

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent" />

        <div className="absolute bottom-0 left-0 p-6 text-white">
          <p className="text-[10px] uppercase tracking-[0.34em] text-white/70">
            Comodidad
          </p>

          <h3 className="font-title mt-2 text-3xl font-light sm:text-4xl">
            Sala de espera
          </h3>
        </div>
      </button>
    </div>

    {/* Segunda fila */}
    <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {/* Box 1 */}
      <button
  type="button"
  onClick={() => setImagenActiva(3)}
  aria-label="Ampliar foto del box profesional"
  className="group relative min-h-[310px] overflow-hidden rounded-[28px] text-left"
>
  <Image
  src="/box-1-sentidos.jpg"
  alt="Recepción de Sentidos"
  fill
  sizes="(max-width: 1024px) 100vw, 42vw"
  className="bg-[#eee8e2] object-contain transition duration-700 group-hover:scale-[1.02]"
/>
  <span className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white opacity-100 shadow-lg backdrop-blur transition duration-300 group-hover:scale-110 sm:opacity-0 sm:group-hover:opacity-100">
  <ZoomIcon />
</span>

  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

  <div className="absolute bottom-0 left-0 p-6 text-white">
    <p className="text-[10px] uppercase tracking-[0.32em] text-white/70">
      Privacidad
    </p>

    <h3 className="font-title mt-2 text-3xl font-light">
      Box profesional
    </h3>
  </div>
</button>

      {/* Box 2 */}
      {/* Box 2 */}
<button
  type="button"
  onClick={() => setImagenActiva(4)}
  aria-label="Ampliar foto del segundo box"
  className="group relative min-h-[310px] overflow-hidden rounded-[28px] text-left"
>
        <Image
  src="/box-2-sentidos.jpg"
  alt="Recepción de Sentidos"
  fill
  sizes="(max-width: 1024px) 100vw, 42vw"
  className="bg-[#eee8e2] object-contain transition duration-700 group-hover:scale-[1.02]"
/>
        <span className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white opacity-100 shadow-lg backdrop-blur transition duration-300 group-hover:scale-110 sm:opacity-0 sm:group-hover:opacity-100">
  <ZoomIcon />
</span>

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        <div className="absolute bottom-0 left-0 p-6 text-white">
          <p className="text-[10px] uppercase tracking-[0.32em] text-white/70">
            Equipamiento
          </p>

          <h3 className="font-title mt-2 text-3xl font-light">
            Espacio de trabajo
          </h3>
        </div>
      </button>

      {/* Segunda sala */}
      {/* Segunda sala */}
<button
  type="button"
  onClick={() => setImagenActiva(5)}
  aria-label="Ampliar foto de la segunda sala de espera"
  className="group relative min-h-[310px] overflow-hidden rounded-[28px] text-left md:col-span-2 lg:col-span-1"
>
        <Image
  src="/sala-espera-2.jpg"
  alt="Recepción de Sentidos"
  fill
  sizes="(max-width: 1024px) 100vw, 42vw"
  className="bg-[#eee8e2] object-contain transition duration-700 group-hover:scale-[1.02]"
/>
        <span className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white opacity-100 shadow-lg backdrop-blur transition duration-300 group-hover:scale-110 sm:opacity-0 sm:group-hover:opacity-100">
  <ZoomIcon />
</span>

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        <div className="absolute bottom-0 left-0 p-6 text-white">
          <p className="text-[10px] uppercase tracking-[0.32em] text-white/70">
            Bienestar
          </p>

          <h3 className="font-title mt-2 text-3xl font-light">
            Segunda sala
          </h3>
        </div>
      </button>
    </div>
  </div>
</section>

{/* UBICACIÓN Y CONTACTO */}
<section
  id="contacto"
  className="bg-white px-5 py-20 sm:px-6 sm:py-28"
>
  <div className="mx-auto max-w-7xl">
    {/* Encabezado */}
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-[11px] uppercase tracking-[0.42em] text-[#9d846f] sm:text-xs">
        Ubicación
      </p>

      <h2 className="font-title mt-5 text-4xl font-light leading-tight sm:text-5xl lg:text-6xl">
        Encontranos en el
        <span className="block italic text-[#9d846f]">
          centro de Córdoba
        </span>
      </h2>

      <p className="mx-auto mt-7 max-w-2xl text-[15px] leading-7 text-black/60 sm:text-lg sm:leading-8">
        Un espacio céntrico, cómodo y de fácil acceso para profesionales y
        clientes.
      </p>
    </div>

    {/* Contenido */}
    <div className="mt-14 grid overflow-hidden rounded-[32px] border border-black/10 bg-[#faf7f4] shadow-[0_20px_60px_rgba(43,38,34,0.10)] lg:grid-cols-2">
      {/* Información */}
      <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
        <p className="text-[10px] uppercase tracking-[0.35em] text-[#9d846f]">
          Sentidos
        </p>

        <h3 className="font-title mt-4 text-3xl font-light sm:text-4xl">
          Sucre 25
        </h3>

        <p className="mt-3 text-[15px] leading-7 text-black/60 sm:text-base">
          Entre Deán Funes y 9 de Julio
          <br />
          Centro de Córdoba Capital
        </p>

        <div className="mt-8 grid gap-4">
          {/* Dirección */}
          <div className="flex items-start gap-4 rounded-2xl border border-[#d1b69f]/25 bg-white px-5 py-4 shadow-[0_6px_18px_rgba(43,38,34,0.04)]">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f1e8df] text-[#9d846f]">
              📍
            </span>

            <div>
              <p className="text-sm font-medium text-[#2b2622]">
                Ubicación céntrica
              </p>

              <p className="mt-1 text-sm leading-6 text-black/55">
                Sucre 25, Córdoba Capital
              </p>
            </div>
          </div>

          

          {/* Horarios */}
          <div className="flex items-start gap-4 rounded-2xl border border-[#d1b69f]/25 bg-white px-5 py-4 shadow-[0_6px_18px_rgba(43,38,34,0.04)]">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f1e8df] text-[#9d846f]">
              ◷
            </span>

            <div>
              <p className="text-sm font-medium text-[#2b2622]">
                Lunes a sábado
              </p>

              <p className="mt-1 text-sm leading-6 text-black/55">
                De 8:00 a 22:00 horas
              </p>
            </div>
          </div>
        </div>

        {/* Botones */}
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a
            href="https://wa.me/5493517510039"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 rounded-full bg-[#2d2824] px-7 py-4 text-sm font-medium text-white shadow-lg shadow-black/10 transition duration-300 hover:-translate-y-1 hover:bg-[#8e7460]"
          >
            <WhatsAppIcon />
            Consultar disponibilidad
          </a>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Sucre+25+Córdoba+Capital"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-[#9d846f]/35 bg-white px-7 py-4 text-sm font-medium text-[#2d2824] transition duration-300 hover:-translate-y-1 hover:border-[#9d846f] hover:text-[#9d846f]"
          >
            Cómo llegar
          </a>
        </div>
      </div>

      {/* Google Maps */}
      <div className="min-h-[420px] lg:min-h-[620px]">
        <iframe
          title="Ubicación de Sentidos en Córdoba Capital"
          src="https://www.google.com/maps?q=Sucre+25,+Córdoba,+Argentina&output=embed"
          width="100%"
          height="100%"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="min-h-[420px] w-full border-0 lg:min-h-[620px]"
        />
      </div>
    </div>
  </div>
</section>

{/* CONTACTO */}
<section
  id="contacto-redes"
  className="bg-[#f8f5f1] px-5 py-20 sm:px-6 sm:py-24"
>
  <div className="mx-auto max-w-3xl text-center">

    <p className="text-[11px] uppercase tracking-[0.42em] text-[#9d846f]">
      Contacto
    </p>

    <h2 className="font-title mt-5 text-4xl font-light">
      ¿Hablamos?
    </h2>

    <p className="mx-auto mt-6 max-w-xl text-[15px] leading-7 text-black/60">
      Consultanos por disponibilidad, alquiler de boxes o equipos.
      Estamos para ayudarte.
    </p>

    <div className="mt-12 flex flex-col gap-5 sm:flex-row sm:justify-center">

      {/* WhatsApp */}
      <a
        href="https://wa.me/5493517510039"
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-center gap-3 rounded-[24px] bg-[#25D366] px-10 py-5 text-lg font-medium text-white shadow-[0_12px_35px_rgba(37,211,102,0.30)] transition duration-300 hover:-translate-y-1 hover:scale-[1.02]"
      >
        <WhatsAppIcon />
        WhatsApp
      </a>

      {/* Instagram */}
      <a
  href="https://instagram.com/sentidossalon"
  target="_blank"
  rel="noopener noreferrer"
  className="group flex items-center justify-center gap-3 rounded-[24px] border border-[#d1b69f]/40 bg-white px-10 py-5 text-lg font-medium text-[#2d2824] shadow-[0_10px_30px_rgba(43,38,34,0.08)] transition duration-300 hover:-translate-y-1 hover:border-[#d1b69f] hover:bg-[#faf7f4]"
>
  <FaInstagram
    size={26}
    className="text-[#E4405F]"
  />

  Instagram
</a>

    </div>

  </div>
</section>

{/* FOOTER */}
<footer className="bg-[#2d2824] text-white">
  <div className="mx-auto max-w-7xl px-6 py-16">

    {/* Logo */}
    <div className="flex flex-col items-center text-center">

      <Image
  src="/logo-sentidos-recortado.png"
  alt="Sentidos"
  width={580}
  height={210}
  sizes="224px"
  className="h-auto w-56 object-contain"
/>

      <p className="mt-5 max-w-xl text-sm leading-7 text-white/65">
        Un espacio pensado para profesionales que buscan brindar una experiencia
        de excelencia en un entorno cálido, elegante y completamente equipado.
      </p>

    </div>

    {/* Datos */}
    <div className="mt-14 grid gap-8 md:grid-cols-3">

      {/* Dirección */}
      <div className="flex flex-col items-center text-center">

        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white/5 border border-white/10">

          <FaMapMarkerAlt
            size={22}
            className="text-[#d1b69f]"
          />

        </div>

        <h3 className="font-medium">
          Ubicación
        </h3>

        <p className="mt-2 text-sm leading-6 text-white/60">
          Sucre 25
          <br />
          Centro · Córdoba Capital
        </p>

      </div>

      {/* Horarios */}
      <div className="flex flex-col items-center text-center">

        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white/5 border border-white/10">

          <FaClock
            size={22}
            className="text-[#d1b69f]"
          />

        </div>

        <h3 className="font-medium">
          Horarios
        </h3>

        <p className="mt-2 text-sm leading-6 text-white/60">
          Lunes a Sábado
          <br />
          9:00 a 20:00 hs
        </p>

      </div>

      {/* Redes */}
      <div className="flex flex-col items-center text-center">

        <h3 className="mb-5 font-medium">
          Seguinos
        </h3>

        <div className="flex gap-5">

          <a
            href="https://wa.me/5493517510039"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-all duration-300 hover:-translate-y-1 hover:border-[#d1b69f] hover:shadow-[0_0_18px_rgba(209,182,159,0.35)]"
          >
            <FaWhatsapp
              size={24}
              className="text-[#25D366]"
            />
          </a>

          <a
            href="https://instagram.com/sentidossalon"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-all duration-300 hover:-translate-y-1 hover:border-[#d1b69f] hover:shadow-[0_0_18px_rgba(209,182,159,0.35)]"
          >
            <FaInstagram
              size={24}
              className="text-[#d1b69f]"
            />
          </a>

        </div>

      </div>

    </div>

    {/* Línea */}
    <div className="my-12 h-px bg-white/10" />

    {/* Copyright */}
    <div className="flex flex-col items-center justify-between gap-3 text-center text-sm text-white/45 md:flex-row">

      <p>
        © 2026 Sentidos · Todos los derechos reservados.
      </p>

      <p>
        Diseñado con 🤍 en Córdoba.
      </p>

    </div>

  </div>
</footer>

{/* LIGHTBOX DE LA GALERÍA */}
{imagenActiva !== null && (
  <div
    className="lightbox-fade fixed inset-0 z-[100] flex items-center justify-center bg-black/90 px-4 py-6 backdrop-blur-sm"
    onClick={cerrarLightbox}
    onTouchStart={iniciarDeslizamiento}
    onTouchEnd={terminarDeslizamiento}
    role="dialog"
    aria-modal="true"
    aria-label="Imagen ampliada de la galería"
  >
    {/* Botón cerrar */}
    <button
      type="button"
      onClick={cerrarLightbox}
      aria-label="Cerrar imagen"
      className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/40 text-2xl text-white backdrop-blur transition hover:bg-white hover:text-black sm:right-7 sm:top-7"
    >
      ×
    </button>

    {/* Flecha anterior */}
    <button
      type="button"
      onClick={(evento) => {
        evento.stopPropagation();
        mostrarAnterior();
      }}
      aria-label="Ver imagen anterior"
      className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/40 text-3xl text-white backdrop-blur transition hover:bg-white hover:text-black sm:left-7 sm:h-13 sm:w-13"
    >
      ‹
    </button>

    {/* Imagen y miniaturas */}
<div
  className="lightbox-zoom flex max-h-[92vh] w-full max-w-[1200px] flex-col items-center gap-4"
  onClick={(evento) => evento.stopPropagation()}
>
  {/* Imagen principal */}
  <div className="relative flex min-h-0 w-full flex-1 items-center justify-center">
    <Image
  key={imagenesGaleria[imagenActiva].src}
  src={imagenesGaleria[imagenActiva].src}
  alt={imagenesGaleria[imagenActiva].alt}
  width={1600}
  height={1200}
  priority
  sizes="(max-width: 768px) 94vw, 85vw"
  className="h-auto max-h-[72vh] w-auto max-w-full rounded-2xl object-contain shadow-[0_25px_80px_rgba(0,0,0,0.45)]"
/>

    {/* Nombre y contador */}
    <div className="absolute bottom-3 left-1/2 max-w-[90%] -translate-x-1/2 rounded-full bg-black/60 px-4 py-2 text-center text-xs text-white backdrop-blur">
      <span className="font-medium">
        {imagenesGaleria[imagenActiva].alt}
      </span>

      <span className="mx-2 text-white/50">·</span>

      <span className="text-white/75">
        {imagenActiva + 1} / {imagenesGaleria.length}
      </span>
    </div>
  </div>

  {/* Miniaturas */}
  <div className="w-full overflow-x-auto pb-2">
    <div className="mx-auto flex w-max gap-2 px-2">
      {imagenesGaleria.map((imagen, index) => (
        <button
          key={imagen.src}
          type="button"
          onClick={() => setImagenActiva(index)}
          aria-label={`Ver ${imagen.alt}`}
          aria-current={imagenActiva === index ? "true" : undefined}
          className={`
            relative
            h-16
            w-20
            shrink-0
            overflow-hidden
            rounded-xl
            border-2
            transition
            duration-300
            sm:h-20
            sm:w-24
            ${
              imagenActiva === index
                ? "scale-105 border-white opacity-100"
                : "border-transparent opacity-55 hover:opacity-100"
            }
          `}
        >
          <Image
  src={imagen.src}
  alt=""
  fill
  sizes="96px"
  className="object-cover"
/>
        </button>
      ))}
    </div>
  </div>
</div>

    {/* Flecha siguiente */}
    <button
      type="button"
      onClick={(evento) => {
        evento.stopPropagation();
        mostrarSiguiente();
      }}
      aria-label="Ver imagen siguiente"
      className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/40 text-3xl text-white backdrop-blur transition hover:bg-white hover:text-black sm:right-7 sm:h-13 sm:w-13"
    >
      ›
    </button>
  </div>
)}

{/* WHATSAPP FLOTANTE */}
<a
  href="https://wa.me/5493517510039"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Consultar por WhatsApp"
  className="
    fixed
    bottom-6
    right-6
    z-50
    flex
    h-14
    w-14
    items-center
    justify-center
    rounded-full
    border
    border-[#d1b69f]/50
    bg-[#2d2824]
    text-white
    shadow-[0_0_22px_rgba(209,182,159,0.42),0_12px_30px_rgba(43,38,34,0.28)]
    transition-all
    duration-300
    hover:-translate-y-1
    hover:scale-105
    hover:bg-[#8e7460]
    hover:shadow-[0_0_30px_rgba(209,182,159,0.65),0_16px_36px_rgba(43,38,34,0.30)]
    sm:bottom-7
    sm:right-7
    sm:h-16
    sm:w-16
  "
>
  <WhatsAppIcon />
</a>

    </main>
  );
}