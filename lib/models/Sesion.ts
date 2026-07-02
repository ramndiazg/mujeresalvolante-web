import mongoose, { Schema, Document } from "mongoose";

export interface ISesion extends Document {
  numero: 1 | 2 | 3;
  titulo: string;
  descripcion: string;
  activa: boolean;
}

const SesionSchema = new Schema<ISesion>({
  numero: { type: Number, enum: [1, 2, 3], required: true, unique: true },
  titulo: { type: String, required: true, trim: true },
  descripcion: { type: String, default: "" },
  activa: { type: Boolean, default: true },
});

export default mongoose.models.Sesion ||
  mongoose.model<ISesion>("Sesion", SesionSchema);
