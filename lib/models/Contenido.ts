import mongoose, { Schema, Document } from "mongoose";

export interface IContenido extends Document {
  sesion_id: mongoose.Types.ObjectId;
  tipo: "texto" | "video" | "pdf";
  titulo: string;
  url: string;
  contenido_texto: string;
  orden: number;
  duracion_minutos: number;
}

const ContenidoSchema = new Schema<IContenido>({
  sesion_id: { type: Schema.Types.ObjectId, ref: "Sesion", required: true },
  tipo: { type: String, enum: ["texto", "video", "pdf"], required: true },
  titulo: { type: String, required: true, trim: true },
  url: { type: String, default: "" },
  contenido_texto: { type: String, default: "" },
  orden: { type: Number, required: true },
  duracion_minutos: { type: Number, default: 0 },
});

export default mongoose.models.Contenido ||
  mongoose.model<IContenido>("Contenido", ContenidoSchema);
