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

const idUsuarioLogado = async (s_email_usuario)=>{
    const con = await conectar()
    const email = [s_email_usuario]
    const [usuario] = await con.query("SELECT n_usuario_usuario FROM usuario WHERE s_email_usuario=?",email)
    
    if (usuario.length === 0) {
        console.log("Nenhum usuário encontrado com esse e-mail");
        return null;
    }
    return usuario[0].n_usuario_usuario
}


module.exports={idUsuarioLogado}