"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

type Row = Record<string, any>;
type SectionKey =
  | "propiedades"
  | "tipos"
  | "usuarios"
  | "reservas"
  | "contactos"
  | "cuotas"
  | "pagos"
  | "documentos";

type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "number" | "date" | "url" | "textarea" | "select" | "password";
  required?: boolean;
  options?: { value: string | number; label: string }[];
  source?: "usuarios" | "propiedades" | "tipos" | "reservas" | "cuotas";
};

type Section = {
  key: SectionKey;
  title: string;
  singular: string;
  endpoint: string;
  id: string;
  description: string;
  columns: { key: string; label: string }[];
  fields: Field[];
  canCreate?: boolean;
  canDelete?: boolean;
};

const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api").replace(/\/$/, "");

const CORREO_ADMIN = "admin@proprop.com";

const sectionList: Section[] = [
  {
    key: "propiedades", title: "Propiedades", singular: "propiedad", endpoint: "propiedades",
    id: "id_propiedad", description: "Administra el catálogo de inmuebles publicados.",
    columns: [
      { key: "titulo", label: "Propiedad" }, { key: "TipoPropiedad.nombre_tipo", label: "Tipo" },
      { key: "ubicacion", label: "Ubicación" }, { key: "precio", label: "Precio" }, { key: "estado", label: "Estado" },
    ],
    fields: [
      { name: "titulo", label: "Título", required: true },
      { name: "id_tipo", label: "Tipo de propiedad", type: "select", source: "tipos", required: true },
      { name: "id_usuario", label: "Usuario responsable", type: "select", source: "usuarios", required: true },
      { name: "precio", label: "Precio (L)", type: "number", required: true },
      { name: "ubicacion", label: "Ubicación", required: true },
      { name: "direccion", label: "Dirección" },
      { name: "descripcion", label: "Descripción", type: "textarea" },
      { name: "habitaciones", label: "Habitaciones", type: "number" },
      { name: "banos", label: "Baños", type: "number" },
      { name: "area", label: "Área (m²)", type: "number" },
      { name: "imagen_url", label: "URL de imagen", type: "url" },
      { name: "estado", label: "Estado", type: "select", options: ["Disponible", "En Proceso", "Vendido", "Alquilado"].map(x => ({ value: x, label: x })) },
    ],
  },
  {
    key: "tipos", title: "Tipos de propiedad", singular: "tipo de propiedad", endpoint: "tipos-propiedad",
    id: "id_tipo", description: "Configura las categorías disponibles para los inmuebles.",
    columns: [{ key: "nombre_tipo", label: "Nombre del tipo" }],
    fields: [{ name: "nombre_tipo", label: "Nombre del tipo", required: true }],
  },
  {
    key: "usuarios", title: "Usuarios", singular: "usuario", endpoint: "usuarios",
    id: "id_usuario", description: "Consulta y actualiza la información y el estado de las cuentas.",
    columns: [
      { key: "nombres", label: "Nombres" }, { key: "apellidos", label: "Apellidos" },
      { key: "correo", label: "Correo" }, { key: "telefono", label: "Teléfono" }, { key: "estado", label: "Estado" },
    ],
    fields: [
      { name: "nombres", label: "Nombres", required: true },
      { name: "apellidos", label: "Apellidos", required: true },
      { name: "correo", label: "Correo electrónico", type: "email", required: true },
      { name: "telefono", label: "Teléfono" },
      { name: "contrasena", label: "Contraseña (solo al crear o cambiar)", type: "password" },
      { name: "estado", label: "Estado", type: "select", options: ["Activo", "Inactivo"].map(x => ({ value: x, label: x })) },
    ],
    canDelete: false,
  },
  {
    key: "reservas", title: "Reservas", singular: "reserva", endpoint: "reservas",
    id: "id_reserva", description: "Revisa las solicitudes de reserva y actualiza su estado.",
    columns: [
      { key: "id_reserva", label: "Reserva" }, { key: "id_usuario", label: "Usuario" },
      { key: "id_propiedad", label: "Propiedad" }, { key: "fecha_reserva", label: "Fecha" }, { key: "estado", label: "Estado" },
    ],
    fields: [
      { name: "id_usuario", label: "Usuario", type: "select", source: "usuarios", required: true },
      { name: "id_propiedad", label: "Propiedad", type: "select", source: "propiedades", required: true },
      { name: "fecha_reserva", label: "Fecha de reserva", type: "date" },
      { name: "estado", label: "Estado", type: "select", options: ["Pendiente", "Aprobada", "Rechazada", "Cancelada", "Completada"].map(x => ({ value: x, label: x })) },
      { name: "observaciones", label: "Observaciones", type: "textarea" },
    ],
  },
  {
    key: "contactos", title: "Contactos", singular: "contacto", endpoint: "contactos",
    id: "id_contacto", description: "Da seguimiento a los mensajes enviados por los interesados.",
    columns: [
      { key: "nombre", label: "Nombre" }, { key: "email", label: "Correo" },
      { key: "telefono", label: "Teléfono" }, { key: "id_propiedad", label: "Propiedad" }, { key: "fecha_contacto", label: "Fecha" },
    ],
    fields: [
      { name: "id_usuario", label: "Usuario", type: "select", source: "usuarios", required: true },
      { name: "id_propiedad", label: "Propiedad", type: "select", source: "propiedades", required: true },
      { name: "nombre", label: "Nombre", required: true },
      { name: "email", label: "Correo", type: "email", required: true },
      { name: "telefono", label: "Teléfono" },
      { name: "mensaje", label: "Mensaje", type: "textarea", required: true },
    ],
  },
  {
    key: "cuotas", title: "Cuotas", singular: "cuota", endpoint: "cuotas",
    id: "id_cuota", description: "Controla los vencimientos y el estado de las cuotas.",
    columns: [
      { key: "id_cuota", label: "Cuota" }, { key: "id_reserva", label: "Reserva" },
      { key: "numero_cuota", label: "N.º" }, { key: "monto", label: "Monto" },
      { key: "fecha_vencimiento", label: "Vencimiento" }, { key: "estado", label: "Estado" },
    ],
    fields: [
      { name: "id_reserva", label: "Reserva", type: "select", source: "reservas", required: true },
      { name: "numero_cuota", label: "Número de cuota", type: "number", required: true },
      { name: "monto", label: "Monto (L)", type: "number", required: true },
      { name: "fecha_vencimiento", label: "Fecha de vencimiento", type: "date", required: true },
      { name: "estado", label: "Estado", type: "select", options: ["Pendiente", "Pagada", "Vencida"].map(x => ({ value: x, label: x })) },
    ],
  },
  {
    key: "pagos", title: "Pagos", singular: "pago", endpoint: "pagos",
    id: "id_pago", description: "Registra y consulta los pagos asociados a las cuotas.",
    columns: [
      { key: "id_pago", label: "Pago" }, { key: "id_cuota", label: "Cuota" },
      { key: "monto", label: "Monto" }, { key: "fecha_pago", label: "Fecha" }, { key: "metodo_pago", label: "Método" },
    ],
    fields: [
      { name: "id_cuota", label: "Cuota", type: "select", source: "cuotas", required: true },
      { name: "monto", label: "Monto (L)", type: "number", required: true },
      { name: "fecha_pago", label: "Fecha de pago", type: "date", required: true },
      { name: "metodo_pago", label: "Método de pago" },
      { name: "comprobante", label: "Referencia del comprobante" },
    ],
  },
  {
    key: "documentos", title: "Documentos financieros", singular: "documento", endpoint: "documentos-financieros",
    id: "id_documento", description: "Organiza los documentos y referencias de archivos financieros.",
    columns: [
      { key: "nombre", label: "Documento" }, { key: "tipo", label: "Tipo" },
      { key: "id_usuario", label: "Usuario" }, { key: "fecha_subida", label: "Fecha" }, { key: "ruta_archivo", label: "Archivo / ruta" },
    ],
    fields: [
      { name: "id_usuario", label: "Usuario", type: "select", source: "usuarios", required: true },
      { name: "nombre", label: "Nombre del documento", required: true },
      { name: "tipo", label: "Tipo de documento" },
      { name: "ruta_archivo", label: "URL o ruta del archivo", required: true },
    ],
  },
];

const emptyData: Record<SectionKey, Row[]> = {
  propiedades: [], tipos: [], usuarios: [], reservas: [], contactos: [], cuotas: [], pagos: [], documentos: [],
};

function valueAt(row: Row, path: string) {
  return path.split(".").reduce((value, key) => value?.[key], row);
}

function display(value: any) {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

function dateValue(value: any) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : date.toISOString().slice(0, 10);
}

export default function AdminDashboard() {
  const [data, setData] = useState<Record<SectionKey, Row[]>>(emptyData);
  const [active, setActive] = useState<SectionKey | "inicio">("inicio");
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");
  const [notice, setNotice] = useState("");
  const [query, setQuery] = useState("");
  const [modal, setModal] = useState<{ section: Section; row?: Row } | null>(null);
  const [form, setForm] = useState<Row>({});
  const [saving, setSaving] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    setApiError("");

    const results = await Promise.allSettled(
      sectionList.map(async section => {
        const response = await fetch(`${API_URL}/${section.endpoint}`, { cache: "no-store" });
        if (!response.ok) throw new Error(`${section.title}: HTTP ${response.status}`);
        const json = await response.json();
        if (!Array.isArray(json)) throw new Error(`${section.title}: respuesta inesperada del servidor`);
        return [section.key, json] as const;
      })
    );

    const next = { ...emptyData };
    const errors: string[] = [];

    results.forEach((result, index) => {
      if (result.status === "fulfilled") {
        next[result.value[0]] = result.value[1];
      } else {
        errors.push(`${sectionList[index].title}: ${result.reason instanceof Error ? result.reason.message : "Error de conexión"}`);
      }
    });

    setData(next);

    if (errors.length) {
      setApiError(`No se pudieron cargar todos los módulos. Comprueba que el backend esté iniciado en ${API_URL}. ${errors.join(" · ")}`);
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const currentSection = sectionList.find(section => section.key === active);

  // Ocultar al administrador del listado de usuarios
  const visibleRows = useMemo(() => {
    if (!currentSection) return [];

    const rows = data[currentSection.key];

    if (currentSection.key === "usuarios") {
      return rows.filter(row => row.correo?.toLowerCase() !== CORREO_ADMIN);
    }

    return rows;
  }, [currentSection, data]);

  const filteredRows = useMemo(() => {
    const term = query.trim().toLowerCase();

    if (!term) return visibleRows;

    return visibleRows.filter(row =>
      JSON.stringify(row).toLowerCase().includes(term)
    );
  }, [visibleRows, query]);

  const openCreate = (section: Section) => {
    const initial: Row = {};

    section.fields.forEach(field => {
      if (field.type === "select" && field.options?.length) {
        initial[field.name] = field.options[0].value;
      }

      if (field.type === "select" && field.source) {
        const sourceRows = data[field.source];

        const sourceId = field.source === "usuarios" ? "id_usuario"
          : field.source === "propiedades" ? "id_propiedad"
          : field.source === "tipos" ? "id_tipo"
          : field.source === "reservas" ? "id_reserva" : "id_cuota";

        if (sourceRows[0]) initial[field.name] = sourceRows[0][sourceId];
      }
    });

    setForm(initial);
    setModal({ section });
  };

  const openEdit = (section: Section, row: Row) => {
    const initial: Row = { ...row };

    section.fields.forEach(field => {
      if (field.type === "date") initial[field.name] = dateValue(row[field.name]);
      if (field.type === "password") initial[field.name] = "";
    });

    setForm(initial);
    setModal({ section, row });
  };

  const submitForm = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!modal) return;

    setSaving(true);
    setNotice("");

    const { section, row } = modal;
    const payload: Row = {};

    section.fields.forEach(field => {
      const value = form[field.name];

      if (value !== undefined && value !== "") {
        payload[field.name] = field.type === "number" ? Number(value) : value;
      }
    });

    if (row && section.key === "usuarios" && !payload.contrasena) {
      delete payload.contrasena;
    }

    try {
      const response = await fetch(
        row
          ? `${API_URL}/${section.endpoint}/${row[section.id]}`
          : `${API_URL}/${section.endpoint}`,
        {
          method: row ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.mensaje || result.error || `Error HTTP ${response.status}`);
      }

      setModal(null);

      setNotice(
        `${section.singular[0].toUpperCase()}${section.singular.slice(1)} ${row ? "actualizado" : "registrado"} correctamente.`
      );

      await loadData();
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "No se pudo guardar el registro.");
    } finally {
      setSaving(false);
    }
  };

  const deleteRow = async (section: Section, row: Row) => {
    if (!window.confirm(`¿Seguro que deseas eliminar este registro de ${section.singular}?`)) return;

    try {
      const response = await fetch(`${API_URL}/${section.endpoint}/${row[section.id]}`, {
        method: "DELETE",
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.mensaje || result.error || `Error HTTP ${response.status}`);
      }

      setNotice(`${section.singular[0].toUpperCase()}${section.singular.slice(1)} eliminado correctamente.`);

      await loadData();
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "No se pudo eliminar el registro.");
    }
  };

  const navItems: { key: SectionKey | "inicio"; label: string; icon: string }[] = [
    { key: "inicio", label: "Resumen", icon: "⌂" },
    { key: "propiedades", label: "Propiedades", icon: "⌂" },
    { key: "tipos", label: "Tipos de propiedad", icon: "▦" },
    { key: "usuarios", label: "Usuarios", icon: "♙" },
    { key: "reservas", label: "Reservas", icon: "▣" },
    { key: "contactos", label: "Contactos", icon: "✉" },
    { key: "cuotas", label: "Cuotas", icon: "◷" },
    { key: "pagos", label: "Pagos", icon: "＄" },
    { key: "documentos", label: "Documentos financieros", icon: "▤" },
  ];

  const statCards = [
    { label: "Propiedades", count: data.propiedades.length, icon: "⌂", color: "blue" },
    { label: "Usuarios", count: data.usuarios.filter(row => row.correo?.toLowerCase() !== CORREO_ADMIN).length, icon: "♙", color: "violet" },
    { label: "Reservas", count: data.reservas.length, icon: "▣", color: "amber" },
    { label: "Contactos", count: data.contactos.length, icon: "✉", color: "emerald" },
  ];

  return (
    <main className="min-h-screen bg-slate-100 text-slate-800">
      <div className="flex min-h-screen">

        <aside className="hidden w-64 shrink-0 flex-col bg-slate-950 text-slate-200 md:flex">
          <div className="border-b border-white/10 px-6 py-7">
            <div className="text-2xl font-black tracking-wide text-white">
              PRO<span className="text-sky-400">PROP</span>
            </div>
            <p className="mt-1 text-xs uppercase tracking-[.22em] text-slate-400">
              Panel administrativo
            </p>
          </div>

          <nav className="flex-1 space-y-1 px-3 py-5">
            <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[.2em] text-slate-500">
              Administración
            </p>

            {navItems.map(item => (
              <button
                key={item.key}
                onClick={() => { setActive(item.key); setQuery(""); }}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm transition ${
                  active === item.key
                    ? "bg-sky-500 text-white shadow-lg shadow-sky-950/30"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span className="w-5 text-center text-lg">{item.icon}</span>
                <span>{item.label}</span>

                {item.key !== "inicio" && (
                  <span className="ml-auto text-xs opacity-60">
                    {item.key === "usuarios"
                      ? data.usuarios.filter(row => row.correo?.toLowerCase() !== CORREO_ADMIN).length
                      : data[item.key].length}
                  </span>
                )}
              </button>
            ))}
          </nav>

          <div className="border-t border-white/10 p-4">
            <a
              href="/"
              className="block rounded-xl px-3 py-3 text-sm text-slate-300 hover:bg-white/10 hover:text-white"
            >
              ← Volver al sitio público
            </a>
            <p className="px-3 pt-3 text-xs text-slate-500">
              PROPROP · Administración
            </p>
          </div>
        </aside>

        <section className="min-w-0 flex-1">
          <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white/95 px-5 py-4 backdrop-blur md:px-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[.18em] text-sky-700">
                PROPROP / Admin
              </p>
              <h1 className="mt-1 text-xl font-bold text-slate-900">
                {currentSection?.title || "Panel principal"}
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => void loadData()}
                className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                ↻ Actualizar
              </button>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-100 font-bold text-sky-800">
                AD
              </div>
            </div>

            <div className="flex w-full gap-2 overflow-x-auto pb-1 md:hidden">
              {navItems.map(item => (
                <button
                  key={item.key}
                  onClick={() => { setActive(item.key); setQuery(""); }}
                  className={`whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold ${
                    active === item.key ? "bg-sky-600 text-white" : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </header>

          <div className="mx-auto max-w-7xl space-y-6 p-5 md:p-8">
            {apiError && (
              <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
                <strong>Conexión con el backend:</strong> {apiError}
              </div>
            )}

            {notice && (
              <div className="flex items-start justify-between gap-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-900">
                <span>{notice}</span>
                <button onClick={() => setNotice("")} aria-label="Cerrar aviso">✕</button>
              </div>
            )}

            {active === "inicio" ? (
              <>
                <div className="rounded-2xl bg-gradient-to-r from-slate-950 via-slate-900 to-sky-900 p-6 text-white shadow-xl md:p-8">
                  <p className="text-sm font-semibold text-sky-300">CENTRO DE CONTROL</p>
                  <h2 className="mt-2 text-3xl font-bold">
                    Bienvenido al panel administrativo
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
                    Gestiona desde un solo lugar las propiedades, usuarios, reservas y operaciones financieras de PROPROP.
                  </p>
                  <button
                    onClick={() => setActive("propiedades")}
                    className="mt-5 rounded-xl bg-sky-400 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-sky-300"
                  >
                    Administrar propiedades →
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {statCards.map(card => (
                    <div key={card.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-slate-500">{card.label}</span>
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-xl text-sky-700">
                          {card.icon}
                        </span>
                      </div>
                      <p className="mt-4 text-3xl font-bold text-slate-900">
                        {loading ? "…" : card.count}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">Registros en el sistema</p>
                    </div>
                  ))}
                </div>

                <div className="grid gap-5 lg:grid-cols-2">
                  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <h3 className="font-bold text-slate-900">Accesos rápidos</h3>
                    <p className="mt-1 text-sm text-slate-500">
                      Entra directamente a cada módulo.
                    </p>
                    <div className="mt-5 grid grid-cols-2 gap-3">
                      {navItems.filter(x => x.key !== "inicio").map(item => (
                        <button
                          key={item.key}
                          onClick={() => setActive(item.key)}
                          className="rounded-xl border border-slate-200 p-3 text-left text-sm font-semibold hover:border-sky-300 hover:bg-sky-50"
                        >
                          <span className="mr-2 text-sky-700">{item.icon}</span>
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <h3 className="font-bold text-slate-900">Estado del sistema</h3>
                    <div className="mt-5 space-y-4 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500">API configurada</span>
                        <span className="font-semibold text-slate-800">{API_URL}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500">Módulos administrativos</span>
                        <span className="font-semibold text-slate-800">8</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500">Datos cargados</span>
                        <span className={`font-semibold ${apiError ? "text-amber-700" : "text-emerald-700"}`}>
                          {apiError ? "Revisar conexión" : loading ? "Cargando…" : "Conectado"}
                        </span>
                      </div>
                    </div>
                    <p className="mt-6 rounded-xl bg-slate-50 p-3 text-xs leading-5 text-slate-500">
                      La información se consulta desde la API del proyecto. Para usar este panel, inicia primero el backend y configura NEXT_PUBLIC_API_URL si el servidor no está en localhost:3001.
                    </p>
                  </div>
                </div>
              </>
            ) : currentSection ? (
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="flex flex-col gap-4 border-b border-slate-100 p-5 md:flex-row md:items-center md:justify-between md:p-6">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      Listado de {currentSection.title.toLowerCase()}
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">{currentSection.description}</p>
                  </div>

                  <div className="flex flex-col gap-2 sm:flex-row">
                    <input
                      value={query}
                      onChange={e => setQuery(e.target.value)}
                      placeholder="Buscar registro…"
                      className="min-w-0 rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100 sm:w-56"
                    />

                    {currentSection.canCreate !== false && (
                      <button
                        onClick={() => openCreate(currentSection)}
                        className="rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-sky-700"
                      >
                        ＋ Nuevo registro
                      </button>
                    )}
                  </div>
                </div>

                {loading ? (
                  <div className="p-12 text-center text-sm text-slate-500">
                    Cargando información…
                  </div>
                ) : filteredRows.length === 0 ? (
                  <div className="p-12 text-center">
                    <div className="text-3xl">▤</div>
                    <p className="mt-3 font-semibold text-slate-700">
                      No hay registros para mostrar
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      {query ? "Prueba con otro término de búsqueda." : "Cuando existan datos en este módulo aparecerán aquí."}
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[680px] text-left text-sm">
                      <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                        <tr>
                          {currentSection.columns.map(col => (
                            <th key={col.key} className="px-5 py-4 font-bold">{col.label}</th>
                          ))}
                          <th className="px-5 py-4 text-right font-bold">Acciones</th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-slate-100">
                        {filteredRows.map((row, index) => (
                          <tr key={row[currentSection.id] ?? index} className="hover:bg-slate-50/80">
                            {currentSection.columns.map(col => (
                              <td key={col.key} className="max-w-[260px] px-5 py-4 text-slate-700">
                                <span className={
                                  col.key === "estado"
                                    ? `inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                                        ["Activo", "Disponible", "Aprobada", "Pagada"].includes(display(valueAt(row, col.key)))
                                          ? "bg-emerald-50 text-emerald-700"
                                          : ["Inactivo", "Rechazada", "Vencida"].includes(display(valueAt(row, col.key)))
                                            ? "bg-rose-50 text-rose-700"
                                            : "bg-amber-50 text-amber-700"
                                      }`
                                    : ""
                                }>
                                  {display(valueAt(row, col.key))}
                                </span>
                              </td>
                            ))}

                            <td className="px-5 py-4">
                              <div className="flex justify-end gap-2">
                                <button
                                  onClick={() => openEdit(currentSection, row)}
                                  className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:border-sky-300 hover:text-sky-700"
                                >
                                  Editar
                                </button>

                                {currentSection.canDelete !== false && (
                                  <button
                                    onClick={() => void deleteRow(currentSection, row)}
                                    className="rounded-lg border border-rose-100 px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50"
                                  >
                                    Eliminar
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                <div className="border-t border-slate-100 px-5 py-3 text-xs text-slate-400">
                  Mostrando {filteredRows.length} de {visibleRows.length} registros
                </div>
              </div>
            ) : null}
          </div>
        </section>
      </div>

      {modal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="form-title"
        >
          <div className="my-8 w-full max-w-2xl rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-sky-700">
                  {modal.row ? "Editar registro" : "Nuevo registro"}
                </p>
                <h2 id="form-title" className="mt-1 text-xl font-bold text-slate-900">
                  {modal.row ? "Actualizar" : "Registrar"} {modal.section.singular}
                </h2>
              </div>
              <button
                onClick={() => setModal(null)}
                className="rounded-lg px-3 py-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                aria-label="Cerrar"
              >
                ✕
              </button>
            </div>

            <form onSubmit={submitForm} className="space-y-5 p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                {modal.section.fields
                  .filter(field => !(modal.row && field.name === modal.section.id))
                  .map(field => {
                    const options = field.options || (
                      field.source
                        ? data[field.source].map(item => {
                            const id = field.source === "usuarios" ? "id_usuario"
                              : field.source === "propiedades" ? "id_propiedad"
                              : field.source === "tipos" ? "id_tipo"
                              : field.source === "reservas" ? "id_reserva" : "id_cuota";

                            const label = field.source === "usuarios"
                              ? `${item.nombres || ""} ${item.apellidos || ""}`.trim()
                              : field.source === "propiedades" ? item.titulo
                              : field.source === "tipos" ? item.nombre_tipo
                              : `#${item[id]}`;

                            return { value: item[id], label: `${label} (#${item[id]})` };
                          })
                        : []
                    );

                    const common = "w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-100";

                    return (
                      <label
                        key={field.name}
                        className={`block ${field.type === "textarea" ? "sm:col-span-2" : ""}`}
                      >
                        <span className="mb-1.5 block text-sm font-semibold text-slate-700">
                          {field.label}
                          {field.required && <span className="text-rose-500"> *</span>}
                        </span>

                        {field.type === "textarea" ? (
                          <textarea
                            required={field.required}
                            rows={3}
                            value={form[field.name] ?? ""}
                            onChange={e => setForm(prev => ({ ...prev, [field.name]: e.target.value }))}
                            className={common}
                          />
                        ) : field.type === "select" ? (
                          <select
                            required={field.required}
                            value={form[field.name] ?? ""}
                            onChange={e => setForm(prev => ({ ...prev, [field.name]: e.target.value }))}
                            className={common}
                          >
                            <option value="">Seleccionar…</option>
                            {options.map(option => (
                              <option key={option.value} value={option.value}>
                                {option.label}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <input
                            required={field.required || (modal.section.key === "usuarios" && !modal.row && field.name === "contrasena")}
                            type={field.type || "text"}
                            min={field.type === "number" ? "0" : undefined}
                            step={field.type === "number" ? "any" : undefined}
                            value={form[field.name] ?? ""}
                            onChange={e => setForm(prev => ({ ...prev, [field.name]: e.target.value }))}
                            className={common}
                          />
                        )}
                      </label>
                    );
                  })}
              </div>

              {modal.section.key === "usuarios" && (
                <p className="rounded-xl bg-amber-50 p-3 text-xs leading-5 text-amber-800">
                  El backend actual registra usuarios nuevos con el rol Cliente. Para cambiar la contraseña de un usuario existente, escribe una nueva; si la dejas vacía, se conserva la actual.
                </p>
              )}

              {modal.section.key === "documentos" && (
                <p className="rounded-xl bg-sky-50 p-3 text-xs leading-5 text-sky-800">
                  El backend actual guarda una URL o ruta en el campo del documento; esta pantalla no sube archivos binarios al servidor.
                </p>
              )}

              <div className="flex flex-col-reverse justify-end gap-2 border-t border-slate-100 pt-5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setModal(null)}
                  className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancelar
                </button>
                <button
                  disabled={saving}
                  type="submit"
                  className="rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving ? "Guardando…" : "Guardar cambios"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}