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

const atualizarEstoque = async (n_produto_produto,novo_estoque)=>{
    const con = await conectar()
    const valores = [novo_estoque,n_produto_produto]
    await con.query("UPDATE produtos SET n_quantidade_produto=? WHERE n_produto_produto=?",valores)
}


module.exports={atualizarEstoque}