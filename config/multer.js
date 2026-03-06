const express = require("express");
const router = express.Router();
const db = require("../db.js");

const multer = require("multer");
const csv = require("csv-parser");
const fs = require("fs");

const upload = multer({ dest: "uploads/" });

router.post("/importar", upload.single("archivo"), (req, res) => {

    if(!req.file){
        return res.status(400).json({
            mensaje:"No se envió archivo"
        });
    }

    const resultados = [];

    fs.createReadStream(req.file.path)
    .pipe(csv())
    .on("data",(data)=>{

        if(
            data.placa &&
            data.marca &&
            data.color &&
            data.estado_vehiculo &&
            data.kilometraje
        ){
            resultados.push(data);
        }

    })

    .on("end",()=>{

        resultados.forEach(auto=>{

            const sql = `
            INSERT INTO vehiculo
            (placa,marca,color,estado_vehiculo,kilometraje)
            VALUES (?,?,?,?,?)
            ON DUPLICATE KEY UPDATE placa=placa
            `;

            const valores=[
                auto.placa,
                auto.marca,
                auto.color,
                auto.estado_vehiculo,
                auto.kilometraje
            ];

            db.query(sql,valores,(error)=>{
                if(error){
                    console.log(error);
                }
            });

        });

        res.json({
            mensaje:"Importación completa",
            registros: resultados.length
        });

        fs.unlinkSync(req.file.path);

    });

});

module.exports = router;