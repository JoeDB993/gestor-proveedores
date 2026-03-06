import type React from "react";
import useFormularioProveedor from "../hooks/useFormularioProveedor";
import type { Props } from "../interfaces/Props";

const FormularioProveedor: React.FC<Props> = ({
  proveedorEditar,
  setProveedorEditar,
  agregarActualizarProveedor,
}) => {
  const { formularioDatos, manejarCambio, manejarEnvio, manejarCancelar } =
    useFormularioProveedor(proveedorEditar, setProveedorEditar, agregarActualizarProveedor);

  const campos = [
    { name: "nombre", label: "Proveedor" },
    { name: "contacto", label: "Representante" },
    { name: "direccion", label: "Dirección" },
    { name: "telefono", label: "Teléfono" },
    { name: "email", label: "Email" },
  ];

  return (
    <div className="bg-white p-6 shadow-lg rounded-lg">
      <h2 className="text-2xl font-semibold mb-4 text-gray-700">
        {proveedorEditar ? "Editar Proveedor" : "Agregar Proveedor"}
      </h2>
      <form onSubmit={manejarEnvio}>
        {campos.map((campo) => (
          <div className="mb-4" key={campo.name}>
            <label className="block text-gray-700 mb-1">
              {campo.label}:
              <input
                className="w-full border px-3 py-2 rounded"
                name={campo.name}
                value={formularioDatos[campo.name as keyof typeof formularioDatos]}
                onChange={manejarCambio}
              />
            </label>
          </div>
        ))}
        <div className="flex gap-2 justify-end">
          <button type="button" onClick={manejarCancelar} className="px-4 py-2 bg-gray-200 rounded">
            Cancelar
          </button>
          <button type="submit" className="px-4 py-2 bg-gray-800 text-white rounded">
            {proveedorEditar ? "Actualizar" : "Agregar"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default FormularioProveedor;