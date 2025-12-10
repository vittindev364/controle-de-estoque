import React from 'react';
import { Chart } from 'react-google-charts';
import { useEffect,useState } from 'react';
// Dados de Margem Bruta Percentual (%) por Mês
// É ideal que esses dados sejam calculados dinamicamente no seu código React/Back-end
// Estrutura: ['Mês', 'Margem Bruta %']

// Opções de configuração para o Gráfico de Linha
export const optionsMargemBruta = {
  title: 'Tendência da Margem Bruta Percentual',
  subtitle: 'Variação da eficiência de preços e custos de estoque',
  curveType: 'function',
  legend: { position: 'none' }, // Apenas uma linha
  colors: ['#FFA500'], // Cor Laranja para Margem (alerta)
  hAxis: {
    title: 'Período Mensal',
  },
  vAxis: {
    title: 'Percentual (%)',
    minValue: 0,
    maxValue: 100,
    format: '#%', // Formata o eixo Y para mostrar o sinal de porcentagem
  },
  // Adiciona uma linha horizontal para a Margem Média ou Meta (útil para comparação)
  // vAxis: {
  //   title: 'Percentual (%)',
  //   viewWindow: { min: 40, max: 60 }, // Foca no intervalo de relevância
  //   minorGridlines: { count: 0 },
  //   referenceLines: [
  //     { value: 48, label: 'Meta de Margem (48%)', color: 'red', lineWidth: 1, type: 'area' }
  //   ]
  // }
};

const MargemBrutaChart = () => {
  const [vendas,setVendas] = useState([])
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
        acc[mes] = {receitaTotal:0,cmv:0}
      }
      acc[mes].receitaTotal += parseFloat(venda.n_valortotal_venda)
      acc[mes].cmv += parseFloat(venda.n_custototal_venda)
      return acc
    },{})
  }
  const resultado = dividirLucroPorMes(vendas)
  const dataMargemBruta = [
    ['Mês', 'Margem Bruta %'],
    ...Object.entries(resultado).map(([mes,valores])=>(
      [String(new Date(mes).toLocaleDateString("pt-BR",{month:"short"})).charAt(0).toUpperCase()+String(new Date(mes).toLocaleDateString("pt-BR",{month:"short"})).slice(1).toLowerCase(),((parseFloat(valores.receitaTotal)-parseFloat(valores.cmv))/parseFloat(valores.receitaTotal))*100]
    ))// Exemplo de pico no final do ano
  ];
  return (
    <Chart
      chartType="LineChart"
      width="500px"
      height="270px"
      data={dataMargemBruta}
      options={optionsMargemBruta}
    />
  );
};

export default MargemBrutaChart;