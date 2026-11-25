import About from './components/About';
import Footer from './components/Footer';
import Header from './components/Header';
import { arvorePrototipo } from './data';

function App() {
  return (
    <main className="flex flex-col gap-24 pt-8">
      <Header 
        nomePopular={arvorePrototipo.nomePopular} 
        nomeCientifico={arvorePrototipo.nomeCientifico} 
       />

      {arvorePrototipo.secoes.map((item) => (
        <About
          key={item.id}
          tipo={item.tipo}
          texto={item.texto}
          imagem={item.imagem}
        />
      ))}

      <Footer />
    </main>
  );
}

export default App;