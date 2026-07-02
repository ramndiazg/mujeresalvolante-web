import mongoose, { Schema, Document } from "mongoose";

export interface IInscripcion extends Document {
  alumna_id: mongoose.Types.ObjectId;
  fecha_inscripcion: Date;
  pagado: boolean;
  monto: number;
  fecha_pago: Date | null;
  registrado_por: mongoose.Types.ObjectId | null;
  comprobante: string;
  estado: "pendiente_pago" | "activa" | "completada" | "suspendida";
}

const InscripcionSchema = new Schema<IInscripcion>({
  alumna_id: { type: Schema.Types.ObjectId, ref: "Usuario", required: true },
  fecha_inscripcion: { type: Date, default: Date.now },
  pagado: { type: Boolean, default: false },
  monto: { type: Number, default: 0 },
  fecha_pago: { type: Date, default: null },
  registrado_por: {
    type: Schema.Types.ObjectId,
    ref: "Usuario",
    default: null,
  },
  comprobante: { type: String, default: "" },
  estado: {
    type: String,
    enum: ["pendiente_pago", "activa", "completada", "suspendida"],
    default: "pendiente_pago",
  },
});

export default mongoose.models.Inscripcion ||
  mongoose.model<IInscripcion>("Inscripcion", InscripcionSchema);
