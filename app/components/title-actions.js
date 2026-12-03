
'use client';

import { toggleWatched, deleteTitle } from '@/app/actions';

export default function TitleActions({ id, assistido }) {
  function confirmarExclusao(event) {
    const confirmar = window.confirm(
      'Tem certeza que deseja excluir este título?'
    );

    if (!confirmar) {
      event.preventDefault();
    }
  }

  return (
    <div className="title-actions">
      <form action={toggleWatched}>
        <input type="hidden" name="id" value={id} />

        <button type="submit" className="watch-button">
          {assistido
            ? 'Desmarcar assistido'
            : 'Marcar como assistido'}
        </button>
      </form>

      <form action={deleteTitle} onSubmit={confirmarExclusao}>
        <input type="hidden" name="id" value={id} />

        <button type="submit" className="delete-button">
          Excluir
        </button>
      </form>
    </div>
  );
}
