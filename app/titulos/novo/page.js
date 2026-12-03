
import Link from 'next/link';
import TitleForm from './form';

export default function NovoTitulo() {
  return (
    <main className="pagina-formulario">
      <header className="topo">
        <Link href="/" className="logo">
          CineLista
        </Link>
      </header>

      <section className="conteudo-formulario">
        <Link href="/" className="voltar">
          ← Voltar para o catálogo
        </Link>

        <h1>Adicionar título</h1>
        <p>Preencha as informações do filme ou da série.</p>

        <TitleForm />
      </section>
    </main>
  );
}
