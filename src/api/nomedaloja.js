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

const nomeLoja = async (s_email_usuario)=>{
    const con = await conectar()
    const email = [s_email_usuario]
    const [nomeLoja] = await con.query("SELECT s_nome_loja FROM usuario WHERE s_email_usuario=?",email)
    return await nomeLoja[0].s_nome_loja
}


module.exports={nomeLoja}