import React, { useEffect } from 'react';
import { Chart } from 'react-google-charts';
import { useState } from 'react';
// Dados de Receita Bruta e CMV (R$) por Mês
// Estrutura: ['Mês', 'Receita Bruta', 'CMV']


// Opções de configuração para o Gráfico de Colunas Agrupadas
export const optionsReceitaCMV = {
  title: 'Receita Bruta vs. Custo da Mercadoria Vendida (CMV)',
  subtitle: 'Análise da Margem Bruta por Mês',
  chartArea: { width: '70%' }, // Aumenta a área do gráfico
  hAxis: {
    title: 'Período Mensal',
  },
  vAxis: {
    title: 'Valor (R$)',
    format: 'currency',
    minValue: 0,
  },
  seriesType: 'bars', // Define que o tipo principal são Barras (Colunas)
  series: {
    0: { color: '#4CAF50' }, // Receita Bruta em Verde
    1: { color: '#F44336' }  // CMV em Vermelho (Custo/Saída)
  },
  legend: { position: 'bottom' }
};

const ReceitaCMVChart = () => {
  const [vendas,setVendas] = useState([])
  useEffect(()=>{
     const cab ={
      method:"GET",
      headers:{
        "Content-Type":"application/json"
      }
    }
    fetch("http://127.0.0.1:5000/todasvendas",cab)
    .then(res=>res.json())
    .then((res)=>{
      setVendas(res)
    })
  },[])
    function agruparPorMes(vendas){
      return vendas.reduce((acc,venda)=>{
        const data = new Date(venda.dt_data_venda)
        // const mes = data.toLocaleDateString("pt-BR",{month:"short"})
        // const mesFormatado = mes.charAt(0).toUpperCase()+mes.slice(1).toLowerCase()
        const mes = data.getMonth()+1
        if(!acc[mes]){
          acc[mes] = {receita:0,cmv:0}
        }
        acc[mes].receita+=parseFloat(venda.n_valortotal_venda)
        acc[mes].cmv+=parseFloat(venda.n_custototal_venda)
        return acc
      },{})
    }
    const resultado = agruparPorMes(vendas)

    const dataReceitaCMV = [
      ['Mês', 'Receita Bruta', 'CMV'],
      ...Object.entries(resultado).map(([mes,valores])=>(
        [String(new Date(mes).toLocaleDateString("pt-BR",{month:"short"})).charAt(0).toUpperCase()+String(new Date(mes).toLocaleDateString("pt-BR",{month:"short"})).slice(1).toLowerCase(),valores.receita,valores.cmv]
      ))
      // ... adicione o restante dos meses
    ];
  return (
    <Chart
      chartType="ColumnChart" // Mudança para Gráfico de Colunas
      width="450px"
      height="250px"
      style={{marginTop:"5px",borderRadius:"10px"}}
      data={dataReceitaCMV}
      options={optionsReceitaCMV}
    />
  );
};

export default ReceitaCMVChart;