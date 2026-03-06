import type React from "react";
import type { ListaProveedorProps } from "../interfaces/ListaProveedorProps";

const ListaProveedor: React.FC<ListaProveedorProps> = ({
  proveedores,
  eliminarProveedor,
  setProveedorEditar,
}) => {
  if (!proveedores || proveedores.length === 0) {
    return <p className="text-gray-500">No hay proveedores para mostrar.</p>;
  }

  return (
    <div className="bg-white shadow-lg rounded-lg w-full overflow-x-auto">
      <table className="w-full table-auto text-sm">
        <thead>
          <tr>
            <th className="text-left px-2 py-1 font-medium text-gray-700">Nombre</th>
            <th className="text-left px-2 py-1 font-medium text-gray-700">Contacto</th>
            <th className="text-left px-2 py-1 font-medium text-gray-700">Dirección</th>
            <th className="text-left px-2 py-1 font-medium text-gray-700">Teléfono</th>
            <th className="text-left px-2 py-1 font-medium text-gray-700">Email</th>
            <th className="text-left px-2 py-1 font-medium text-gray-700">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {proveedores.map((proveedor) => (
            <tr key={proveedor.id} className="border-t hover:bg-gray-50">
              <td className="px-2 py-1 align-middle">{proveedor.nombre}</td>
              <td className="px-2 py-1 align-middle">{proveedor.contacto}</td>
              <td className="px-2 py-1 align-middle">{proveedor.direccion}</td>
              <td className="px-2 py-1 align-middle">{proveedor.telefono}</td>
              <td className="px-2 py-1 align-middle">{proveedor.email}</td>
              <td className="px-2 py-1 align-middle">
                <div className="flex gap-1">
                  <button onClick={() => setProveedorEditar(proveedor)} className="px-2 py-1 bg-yellow-200 hover:bg-yellow-300 rounded text-xs">
                    Editar
                  </button>
                  <button onClick={() => eliminarProveedor(proveedor.id!)} className="px-2 py-1 bg-red-200 hover:bg-red-300 rounded text-xs">
                    Eliminar
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ListaProveedor;