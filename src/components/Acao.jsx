import "./Acao.css";

function Acao({ onConcluir }) {
  return (
    <button className="botao-acao" onClick={onConcluir}>
      Concluir atividade
    </button>
  );
}

export default Acao;
