const mysql = require('mysql2');

const conexion = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "ame1234",
    database: "automarket_pro"
});

conexion.connect((error)=>{
    if(error){
        console.log("Error esta monda no conecto :'|:", error);
    }else{
        console.log("La base de datos está conectada correctamente");
    }
});

module.exports = conexion;