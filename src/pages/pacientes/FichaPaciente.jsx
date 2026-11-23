import { Link, useParams } from "react-router-dom";

const FichaPaciente = () => {
  const { dni } = useParams();

  // Datos ficticios para probar la ficha
  const pacientes = [
    {
      dni: "12345678",
      nombre: "María López",
      activo: true,
    },
    {
      dni: "34567890",
      nombre: "Juan Pérez",
      activo: false,
    },
  ];

  // Buscar el pasajero por su DNI
  const paciente = pacientes.find((p) => p.dni === dni);

  if (!paciente) {
    return <p>Pasajero no encontrado</p>;
  }

  return (
    <div>
      {/* Volver al listado */}
      <Link to="/pacientes" className="text-decoration-none">
        <i className="fa fa-arrow-left me-2"></i>
        Volver a Pasajeros
      </Link>

      {/* Encabezado */}
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mt-3 mb-4">
        <div>
          <h1 className="titulo-pagina mb-1">{paciente.nombre}</h1>

          <span className="text-muted me-2">DNI: {paciente.dni}</span>

          <span
            className={`badge ${
              paciente.activo ? "bg-success" : "bg-secondary"
            }`}
          >
            {paciente.activo ? "Activo" : "Inactivo"}
          </span>
        </div>

        {/* Botones */}
        <div className="d-flex flex-wrap gap-2">
          <button className="btn btn-pasajeros" disabled>
            <i className="fa fa-plus me-2"></i>
            Programar viaje
          </button>

          <Link
            to={`/pacientes/editar/${paciente.dni}`}
            className="btn btn-outline-secondary"
          >
            <i className="fa fa-pencil me-2"></i>
            Editar ficha
          </Link>

          <button className="btn btn-outline-danger" disabled>
            <i className="fa fa-user-times me-2"></i>
            Desactivar
          </button>
        </div>
      </div>
    </div>
  );
};

export default FichaPaciente;
