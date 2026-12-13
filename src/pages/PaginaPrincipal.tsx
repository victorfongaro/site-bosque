import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { arvores } from "../data";

function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-12 flex flex-col gap-8">
        <div className="text-center space-y-2">
          <h1 className="text-5xl font-bold text-green-800 font-display">
            Espécies do Bosque
          </h1>
          <p className="text-green-600 text-lg">
            Selecione uma árvore abaixo para explorar suas características
          </p>
        </div>

        <div className="grid grid-rows-1 md:grid-rows-3 gap-6">
          {arvores.map((arvore) => (
            <Link
              key={arvore.id}
              to={`/arvore/${arvore.id}`}
              className="bg-green-800 hover:bg-green-700 transition-colors rounded-2xl p-6 flex flex-row items-center text-center gap-4 shadow-md"
            >
              <img
                src={arvore.imagemCapa}
                alt={arvore.nomePopular}
                className="w-32 h-32 rounded-full object-cover "
              />
              <div>
                <h2 className="text-4xl  font-bold text-green-100">
                  {arvore.nomePopular}
                </h2>
                <p className="text-lg text-green-300">
                  {arvore.nomeCientifico}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Home;