"use client";

import Link from "next/link";
import { useState } from "react";

const propiedades = [
  {
    id: 1,
    nombre: "Casa familiar",
    tipo: "Casa",
    ubicacion: "Tegucigalpa, Honduras",
    precio: "L. 2,500,000",
    habitaciones: 3,
    banos: 2,
    area: "180 m²",
  },
  {
    id: 2,
    nombre: "Apartamento moderno",
    tipo: "Apartamento",
    ubicacion: "San Pedro Sula, Honduras",
    precio: "L. 1,800,000",
    habitaciones: 2,
    banos: 2,
    area: "120 m²",
  },
  {
    id: 3,
    nombre: "Terreno residencial",
    tipo: "Terreno",
    ubicacion: "Valle de Ángeles, Honduras",
    precio: "L. 950,000",
    habitaciones: 0,
    banos: 0,
    area: "300 m²",
  },
];

export default function PropiedadesPage() {
  const [tipo, setTipo] = useState("Todos");
  const [ubicacion, setUbicacion] = useState("");
  const [precioMaximo, setPrecioMaximo] = useState("");

  const propiedadesFiltradas = propiedades.filter((propiedad) => {
    const coincideTipo =
      tipo === "Todos" || propiedad.tipo === tipo;

    const coincideUbicacion =
      propiedad.ubicacion
        .toLowerCase()
        .includes(ubicacion.toLowerCase());

    const coincidePrecio =
      precioMaximo === "" ||
      Number(propiedad.precio.replace(/[^\d]/g, "")) <=
        Number(precioMaximo);

    return coincideTipo && coincideUbicacion && coincidePrecio;
  });

  return (
    <main className="min-h-screen bg-gray-50">

      {/* Encabezado */}
      <header className="bg-white shadow-sm">
        <nav className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <Link  href="/" className="text-2xl font-bold text-blue-900">
            PROPROP
          </Link >

          <Link 
            href="/"
            className="text-gray-600 hover:text-blue-900"
          >
            Volver al inicio
          </Link >
        </nav>
      </header>

      {/* Título */}
      <section className="bg-blue-900 text-white py-16 px-6 text-center">
        <h1 className="text-4xl font-bold mb-4">
          Catálogo de propiedades
        </h1>

        <p className="text-blue-100">
          Explora las opciones disponibles y encuentra tu próximo hogar.
        </p>
      </section>

      {/* Lista de propiedades */}
      <section className="max-w-7xl mx-auto px-6 py-16">

{/* Filtros de búsqueda */}
<div className="bg-white shadow-md rounded-xl p-6 mb-10">

  <h2 className="text-xl font-bold text-gray-900 mb-5">
    Buscar propiedades
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        Tipo de propiedad
      </label>

      <select
        value={tipo}
        onChange={(e) => setTipo(e.target.value)}
        className="w-full border rounded-lg p-3"
      >
        <option value="Todos">Todos</option>
        <option value="Casa">Casa</option>
        <option value="Apartamento">Apartamento</option>
        <option value="Terreno">Terreno</option>
      </select>
    </div>

    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        Ubicación
      </label>

      <input
        type="text"
        value={ubicacion}
        onChange={(e) => setUbicacion(e.target.value)}
        placeholder="Escribe una ciudad"
        className="w-full border rounded-lg p-3"
      />
    </div>

    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        Precio máximo
      </label>

      <input
        type="number"
        value={precioMaximo}
        onChange={(e) => setPrecioMaximo(e.target.value)}
        placeholder="Ej. 2500000"
        className="w-full border rounded-lg p-3"
      />
    </div>

  </div>
</div>



<div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
  <h2 className="text-2xl font-bold text-gray-900">
    Propiedades disponibles
  </h2>

  <div className="flex items-center gap-4">
    <p className="text-gray-500">
      {propiedadesFiltradas.length} propiedades encontradas
    </p>

    <button
      onClick={() => {
        setTipo("Todos");
        setUbicacion("");
        setPrecioMaximo("");
      }}
      className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300"
    >
      Limpiar filtros
    </button>
  </div>
</div>


        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {propiedadesFiltradas.length === 0 && (
  <p className="col-span-full text-center text-gray-500 py-10">
    No se encontraron propiedades con los filtros seleccionados.
  </p>
)}

          {propiedadesFiltradas.map((propiedad) => (
            <div
              key={propiedad.id}
              className="bg-white rounded-xl shadow-md overflow-hidden"
            >

              {/* Espacio para fotografía */}
              <div className="h-48 bg-blue-100 flex items-center justify-center text-blue-900">
                Imagen de propiedad
              </div>

              <div className="p-6">

                <span className="bg-blue-100 text-blue-900 text-sm px-3 py-1 rounded-full">
                  {propiedad.tipo}
                </span>

                <h3 className="text-xl font-bold text-gray-900 mt-4">
                  {propiedad.nombre}
                </h3>

                <p className="text-gray-500 mt-2">
                  {propiedad.ubicacion}
                </p>

                <p className="text-2xl font-bold text-blue-900 mt-4">
                  {propiedad.precio}
                </p>

                <div className="border-t mt-5 pt-4 flex justify-between text-sm text-gray-600">
                  <span>{propiedad.habitaciones} habitaciones</span>
                  <span>{propiedad.banos} baños</span>
                  <span>{propiedad.area}</span>
                </div>

                <a
                  href={`/propiedades/${propiedad.id}`}
                  className="block text-center bg-blue-900 text-white py-3 rounded-lg mt-5 hover:bg-blue-800"
                >
                  Ver detalles
                </a>

              </div>
            </div>
          ))}

        </div>
      </section>

      {/* Pie de página */}
      <footer className="bg-blue-950 text-white text-center py-8">
        <h2 className="text-xl font-bold">PROPROP</h2>
        <p className="text-blue-200 mt-2">
          Encuentra el lugar ideal para ti.
        </p>
      </footer>

    </main>
  );
}
