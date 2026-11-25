
interface HeaderProps {
    nomePopular: string;
    nomeCientifico: string;
}

function Header ({nomePopular, nomeCientifico}: HeaderProps) {
    return (
        <header className="flex flex-col items-center justify-center text-center gap-2">
            <h1 className="text-6xl mt-4   text-green-700 font-bold font-display">{nomePopular}</h1>
            <h3 className="text-3xl mt-2 mb-2 text-green-500 font-display">{nomeCientifico}</h3>
        </header>
    )
}

export default Header