import mongoose, { Schema, Document } from "mongoose";

export interface IConfiguracionSistema extends Document {
  puede_tomar_examen_virtual: boolean;
  puntaje_minimo_aprobacion: number;
  intentos_maximos_examen: number;
  monto_inscripcion: number;
}

const ConfiguracionSistemaSchema = new Schema<IConfiguracionSistema>({
  puede_tomar_examen_virtual: { type: Boolean, default: false },
  puntaje_minimo_aprobacion: { type: Number, default: 70 },
  intentos_maximos_examen: { type: Number, default: 3 },
  monto_inscripcion: { type: Number, default: 0 },
});

export default mongoose.models.ConfiguracionSistema ||
  mongoose.model<IConfiguracionSistema>(
    "ConfiguracionSistema",
    ConfiguracionSistemaSchema,
  );
