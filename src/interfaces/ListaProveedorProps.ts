import type { Proveedor } from "./Proveedor";

export interface ListaProveedorProps {
  proveedores: Proveedor[];
  setProveedorEditar: (proveedor: Proveedor) => void;
  eliminarProveedor: (id: string) => void;
}