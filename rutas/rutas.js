import { Router } from "express";
import { llantaNueva, mostrarLlantas, buscarPorMarca,
     buscarId, editarLlanta, borrarLlanta, buscarLlantas }
      from "../bd/llantasBD.js";
import { clienteNuevo, mostrarClientes, 
    buscarClienteId, editarCliente, 
    borrarCliente } from "../bd/clientesBD.js";

import { registrarVenta, mostrarVentas, calcularGananciaTotal, limpiarHistorial } from "../bd/ventasBD.js";
const router = Router();

// MUESTRA TODAS LAS LLANTAS
router.get("/", async (req, res) => {
    const llantasMongo = await mostrarLlantas();
    res.render("index", { llantasMongo, termino: "" });
});

//buscar llantas
router.post("/buscar", async (req, res) => {
    const termino = req.body.buscar || "";
    
    if (termino.trim() === "") {
        return res.redirect("/");
    }
    
    const llantasMongo = await buscarLlantas(termino);
    res.render("index", { llantasMongo, termino });
});

router.get("/nuevaLlanta", (req, res) => {
    res.render("nuevaLlanta");
});

//guardar nueva llanta
router.post("/nuevaLlanta", async (req, res) => {
    await llantaNueva(req.body);
    res.redirect("/");
});

//editar llanta
router.get("/editarLlanta/:id", async (req, res) => {
    const id = req.params.id;
    const llantaMongo = await buscarId(id);
    res.render("editarLlanta", { llantaMongo });
});

//guardar cambios de llanta editada
router.post("/editarLlanta", async (req, res) => {
    await editarLlanta(req.body);
    res.redirect("/");
});

// borrar llanta
router.get("/borrarLlanta/:id", async (req, res) => {
    const id = req.params.id;
    await borrarLlanta(id);
    res.redirect("/");
});



router.get("/clientes", async (req, res) => {
    const clientesMongo = await mostrarClientes();
    res.render("mostrarClientes", { clientesMongo });
});


router.get("/nuevoCliente", (req, res) => {
    res.render("nuevoCliente");
});

router.post("/nuevoCliente", async (req, res) => {
    await clienteNuevo(req.body);
    res.redirect("/clientes");
});

//editar cliente
router.get("/editarCliente/:id", async (req, res) => {
    const id = req.params.id;
    const clienteMongo = await buscarClienteId(id);
    res.render("editarCliente", { clienteMongo });
});

router.post("/editarCliente", async (req, res) => {
    await editarCliente(req.body);
    res.redirect("/clientes");
});

// borrar cliente
router.get("/borrarCliente/:id", async (req, res) => {
    const id = req.params.id;
    await borrarCliente(id);
    res.redirect("/clientes");
});


//  mostrar formulario de hacer venta
router.get("/hacerVenta", async (req, res) => {
    const clientesMongo = await mostrarClientes();
    const llantasMongo = await mostrarLlantas();
    res.render("hacerVenta", { clientesMongo, llantasMongo });
});

//registrar venta
router.post("/registrarVenta", async (req, res) => {
    const { cliente_id, llanta_id, cantidad, total } = req.body;
    
    // Obtener nombre del cliente
    const cliente = await buscarClienteId(cliente_id);
    
    // Construir items
    const items = [];
    for(let i = 0; i < llanta_id.length; i++) {
        const llanta = await buscarId(llanta_id[i]);
        items.push({
            llanta_id: llanta_id[i],
            medida: llanta.medida,
            marca: llanta.marca,
            cantidad: parseInt(cantidad[i]),
            precioUnitario: llanta.precioUnitario,
            subtotal: llanta.precioUnitario * parseInt(cantidad[i])
        });
    }
    
    await registrarVenta({
        cliente_id,
        nombreCliente: cliente.nombre,
        items,
        total: parseFloat(total)
    });
    
    res.redirect("/historial");
});

// Ruta para mostrar historial de ventas
router.get("/historial", async (req, res) => {
    const ventasMongo = await mostrarVentas();
    
    let gananciaTotal = 0;
    ventasMongo.forEach(venta => {
        gananciaTotal += venta.total;
    });
    
    res.render("historial", { ventasMongo, gananciaTotal });
});

// Ruta para limpiar historial
router.get("/limpiarHistorial", async (req, res) => {
    await limpiarHistorial();
    res.redirect("/historial");
});

export default router;