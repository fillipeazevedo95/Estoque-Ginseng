
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import EstoquePage from "./pages/EstoquePage";
import PedidosPage from "./pages/PedidosPage";
import Toast from "./components/Toast";

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/estoque" replace />} />
          <Route path="/estoque" element={<EstoquePage />} />
          <Route path="/pedidos" element={<PedidosPage />} />
        </Routes>
      </Layout>
      <Toast />
    </Router>
  );
}

export default App;
