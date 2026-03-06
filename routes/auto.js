const express = require("express")
const router = express.Router();
const db = require("../db.js");


router.post("/", (req,res)=>{
    const datos = req.body;

    const sql = `
    INSERT INTO vehiculo
    (placa,marca,color,estado_vehiculo,kilometraje) VALUES (?,?,?,?,?)
    `;

    const valores = [
        datos.placa,
        datos.marca,
        datos.color,
        datos.estado_vehiculo,
        datos.kilometraje
    ];

    db.query(sql,valores,(error,resultado)=>{
        if(error){
            return res.status(500).json(error);
        }

        res.json({
            mensaje:"El auto se registró exitosamente",
            placa: datos.placa
        });
    });
});


router.get("/",(req,res)=>{
    const sql = "SELECT * FROM vehiculo";

    db.query(sql,(error,resultado)=>{
        if(error){
            return res.status(500).json(error);
        }
        res.json(resultado)
});
});


router.get("/placa/:placa",(req,res)=>{
    const placa = req.params.placa;
    const sql = "SELECT * FROM vehiculo WHERE placa=?";
    db.query(sql,[placa],(error,resultado)=>{
        if(error){
            return res.status(500).json(error);
        }
        if(resultado.length === 0){
            return res.status(404).json({
                mensaje:"Auto no encontrado"
            })
        }
        res.json(resultado)
    });
});

router.put("/:placa",(req,res)=>{
    const placa = req.params.placa;
    const datos = req.body;

    const sql = `
    UPDATE vehiculo SET marca=?,color=?,estado_vehiculo=?,kilometraje=? WHERE placa=?
    `;
    const valores=[
        datos.marca,
        datos.color,
        datos.estado_vehiculo,
        datos.kilometraje,
        placa
    ];
    db.query(sql,valores,(error,resultado)=>{
        if(error){
            return res.status(500).json(error)
        }
        res.json({
            mensaje:"La actualizacion exitosa"
        });
    });
});

router.delete("/:placa",(req,res)=>{
    const placa = req.params.placa;
    const verificar = "SELECT * FROM venta WHERE placa=?";

    db.query(verificar,[placa],(error,resultado)=>{
        if(error){
            return res.status(500).json(error);
        }

        if(resultado.length > 0){
            return res.json({
                mensaje: "No se puede eliminar, el auto tiene ventas registradas"
            });
        }

        const eliminar = "DELETE FROM vehiculo WHERE placa=?";
        db.query(eliminar,[placa],(error2)=>{
            if(error2){
                return res.status(500).json(error2);
            }

            res.json({
                mensaje:"Auto eliminado"
            });
        });
    });
});


module.exports = router;
