


function Header() {
    return (
        <header className="bg-green-950/90 backdrop-blur-sm border-b border-green-800/60 sticky z-50">
            <nav className="max-w-4xl mx-auto  py-4 flex items-center justify-between">
                <div className="flex items-center gap-3 transition-opacity ml-5">
                    <img
                        src="/images/utfpr.png"
                        alt="Logo UTFPR"
                        className="h-10 w-auto object-contain"
                    />
                    <div className="flex flex-col">
                        <span className="text-green-100 font-bold text-3xl leading-tight">
                            Bosque UTFPR
                        </span>
                    </div>
                </div>

                <ul className="flex items-center gap-6 text-sm font-medium text-green-200">
                    <li>
                        <a href="/" className="hover:text-green-400 transition-colors text-xl mr-5">
                            Início
                        </a>
                    </li>
                </ul>
            </nav>
        </header>
    )
}

export default Header