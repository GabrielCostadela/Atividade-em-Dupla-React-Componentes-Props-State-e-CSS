import "./Perfil.css";

function Perfil({ nome, curso, status }) {
  return (
    <section className="perfil-card">
      <h2>Perfil do Aluno</h2>
      <p>
        <span className="label">Nome:</span> {nome}
      </p>
      <p>
        <span className="label">Curso:</span> {curso}
      </p>
      <p className="status">
        <span className="label">Status:</span> {status}
      </p>
    </section>
  );
}

export default Perfil;
