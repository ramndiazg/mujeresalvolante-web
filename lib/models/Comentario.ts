import mongoose, { Schema, Document } from "mongoose";

export interface IComentario extends Document {
  noticia_id: mongoose.Types.ObjectId;
  autor_id: mongoose.Types.ObjectId;
  texto: string;
  creado_en: Date;
  activo: boolean; // para moderar sin borrar
}

const ComentarioSchema = new Schema<IComentario>({
  noticia_id: { type: Schema.Types.ObjectId, ref: "Noticia", required: true },
  autor_id: { type: Schema.Types.ObjectId, ref: "Usuario", required: true },
  texto: { type: String, required: true, trim: true, maxlength: 500 },
  creado_en: { type: Date, default: Date.now },
  activo: { type: Boolean, default: true },
});

// Índice para consultar comentarios de una noticia rápido
ComentarioSchema.index({ noticia_id: 1, creado_en: -1 });

export default mongoose.models.Comentario ||
  mongoose.model<IComentario>("Comentario", ComentarioSchema);
