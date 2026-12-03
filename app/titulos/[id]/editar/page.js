
export const instant = false;

import Link from 'next/link';
import { notFound } from 'next/navigation';
import { sql } from '@/lib/db';
import EditTitleForm from './form';

export default async function EditarTitulo({ params }) {
  const { id } = await params;
  const identificador = Number(id);

  if (!Number.isInteger(identificador) || identificador <= 0) {
    notFound();
  }

  const resultado = await sql`
    SELECT * FROM titulos
    WHERE id = ${identificador}
    LIMIT 1
  `;

  if (resultado.length === 0) {
    notFound();
  }

  const titulo = resultado[0];

  return (
    <main className="pagina-formulario">
      <header className="topo">
        <Link href="/" className="logo">CineLista</Link>
      </header>

      <section className="conteudo-formulario">
        <Link href="/" className="voltar">
          ← Voltar para o catálogo
        </Link>

        <h1>Editar título</h1>
        <p>Altere as informações do filme ou da série.</p>

        <EditTitleForm titulo={titulo} />
      </section>
    </main>
  );
}
