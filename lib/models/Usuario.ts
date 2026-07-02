import mongoose, { Schema, Document } from "mongoose";

export interface IUsuario extends Document {
  nombre: string;
  cedula: string;
  telefono: string;
  email: string;
  password: string;
  rol: "alumna" | "admin" | "fundadora";
  foto: string;
  estado: "activo" | "suspendido" | "inactivo";
  creado_en: Date;
}

const UsuarioSchema = new Schema<IUsuario>({
  nombre: { type: String, required: true, trim: true },
  cedula: { type: String, trim: true, default: "" },
  telefono: { type: String, trim: true, default: "" },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: { type: String, required: true },
  rol: {
    type: String,
    enum: ["alumna", "admin", "fundadora"],
    default: "alumna",
  },
  foto: { type: String, default: "" },
  estado: {
    type: String,
    enum: ["activo", "suspendido", "inactivo"],
    default: "activo",
  },
  creado_en: { type: Date, default: Date.now },
});

export default mongoose.models.Usuario ||
  mongoose.model<IUsuario>("Usuario", UsuarioSchema);
