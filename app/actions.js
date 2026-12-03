
'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { sql } from '@/lib/db';

function validarImagemUrl(valor) {
  const imagemUrl = String(valor || '').trim();

  if (!imagemUrl) return { valor: null };

  try {
    const url = new URL(imagemUrl);

    if (!['http:', 'https:'].includes(url.protocol)) {
      return { erro: 'Informe um endereço de imagem válido começando com https://.' };
    }

    return { valor: imagemUrl };
  } catch {
    return { erro: 'Informe um endereço de imagem válido.' };
  }
}

// CADASTRAR TÍTULO
export async function createTitle(prevState, formData) {
  const nome = String(formData.get('nome') || '').trim();
  const tipo = String(formData.get('tipo') || '');
  const genero = String(formData.get('genero') || '').trim();
  const ano = Number(formData.get('ano'));
  const nota = Number(formData.get('nota'));
  const imagem = validarImagemUrl(formData.get('imagem_url'));

  const anoAtual = new Date().getFullYear();

  if (!nome) return { error: 'Informe o nome do título.' };
  if (!['filme', 'serie'].includes(tipo)) return { error: 'Selecione filme ou série.' };
  if (!genero) return { error: 'Informe o gênero.' };
  if (!Number.isInteger(ano) || ano < 1888 || ano > anoAtual + 5) {
    return { error: 'Informe um ano válido.' };
  }
  if (!Number.isFinite(nota) || nota < 0 || nota > 10) {
    return { error: 'A nota deve estar entre 0 e 10.' };
  }
  if (imagem.erro) return { error: imagem.erro };

  await sql`
    INSERT INTO titulos (nome, tipo, genero, ano, nota, imagem_url)
    VALUES (${nome}, ${tipo}, ${genero}, ${ano}, ${nota}, ${imagem.valor})
  `;

  revalidatePath('/');
  redirect('/');
}

// EDITAR TÍTULO
export async function updateTitle(prevState, formData) {
  const id = Number(formData.get('id'));
  const nome = String(formData.get('nome') || '').trim();
  const tipo = String(formData.get('tipo') || '');
  const genero = String(formData.get('genero') || '').trim();
  const ano = Number(formData.get('ano'));
  const nota = Number(formData.get('nota'));
  const imagem = validarImagemUrl(formData.get('imagem_url'));

  const anoAtual = new Date().getFullYear();

  if (!Number.isInteger(id) || id <= 0) {
    return { error: 'Identificador inválido.' };
  }
  if (!nome) return { error: 'Informe o nome do título.' };
  if (!['filme', 'serie'].includes(tipo)) return { error: 'Selecione filme ou série.' };
  if (!genero) return { error: 'Informe o gênero.' };
  if (!Number.isInteger(ano) || ano < 1888 || ano > anoAtual + 5) {
    return { error: 'Informe um ano válido.' };
  }
  if (!Number.isFinite(nota) || nota < 0 || nota > 10) {
    return { error: 'A nota deve estar entre 0 e 10.' };
  }
  if (imagem.erro) return { error: imagem.erro };

  await sql`
    UPDATE titulos
    SET
      nome = ${nome},
      tipo = ${tipo},
      genero = ${genero},
      ano = ${ano},
      nota = ${nota},
      imagem_url = ${imagem.valor}
    WHERE id = ${id}
  `;

  revalidatePath('/');
  redirect('/');
}

// EXCLUIR TÍTULO
export async function deleteTitle(formData) {
  const id = Number(formData.get('id'));

  if (!Number.isInteger(id) || id <= 0) {
    throw new Error('Identificador inválido.');
  }

  await sql`DELETE FROM titulos WHERE id = ${id}`;
  revalidatePath('/');
}

// MARCAR OU DESMARCAR COMO ASSISTIDO
export async function toggleWatched(formData) {
  const id = Number(formData.get('id'));

  if (!Number.isInteger(id) || id <= 0) {
    throw new Error('Identificador inválido.');
  }

  await sql`
    UPDATE titulos
    SET assistido = NOT assistido
    WHERE id = ${id}
  `;

  revalidatePath('/');
}
