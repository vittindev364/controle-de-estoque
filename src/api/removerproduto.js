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

const removerProduto = async (n_produto_produto)=>{
    const con = await conectar()
    const produto=[n_produto_produto]
    await con.query("DELETE FROM produtos WHERE n_produto_produto=?",produto)
}


module.exports={removerProduto}