import { useState } from "react";
import Perfil from "./components/Perfil";
import Acao from "./components/Acao";
import "./App.css";

function App() {
  const [statusAluno, setStatusAluno] = useState("Estudando React");
  const [mensagem, setMensagem] = useState(
    "Clique no botao para finalizar a atividade.",
  );

  const concluirAtividade = () => {
    setStatusAluno("Atividade concluida");
    setMensagem("Parabens! Voce concluiu a atividade com sucesso.");
  };

  return (
    <main className="app">
      <h1>Painel do Aluno</h1>

      <Perfil
        nome="Gabriel e Gilvan"
        curso="Sistemas de Informacao"
        status={statusAluno}
      />

      <p className="mensagem">{mensagem}</p>

      <Acao onConcluir={concluirAtividade} />

      <footer className="rodape">
        Atividade feita por Gabriel Costadela Rezende e Gilvan Guimarães de
        Castro
      </footer>
    </main>
  );
}

export default App;
