"use client";

import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  Users,
  Award,
  Megaphone,
  BarChart3,
  HeartHandshake,
  Quote,
  X,
  ChevronRight,
} from "lucide-react";

interface Miembro {
  id: string;
  nombre: string;
  rol: string;
  area: string;
  foto: string;
  frase: string;
  nivel: "board" | "lead" | "associate" | "initiative";
}

interface AreaLeadership {
  id: string;
  titulo: string;
  acentoBorde: string;
  badgeBg: string;
  badgeText: string;
  icono: React.ReactNode;
  lead: Miembro;
  associateLead: Miembro;
  initiativeLeads: Miembro[];
}

const EXECUTIVE_BOARD: Miembro[] = [
  {
    id: "antonio-tirado",
    nombre: "Antonio Tirado",
    rol: "President",
    area: "Executive Board",
    foto: "/equipo/antonio-tirado.jpg",
    frase:
      "El talento gana partidos, pero el trabajo en equipo y la inteligencia ganan campeonatos. — Michael Jordan",
    nivel: "board",
  },
  {
    id: "elizabeth-laguna",
    nombre: "Elizabeth Laguna",
    rol: "Vicepresident",
    area: "Executive Board",
    foto: "/equipo/elizabeth-laguna.jpg",
    frase:
      "El verdadero liderazgo no se mide por cuántos te siguen, sino por cuántos crecen gracias a tu servicio.",
    nivel: "board",
  },
  {
    id: "gerardo-martin",
    nombre: "Gerardo Martin",
    rol: "Secretary General",
    area: "Executive Board",
    foto: "/equipo/gerardo-martin.jpg",
    frase:
      "It's not who you are underneath, it's what you do that defines you. — Batman Begins",
    nivel: "board",
  },
];

const LEADERSHIPS: AreaLeadership[] = [
  {
    id: "marketing",
    titulo: "Marketing & Community Experience",
    acentoBorde: "border-t-isbTeal",
    badgeBg: "bg-isbTeal/10",
    badgeText: "text-isbTeal",
    icono: <Megaphone size={20} className="text-isbTeal" />,
    lead: {
      id: "ximena-martinez",
      nombre: "Ximena Martínez",
      rol: "Lead",
      area: "Marketing & Community Experience",
      foto: "/equipo/ximena-martinez.jpg",
      frase: "A brick a day builds a house.",
      nivel: "lead",
    },
    associateLead: {
      id: "maricruz-orihuela",
      nombre: "Maricruz Orihuela",
      rol: "Associate Lead",
      area: "Marketing & Community Experience",
      foto: "/equipo/maricruz-orihuela.jpg",
      frase:
        "Que nunca falten razones para soñar, valentía para comenzar y generosidad para hacer del camino algo mejor para los demás.",
      nivel: "associate",
    },
    initiativeLeads: [
      {
        id: "daniela-valadez",
        nombre: "Daniela Valadez",
        rol: "Initiative Lead",
        area: "Marketing & Community Experience",
        foto: "/equipo/daniela-valadez.jpg",
        frase:
          "Uno a menudo encuentra su destino en el camino que toma para evitarlo.",
        nivel: "initiative",
      },
      {
        id: "saul-pavilla",
        nombre: "Saúl Pavilla",
        rol: "Initiative Lead",
        area: "Marketing & Community Experience",
        foto: "/equipo/saul-pavilla.jpg",
        frase:
          "Hay más en nosotros de lo que se ve a simple vista. — Optimus Prime",
        nivel: "initiative",
      },
      {
        id: "fernanda-ramirez",
        nombre: "Fernanda Ramírez",
        rol: "Initiative Lead",
        area: "Marketing & Community Experience",
        foto: "/equipo/fernanda-ramirez.jpg",
        frase:
          "El mundo nos rompe a todos, y después, muchos son fuertes en los lugares rotos. — Ernest Hemingway",
        nivel: "initiative",
      },
    ],
  },
  {
    id: "consulting",
    titulo: "Consulting, Analytics & Insights",
    acentoBorde: "border-t-isbDeepBlue",
    badgeBg: "bg-isbDeepBlue/10",
    badgeText: "text-isbDeepBlue",
    icono: <BarChart3 size={20} className="text-isbDeepBlue" />,
    lead: {
      id: "isabela-fernandez",
      nombre: "Isabela Fernández",
      rol: "Lead",
      area: "Consulting, Analytics & Insights",
      foto: "/equipo/isabela-fernandez.jpg",
      frase:
        "Haz todo el bien que puedas y hazlo con alegría. — San Juan Bosco",
      nivel: "lead",
    },
    associateLead: {
      id: "carlos-villafranca",
      nombre: "Carlos Villafranca",
      rol: "Associate Lead",
      area: "Consulting, Analytics & Insights",
      foto: "/equipo/carlos-villafranca.jpg",
      frase:
        "La fuerza del equipo reside en cada miembro. La fuerza de cada miembro es el equipo. — Phil Jackson",
      nivel: "associate",
    },
    initiativeLeads: [
      {
        id: "andre-serralta",
        nombre: "André Serralta",
        rol: "Initiative Lead",
        area: "Consulting, Analytics & Insights",
        foto: "/equipo/andre-serralta.jpg",
        frase:
          "Ninguno de nosotros es tan inteligente como todos nosotros juntos. — Ken Blanchard",
        nivel: "initiative",
      },
      {
        id: "liliana-mendoza",
        nombre: "Liliana Mendoza",
        rol: "Initiative Lead",
        area: "Consulting, Analytics & Insights",
        foto: "/equipo/liliana-mendoza.jpg",
        frase:
          "El verdadero impacto no se mide por lo que construyes, sino por lo que inspiras a construir.",
        nivel: "initiative",
      },
      {
        id: "miguel-navarrete",
        nombre: "Miguel Navarrete",
        rol: "Initiative Lead",
        area: "Consulting, Analytics & Insights",
        foto: "/equipo/miguel-navarrete.jpg",
        frase:
          "Innovar no es solo tener la capacidad de imaginar el futuro, es tener la audacia de comenzar a moldearlo desde el presente.",
        nivel: "initiative",
      },
    ],
  },
  {
    id: "professional-dev",
    titulo: "Professional Development & Community Impact",
    acentoBorde: "border-t-[#BF953F]",
    badgeBg: "bg-amber-50",
    badgeText: "text-[#9A7426]",
    icono: <HeartHandshake size={20} className="text-[#BF953F]" />,
    lead: {
      id: "karina-liceaga",
      nombre: "Karina Liceaga",
      rol: "Lead",
      area: "Professional Development & Community Impact",
      foto: "/equipo/karina-liceaga.jpg",
      frase: "Si lo puedes soñar, lo puedes lograr.",
      nivel: "lead",
    },
    associateLead: {
      id: "josue-calderon",
      nombre: "Josué Calderón",
      rol: "Associate Lead",
      area: "Professional Development & Community Impact",
      foto: "/equipo/josue-calderon.jpg",
      frase: "Hacer las cosas de corazón nunca es perder.",
      nivel: "associate",
    },
    initiativeLeads: [
      {
        id: "axel-neri",
        nombre: "Axel Neri",
        rol: "Initiative Lead",
        area: "Professional Development & Community Impact",
        foto: "/equipo/axel-neri.jpg",
        frase: "El mar sería menos si le faltara una gota.",
        nivel: "initiative",
      },
      {
        id: "eunice-rosales",
        nombre: "Eunice Rosales",
        rol: "Initiative Lead",
        area: "Professional Development & Community Impact",
        foto: "/equipo/eunice-rosales.jpg",
        frase:
          "Crear lazos que perduren, construir una comunidad que nos una y dejar una huella que trascienda.",
        nivel: "initiative",
      },
      {
        id: "samantha-rebolledo",
        nombre: "Samantha Rebolledo",
        rol: "Initiative Lead",
        area: "Professional Development & Community Impact",
        foto: "/equipo/samantha-rebolledo.jpg",
        frase: "Crecer para generar impacto.",
        nivel: "initiative",
      },
      {
        id: "enrique-galvez",
        nombre: "Enrique Galvéz",
        rol: "Initiative Lead",
        area: "Professional Development & Community Impact",
        foto: "/equipo/enrique-galvez.jpg",
        frase: "Camina hacia el futuro.",
        nivel: "initiative",
      },
      {
        id: "diana-nunez",
        nombre: "Diana Nuñez",
        rol: "Initiative Lead",
        area: "Professional Development & Community Impact",
        foto: "/equipo/diana-nunez.jpg",
        frase: "Las cosas siempre pasan por algo.",
        nivel: "initiative",
      },
    ],
  },
];

function obtenerIniciales(nombreCompleto: string): string {
  const partes = nombreCompleto.trim().split(/\s+/);
  if (partes.length === 0) return "";
  if (partes.length === 1) return partes[0][0].toUpperCase();
  return `${partes[0][0]}${partes[1][0]}`.toUpperCase();
}

function AvatarMiembro({
  nombre,
  foto,
  size = "md",
}: {
  nombre: string;
  foto: string;
  size?: "sm" | "md" | "lg";
}) {
  const [imgError, setImgError] = useState(false);
  const iniciales = obtenerIniciales(nombre);

  const sizeClasses = {
    sm: "w-10 h-10 text-xs",
    md: "w-12 h-12 text-sm",
    lg: "w-16 h-16 text-lg",
  }[size];

  return (
    <div
      className={`${sizeClasses} rounded-full overflow-hidden shrink-0 border-2 border-gray-100 bg-gradient-to-br from-isbDeepBlue to-isbTeal text-white font-bold flex items-center justify-center shadow-sm select-none`}
    >
      {!imgError && foto ? (
        <img
          src={foto}
          alt={nombre}
          className="w-full h-full object-cover object-top"
          onError={() => setImgError(true)}
        />
      ) : (
        <span>{iniciales}</span>
      )}
    </div>
  );
}

function TarjetaMiembro({
  miembro,
  onSelect,
  destacado = false,
  compacto = false,
}: {
  miembro: Miembro;
  onSelect: (m: Miembro) => void;
  destacado?: boolean;
  compacto?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(miembro)}
      className={`group w-full text-left bg-white rounded-xl border transition-all duration-300 flex items-center justify-between gap-2.5 ${
        destacado
          ? "p-4 border-gray-200 shadow-md hover:shadow-lg hover:border-isbTeal hover:-translate-y-0.5"
          : compacto
          ? "p-2.5 border-gray-100 hover:border-isbTeal/50 hover:bg-gray-50"
          : "p-3 border-gray-200/90 shadow-xs hover:shadow-md hover:border-isbTeal hover:-translate-y-0.5"
      }`}
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <AvatarMiembro
          nombre={miembro.nombre}
          foto={miembro.foto}
          size={destacado ? "lg" : compacto ? "sm" : "md"}
        />
        <div className="min-w-0">
          <span
            className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded mb-1 ${
              miembro.nivel === "board"
                ? "bg-isbDeepBlue text-white"
                : miembro.nivel === "lead"
                ? "bg-isbTeal text-white"
                : miembro.nivel === "associate"
                ? "bg-isbDeepBlue/10 text-isbDeepBlue"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            {miembro.rol}
          </span>
          <h4
            className={`font-bold text-isbDeepBlue truncate ${
              destacado ? "text-base" : compacto ? "text-xs" : "text-sm"
            }`}
          >
            {miembro.nombre}
          </h4>
        </div>
      </div>

      <ChevronRight
        size={15}
        className="text-gray-300 group-hover:text-isbTeal group-hover:translate-x-0.5 transition-all shrink-0"
      />
    </button>
  );
}

export default function OrganigramaPage() {
  const [miembroActivo, setMiembroActivo] = useState<Miembro | null>(null);

  return (
    <main className="bg-gray-50 text-gray-800 font-sans antialiased min-h-screen flex flex-col">
      {/* Navegación */}
      <Navbar />

      {/* Hero Section (Misma línea visual que Home) */}
      <header className="relative bg-gradient-to-b from-isbDeepBlue to-isbTeal text-white overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24 flex flex-col items-center text-center">
          <h1 className="text-3xl sm:text-5xl font-bold mb-4 transition-all duration-500">
            <span className="bg-gradient-to-r from-[#BF953F] to-[#FCF6BA] bg-clip-text text-transparent">
              Organimagrama
            </span>
          </h1>
          <p className="text-base sm:text-xl font-light max-w-2xl text-gray-200">
            Conoce a quienes lideran las iniciativas de la Asociación de Alumni ISB UNAM.
          </p>
        </div>
      </header>

      {/* Sección Principal del Organigrama */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 flex-1">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* ================= NODO RAÍZ ================= */}
          <div className="flex flex-col items-center">
            <div className="bg-isbDeepBlue text-white px-6 py-4 rounded-xl shadow-md border-b-4 border-[#BF953F] text-center max-w-md w-full">
              {/* <p className="text-[11px] uppercase tracking-widest text-[#FCF6BA] font-semibold">
                Gobernanza y Coordinación
              </p> */}
              <h2 className="text-base sm:text-lg font-bold mt-0.5">
                Alumni ISB UNAM
              </h2>
            </div>
            <div className="w-0.5 h-8 bg-gray-300" />
          </div>

          {/* ================= RAMA 1: EXECUTIVE BOARD ================= */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-md border border-gray-100">
            <div className="flex items-center justify-center gap-2 mb-6">
              <Award className="text-isbDeepBlue" size={22} />
              <h3 className="text-lg sm:text-xl font-bold text-isbDeepBlue">
                Executive Board
              </h3>
            </div>

            {/* Conector horizontal en escritorio */}
            <div className="hidden md:block max-w-4xl mx-auto mb-4">
              <div className="h-4 border-t-2 border-x-2 border-gray-200 rounded-t-xl w-2/3 mx-auto" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
              {EXECUTIVE_BOARD.map((miembro) => (
                <TarjetaMiembro
                  key={miembro.id}
                  miembro={miembro}
                  onSelect={setMiembroActivo}
                  destacado
                />
              ))}
            </div>
          </div>

          {/* ================= CONECTOR HACIA LEADERSHIPS ================= */}
          <div className="flex flex-col items-center -my-4">
            <div className="w-0.5 h-8 bg-gray-300" />
            <div className="bg-white border border-gray-200 text-isbDeepBlue text-xs font-bold uppercase tracking-widest px-5 py-2 rounded-full shadow-xs">
              Leaderships
            </div>
            <div className="w-0.5 h-6 bg-gray-300" />
            <div className="hidden xl:block w-2/3 h-5 border-t-2 border-x-2 border-gray-300 rounded-t-xl" />
          </div>

          {/* ================= RAMA 2: 3 ÁREAS DE LEADERSHIP ================= */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
            {LEADERSHIPS.map((area) => (
              <div
                key={area.id}
                className={`bg-white rounded-2xl shadow-md border border-gray-100 border-t-4 ${area.acentoBorde} p-5 sm:p-6 flex flex-col`}
              >
                {/* Encabezado del Área */}
                <div className="flex items-center gap-3 pb-4 mb-5 border-b border-gray-100">
                  <div className={`p-2.5 rounded-xl ${area.badgeBg} shrink-0`}>
                    {area.icono}
                  </div>
                  <div>
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider ${area.badgeText}`}
                    >
                      Leadership
                    </span>
                    <h3 className="text-base font-bold text-isbDeepBlue leading-snug">
                      {area.titulo}
                    </h3>
                  </div>
                </div>

                {/* Nivel 1: Lead (primero) y Associate Lead (segundo) al mismo nivel */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <TarjetaMiembro
                    miembro={area.lead}
                    onSelect={setMiembroActivo}
                  />
                  <TarjetaMiembro
                    miembro={area.associateLead}
                    onSelect={setMiembroActivo}
                  />
                </div>

                {/* Conector visual hacia Initiative Leads */}
                <div className="flex flex-col items-center my-3">
                  <div className="w-0.5 h-4 bg-gray-200" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 bg-gray-50 px-3 py-0.5 rounded-full border border-gray-100">
                    Initiative Leads ({area.initiativeLeads.length})
                  </span>
                </div>

                {/* Nivel 2: Initiative Leads */}
                <div className="space-y-2">
                  {area.initiativeLeads.map((initLead) => (
                    <TarjetaMiembro
                      key={initLead.id}
                      miembro={initLead}
                      onSelect={setMiembroActivo}
                      compacto
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal de Detalle del Integrante */}
      {miembroActivo && (
        <div
          className="fixed inset-0 z-50 bg-isbDeepBlue/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setMiembroActivo(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-gray-100 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setMiembroActivo(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 p-1 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Cerrar"
            >
              <X size={20} />
            </button>

            <div className="flex flex-col items-center text-center">
              <AvatarMiembro
                nombre={miembroActivo.nombre}
                foto={miembroActivo.foto}
                size="lg"
              />
              <span className="mt-3 text-[11px] font-bold uppercase tracking-wider px-3 py-0.5 rounded bg-isbTeal/10 text-isbTeal">
                {miembroActivo.rol}
              </span>
              <h3 className="text-xl font-bold text-isbDeepBlue mt-1.5">
                {miembroActivo.nombre}
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                {miembroActivo.area}
              </p>

              <div className="mt-5 w-full bg-gray-50 rounded-xl p-4 border border-gray-100">
                <Quote
                  size={18}
                  className="text-[#BF953F] mx-auto mb-1.5"
                />
                <p className="text-sm text-gray-700 italic leading-relaxed">
                  &ldquo;{miembroActivo.frase}&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer Elegante */}
      <Footer />
    </main>
  );
}