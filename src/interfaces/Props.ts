import type { Proveedor } from "./Proveedor";

export interface Props {
  proveedorEditar: Proveedor | null;
  setProveedorEditar: ((proveedor: Proveedor | null) => void) | null;
  agregarActualizarProveedor: (p: Proveedor) => void;
}