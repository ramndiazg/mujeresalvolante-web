import mongoose, { Schema, Document } from "mongoose";

export interface INoticia extends Document {
  titulo: string;
  contenido: string;
  imagen_url: string;
  video_url: string;
  tipo_media: "imagen" | "video" | "ninguno";
  publicado: boolean;
  publicado_por: mongoose.Types.ObjectId;
  creado_en: Date;
  likes: mongoose.Types.ObjectId[]; // IDs de usuarios que dieron like
  total_likes: number; // contador para consultas rápidas
  slug: string; // para URLs limpias: /noticias/titulo-de-la-noticia
}

const NoticiaSchema = new Schema<INoticia>({
  titulo: { type: String, required: true, trim: true },
  contenido: { type: String, required: true },
  imagen_url: { type: String, default: "" },
  video_url: { type: String, default: "" },
  tipo_media: {
    type: String,
    enum: ["imagen", "video", "ninguno"],
    default: "ninguno",
  },
  publicado: { type: Boolean, default: false },
  publicado_por: {
    type: Schema.Types.ObjectId,
    ref: "Usuario",
    required: true,
  },
  creado_en: { type: Date, default: Date.now },
  likes: [{ type: Schema.Types.ObjectId, ref: "Usuario" }],
  total_likes: { type: Number, default: 0 },
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
});

export default mongoose.models.Noticia ||
  mongoose.model<INoticia>("Noticia", NoticiaSchema);
