import LazyGlobe from "./LazyGlobe";

// As animações de entrada do topo são em CSS (globals.css): rodam assim que a página pinta,
// sem esperar o JavaScript carregar. Antes o texto ficava invisível até a hidratação.

export default function Hero() {
  return (
    <section className="relative flex flex-col overflow-hidden pt-14 md:min-h-dvh">
      {/* No celular o globo fica acima do texto; no computador, ao lado */}
      <div className="relative h-[46vh] max-h-[420px] min-h-[320px] md:absolute md:inset-y-0 md:top-14 md:right-0 md:left-[36%] md:h-auto md:max-h-none">
        <LazyGlobe />
      </div>

      <div className="pointer-events-none relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col px-4 pt-2 pb-16 sm:px-8 md:justify-center md:pt-0 md:pb-0">
        <h1 className="text-[clamp(3.2rem,9vw,8.5rem)] leading-[0.88] font-medium tracking-[-0.045em]">
          {["João", "Crestani"].map((w, i) => (
            <span key={w} className="block overflow-hidden pb-[0.05em]">
              <span className="hero-word block" style={{ animationDelay: `${0.1 + i * 0.08}s` }}>
                {w}
                {i === 1 && <span className="text-signal">.</span>}
              </span>
            </span>
          ))}
        </h1>

        <div className="hero-fade mt-6 max-w-md md:mt-8" style={{ animationDelay: "0.3s" }}>
          <p className="text-base leading-relaxed text-muted sm:text-lg">
            <span className="text-fg">Analista de sistemas e desenvolvedor web</span> em Ji-Paraná, Rondônia. Faço sites e sistemas para
            projetos culturais, agências e negócios no Brasil e em Portugal.
          </p>
          <div className="pointer-events-auto mt-7 flex items-center gap-6 md:mt-8">
            <a href="#projetos" className="bg-fg px-5 py-3 text-sm font-medium text-bg transition-colors hover:bg-signal">
              Ver projetos
            </a>
            <a href="#contato" className="border-b border-line pb-0.5 text-sm transition-colors hover:border-fg">
              Entrar em contato
            </a>
          </div>
        </div>
      </div>

      <p
        style={{ animationDelay: "1s" }}
        className="hero-fade pointer-events-none absolute right-4 bottom-6 hidden max-w-[17rem] text-right text-xs leading-relaxed text-dim sm:right-8 md:block"
      >
        A luz do globo é calculada para este momento. Em laranja, Ji-Paraná e a ligação com Viana do Castelo. Arraste para girar.
      </p>
    </section>
  );
}
