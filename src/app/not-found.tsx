import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-[1400px] flex-col justify-center px-4 sm:px-8">
      <p className="text-sm text-muted">Erro 404</p>
      <h1 className="mt-4 text-[clamp(3rem,10vw,8rem)] leading-[0.9] font-medium tracking-[-0.04em]">
        Página não encontrada<span className="text-signal">.</span>
      </h1>
      <p className="mt-6 max-w-md text-muted">O endereço pode estar errado ou o conteúdo mudou de lugar.</p>
      <Link href="/" className="mt-10 w-fit border-b border-line pb-1 text-fg transition-colors hover:border-signal">
        Voltar para o início
      </Link>
    </main>
  );
}
