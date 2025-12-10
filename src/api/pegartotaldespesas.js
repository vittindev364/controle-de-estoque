const jwt = require("jsonwebtoken");
const bcrypt = require('bcrypt');
const { query } = require("express");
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

const pegarTotalDespesas = async (inicio,fim)=>{
    const con = await conectar()
    const valores=[inicio,fim]
    const [result] = await con.query("SELECT SUM(n_valor_despesa) as total_despesas FROM despesa WHERE s_status_despesa='Paga' AND dt_datapagamento_despesa BETWEEN ? AND ?",valores)
    return await result[0]
}


module.exports={pegarTotalDespesas}

