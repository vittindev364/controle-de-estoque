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

const pegarDadosVendas = async (dataInicio,dataFim)=>{
    const con = await conectar()
    const dados = [dataInicio,dataFim]
    const [result] = await con.query("SELECT SUM(n_valortotal_venda) as receita_bruta_total,SUM(n_lucrototal_venda) as lucro_bruto_total,SUM(n_custototal_venda) as cmv FROM venda WHERE dt_data_venda BETWEEN ? AND ?",dados)
    return await result[0]
}


module.exports={pegarDadosVendas}