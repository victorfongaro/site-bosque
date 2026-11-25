import { footer } from '../data';

function Footer () {
    const item = footer[0];
    const item1 = footer[1];
    return (
        <footer className="w-full py-10 mt-16 border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-8 flex items-center justify-between">
            <img
                key={item.id}
                src={item.imagem}
                alt={item.nome}
                className="h-20 w-auto object-contain"
            />
            <img
                key={item1.id}
                src={item1.imagem}
                alt={item1.nome}
                className="h-20 w-auto object-contain"
            />
          </div>
        </footer>
    )
}

export default Footer