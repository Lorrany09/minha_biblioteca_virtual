import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import { Home } from "./pages/Home";
import { Cadastro } from "./pages/Cadastro";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout/>}>
          <Route path="/" element={<Home/>}/>
          <Route path="/cadastroLivro" element={<Cadastro/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;