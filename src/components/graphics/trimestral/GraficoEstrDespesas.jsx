import React from 'react';
import { Chart } from 'react-google-charts';
import { useState,useEffect } from 'react';
// Dados da Estrutura das Despesas (R$)
// Estrutura: ['Categoria', 'Valor Total no Mês']
// IMPORTANTE: Aqui você soma o valor total de cada categoria no mês.



// Opções de configuração para o Gráfico de Rosca (Pie Chart com buraco no centro)
export const optionsDespesas = {
  title: 'Estrutura das Despesas do Mês',
  pieHole: 0.4, // Este valor (40%) cria o efeito "Rosca" ou "Donut"
  is3D: false, // Gráficos 2D são geralmente mais limpos e fáceis de ler
  legend: { position: 'right', alignment: 'center' }, // Posição da legenda
  tooltip: { trigger: 'focus' }, // Mostra o valor/porcentagem ao passar o mouse
  sliceVisibilityThreshold: 0.05 // Fatias menores que 5% são agrupadas (opcional)
};

const DespesasChart = () => {
    const [despesas,setDespesas] = useState([])
    
    useEffect(()=>{
        const data = new Date()
        const data2 = new Date(2025,data.getMonth()-1,1)
        const dataFim = new Date(data.getFullYear(),parseInt(data.getMonth())+1,0).getDate()
        const inicio=`${data2.getFullYear()}-${String(data2.getMonth()).padStart(2,"0")}-01`
        const fim=`${data.getFullYear()}-${String(parseInt(data.getMonth())+1).padStart(2,"0")}-${dataFim}`
        const dados={
            dataInicio:inicio,
            dataFim:fim
        }
        const cab={
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(dados)
        }
        fetch("http://127.0.0.1:5000/despesaspagas",cab)
        .then(res=>res.json())
        .then(res=>{
            setDespesas(res)
        })
    },[])
    const dataDespesas = [
        ['Categoria', 'Valor Total'],
        ...despesas.map((el)=>([
            `${el.s_nome_despesa}`,el.n_valor_despesa
        ]))
    ];
  // Você pode calcular o total de despesas aqui se precisar mostrar no centro do gráfico (não nativo do Google Charts)
  return (
    <Chart
      chartType="PieChart" // Usamos PieChart e o pieHole para o efeito Rosca
      width="300px"
      height="250px"
      style={{marginTop:"5px"}}
      data={dataDespesas}
      options={optionsDespesas}
    />
  );
};

export default DespesasChart;