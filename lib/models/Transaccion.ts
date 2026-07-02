import mongoose, { Schema, Document } from "mongoose";

export interface ITransaccion extends Document {
  tipo: "ingreso" | "egreso";
  categoria:
    | "inscripcion"
    | "entrenamiento_institucional"
    | "operativo"
    | "nomina";
  monto: number;
  fecha: Date;
  descripcion: string;
  referencia: string;
  registrado_por: mongoose.Types.ObjectId;
}

const TransaccionSchema = new Schema<ITransaccion>({
  tipo: { type: String, enum: ["ingreso", "egreso"], required: true },
  categoria: {
    type: String,
    enum: ["inscripcion", "entrenamiento_institucional", "operativo", "nomina"],
    required: true,
  },
  monto: { type: Number, required: true, min: 0 },
  fecha: { type: Date, default: Date.now },
  descripcion: { type: String, required: true, trim: true },
  referencia: { type: String, default: "", trim: true },
  registrado_por: {
    type: Schema.Types.ObjectId,
    ref: "Usuario",
    required: true,
  },
});

export default mongoose.models.Transaccion ||
  mongoose.model<ITransaccion>("Transaccion", TransaccionSchema);
