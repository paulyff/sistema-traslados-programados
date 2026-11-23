import { useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/pacientes/pacientesStyle.css";

const Pacientes = () => {
  const [busqueda, setBusqueda] = useState("");
  const [filtro, setFiltro] = useState("activos");
  // Pacientes de prueba
  const pacientes = [
    {
      dni: "12345678",
      nombre: "María López",
      direccion: "San Miguel de Tucumán",
      telefono: "3811234567",
      activo: true,
    },
    {
      dni: "34567890",
      nombre: "Juan Pérez",
      direccion: "Banda del Río Salí",
      telefono: "3817654321",
      activo: false,
    },
  ];

  // Contadores de pacientes
  const totalPacientes = pacientes.length;
  const pacientesActivos = pacientes.filter((p) => p.activo).length;
  const pacientesInactivos = pacientes.filter((p) => !p.activo).length;
  // Filtrar pasajeros por estado y búsqueda
  const pacientesFiltrados = pacientes.filter((paciente) => {
    const coincideEstado =
      filtro === "todos" ||
      (filtro === "activos" && paciente.activo) ||
      (filtro === "inactivos" && !paciente.activo);

    const coincideBusqueda =
      paciente.dni.includes(busqueda) ||
      paciente.nombre.toLowerCase().includes(busqueda.toLowerCase());

    return coincideEstado && coincideBusqueda;
  });

  return (
    <div>
      {/* Encabezado */}
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h1 className="titulo-pagina mb-1">Gestión de Pasajeros</h1>
          <p className="text-muted mb-0">
            Administración y consulta de pasajeros registrados
          </p>
        </div>

        <Link to="/pacientes/nuevo" className="btn btn-pasajeros">
          <i className="fa fa-plus me-2"></i>
          Nuevo Pasajero
        </Link>
      </div>

      {/* Tarjetas de estadísticas */}
      <div className="row g-3 mb-4">
        {/* Total de pasajeros */}
        <div className="col-12 col-md-4">
          <div className="card h-100 border-0 shadow-sm">
            <div className="card-body d-flex align-items-center gap-3">
              <div className="icono-pasajeros azul">
                <i className="fa fa-users"></i>
              </div>

              <div>
                <h4 className="mb-0">{totalPacientes}</h4>
                <p className="mb-0">Pasajeros registrados</p>
                <small className="text-muted">Activos e inactivos</small>
              </div>
            </div>
          </div>
        </div>

        {/* Pasajeros activos */}
        <div className="col-12 col-md-4">
          <div className="card h-100 border-0 shadow-sm">
            <div className="card-body d-flex align-items-center gap-3">
              <div className="icono-pasajeros verde">
                <i className="fa fa-user-plus"></i>
              </div>

              <div>
                <h4 className="mb-0">{pacientesActivos}</h4>
                <p className="mb-0">Pasajeros activos</p>
                <small className="text-muted">
                  Disponibles para programar viajes
                </small>
              </div>
            </div>
          </div>
        </div>

        {/* Pasajeros inactivos */}
        <div className="col-12 col-md-4">
          <div className="card h-100 border-0 shadow-sm">
            <div className="card-body d-flex align-items-center gap-3">
              <div className="icono-pasajeros naranja">
                <i className="fa fa-user-times"></i>
              </div>

              <div>
                <h4 className="mb-0">{pacientesInactivos}</h4>
                <p className="mb-0">Pasajeros inactivos</p>
                <small className="text-muted">Con historial conservado</small>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Listado de pasajeros */}
      <div className="card border-0 shadow-sm">
        <div className="card-body">
          <h5 className="mb-3">Listado de Pasajeros</h5>

          {/* Buscador y filtros */}
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-3">
            {/* Buscador */}
            <div className="d-flex flex-wrap align-items-center gap-2">
              <div className="buscador-pasajeros">
                <i className="fa fa-search text-muted"></i>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Buscar por DNI o nombre"
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                />
              </div>

              <button type="button" className="btn btn-pasajeros">
                Buscar
              </button>
            </div>

            {/* Filtros de pasajeros */}
            <div className="d-flex flex-wrap gap-2">
              <button
                type="button"
                className={`btn ${
                  filtro === "activos"
                    ? "btn-pasajeros"
                    : "btn-outline-secondary"
                }`}
                onClick={() => setFiltro("activos")}
              >
                Activos ({pacientesActivos})
              </button>

              <button
                type="button"
                className={`btn ${
                  filtro === "inactivos"
                    ? "btn-pasajeros"
                    : "btn-outline-secondary"
                }`}
                onClick={() => setFiltro("inactivos")}
              >
                Inactivos ({pacientesInactivos})
              </button>

              <button
                type="button"
                className={`btn ${
                  filtro === "todos" ? "btn-pasajeros" : "btn-outline-secondary"
                }`}
                onClick={() => setFiltro("todos")}
              >
                Todos ({totalPacientes})
              </button>
            </div>
          </div>

          {/* Texto informativo */}
          <small className="text-muted d-block mb-3">
            Ingrese un DNI (solo números) o parte del nombre o apellido.
          </small>

          <p className="text-muted small mb-3" translate="no">
            Mostrando {pacientesFiltrados.length}{" "}
            {pacientesFiltrados.length === 1 ? "pasajero" : "pasajeros"}{" "}
            {filtro === "activos"
              ? pacientesFiltrados.length === 1
                ? "activo"
                : "activos"
              : filtro === "inactivos"
                ? pacientesFiltrados.length === 1
                  ? "inactivo"
                  : "inactivos"
                : "en total"}
          </p>

          {/* Tabla */}
          <div className="table-responsive">
            <table className="table table-striped">
              <thead>
                <tr>
                  <th>DNI</th>
                  <th>Nombre y apellido</th>
                  <th>Dirección</th>
                  <th>Teléfono</th>
                  <th>Acciones</th>
                </tr>
              </thead>

              <tbody>
                {pacientesFiltrados.map((paciente) => (
                  <tr key={paciente.dni}>
                    <td>{paciente.dni}</td>
                    <td>{paciente.nombre}</td>
                    <td>{paciente.direccion}</td>
                    <td>{paciente.telefono}</td>
                    <td>
                      <Link
                        to={`/pacientes/editar/${paciente.dni}`}
                        className="btn btn-warning btn-sm"
                      >
                        <i className="fa fa-pencil me-2"></i>
                        Editar
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pacientes;
