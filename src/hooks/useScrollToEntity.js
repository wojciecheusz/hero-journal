import { useEffect } from 'react';

/* Obsłużone przejścia — bez tego każda zmiana listy (np. przypięcie) albo powrót
   na zakładkę przewijały znowu do wpisu z dawno klikniętego linku. */
const handled = new WeakSet();

/**
 * Automatycznie rozwija i przewija do encji wskazanej przez openEntity.
 * @param {object|null} openEntity - { tab, name, id? } lub null
 * @param {Array}       list       - tablica encji z polem .name i .id
 * @param {Function}    setExpanded - setter stanu expanded ({ [id]: bool })
 * @param {object}      [opts]
 * @param {string}      [opts.tab]      - reaguj tylko na przejścia do tej zakładki
 * @param {Function}    [opts.onReveal] - np. wyczyść filtry, które mogłyby ukryć wpis
 */
export function useScrollToEntity(openEntity, list, setExpanded, { tab, onReveal } = {}) {
  useEffect(() => {
    if (!openEntity || handled.has(openEntity) || (tab && openEntity.tab !== tab)) return;
    const found = openEntity.id != null
      ? list.find(item => item.id === openEntity.id)
      : openEntity.name && list.find(item => item.name?.toLowerCase() === openEntity.name.toLowerCase());
    if (!found) return;
    handled.add(openEntity);
    onReveal?.();
    setExpanded(e => ({ ...e, [found.id]: true }));
    setTimeout(() => {
      const el = document.getElementById(`entity-${found.id}`);
      /* Długą kartę pokazujemy od góry, krótką na środku */
      if (el) el.scrollIntoView({ behavior: 'smooth', block: el.offsetHeight > window.innerHeight * 0.6 ? 'start' : 'center' });
    }, 150);
  }, [openEntity, list, setExpanded, tab, onReveal]);
}
