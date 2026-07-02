import mongoose, { Schema, Document } from "mongoose";

export interface ICertificado extends Document {
  alumna_id: mongoose.Types.ObjectId;
  codigo_unico: string;
  fecha_emision: Date;
  url_pdf: string;
}

const CertificadoSchema = new Schema<ICertificado>({
  alumna_id: {
    type: Schema.Types.ObjectId,
    ref: "Usuario",
    required: true,
    unique: true,
  },
  codigo_unico: { type: String, required: true, unique: true },
  fecha_emision: { type: Date, default: Date.now },
  url_pdf: { type: String, default: "" },
});

export default mongoose.models.Certificado ||
  mongoose.model<ICertificado>("Certificado", CertificadoSchema);
