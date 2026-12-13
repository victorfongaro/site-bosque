import { useParams, Link } from "react-router-dom";
import Card from "../components/Card";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { arvores } from "../data";

function Exibe_arvore() {
  const { id } = useParams();
  const arvore = arvores.find((item) => item.id === id);

  if (!arvore) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex flex-col items-center justify-center gap-4">
          <p className="text-xl text-green-800">Árvore não encontrada.</p>
          <Link to="/" className="text-green-600 underline">
            Voltar para o início
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 flex flex-col gap-24 pt-8 pb-20">
        <div className="flex flex-col items-center justify-center text-center gap-2">
          <h1 className="text-6xl mt-4 text-green-700 font-bold font-display">
            {arvore.nomePopular}
          </h1>
          <h3 className="text-3xl mt-2 mb-2 text-green-500 font-display">
            {arvore.nomeCientifico}
          </h3>
        </div>

        {arvore.secoes.map((item) => (
          <Card
            key={item.id}
            tipo={item.tipo}
            texto={item.texto}
            imagem={item.imagem}
          />
        ))}
      </main>

      <Footer />
    </div>
  );
}

export default Exibe_arvore;