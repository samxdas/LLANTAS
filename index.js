import express from "express"
import rutas from "./rutas/rutas.js"
import {conectarBD} from "./bd/bd.js"

async function conecxionBD(){
	await conectarBD()
}

conecxionBD()

const app=express()

app.use(express.urlencoded({extended:true}))
app.set("view engine","ejs")
app.use("/",rutas)

app.use((req, res, next)=>{
	res.status(404).render("404")
})

const PORT=process.env.PORT || 3000
app.listen(3000, function(){
	console.log("SERVIDOR EN http://localhost:"+PORT)
});