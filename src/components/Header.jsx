function Header({ page, onNavigate }) {
  return (
    <header className="flex min-h-[78px] items-center justify-between bg-[#bfe9ad] px-[5.5%] py-[16px] max-[700px]:gap-4 max-[700px]:px-5 max-[700px]:py-3 max-[420px]:gap-2 max-[420px]:px-3">
      <button
        className="min-w-max bg-transparent p-0 font-['Outfit'] font-bold leading-none text-[#17231d]"
        style={{ fontSize: 'clamp(1.15rem, 4.5vw, 1.5rem)' }}
        onClick={() => onNavigate('home')}
        type="button"
      >🍃
        Wellness<span className="text-[#4a9b50]">Hub</span>
      </button>
      <nav aria-label="Navegación principal" className="flex shrink-0 gap-20 font-[600] max-[700px]:gap-5 max-[420px]:gap-2">
        <button
          aria-label="Buenos hábitos"
          className={`whitespace-nowrap bg-transparent px-0 py-2 font-extrabold uppercase tracking-[.04em] ${
            page === 'habits' ? 'text-[#4a9b50]' : 'text-black'
          }`}
          style={{ fontSize: 'clamp(.66rem, 2.3vw, .88rem)' }}
          onClick={() => onNavigate('habits')}
          type="button"
        >
          <span className="max-[420px]:hidden">Buenos hábitos</span>
          <span className="hidden max-[420px]:inline">Hábitos</span>
        </button>
        <button
          aria-label="Calculadora IMC"
          className={`whitespace-nowrap bg-transparent px-0 py-2 font-extrabold uppercase tracking-[.04em] ${
            page === 'bmi' ? 'text-[#4a9b50]' : 'text-[#17231d]'
          }`}
          style={{ fontSize: 'clamp(.66rem, 2.3vw, .88rem)' }}
          onClick={() => onNavigate('bmi')}
          type="button"
        >
          <span className="max-[420px]:hidden">Calculadora IMC</span>
          <span className="hidden max-[420px]:inline">IMC</span>
        </button>
      </nav>
    </header>
  )
}

export default Header
