import { footer } from '../data';

function Footer () {
    const img_utf = footer[0];
    const img_bosque = footer[1];
    return (
        <footer className="w-full py-10 mt-16 border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-8 flex items-center justify-between">
            <img
                key={img_utf.id}
                src={img_utf.imagem}
                alt={img_utf.nome}
                className="h-20 w-auto object-contain"
            />
            <img
                key={img_bosque.id}
                src={img_bosque.imagem}
                alt={img_bosque.nome}
                className="h-20 w-auto object-contain"
            />
          </div>
        </footer>
    )
}

export default Footer