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

const pesqProduto = async (s_nome_produto)=>{
    const con = await conectar()
    const [result] = await con.query("SELECT * FROM produtos WHERE s_nome_produto LIKE ?",[`%${s_nome_produto}%`])
    return result
}


module.exports={pesqProduto}