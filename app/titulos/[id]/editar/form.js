
'use client';

import { useActionState } from 'react';
import Link from 'next/link';
import { updateTitle } from '@/app/actions';

const initialState = { error: '' };

export default function EditTitleForm({ titulo }) {
  const [state, formAction, pending] = useActionState(updateTitle, initialState);

  return (
    <form action={formAction} className="formulario">
      <input type="hidden" name="id" value={titulo.id} />

      <div className="campo">
        <label htmlFor="nome">Nome do título</label>
        <input
          id="nome"
          name="nome"
          type="text"
          defaultValue={titulo.nome}
          maxLength={150}
          required
        />
      </div>

      <div className="campo">
        <label htmlFor="tipo">Tipo</label>
        <select
          id="tipo"
          name="tipo"
          defaultValue={titulo.tipo}
          required
        >
          <option value="filme">Filme</option>
          <option value="serie">Série</option>
        </select>
      </div>

      <div className="campo">
        <label htmlFor="genero">Gênero</label>
        <input
          id="genero"
          name="genero"
          type="text"
          defaultValue={titulo.genero}
          maxLength={60}
          required
        />
      </div>

      <div className="campo">
        <label htmlFor="ano">Ano de lançamento</label>
        <input
          id="ano"
          name="ano"
          type="number"
          defaultValue={titulo.ano}
          min="1888"
          max="2031"
          required
        />
      </div>

      <div className="campo">
        <label htmlFor="nota">Nota (0 a 10)</label>
        <input
          id="nota"
          name="nota"
          type="number"
          defaultValue={titulo.nota}
          min="0"
          max="10"
          step="0.1"
          required
        />
      </div>

      <div className="campo">
        <label htmlFor="imagem_url">URL da capa (opcional)</label>
        <input
          id="imagem_url"
          name="imagem_url"
          type="url"
          defaultValue={titulo.imagem_url || ''}
          placeholder="https://exemplo.com/capa.jpg"
        />
        <small>Você pode manter, trocar ou remover a imagem da capa.</small>
      </div>

      {state?.error && (
        <p className="mensagem-erro">{state.error}</p>
      )}

      <div className="acoes-formulario">
        <button type="submit" disabled={pending}>
          {pending ? 'Salvando...' : 'Salvar alterações'}
        </button>
        <Link href="/">Cancelar</Link>
      </div>
    </form>
  );
}
