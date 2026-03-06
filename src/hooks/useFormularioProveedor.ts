import { useState } from "react";
import type { Proveedor } from "../interfaces/Proveedor";
import type { FormularioDatos } from "../interfaces/FormularioDatos";
import Swal from "sweetalert2";

const useFormularioProveedor = (
  proveedorEditar: Proveedor | null,
  setProveedorEditar: ((proveedor: Proveedor | null) => void) | null,
  agregarActualizarProveedor: (p: Proveedor) => void
) => {
  const [formularioDatos, setFormularioDatos] = useState<FormularioDatos>(() => {
    if (proveedorEditar) {
      return {
        nombre: proveedorEditar.nombre,
        contacto: proveedorEditar.contacto,
        direccion: proveedorEditar.direccion,
        telefono: proveedorEditar.telefono,
        email: proveedorEditar.email,
      };
    }
    return { nombre: "", contacto: "", direccion: "", telefono: "", email: "" };
  });

  const manejarCambio = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setFormularioDatos((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const manejarEnvio = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const telefonoRegex = /^[0-9]{8,15}$/;

    if (
      !formularioDatos.nombre.trim() ||
      !formularioDatos.contacto.trim() ||
      !formularioDatos.direccion.trim() ||
      !formularioDatos.telefono.trim() ||
      !formularioDatos.email.trim()
    ) {
      Swal.fire("Error", "Todos los campos son obligatorios", "error");
      return;
    }

    if (!emailRegex.test(formularioDatos.email)) {
      Swal.fire("Error", "El email no tiene un formato válido", "error");
      return;
    }

    if (!telefonoRegex.test(formularioDatos.telefono)) {
      Swal.fire("Error", "El teléfono debe tener entre 8 y 15 dígitos", "error");
      return;
    }

    const proveedorAEnviar: Proveedor = proveedorEditar
      ? { ...formularioDatos, id: proveedorEditar.id }
      : { ...formularioDatos };

    agregarActualizarProveedor(proveedorAEnviar);
    setFormularioDatos({ nombre: "", contacto: "", direccion: "", telefono: "", email: "" });
  };

  const manejarCancelar = (): void => {
    setFormularioDatos({ nombre: "", contacto: "", direccion: "", telefono: "", email: "" });
    if (setProveedorEditar) setProveedorEditar(null);
  };

  return { formularioDatos, manejarCambio, manejarEnvio, manejarCancelar };
};

export default useFormularioProveedor;