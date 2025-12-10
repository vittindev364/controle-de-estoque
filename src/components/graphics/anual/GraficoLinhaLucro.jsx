import React, { useEffect, useState } from 'react';
import { Chart } from 'react-google-charts';

// Dados de Lucro Líquido (R$) por Mês
// Estrutura: ['Mês', 'Lucro Líquido']


// Opções de configuração específicas para o Lucro
export const optionsLucro = {
  title: 'Tendência Histórica do Lucro Líquido',
  subtitle: 'Variação mês a mês',
  curveType: 'function', // Linha mais suave
  legend: { position: 'none' }, // Não precisamos de legenda, pois só há 1 linha
  colors: ['#008000'], // Cor verde para Lucro (pode ser ajustada)
  hAxis: {
    title: 'Período Mensal',
  },
  vAxis: {
    title: 'Lucro (R$)',
    format: 'currency', // Formata os números no eixo Y como moeda
    minValue: 0 // Garante que o eixo comece em zero
  },
};

const LucroLiquidoChart = () => {
  const [totalDespesas,setTotalDespesas] = useState(0)
  const [vendas,setVendas] = useState([])
  useEffect(()=>{
    const dados={
      dataInicio:"2025-01-01",
      dataFim:"2025-12-31"
    }
    const cab={
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify(dados)
    }
    fetch("http://127.0.0.1:5000/pegartotaldespesas",cab)
    .then(res=>res.json())
    .then(res=>{
      setTotalDespesas(res.total_despesas)
    })
  },[])
  useEffect(()=>{
    const cab={
      method:"GET",
      headers:{
        "Content-Type":"application/json"
      }
    }
    fetch("http://127.0.0.1:5000/todasvendas",cab)
    .then(res=>res.json())
    .then(res=>{
      setVendas(res)
    })
  },[])
  function dividirLucroPorMes(vendas){
    return vendas.reduce((acc,venda)=>{
      const data = new Date(venda.dt_data_venda)
      const mes = data.getMonth()+1
    
      if(!acc[mes]){
        acc[mes] = {lucroLiquido:0}
      }
      acc[mes].lucroLiquido += parseFloat(venda.n_lucrototal_venda)
      return acc
    },{})
  }
  const resultado = dividirLucroPorMes(vendas)
  const dataLucro = [
    ['Mês', 'Lucro Líquido'],
    ...Object.entries(resultado).map(([mes,valores])=>(
      [String(new Date(mes).toLocaleDateString("pt-BR",{month:"short"})).charAt(0).toUpperCase()+String(new Date(mes).toLocaleDateString("pt-BR",{month:"short"})).slice(1).toLowerCase(),parseFloat(valores.lucroLiquido)-parseFloat(totalDespesas)]
    ))// Exemplo de pico no final do ano
  ];
  return (
    <Chart
      chartType="LineChart" // Gráfico de Linha
      width="550px"
      height="250px"
      style={{marginTop:"5px",borderRadius:"10px"}}
      data={dataLucro}
      options={optionsLucro}
    />
  );
};

export default LucroLiquidoChart;