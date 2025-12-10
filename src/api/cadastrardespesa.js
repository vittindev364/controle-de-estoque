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

const cadastrarDespesa = async (n_usuario_usuario,s_nome_despesa,n_valor_despesa,s_status_despesa,dt_datacadastro_despesa)=>{
    const con = await conectar()
    const valores=[n_usuario_usuario,s_nome_despesa,n_valor_despesa,s_status_despesa,dt_datacadastro_despesa]
    await con.query("INSERT INTO despesa (n_usuario_usuario,s_nome_despesa,n_valor_despesa,s_status_despesa,dt_datacadastro_despesa) VALUES (?,?,?,?,?)",valores)
}


module.exports={cadastrarDespesa}