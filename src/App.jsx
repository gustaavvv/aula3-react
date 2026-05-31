import Cabecalho from "./Cabecalho";
import Saudacao from "./Saudacao";
import Cartao from "./Cartao";
import Rodape from "./Rodape";

function App() {
  const nome = "Luís";
  const curso = "Análise e Desenvolvimento de Sistemas";
  const totalAulas = 15;

  return (
    <>
      <Cabecalho />
      <Saudacao />

      {/* Cartão Sobre mim */}
      <div className="cartao" style={{ padding: "16px", border: "1px solid #ccc", borderRadius: "8px", maxWidth: "420px", margin: "16px" }}>
        <h3>Sobre mim</h3>
        <p>Nome: {nome}</p>
        <p>Curso: {curso}</p>
        <ul>
          <li>Cybersegurança</li>
          <li>Games</li>
          <li>Concursos públicos</li>
        </ul>
      </div>

      {/* Cartão Aulas */}
      <div className="cartao" style={{ padding: "16px", border: "1px solid #ccc", borderRadius: "8px", maxWidth: "420px", margin: "16px" }}>
        <h3>Aulas</h3>
        <p>Total de aulas no semestre: {totalAulas}</p>
      </div>

      <Rodape />
    </>
  );
}

export default App;