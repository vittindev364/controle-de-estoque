const jwt = require("jsonwebtoken");
const bcrypt = require('bcrypt');
const conectar = () =>{
    if(global.conexao && global.conexao!="disconnected"){
        return global.conexao
    }
    const mysql = require("mysql2/promise")
    const con = mysql.createConnection({
        host:"localhost",
        user:"root",
        password:"6431",
        database:"estoque",
    })
    console.log("connected!")
    global.conexao = con
    return con
}

const todasEntradas= async ()=>{
    const con = await conectar()
    const [result] = await con.query("SELECT * FROM entrada")
    // console.log("Resultado da query:", nomeLoja);
    return await result
}


module.exports={todasEntradas}