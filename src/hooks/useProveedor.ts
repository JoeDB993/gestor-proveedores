import { useEffect, useState } from "react";
import type { Proveedor } from "../interfaces/Proveedor";
import Swal from "sweetalert2";

export const useProveedor = () => {
  const [proveedores, setProveedores] = useState<Proveedor[]>(() => {
    const guardados = localStorage.getItem("proveedores");
    return guardados ? JSON.parse(guardados) : [];
  });

  const [proveedorEditar, setProveedorEditar] = useState<Proveedor | null>(null);

  useEffect(() => {
    localStorage.setItem("proveedores", JSON.stringify(proveedores));
  }, [proveedores]);

  const agregarActualizarProveedor = (proveedor: Proveedor): void => {
    if (!proveedor.id) {
      const nuevo = { ...proveedor, id: Date.now().toString() };
      setProveedores((prev) => [nuevo, ...prev]);
      Swal.fire({ icon: "success", title: "Proveedor agregado correctamente" });
    } else {
      setProveedores((prev) =>
        prev.map((p) => (p.id === proveedor.id ? proveedor : p))
      );
      setProveedorEditar(null);
      Swal.fire({ icon: "success", title: "Proveedor actualizado correctamente" });
    }
  };

  const eliminarProveedor = (id: string): void => {
    Swal.fire({
      title: "¿Estás seguro?",
      text: "¡No podrás revertir esto!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      cancelButtonText: "Cancelar",
      confirmButtonText: "Sí, eliminar",
    }).then((result) => {
      if (result.isConfirmed) {
        setProveedores((prev) => prev.filter((p) => p.id !== id));
        Swal.fire("Eliminado", "El proveedor ha sido eliminado", "success");
      }
    });
  };

  return {
    proveedores,
    proveedorEditar,
    setProveedorEditar,
    agregarActualizarProveedor,
    eliminarProveedor,
  };
};