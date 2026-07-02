import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const MONGODB_URI = process.env.MONGODB_URI!;

async function seed() {
  await mongoose.connect(MONGODB_URI);
  console.log("Conectado a MongoDB");

  // Schema mínimo inline para el script
  const UsuarioSchema = new mongoose.Schema({
    nombre: String,
    cedula: String,
    telefono: String,
    email: { type: String, unique: true },
    password: String,
    rol: String,
    foto: String,
    estado: String,
    creado_en: Date,
  });

  const Usuario =
    mongoose.models.Usuario || mongoose.model("Usuario", UsuarioSchema);

  const existe = await Usuario.findOne({
    email: "maria@mujeresalvolanterd.com",
  });
  if (existe) {
    console.log("La fundadora ya existe — nada que hacer");
    await mongoose.disconnect();
    return;
  }

  const hash = await bcrypt.hash("MavRD2024!", 12);

  await Usuario.create({
    nombre: "María Díaz",
    email: "maria@mujeresalvolanterd.com",
    password: hash,
    cedula: "",
    telefono: "",
    rol: "fundadora",
    foto: "",
    estado: "activo",
    creado_en: new Date(),
  });

  console.log("✅ Fundadora creada exitosamente");
  console.log("   Email:    maria@mujeresalvolanterd.com");
  console.log("   Password: MavRD2024!");
  console.log("   ⚠️  Cambia el password después del primer login");

  await mongoose.disconnect();
}

seed().catch(console.error);
