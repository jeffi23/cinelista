
export const instant = false;

import { sql } from '@/lib/db';
import Catalogo from '@/app/components/catalogo';

export default async function Home() {
  const titulos = await sql`
    SELECT * FROM titulos
    ORDER BY criado_em DESC
  `;

  return <Catalogo titulos={titulos} />;
}
