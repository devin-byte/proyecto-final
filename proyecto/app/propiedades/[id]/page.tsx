
import Link from "next/link";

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
    descripcion:
      "Casa familiar con espacios cómodos, ideal para disfrutar en familia.",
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
    descripcion:
      "Apartamento moderno, con espacios bien distribuidos y ambiente agradable.",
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
    descripcion:
      "Terreno residencial con espacio para construir la vivienda que deseas.",
  },
];

export function generateStaticParams() {
  return propiedades.map((propiedad) => ({
    id: String(propiedad.id),
  }));
}
type Props = {
  params: Promise<{ id: string }>;
};

export default async function DetallePropiedad({ params }: Props) {
  const { id } = await params;

  const propiedad = propiedades.find(
    (item) => item.id === Number(id)
  );

  if (!propiedad) {
    return (
      <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Propiedad no encontrada
        </h1>

        <Link
          href="/propiedades"
          className="mt-6 bg-blue-900 text-white px-6 py-3 rounded-lg"
        >
          Volver al catálogo
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-blue-950 text-white p-6">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold">
            PROPROP
          </Link>

          <Link href="/propiedades" className="hover:text-blue-300">
            Volver al catálogo
          </Link>
        </div>
      </header>

      <section className="max-w-4xl mx-auto px-6 py-16">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <p className="text-blue-800 font-semibold">
            {propiedad.tipo}
          </p>

          <h1 className="text-3xl font-bold text-gray-900 mt-2">
            {propiedad.nombre}
          </h1>

          <p className="text-gray-500 mt-3">
            {propiedad.ubicacion}
          </p>

          <p className="text-3xl font-bold text-blue-950 mt-8">
            {propiedad.precio}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
            <div className="bg-gray-100 p-5 rounded-xl">
              <p className="text-gray-500">Habitaciones</p>
              <p className="text-xl font-bold">
                {propiedad.habitaciones}
              </p>
            </div>

            <div className="bg-gray-100 p-5 rounded-xl">
              <p className="text-gray-500">Baños</p>
              <p className="text-xl font-bold">
                {propiedad.banos}
              </p>
            </div>

            <div className="bg-gray-100 p-5 rounded-xl">
              <p className="text-gray-500">Área</p>
              <p className="text-xl font-bold">
                {propiedad.area}
              </p>
            </div>
          </div>

          <div className="mt-8">
            <h2 className="text-xl font-bold text-gray-900">
              Descripción
            </h2>

            <p className="text-gray-600 mt-3 leading-relaxed">
              {propiedad.descripcion}
            </p>
          </div>

          <Link
            href="/propiedades"
            className="inline-block mt-10 bg-blue-950 text-white px-6 py-3 rounded-lg hover:bg-blue-800"
          >
            Regresar a propiedades
          </Link>
        </div>
      </section>
    </main>
  );
}
