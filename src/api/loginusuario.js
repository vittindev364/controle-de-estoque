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

const loginUsuario = async (s_email_usuario,s_senha_usuario)=>{
    const con = await conectar()

    const [rows] = await con.query(
        "SELECT s_senha_usuario FROM usuario WHERE s_email_usuario = ?",
        [s_email_usuario]
    );

    if (rows.length === 0) {
        throw new Error("Usuário não encontrado");
    }  

    const hash = rows[0].s_senha_usuario;

    // Compara senha digitada com hash
    const match = await bcrypt.compare(s_senha_usuario, hash);

    if (!match) {
        throw new Error("Senha incorreta");
    }
    const token = jwt.sign(
        { userId: rows[0].n_usuario_usuario, email: s_email_usuario},
        "segredo_super_secreto",
        { expiresIn: "1h" }
    );
    return token

}


module.exports={loginUsuario}