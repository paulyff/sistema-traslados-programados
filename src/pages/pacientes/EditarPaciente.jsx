import { useState } from "react";
import { Link, useParams } from "react-router-dom";

const EditarPaciente = () => {
  const { dni } = useParams();

  // Pacientes ficticios para probar la edición
  const pacientesPrueba = [
    {
      dni: "12345678",
      nombre: "María",
      apellido: "López",
      direccion: "San Miguel de Tucumán",
      telefono: "3811234567",
      condicion: "",
      obra_social: "OSDE",
      institucion: "Centro de Rehabilitación Norte",
      contacto_emergencia: "Ana López",
      vinculo_emergencia: "Madre",
      telefono_emergencia: "3815551234",
      observaciones: "",
    },
    {
      dni: "34567890",
      nombre: "Juan",
      apellido: "Pérez",
      direccion: "Banda del Río Salí",
      telefono: "3817654321",
      condicion: "",
      obra_social: "Subsidio de Salud",
      institucion: "Hospital Central",
      contacto_emergencia: "Laura Pérez",
      vinculo_emergencia: "Hermana",
      telefono_emergencia: "3815555678",
      observaciones: "",
    },
  ];

  // Buscar el pasajero por su DNI
  const pacienteEncontrado = pacientesPrueba.find((p) => p.dni === dni);

  // Cargar los datos del pasajero en el formulario
  const [paciente, setPaciente] = useState(
    pacienteEncontrado || {
      dni: dni || "",
      nombre: "",
      apellido: "",
      direccion: "",
      telefono: "",
      condicion: "",
      obra_social: "",
      institucion: "",
      contacto_emergencia: "",
      vinculo_emergencia: "",
      telefono_emergencia: "",
      observaciones: "",
    },
  );

  // Actualizar los campos del formulario
  const manejarCambio = (e) => {
    const { name, value } = e.target;

    setPaciente({
      ...paciente,
      [name]: value,
    });
  };

  // Guardar cambios (por ahora solo en consola)
  const guardarCambios = (e) => {
    e.preventDefault();
    console.log("Datos modificados:", paciente);
  };

  return (
    <div>
      {/* Volver a la ficha */}
      <Link to={`/pacientes/ficha/${dni}`} className="text-decoration-none">
        <i className="fa fa-arrow-left me-2"></i>
        Volver a la ficha
      </Link>

      <h1 className="titulo-pagina mt-3 mb-1">Editar ficha del pasajero</h1>

      <p className="text-muted">
        DNI: {dni} - Actualizá los datos personales, de contacto y de traslado.
      </p>

      <form onSubmit={guardarCambios}>
        {/* DATOS PERSONALES */}
        <div className="card mb-3">
          <div className="card-body">
            <h5 className="mb-3">Datos personales</h5>

            <div className="row">
              {/* DNI */}
              <div className="col-12 col-md-4 mb-3">
                <label className="form-label">DNI</label>
                <input
                  type="text"
                  name="dni"
                  className="form-control"
                  value={paciente.dni}
                  readOnly
                />
                <small className="text-muted">
                  El DNI no se puede modificar.
                </small>
              </div>

              {/* Nombre */}
              <div className="col-12 col-md-4 mb-3">
                <label className="form-label">Nombre</label>
                <input
                  type="text"
                  name="nombre"
                  className="form-control"
                  value={paciente.nombre}
                  onChange={manejarCambio}
                  required
                />
              </div>

              {/* Apellido */}
              <div className="col-12 col-md-4 mb-3">
                <label className="form-label">Apellido</label>
                <input
                  type="text"
                  name="apellido"
                  className="form-control"
                  value={paciente.apellido}
                  onChange={manejarCambio}
                  required
                />
              </div>

              {/* Teléfono */}
              <div className="col-12 col-md-4 mb-3">
                <label className="form-label">Teléfono</label>
                <input
                  type="text"
                  name="telefono"
                  className="form-control"
                  value={paciente.telefono}
                  onChange={manejarCambio}
                  required
                />
              </div>

              {/* Dirección */}
              <div className="col-12 col-md-8 mb-3">
                <label className="form-label">Dirección</label>
                <input
                  type="text"
                  name="direccion"
                  className="form-control"
                  value={paciente.direccion}
                  onChange={manejarCambio}
                  required
                />
              </div>
            </div>
          </div>
        </div>

        {/* CONTACTO DE EMERGENCIA */}
        <div className="card mb-3">
          <div className="card-body">
            <h5 className="mb-3">Contacto de emergencia</h5>

            <div className="row">
              {/* Nombre y apellido */}
              <div className="col-12 col-md-4 mb-3">
                <label className="form-label">Nombre y apellido</label>
                <input
                  type="text"
                  name="contacto_emergencia"
                  className="form-control"
                  value={paciente.contacto_emergencia}
                  onChange={manejarCambio}
                />
              </div>

              {/* Vínculo */}
              <div className="col-12 col-md-4 mb-3">
                <label className="form-label">Vínculo</label>
                <input
                  type="text"
                  name="vinculo_emergencia"
                  className="form-control"
                  placeholder="Ej: Madre, Padre, Tutor"
                  value={paciente.vinculo_emergencia}
                  onChange={manejarCambio}
                />
              </div>

              {/* Teléfono de emergencia */}
              <div className="col-12 col-md-4 mb-3">
                <label className="form-label">Teléfono</label>
                <input
                  type="text"
                  name="telefono_emergencia"
                  className="form-control"
                  value={paciente.telefono_emergencia}
                  onChange={manejarCambio}
                />
              </div>
            </div>
          </div>
        </div>

        {/* TRASLADO Y COBERTURA */}
        <div className="card mb-3">
          <div className="card-body">
            <h5 className="mb-3">Traslado y cobertura</h5>

            <div className="row">
              {/* Obra social */}
              <div className="col-12 col-md-6 mb-3">
                <label className="form-label">Obra social</label>
                <select
                  name="obra_social"
                  className="form-select"
                  value={paciente.obra_social}
                  onChange={manejarCambio}
                >
                  <option value="">Seleccione una obra social</option>
                  <option value="OSDE">OSDE</option>
                  <option value="Subsidio de Salud">Subsidio de Salud</option>
                  <option value="OSDOP">OSDOP</option>
                  <option value="OSPIA">OSPIA</option>
                  <option value="Incluir Salud">Incluir Salud</option>
                </select>
              </div>

              {/* Institución */}
              <div className="col-12 col-md-6 mb-3">
                <label className="form-label">
                  Institución de destino habitual
                </label>
                <select
                  name="institucion"
                  className="form-select"
                  value={paciente.institucion}
                  onChange={manejarCambio}
                >
                  <option value="">Seleccione una institución</option>
                  <option value="Centro de Rehabilitación Norte">
                    Centro de Rehabilitación Norte
                  </option>
                  <option value="Hospital Central">Hospital Central</option>
                </select>
              </div>

              {/* Condición */}
              <div className="col-12 mb-3">
                <label className="form-label">
                  Condición o necesidad particular
                </label>
                <textarea
                  name="condicion"
                  className="form-control"
                  rows="3"
                  placeholder="Ej: Requiere acompañante, utiliza silla de ruedas..."
                  value={paciente.condicion}
                  onChange={manejarCambio}
                />
              </div>
            </div>
          </div>
        </div>

        {/* OBSERVACIONES */}
        <div className="card mb-3">
          <div className="card-body">
            <h5 className="mb-3">Observaciones</h5>

            <label className="form-label">Observaciones generales</label>

            <textarea
              name="observaciones"
              className="form-control"
              rows="3"
              placeholder="Información adicional para el personal de traslados"
              value={paciente.observaciones}
              onChange={manejarCambio}
            />
          </div>
        </div>

        {/* BOTONES */}
        <div className="d-flex justify-content-end gap-2">
          <Link to={`/pacientes/ficha/${dni}`} className="btn btn-secondary">
            Cancelar
          </Link>

          <button type="submit" className="btn btn-pasajeros">
            Guardar Cambios
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditarPaciente;
