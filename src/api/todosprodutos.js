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

const todosProdutos = async (n_usuario_usuario)=>{
    const con = await conectar()
    const usuario = [n_usuario_usuario]
    const [result] = await con.query("SELECT * FROM produtos WHERE n_usuario_usuario=?",usuario)
    // console.log("Resultado da query:", nomeLoja);
    return await result
}


module.exports={todosProdutos}