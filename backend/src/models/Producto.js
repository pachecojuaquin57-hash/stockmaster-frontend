import mongoose from "mongoose";

export const CATEGORIAS = ["Periféricos", "Pantallas", "Almacenamiento", "Accesorios"];

const productoSchema = new mongoose.Schema(
  {
    nombre: { type: String, required: [true, "El nombre es obligatorio"], trim: true },
    categoria: {
      type: String,
      required: [true, "La categoría es obligatoria"],
      enum: { values: CATEGORIAS, message: "La categoría no es válida" },
    },
    cantidad: {
      type: Number,
      required: [true, "La cantidad es obligatoria"],
      min: [0, "La cantidad no puede ser negativa"],
      validate: { validator: Number.isInteger, message: "La cantidad debe ser un número entero" },
    },
    precio: {
      type: Number,
      required: [true, "El precio es obligatorio"],
      min: [100, "El precio mínimo es de $100"],
    },
  },
  {
    timestamps: true,
    versionKey: false,
    // La API entrega "id" en lugar de "_id"
    toJSON: {
      transform: (_doc, ret) => {
        ret.id = ret._id.toString();
        delete ret._id;
        return ret;
      },
    },
  }
);

export const Producto = mongoose.model("Producto", productoSchema, "productos");
