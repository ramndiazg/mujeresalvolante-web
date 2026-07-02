import mongoose, { Schema, Document } from "mongoose";

export interface IIntentoExamen extends Document {
  alumna_id: mongoose.Types.ObjectId;
  sesion_id: mongoose.Types.ObjectId;
  respuestas: number[];
  puntaje: number;
  aprobado: boolean;
  fecha: Date;
  registrado_por: mongoose.Types.ObjectId;
  modalidad: "presencial" | "virtual";
}

const IntentoExamenSchema = new Schema<IIntentoExamen>({
  alumna_id: { type: Schema.Types.ObjectId, ref: "Usuario", required: true },
  sesion_id: { type: Schema.Types.ObjectId, ref: "Sesion", required: true },
  respuestas: { type: [Number], default: [] },
  puntaje: { type: Number, required: true, min: 0, max: 100 },
  aprobado: { type: Boolean, required: true },
  fecha: { type: Date, default: Date.now },
  registrado_por: {
    type: Schema.Types.ObjectId,
    ref: "Usuario",
    required: true,
  },
  modalidad: {
    type: String,
    enum: ["presencial", "virtual"],
    default: "presencial",
  },
});

export default mongoose.models.IntentoExamen ||
  mongoose.model<IIntentoExamen>("IntentoExamen", IntentoExamenSchema);
