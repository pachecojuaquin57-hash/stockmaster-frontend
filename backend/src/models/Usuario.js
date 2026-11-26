import mongoose from "mongoose";

const usuarioSchema = new mongoose.Schema(
  {
    nombre: { type: String, required: [true, "El nombre es obligatorio"], trim: true },
    correo: {
      type: String,
      required: [true, "El correo es obligatorio"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "El correo no es válido"],
    },
    // Solo se guarda el hash de la contraseña, nunca el texto original
    passwordHash: { type: String, required: true },
  },
  { timestamps: true, versionKey: false }
);

export const Usuario = mongoose.model("Usuario", usuarioSchema, "usuarios");
