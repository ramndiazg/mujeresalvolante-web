import mongoose, { Schema, Document } from "mongoose";

export interface IPregunta extends Document {
  sesion_id: mongoose.Types.ObjectId;
  enunciado: string;
  opciones: string[];
  respuesta_correcta: number;
  activa: boolean;
}

const PreguntaSchema = new Schema<IPregunta>({
  sesion_id: { type: Schema.Types.ObjectId, ref: "Sesion", required: true },
  enunciado: { type: String, required: true, trim: true },
  opciones: {
    type: [String],
    required: true,
    validate: (v: string[]) => v.length === 4,
  },
  respuesta_correcta: { type: Number, required: true, min: 0, max: 3 },
  activa: { type: Boolean, default: true },
});

export default mongoose.models.Pregunta ||
  mongoose.model<IPregunta>("Pregunta", PreguntaSchema);
