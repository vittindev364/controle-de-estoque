import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PrivateRoute from './components/PrivateRoute';
import CadastroProdutos from './components/CadastroProdutos';
import './App.css';
import Home from './components/Home';
import LoginUser from './components/LoginUser';
import CadastroUser from './components/CadastroUser';
import RealizarVenda from './components/RealizarVenda';
import Vendas from './components/Vendas';
import Estoque from './components/Estoque';
import Despesas from './components/Despesas';
import RelatorioHome from './components/RelatorioHome';
import Entradas from './components/Entradas';
import RelatorioFinanceiro from './components/RelatorioFinanceiro';
import RelatorioFinanceiroAnual from './components/RelatorioFinancAnual';
import RelatorioFinanceiroSemestral from './components/RelatorioFinancSemestral';
import RelatorioFinanceiroTrimestral from './components/RelatorioFinancTrimestral';
import RelatorioFinanceiroMensal from './components/RelatorioFinancMensal';
function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="" element={<LoginUser/>}/>
          <Route path="/cadastro" element={<CadastroUser/>}/>
          <Route path="/home" element={<PrivateRoute><Home/></PrivateRoute>}/>
          <Route path="/cadastroprodutos" element={<PrivateRoute><CadastroProdutos/></PrivateRoute>}/>
          <Route path="/realizarvenda" element={<PrivateRoute><RealizarVenda/></PrivateRoute>}/>
          <Route path="/vendas" element={<PrivateRoute><Vendas/></PrivateRoute>}/>
          <Route path="/estoque" element={<PrivateRoute><Estoque/></PrivateRoute>}/>
          <Route path="/despesas" element={<PrivateRoute><Despesas/></PrivateRoute>}/>
          <Route path="/relatorio" element={<PrivateRoute><RelatorioHome/></PrivateRoute>}/>
          <Route path="/entradas" element={<PrivateRoute><Entradas/></PrivateRoute>}/>
          <Route path="/gerarrelatorio" element={<PrivateRoute><RelatorioFinanceiro/></PrivateRoute>}/>
          <Route path="/relatoriofinancmensal" element={<PrivateRoute><RelatorioFinanceiroMensal/></PrivateRoute>}/>
          <Route path="/relatoriofinanctrimestral" element={<PrivateRoute><RelatorioFinanceiroTrimestral/></PrivateRoute>}/>
          <Route path="/relatoriofinancsemestral" element={<PrivateRoute><RelatorioFinanceiroSemestral/></PrivateRoute>}/>
          <Route path="/relatoriofinancanual" element={<PrivateRoute><RelatorioFinanceiroAnual/></PrivateRoute>}/>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
