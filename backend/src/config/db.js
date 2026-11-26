import mongoose from "mongoose";

export async function conectarBD(uri, nombreBD) {
  await mongoose.connect(uri, { dbName: nombreBD, serverSelectionTimeoutMS: 10000 });
  console.log(`MongoDB conectado. Base de datos: ${nombreBD}`);
}
