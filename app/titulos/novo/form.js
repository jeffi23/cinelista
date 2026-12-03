
'use client';

import { useActionState } from 'react';
import Link from 'next/link';
import { createTitle } from '@/app/actions';

const initialState = { error: '' };

export default function TitleForm() {
  const [state, formAction, pending] = useActionState(createTitle, initialState);

  return (
    <form action={formAction} className="formulario">
      <div className="campo">
        <label htmlFor="nome">Nome do título</label>
        <input
          id="nome"
          name="nome"
          type="text"
          placeholder="Ex.: Interestelar"
          maxLength={150}
          required
        />
      </div>

      <div className="campo">
        <label htmlFor="tipo">Tipo</label>
        <select id="tipo" name="tipo" required defaultValue="">
          <option value="" disabled>Selecione</option>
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
          placeholder="Ex.: Ficção científica"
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
          placeholder="Ex.: 2014"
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
          placeholder="Ex.: 9.5"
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
          placeholder="https://exemplo.com/capa.jpg"
        />
        <small>Insira o endereço direto de uma imagem da capa.</small>
      </div>

      {state?.error && (
        <p className="mensagem-erro">{state.error}</p>
      )}

      <div className="acoes-formulario">
        <button type="submit" disabled={pending}>
          {pending ? 'Salvando...' : 'Cadastrar título'}
        </button>
        <Link href="/">Cancelar</Link>
      </div>
    </form>
  );
}
