"use client";

import { useEffect, useState } from "react";

interface Propiedad {
  id_propiedad: number;
  titulo: string;
  precio: number | string;
  ubicacion: string;
  direccion?: string;
  imagen_url: string | null;
  descripcion: string | null;
  habitaciones?: number;
  banos?: number;
  area?: number | string;
  estado?: string;
  TipoPropiedad?: {
    nombre_tipo: string;
  };
}

interface Usuario {
  id_usuario: number;
  nombres: string;
  apellidos: string;
  correo: string;
  telefono?: string;
  rol: string;
}

export default function Home() {
  const [propiedades, setPropiedades] = useState<Propiedad[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  // Propiedad seleccionada para mostrar sus detalles
  const [propiedadSeleccionada, setPropiedadSeleccionada] =
    useState<Propiedad | null>(null);

  // Estados del buscador
  const [tipoBusqueda, setTipoBusqueda] = useState("todos");
  const [ubicacionBusqueda, setUbicacionBusqueda] = useState("");
  const [tipoAplicado, setTipoAplicado] = useState("todos");
  const [ubicacionAplicada, setUbicacionAplicada] = useState("");

  // Estados para los formularios
  const [mostrarLogin, setMostrarLogin] = useState(false);
  const [modoFormulario, setModoFormulario] = useState<"login" | "registro">("login");

  // Datos de inicio de sesión
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");

  // Datos de registro
  const [nombres, setNombres] = useState("");
  const [apellidos, setApellidos] = useState("");
  const [telefono, setTelefono] = useState("");

  const [mensajeLogin, setMensajeLogin] = useState("");
  const [cargandoLogin, setCargandoLogin] = useState(false);

  // Usuario que inició sesión
  const [usuarioActual, setUsuarioActual] = useState<Usuario | null>(null);

  // Obtener propiedades desde MySQL
  useEffect(() => {
    const obtenerPropiedades = async () => {
      try {
        const respuesta = await fetch(
          "http://localhost:3001/api/propiedades"
        );

        if (!respuesta.ok) {
          throw new Error("No se pudieron obtener las propiedades");
        }

        const datos = await respuesta.json();
        setPropiedades(datos);
      } catch (error) {
        console.error("Error al cargar propiedades:", error);
        setError("No se pudieron cargar las propiedades.");
      } finally {
        setCargando(false);
      }
    };

    obtenerPropiedades();
  }, []);

  // Comprobar si hay un usuario cliente con sesión iniciada
  useEffect(() => {
    const usuarioGuardado = localStorage.getItem("proprop_usuario");

    if (usuarioGuardado) {
      try {
        setUsuarioActual(JSON.parse(usuarioGuardado));
      } catch {
        localStorage.removeItem("proprop_usuario");
      }
    }
  }, []);

// Buscador
  const normalizarTexto = (texto: string) => {
    return texto
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  };

  const buscarPropiedades = () => {
    setTipoAplicado(tipoBusqueda);
    setUbicacionAplicada(ubicacionBusqueda);
  };

  const propiedadesFiltradas = propiedades.filter((propiedad) => {
    const tipo = normalizarTexto(
      propiedad.TipoPropiedad?.nombre_tipo || ""
    );

    const ubicacion = normalizarTexto(
      `${propiedad.ubicacion || ""} ${propiedad.direccion || ""}`
    );

    const tipoSeleccionado = normalizarTexto(tipoAplicado);

    const coincideTipo =
      tipoAplicado === "todos" ||
      tipo.includes(tipoSeleccionado);

    const coincideUbicacion = ubicacion.includes(
      normalizarTexto(ubicacionAplicada)
    );

    return coincideTipo && coincideUbicacion;
  });

  // iniciar sesión y registro
  const abrirLogin = () => {
    setModoFormulario("login");
    setMensajeLogin("");
    setMostrarLogin(true);
  };

  const abrirRegistro = () => {
    setModoFormulario("registro");
    setMensajeLogin("");
    setNombres("");
    setApellidos("");
    setTelefono("");
    setContrasena("");
  };

  const registrarUsuario = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setMensajeLogin("");
    setCargandoLogin(true);

    try {
      const respuesta = await fetch(
        "http://localhost:3001/api/usuarios",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            nombres,
            apellidos,
            correo,
            telefono,
            contrasena,
          }),
        }
      );

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          datos.mensaje || "No se pudo crear la cuenta"
        );
      }

      setModoFormulario("login");
      setContrasena("");

      setMensajeLogin(
        "¡Cuenta creada correctamente! Ahora podés iniciar sesión."
      );

    } catch (error) {
      setMensajeLogin(
        error instanceof Error
          ? error.message
          : "Ocurrió un error al registrarse"
      );
    } finally {
      setCargandoLogin(false);
    }
  };

  // Iniciar sesión
  const iniciarSesion = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setMensajeLogin("");
    setCargandoLogin(true);

    try {
      const respuesta = await fetch(
        "http://localhost:3001/api/usuarios/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            correo,
            contrasena,
          }),
        }
      );

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          datos.mensaje || "Error al iniciar sesión"
        );
      }

      // Si es administrador se guarda y entra al panel
      if (datos.usuario.rol === "Administrador") {
        localStorage.setItem(
          "proprop_admin",
          JSON.stringify(datos.usuario)
        );

        window.location.href = "/admin";
        return;
      }

      // Si es cliente se guardan sus datos
      if (datos.usuario.rol === "Cliente") {
        localStorage.setItem(
          "proprop_usuario",
          JSON.stringify(datos.usuario)
        );

        setUsuarioActual(datos.usuario);
        setMostrarLogin(false);
        setContrasena("");
        setMensajeLogin("");
        return;
      }

      setMensajeLogin("El tipo de usuario no tiene acceso.");
    } catch (error) {
      setMensajeLogin(
        error instanceof Error
          ? error.message
          : "No se pudo iniciar sesión"
      );
    } finally {
      setCargandoLogin(false);
    }
  };

  // Cerrar sesión
  const cerrarSesion = () => {
    localStorage.removeItem("proprop_usuario");
    localStorage.removeItem("proprop_admin");

    setUsuarioActual(null);
    setCorreo("");
    setContrasena("");
    setMensajeLogin("");
  };

  return (
    <main className="min-h-screen bg-gray-50">

      {/* Encabezado */}
      <header className="bg-white shadow-sm">
        <nav className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

          <h1 className="text-2xl font-bold text-blue-900">
            PROPROP
          </h1>

          <div className="hidden md:flex gap-8 text-gray-600">
            <a href="#" className="hover:text-blue-900">Inicio</a>
            <a href="#propiedades" className="hover:text-blue-900">Propiedades</a>
            <a href="#nosotros" className="hover:text-blue-900">Nosotros</a>

            {/* Contacto directo a WhatsApp */}
            <a
              href="https://wa.me/50488487840?text=Hola,%20quisiera%20obtener%20mas%20informacion%20sobre%20las%20propiedades%20disponibles."
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-900"
            >
              Contacto
            </a>
          </div>

          {usuarioActual ? (
            <div className="flex items-center gap-3">
              <span className="hidden sm:block text-sm font-semibold text-blue-900">
                Hola, {usuarioActual.nombres}
              </span>

              <button
                onClick={cerrarSesion}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
              >
                Cerrar sesión
              </button>
            </div>
          ) : (
            <button
              onClick={abrirLogin}
              className="bg-blue-900 text-white px-5 py-2 rounded-lg hover:bg-blue-800"
            >
              Iniciar sesión
            </button>
          )}

        </nav>
      </header>

      {/* Formulario de inicio de sesión y registro */}
      {mostrarLogin && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4 overflow-y-auto">

          <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-md my-8">

            <div className="flex justify-between items-center mb-6">

              <h2 className="text-2xl font-bold text-blue-900">
                {modoFormulario === "login"
                  ? "Iniciar sesión"
                  : "Crear cuenta"}
              </h2>

              <button
                onClick={() => setMostrarLogin(false)}
                className="text-gray-500 text-2xl"
                aria-label="Cerrar formulario"
              >
                ×
              </button>

            </div>

            {/* Formulario de inicio de sesión */}
            {modoFormulario === "login" && (
              <form onSubmit={iniciarSesion} className="space-y-4">

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Correo electrónico
                  </label>

                  <input
                    type="email"
                    value={correo}
                    onChange={(e) => setCorreo(e.target.value)}
                    className="w-full border rounded-lg p-3 text-gray-800"
                    placeholder="Ingresa tu correo"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Contraseña
                  </label>

                  <input
                    type="password"
                    value={contrasena}
                    onChange={(e) => setContrasena(e.target.value)}
                    className="w-full border rounded-lg p-3 text-gray-800"
                    placeholder="Ingresa tu contraseña"
                    required
                  />
                </div>

                {mensajeLogin && (
                  <p className="text-sm text-center text-red-600">
                    {mensajeLogin}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={cargandoLogin}
                  className="w-full bg-blue-900 text-white p-3 rounded-lg hover:bg-blue-800 disabled:opacity-50"
                >
                  {cargandoLogin ? "Ingresando..." : "Iniciar sesión"}
                </button>

                <div className="text-center pt-3">

                  <p className="text-sm text-gray-600">
                    ¿Todavía no tienes una cuenta?
                  </p>

                  <button
                    type="button"
                    onClick={abrirRegistro}
                    className="text-blue-900 font-bold hover:underline mt-1"
                  >
                    Crear una cuenta
                  </button>

                </div>

              </form>
            )}

            {/* Formulario de registro */}
            {modoFormulario === "registro" && (
              <form onSubmit={registrarUsuario} className="space-y-4">

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Nombres
                  </label>

                  <input
                    type="text"
                    value={nombres}
                    onChange={(e) => setNombres(e.target.value)}
                    className="w-full border rounded-lg p-3 text-gray-800"
                    placeholder="Ingresa tus nombres"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Apellidos
                  </label>

                  <input
                    type="text"
                    value={apellidos}
                    onChange={(e) => setApellidos(e.target.value)}
                    className="w-full border rounded-lg p-3 text-gray-800"
                    placeholder="Ingresa tus apellidos"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Correo electrónico
                  </label>

                  <input
                    type="email"
                    value={correo}
                    onChange={(e) => setCorreo(e.target.value)}
                    className="w-full border rounded-lg p-3 text-gray-800"
                    placeholder="Ingresa tu correo"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Teléfono
                  </label>

                  <input
                    type="tel"
                    value={telefono}
                    onChange={(e) => setTelefono(e.target.value)}
                    className="w-full border rounded-lg p-3 text-gray-800"
                    placeholder="Ingresa tu teléfono"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Contraseña
                  </label>

                  <input
                    type="password"
                    value={contrasena}
                    onChange={(e) => setContrasena(e.target.value)}
                    className="w-full border rounded-lg p-3 text-gray-800"
                    placeholder="Crea una contraseña"
                    minLength={6}
                    required
                  />
                </div>

                {mensajeLogin && (
                  <p className="text-sm text-center text-red-600">
                    {mensajeLogin}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={cargandoLogin}
                  className="w-full bg-blue-900 text-white p-3 rounded-lg hover:bg-blue-800 disabled:opacity-50"
                >
                  {cargandoLogin ? "Registrando..." : "Crear cuenta"}
                </button>

                <div className="text-center pt-3">

                  <p className="text-sm text-gray-600">
                    ¿Ya tienes una cuenta?
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setModoFormulario("login");
                      setMensajeLogin("");
                    }}
                    className="text-blue-900 font-bold hover:underline mt-1"
                  >
                    Iniciar sesión
                  </button>

                </div>

              </form>
            )}

          </div>
        </div>
      )}

      {/* Bienvenida */}
      <section className="bg-blue-900 text-white py-15 px-6">
        <div className="max-w-7xl mx-auto text-center">

          <p className="text-blue-200 mb-4">
            ENCUENTRA EL LUGAR IDEAL PARA TI
          </p>

          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Tu próximo hogar <br /> comienza aquí
          </h2>

          <p className="text-lg text-blue-100 max-w-2xl mx-auto mb-10">
            Explora propiedades, encuentra nuevas oportunidades
            y descubre el espacio perfecto para tus necesidades.
          </p>

          <a
            href="#propiedades"
            className="inline-block bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100"
          >
            Explorar propiedades
          </a>

        </div>
      </section>

      {/* Buscador */}
      <section className="max-w-6xl mx-auto px-6 -mt-8 relative">
        <div className="bg-white shadow-lg rounded-xl p-6 grid grid-cols-1 md:grid-cols-3 gap-4">

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              ¿Qué estás buscando?
            </label>

            <select
              value={tipoBusqueda}
              onChange={(e) => setTipoBusqueda(e.target.value)}
              className="w-full border rounded-lg p-3 text-gray-800 bg-white"
            >
              <option value="todos">Todos los tipos</option>
              <option value="casa">Casa</option>
              <option value="apartamento">Apartamento</option>
              <option value="terreno">Terreno</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Ubicación
            </label>

            <input
              type="text"
              value={ubicacionBusqueda}
              onChange={(e) => setUbicacionBusqueda(e.target.value)}
              placeholder="Ej. Tegucigalpa"
              className="w-full border rounded-lg p-3 text-gray-800 placeholder-gray-500 bg-white"
            />
          </div>

          <div className="flex items-end">
            <button
              onClick={buscarPropiedades}
              className="w-full bg-blue-900 text-white p-3 rounded-lg hover:bg-blue-800"
            >
              Buscar propiedades
            </button>
          </div>

        </div>
      </section>

      {/* Propiedades destacadas */}
      <section id="propiedades" className="max-w-7xl mx-auto px-6 py-20">

        <div className="text-center mb-12">

          <p className="text-blue-800 font-semibold mb-2">
            DESCUBRE NUESTRAS OPCIONES
          </p>

          <h2 className="text-3xl font-bold text-gray-900">
            Propiedades destacadas
          </h2>

          <p className="text-gray-500 mt-3">
            Encuentra espacios que se adapten a tu estilo de vida.
          </p>

        </div>

        {cargando && (
          <p className="text-center text-gray-500">
            Cargando propiedades...
          </p>
        )}

        {error && (
          <p className="text-center text-red-600">
            {error}
          </p>
        )}

        {!cargando && !error && propiedades.length === 0 && (
          <p className="text-center text-gray-500">
            No hay propiedades disponibles actualmente.
          </p>
        )}

        {!cargando && !error && propiedades.length > 0 && (
          <>
            <p className="text-center text-gray-500 mb-6">
              Se encontraron {propiedadesFiltradas.length} propiedades.
            </p>

            {propiedadesFiltradas.length === 0 ? (
              <p className="text-center text-gray-500">
                No se encontraron propiedades con esos filtros.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                {propiedadesFiltradas.map((propiedad) => (
                  <div
                    key={propiedad.id_propiedad}
                    onClick={() => setPropiedadSeleccionada(propiedad)}
                    className="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer hover:shadow-xl hover:-translate-y-1 transition duration-300"
                  >

                    <div className="h-48 bg-blue-100 flex items-center justify-center">
                      {propiedad.imagen_url ? (
                        <img
                          src={propiedad.imagen_url}
                          alt={propiedad.titulo}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-blue-900">
                          Sin imagen disponible
                        </span>
                      )}
                    </div>

                    <div className="p-5">

                      <span className="text-sm text-blue-800 font-semibold">
                        {propiedad.TipoPropiedad?.nombre_tipo || "Propiedad"}
                      </span>

                      <h3 className="text-xl font-bold text-gray-900 mt-2">
                        {propiedad.titulo}
                      </h3>

                      <p className="text-gray-500 mt-2">
                        {propiedad.ubicacion}
                      </p>

                      <p className="text-blue-900 font-bold text-xl mt-4">
                        L. {Number(propiedad.precio).toLocaleString("es-HN")}
                      </p>

                      <p className="text-blue-800 font-semibold mt-3">
                        Ver detalles →
                      </p>

                    </div>
                  </div>
                ))}

              </div>
            )}
          </>
        )}

      </section>

      {/* Modal de detalles de propiedad */}
      {propiedadSeleccionada && (
        <div
          className="fixed inset-0 bg-black/60 flex items-center justify-center z-[60] px-4 py-6"
          onClick={() => setPropiedadSeleccionada(null)}
        >

          <div
            className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Encabezado del modal */}
            <div className="flex justify-between items-center p-5 border-b">

              <h2 className="text-xl md:text-2xl font-bold text-blue-900">
                Detalles de la propiedad
              </h2>

              <button
                onClick={() => setPropiedadSeleccionada(null)}
                className="text-gray-500 hover:text-red-600 text-3xl"
                aria-label="Cerrar detalles"
              >
                ×
              </button>

            </div>

            {/* Imagen */}
            <div className="h-64 md:h-80 bg-blue-100 flex items-center justify-center">

              {propiedadSeleccionada.imagen_url ? (
                <img
                  src={propiedadSeleccionada.imagen_url}
                  alt={propiedadSeleccionada.titulo}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-blue-900">
                  Sin imagen disponible
                </span>
              )}

            </div>

            {/* Información */}
            <div className="p-6">

              <span className="text-blue-800 font-semibold">
                {propiedadSeleccionada.TipoPropiedad?.nombre_tipo || "Propiedad"}
              </span>

              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2">
                {propiedadSeleccionada.titulo}
              </h3>

              <p className="text-2xl font-bold text-blue-900 mt-3">
                L. {Number(propiedadSeleccionada.precio).toLocaleString("es-HN")}
              </p>

              {/* Descripción */}
              <div className="mt-6">

                <h4 className="font-bold text-gray-900 text-lg mb-2">
                  Descripción
                </h4>

                <p className="text-gray-600">
                  {propiedadSeleccionada.descripcion || "No hay descripción disponible."}
                </p>

              </div>

              {/* Características */}
              <div className="mt-6">

                <h4 className="font-bold text-gray-900 text-lg mb-3">
                  Información de la propiedad
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-500">Ubicación</p>
                    <p className="font-semibold text-gray-900">
                      {propiedadSeleccionada.ubicacion || "No disponible"}
                    </p>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-500">Dirección</p>
                    <p className="font-semibold text-gray-900">
                      {propiedadSeleccionada.direccion || "No disponible"}
                    </p>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-500">Habitaciones</p>
                    <p className="font-semibold text-gray-900">
                      {propiedadSeleccionada.habitaciones ?? "No disponible"}
                    </p>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-500">Baños</p>
                    <p className="font-semibold text-gray-900">
                      {propiedadSeleccionada.banos ?? "No disponible"}
                    </p>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-500">Área</p>
                    <p className="font-semibold text-gray-900">
                      {propiedadSeleccionada.area != null
                        ? `${propiedadSeleccionada.area} m²`
                        : "No disponible"}
                    </p>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-500">Estado</p>
                    <p className="font-semibold text-gray-900">
                      {propiedadSeleccionada.estado || "No disponible"}
                    </p>
                  </div>

                </div>

              </div>

              {/* Botón cerrar */}
              <button
                onClick={() => setPropiedadSeleccionada(null)}
                className="w-full bg-blue-900 text-white py-3 rounded-lg mt-7 hover:bg-blue-800"
              >
                Cerrar
              </button>

            </div>
          </div>
        </div>
      )}

      {/* Nosotros */}
      <section id="nosotros" className="bg-white py-16 px-6 text-center">

        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Sobre PROPROP
        </h2>

        <p className="max-w-2xl mx-auto text-gray-600">
          Somos una plataforma diseñada para facilitar la búsqueda
          y gestión de propiedades inmobiliarias.
        </p>

      </section>

      {/* Pie de página */}
      <footer id="contacto" className="bg-blue-950 text-white py-8 px-6 text-center">

        <h2 className="text-xl font-bold mb-2">
          PROPROP
        </h2>

        <p className="text-blue-200">
          Encuentra el lugar ideal para ti.
        </p>

        <p className="text-sm text-blue-300 mt-4">
          © 2026 PROPROP. Todos los derechos reservados.
        </p>

      </footer>

    </main>
  );
}