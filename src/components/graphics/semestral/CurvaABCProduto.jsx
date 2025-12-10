import React from 'react';
import { Chart } from 'react-google-charts';
import { useState,useEffect } from 'react';
// Dados da Curva ABC (Exemplo dos Top 5 Produtos no Mês)
// Estrutura: ['Produto', 'Receita Gerada (R$)']
// Os dados devem ser ordenados do maior para o menor.


// Opções de configuração para o Gráfico de Barras
export const optionsCurvaABC = {
  title: 'Curva ABC de Vendas (Top Produtos por Receita)',
  subtitle: 'Foco nos itens que geram mais receita e merecem mais atenção (Estoque A)',
  chartArea: { width: '80%' }, // Aumenta a área horizontal das barras
  legend: { position: 'none' },
  hAxis: { // Eixo Horizontal (o valor)
    title: 'Receita Gerada (R$)',
    format: 'currency',
    minValue: 0,
  },
  vAxis: { // Eixo Vertical (as categorias/produtos)
    title: 'Produto',
  },
  // Inverte os eixos para criar um BarChart (Barras Horizontais)
  bars: 'horizontal', 
  colors: ['#3366CC'] 
};

const CurvaABCChart = () => {
    const [produtos,setProdutos] = useState([])
    useEffect(()=>{
        const dados={
            s_email_usuario:localStorage.getItem("usuarioLogado")
        }
        const cab={
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(dados)
        }
        fetch("http://127.0.0.1:5000/idusuariologado",cab)
        .then(res=>res.json())
        .then(res=>{
            const dados={
                n_usuario_usuario:res
            }
            const cab={
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify(dados)
            }
            fetch("http://127.0.0.1:5000/todosprodutos",cab)
            .then(res=>res.json())
            .then(res=>{
                setProdutos(res)
            })
        })
    },[])
    const dataCurvaABCDesorneado = [
        ['Produto', 'Receita Gerada (R$)'],
        ...produtos.map((el)=>([
            `${el.s_nome_produto}`,el.n_precovenda_produto*el.n_vendas_produto
        ]))
        // Você pode adicionar uma linha para 'Outros Produtos' somando o restante
    ];
    const header = dataCurvaABCDesorneado[0]; // primeira linha (cabeçalho)
    const rows = dataCurvaABCDesorneado.slice(1); // demais linhas

    rows.sort((a, b) => b[1] - a[1]); // ordena pelo valor da coluna 1

    const dataCurvaABC = [header, ...rows];
  return (
    <Chart
      chartType="BarChart" // Gráfico de Barras
      width="810px"
      height="270px"
      data={dataCurvaABC}
      options={optionsCurvaABC}
    />
  );
};

export default CurvaABCChart;