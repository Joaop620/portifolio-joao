import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col justify-between p-6 font-mono text-xs sm:p-10">
      <p className="text-dim">ERRO 404 · ROTA NÃO MAPEADA</p>
      <div>
        <p className="text-[clamp(5rem,22vw,18rem)] leading-[0.8] font-medium tracking-[-0.06em] text-fg" style={{ fontFamily: "var(--font-sans)" }}>
          404<span className="text-signal">.</span>
        </p>
        <p className="mt-8 max-w-md text-sm text-muted" style={{ fontFamily: "var(--font-sans)" }}>
          Essas coordenadas não existem neste sistema. O conteúdo pode ter sido movido ou o endereço está incorreto.
        </p>
      </div>
      <div className="flex items-center justify-between border-t border-line pt-4 text-muted">
        <span>00°00′N 00°00′E · null island</span>
        <Link href="/" className="text-fg hover:text-signal">
          voltar à base ↗
        </Link>
      </div>
    </main>
  );
}
