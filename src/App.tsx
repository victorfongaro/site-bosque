import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/PaginaPrincipal";
import Exibe_arvore from "./pages/Exibe_arvore";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/arvore/:id" element={<Exibe_arvore />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;