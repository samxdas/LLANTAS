import mongoose from "mongoose";

export async function conectarBD() {
    try {
        await mongoose.connect("mongodb+srv://samwiz:Ls963527wiz@cluster0.c1iko4h.mongodb.net/llantas?retryWrites=true&w=majority&appName=Cluster0");
        console.log(" Conexión establecida con Atlas - BD: llantas");
    } catch (err) {
        console.log(" ERROR " + err);
    }
}