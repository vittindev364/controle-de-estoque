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

const cadastrarUser = async (s_email_usuario,s_senha_usuario,s_nome_loja)=>{
    const con = await conectar()

    // Gerar hash da senha
    const saltRounds = 10;
    const hash = await bcrypt.hash(s_senha_usuario, saltRounds);

    const valores=[s_email_usuario,hash,s_nome_loja]
    await con.query("INSERT INTO usuario (s_email_usuario,s_senha_usuario,s_nome_loja) VALUES (?,?,?)",valores)
}


module.exports={cadastrarUser}