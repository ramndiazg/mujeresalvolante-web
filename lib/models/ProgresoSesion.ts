import mongoose, { Schema, Document } from "mongoose";

export interface IProgresoSesion extends Document {
  alumna_id: mongoose.Types.ObjectId;
  sesion_id: mongoose.Types.ObjectId;
  desbloqueada: boolean;
  porcentaje_completado: number;
  contenidos_vistos: mongoose.Types.ObjectId[];
  fecha_inicio: Date | null;
  fecha_completada: Date | null;
  examen_aprobado: boolean;
  fecha_examen: Date | null;
}

const ProgresoSesionSchema = new Schema<IProgresoSesion>({
  alumna_id: { type: Schema.Types.ObjectId, ref: "Usuario", required: true },
  sesion_id: { type: Schema.Types.ObjectId, ref: "Sesion", required: true },
  desbloqueada: { type: Boolean, default: false },
  porcentaje_completado: { type: Number, default: 0, min: 0, max: 100 },
  contenidos_vistos: [{ type: Schema.Types.ObjectId, ref: "Contenido" }],
  fecha_inicio: { type: Date, default: null },
  fecha_completada: { type: Date, default: null },
  examen_aprobado: { type: Boolean, default: false },
  fecha_examen: { type: Date, default: null },
});

// Índice compuesto — una alumna tiene un solo progreso por sesión
ProgresoSesionSchema.index({ alumna_id: 1, sesion_id: 1 }, { unique: true });

export default mongoose.models.ProgresoSesion ||
  mongoose.model<IProgresoSesion>("ProgresoSesion", ProgresoSesionSchema);
