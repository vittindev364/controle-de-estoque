import React from 'react';
import { Chart } from 'react-google-charts';

// Dados do Prazo Médio de Estocagem (PME) em Dias
// Supondo um Giro de 6x no ano, o PME é 365 / 6 = 60.8 dias
export const dataPME = [
  ['Label', 'Value'],
  ['Dias de Estoque', 65], // O número de dias atual
];

// Opções de configuração para o Gauge Chart (Medidor)
export const optionsPME = {
  width: 400, 
  height: 200,
  redFrom: 90,    // Se ficar mais que 90 dias, é ruim (vermelho)
  redTo: 100,
  yellowFrom: 60, // Entre 60 e 90 dias é atenção (amarelo)
  yellowTo: 90,
  greenFrom: 0,   // Abaixo de 60 dias é bom (verde)
  greenTo: 60,
  minorTicks: 5,  // Linhas menores dentro do medidor
  max: 100,       // Valor máximo do medidor (ajuste conforme seu mercado)
};

const GiroEstoqueChart = () => {
  return (
    <Chart
      chartType="Gauge" // Gráfico de Medidor
      width="380px"
      height="250px"
      data={dataPME}
      options={optionsPME}
    />
  );
};

export default GiroEstoqueChart;