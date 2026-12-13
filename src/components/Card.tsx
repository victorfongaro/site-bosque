import { TreePine, Leaf, Flower2, Apple } from 'lucide-react'; //Lebrar de ponhar icone de semente

interface AboutProps {
  tipo: string;
  texto: string;
  imagem: string;
}

function Card({ tipo, texto, imagem }: AboutProps) {
  const renderIcone = () => {
    switch (tipo) {
      case 'folha':
        return <Leaf className="text-green-400 w-6 h-6" />;
      case 'flor':
        return <Flower2 className="text-green-400 w-6 h-6" />;
      case 'fruto':
        return <Apple className="text-green-400 w-6 h-6" />;
      default:
        return <TreePine className="text-green-400 w-6 h-6" />;
    }
  };

  return (
    <div className="bg-green-800 max-w-4xl w-full mx-auto px-6 py-2 rounded-2xl flex items-center justify-between gap-6">
      <div className="bg-green-900/60 w-12 h-12 rounded-xl flex items-center justify-center border border-green-600/30 shrink-0">
        {renderIcone()}
      </div>

      <p className="text-green-100 leading-relaxed flex-1">
        {texto}
      </p>

      <img
        src={imagem}
        alt={tipo}
        className="w-64 h-64 -my-12 rounded-full object-cover shadow-xl shrink-0"
      />
    </div>
  );
}

export default Card;