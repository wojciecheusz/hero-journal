import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { TRANSLATIONS } from '../i18n/translations';
import { useCharacterEditors } from './useCharacterEditors';
import { XpModal, ExhaustionModal } from '../app/hero/VitalsModals';
import HeroDetailsModal from '../app/hero/HeroDetailsModal';
import { RestModal } from '../features/character/widgets/RestModal';
import { consumeOnce, restoreCharges } from '../utils/items';
import { formatDay } from '../utils/dates';
import { plainText } from '../utils/markdown';
import { TEXTS } from './texts';
import { artFor, emblemFor, keepArt } from './art';
import { BLANK, NAME_KEY, fieldsOf, flatSheet } from './schema';
import {
  GROUPS, navOf, rowOf, sectionsOf, searchIn, filterGroups, applyFilters, relationsOf, isBlank,
  chronicleOf, monthsOf, windowStart, WINDOW, combatLists, usesLeft, questProgress, itemStat,
} from './model';
import { appendNote, withoutNote } from './handyLib';
import NumberPad from './NumberPad';
import EditWindow from './EditWindow';
import { rollCheck, rollDice } from './dice';
import { putTrash, readTrash, restoreInto, takeTrash } from './trash';
import { BackupsView, TrashView } from './Rescue';
import Handy from './Handy';
import { concentrationDc, isConcentration, mixMode, readFight, rollEffect, writeFight } from './fight';
import ConditionsView from './ConditionsView';
import { chronicleHtml, chronicleText, entryText, shareFile, shareText } from './share';
import MapView from './MapView';
import { markNews, newsSeen } from './news';
import { Toast, SettingsView, HelpView, NewsView, LibraryView, ArtChange, FilterView, HeroSheet, SlotsModal } from './Panels';
import './look.css';

const SKINS = {
  mroczne: lazy(() => import('./mroczne/Mroczne')),
  manuskrypt: lazy(() => import('./manuskrypt/Manuskrypt')),
  gwiazdy: lazy(() => import('./gwiazdy/Gwiazdy')),
};
const SETTER = { inventory: 'setInventory', skills: 'setSkills', spells: 'setSpells', npcs: 'setNPCs', locations: 'setLocations', factions: 'setFactions', quests: 'setQuests', sessions: 'setSessions' };
const EMPTY = [];
let editNo = 0;
const nextKey = () => ++editNo;   // każde otwarcie okna edycji zaczyna od czysta

/* Nowy interfejs: wspólna logika dla trzech stylów graficznych.
   Każdy styl dostaje gotowy model `v` i sam decyduje o układzie. */
export default function LookApp({ lang, data, setters, tab, setTab, openEntity, onNavigate, matcher, look, setLook, pid, api }) {
  const T = TRANSLATIONS[lang], X = TEXTS[lang];
  const { char } = data, { setChar } = setters;
  const nav = navOf(tab);

  const [combat, setCombat] = useState(false);
  const [sel, setSel] = useState({});
  const [query, setQuery] = useState({});
  const [filters, setFilters] = useState({});
  const [view, setView] = useState('desc');            // Opis / Powiązania, wspólne dla kart
  const [chronView, setChronView] = useState('path');  // Ścieżka / Lista
  const [start, setStart] = useState(null);
  const [questTab, setQuestTab] = useState('all');
  const [relPage, setRelPage] = useState(0);
  const [pad, setPad] = useState(null);
  const [panel, setPanel] = useState(null);
  const [news, setNews] = useState(() => !newsSeen());
  const [handyPage, setHandyPage] = useState('note');  // Podręczne pamiętają ostatnią stronę
  const [edit, setEdit] = useState(null);
  const [toast, setToastRaw] = useState(null);
  const timer = useRef(0);
  const setToast = useCallback((text, undo, label) => { clearTimeout(timer.current); setToastRaw({ text, undo, label }); timer.current = setTimeout(() => setToastRaw(null), 7000); }, []);
  useEffect(() => () => clearTimeout(timer.current), []);
  const close = useCallback(() => setPanel(null), []);
  const closePad = useCallback(() => setPad(null), []);
  const openPad = useCallback((e, p) => { const b = e.currentTarget.getBoundingClientRect(); setPad({ ...p, anchor: { left: b.left, top: b.top, right: b.right, bottom: b.bottom, width: b.width, height: b.height } }); }, []);

  const pick = useCallback((kind, id) => { setSel(s => ({ ...s, [kind]: id })); setRelPage(0); }, []);

  /* Wejście z linku: zaznacz wpis i pokaż go nawet przy aktywnym filtrze */
  const [seenOpen, setSeenOpen] = useState(null);
  if (openEntity && openEntity !== seenOpen) {
    setSeenOpen(openEntity); setPanel(null);   // link dotknięty w panelu odsłania wpis
    const e = (data[openEntity.tab] || EMPTY).find(x => (openEntity.id != null ? x.id === openEntity.id : (x.name ?? x.title) === openEntity.name))
      || (data[openEntity.tab] || EMPTY).find(x => (x.name || '').replace(/\s+/g, ' ').trim() === openEntity.name?.replace(/\s+/g, ' ').trim());
    if (e) {
      setSel(s => ({ ...s, [openEntity.tab]: e.id })); setRelPage(0); setStart(null); setView('desc'); setQuestTab('all');
      setQuery(q => ({ ...q, [openEntity.tab]: '' })); setFilters(f => ({ ...f, [openEntity.tab]: EMPTY }));
    }
  }
  const go = useCallback((kind, name, id) => { setView('desc'); onNavigate(kind, name, id ?? null); }, [onNavigate]);

  /* ── Zmiany wpisów ── */
  const setList = useCallback((kind, fn) => setters[SETTER[kind]](fn), [setters]);
  const patch = useCallback((kind, id, p) => setList(kind, l => l.map(e => {
    if (e.id !== id) return e;
    const n = { ...e, ...p };
    if ('image' in p && p.image === undefined) delete n.image;
    return keepArt(kind, e, n);
  })), [setList]);
  const create = (kind, v) => {
    const id = Date.now();
    const e = { ...v, id };
    if (e.image === undefined) delete e.image;
    if (kind === 'sessions') setList(kind, l => [{ ...e, number: l.length + 1, title: e.title.trim() || `#${l.length + 1}` }, ...l]);
    else setList(kind, l => [...l, { ...e, name: e.name.trim() }]);
    setQuery(q => ({ ...q, [kind]: '' })); setFilters(f => ({ ...f, [kind]: EMPTY })); setStart(null); setQuestTab('all');
    pick(kind, id);
    return id;
  };
  const removeEntry = (kind, e) => {
    const at = data[kind].findIndex(x => x.id === e.id);
    setList(kind, l => l.filter(x => x.id !== e.id));
    setTrash(putTrash(pid, kind, e));
    setToast(X.deleted((e.name ?? e.title) || X.session(e.number)), () => { setList(kind, l => [...l.slice(0, at), e, ...l.slice(at)]); setTrash(takeTrash(pid, kind, e.id)); });
  };
  /* Udostępnianie zaczyna się w dotknięciu, bo Safari inaczej go nie otworzy */
  const share = work => work.then(r => X.share[r] && setToast(X.share[r]));
  const nameOf = s => (s.title || '').trim() || X.session(s.number);
  const [trash, setTrash] = useState(() => readTrash(pid));
  const restore = (kind, e) => {
    setList(kind, l => restoreInto(kind, l, e));
    setTrash(takeTrash(pid, kind, e.id));
    close(); go(kind, e.name ?? e.title, e.id);
    setToast(X.rescue.restored((e.name ?? e.title) || X.session(e.number)));
  };
  /* Szybka notatka: dopisek do wpisu Kroniki albo nowy wpis z dzisiejszą datą */
  const saveNote = (to, text) => {
    const s = to != null && data.sessions.find(x => x.id === to);
    close();
    if (s) {
      setList('sessions', l => l.map(x => (x.id === to ? { ...x, notes: appendNote(x.notes, text) } : x)));
      return setToast(X.handy.added((s.title || '').trim() || X.session(s.number)), () => setList('sessions', l => l.map(x => (x.id === to ? { ...x, notes: withoutNote(x.notes, text) } : x))));
    }
    const title = X.session(data.sessions.length + 1);
    const id = create('sessions', { ...BLANK.sessions(), title, notes: text.trim() });
    setToast(X.handy.created(title), () => setList('sessions', l => l.filter(x => x.id !== id)));
  };
  const openEdit = (kind, entry, field) => setEdit({ kind, entry, field, isNew: false, key: nextKey(), reopen: () => openEdit(kind, entry, field) });
  const openNew = (kind, name) => setEdit({ kind, entry: { ...BLANK[kind](), ...(name && { name }) }, isNew: true, key: nextKey(), reopen: () => openNew(kind, name) });
  const openSheet = field => {
    const fields = fieldsOf('sheet', {}, T, X);
    setEdit({ kind: 'sheet', entry: { id: 'char', ...flatSheet(char, fields) }, field, key: nextKey(), reopen: () => openSheet(field) });
  };
  const saveSheet = ch => setChar(c => {
    const n = { ...c };
    Object.entries(ch).forEach(([k, val]) => { const [a, b] = k.split('.'); if (b) n[a] = { ...(n[a] || {}), [b]: val }; else if (val === undefined) delete n[a]; else n[a] = val; });
    return n;
  });

  /* Walka: tura i koncentracja; rzucenie czaru z koncentracją włącza ją samo */
  const [fight, setFight] = useState(() => readFight(pid));
  useEffect(() => { writeFight(pid, fight); }, [pid, fight]);
  const setConc = conc => setFight(f => ({ ...f, conc }));

  const spend = (kind, e) => {
    const was = fight.conc, conc = kind === 'spells' && isConcentration(e);
    const left = usesLeft(kind, e, char);
    const own = kind === 'spells' && !(parseInt(e.uses?.max) > 0);
    if (!left) return setToast(own ? X.noSlots : X.noUses);
    if (own) {
      const bump = d => setChar(c => { const s = c.spellSlots?.[e.level] || {}; return { ...c, spellSlots: { ...c.spellSlots, [e.level]: { ...s, used: Math.max(0, (parseInt(s.used) || 0) + d) } } }; });
      bump(1); if (conc) setConc(e.name);
      return setToast(X.used(e.name), () => { bump(-1); if (conc) setConc(was); });
    }
    setList(kind, l => l.map(x => (x.id === e.id ? consumeOnce(x) : x)));
    if (conc) setConc(e.name);
    setToast(X.used(e.name), () => { patch(kind, e.id, e.uses?.max > 0 ? { uses: e.uses } : { qty: e.qty }); if (conc) setConc(was); });
  };
  /* Odpoczynek odnawia ładunki także zdolności i czarów */
  const [rest, setRest] = useState(null);
  const restAll = fn => { setters.setInventory(fn); setters.setSkills(l => restoreCharges(l, rest)); setters.setSpells(l => restoreCharges(l, rest)); };

  /* Kości: ostatnie rzuty zostają do zamknięcia aplikacji, nic nie trafia do danych */
  const [rolls, setRolls] = useState(EMPTY);
  const roller = useMemo(() => {
    const push = r => setRolls(l => [{ ...r, id: nextKey() }, ...l].slice(0, 9));
    const check = (label, mod, { mode = 0, kind, key, dc } = {}) => {
      const fx = rollEffect(fight.byHand ? '' : kind, char.conditions);
      push({ type: 'check', label, key, dc, ...rollCheck(mod, mixMode(mode, fx)), why: [...fx.adv, ...fx.dis], fail: fx.fail });
    };
    return { check, dice: (label, p, key) => push({ type: 'dice', label, key, ...rollDice(p) }) };
  }, [fight.byHand, char.conditions]);

  /* ── Bohater ── */
  const rollNow = (label, n, kind, dc) => { roller.check(label, n, { kind, dc }); setHandyPage('dice'); setPanel('handy'); };
  const onHp = ({ op, n, left, down, undo }) => {
    const was = fight.conc;
    if (down) { setCombat(true); if (was) setConc(null); }   // rzuty przeciw śmierci są w trybie Walka
    if (down) return setToast(was ? X.fight.downLost(was) : X.fight.down, undo && (() => { undo(); if (was) setConc(was); }));
    if (op === 'heal' || !was) return undo && setToast(X.fight[op](n, left), undo);
    const dc = concentrationDc(n);
    setToast(X.fight.test(fight.conc, dc), () => rollNow(X.fight.conc, conSave, 'save:CON', dc), X.fight.roll);
  };
  const hero = useCharacterEditors({ char, setChar, T, X, openPad, openXp: () => setPanel('xp'), onRoll: rollNow, onHp, concentrating: !!fight.conc });
  const conSave = hero.saves[2].value;
  const heroArt = artFor('char', char);

  /* ── Lista bieżącej zakładki ── */
  const kind = tab === 'character' ? null : tab;
  const all = kind ? data[kind] || EMPTY : EMPTY;
  const q = query[kind] || '', fl = filters[kind] || EMPTY;
  const list = useMemo(() => {
    if (!kind || kind === 'sessions') return null;
    let items = applyFilters(searchIn(kind, all, q), fl);
    if (kind === 'quests' && questTab !== 'all') items = items.filter(e => (questTab === 'active' ? e.status === 'active' : e.status !== 'active'));
    const sections = sectionsOf(kind, items, T, X).map(s => ({ ...s, rows: s.items.map(e => ({ ...rowOf(kind, e, T), entry: e, art: artFor(kind, e) })) }));
    return { sections, shown: items.length };
  }, [kind, all, q, fl, questTab, T, X]);

  const first = list?.sections[0]?.rows[0]?.entry;
  const selected = kind && kind !== 'sessions' ? all.find(e => e.id === sel[kind]) || first || null : null;

  const tabs = kind === 'quests'
    ? [['all', X.questTabs.all, all.length], ['active', X.questTabs.active, all.filter(e => e.status === 'active').length], ['done', X.questTabs.done, all.filter(e => e.status !== 'active').length]]
      .map(([id, label, n]) => ({ id, label, n, on: questTab === id, go: () => setQuestTab(id) }))
    : kind && kind !== 'sessions' ? GROUPS[nav].map(k => ({ id: k, label: X.tabs[k], n: data[k].length, on: k === kind, go: () => setTab(k) })) : EMPTY;

  /* ── Kronika ── */
  const chron = useMemo(() => {
    if (kind !== 'sessions') return null;
    const items = chronicleOf(all).map(i => ({ ...i, title: i.title || X.session(i.n), day: i.date ? formatDay(i.date, lang) : X.noDate, art: artFor('sessions', i.session) }));
    const found = q.trim() ? new Set(searchIn('sessions', all, q).map(s => s.id)) : null;
    return found ? items.filter(i => found.has(i.id)) : items;
  }, [kind, all, q, lang, X]);
  const chronSel = chron ? chron.find(i => i.id === sel.sessions) || chron[chron.length - 1] || null : null;
  const chronIdx = chron && chronSel ? chron.indexOf(chronSel) : 0;
  const first7 = chron ? (start == null ? windowStart(chronIdx, chron.length) : Math.min(start, Math.max(0, chron.length - WINDOW))) : 0;

  const entry = kind === 'sessions' ? chronSel?.session || null : selected;

  const rel = useMemo(() => (entry ? relationsOf(kind, entry, data, matcher, T, X) : { nodes: EMPTY, sessions: EMPTY }), [kind, entry, data, matcher, T, X]);

  const detail = entry && {
    kind, entry, id: entry.id, self: { tab: kind, name: (entry.name ?? entry.title ?? '').trim() }, art: artFor(kind, entry) || (look.art === 'pixel' ? emblemFor(kind, entry) : null), rel,
    row: kind === 'sessions' ? { icon: 'book-open', tone: 'blue', name: chronSel.title } : rowOf(kind, entry, T),
    ...describe(kind, entry, { T, X, rel, lang }),
    edit: field => openEdit(kind, entry, field), pin: () => patch(kind, entry.id, { pinned: !entry.pinned }), patch: p => patch(kind, entry.id, p),
    use: usesLeft(kind, entry, char) != null ? { left: usesLeft(kind, entry, char), run: () => spend(kind, entry) } : null,
    changeArt: () => setPanel({ art: true, kind, id: entry.id }),
    quest: kind === 'quests' ? {
      status: entry.status, goals: entry.kroks || EMPTY, progress: questProgress(entry), setStatus: status => patch(kind, entry.id, { status }),
      flip: id => patch(kind, entry.id, { kroks: entry.kroks.map(k => (k.id === id ? { ...k, done: !k.done } : k)) }), addGoal: () => openEdit(kind, entry, 'kroks'),
    } : null,
  };

  const lists = useMemo(() => {
    if (tab !== 'character' || !combat) return null;
    const c = combatLists(data);
    return Object.fromEntries(Object.entries(c).map(([k, arr]) => [k, arr.map(({ kind: kk, entry: e }) => ({ ...rowOf(kk, e, T), kind: kk, entry: e,
      sub: kk === 'inventory' ? (e.type === 'weapon' ? [T.LABELS.damageType[e.damageType], e.effect].filter(Boolean).join(', ') || T.LABELS.itemType.weapon : e.effect || T.LABELS.itemType[e.type]) : kk === 'spells' ? [e.castingTime, e.zakres].filter(Boolean).join(', ') || T.LABELS.spellLevel[e.level] : rowOf(kk, e, T).sub }))]));
  }, [tab, combat, data, T]);

  const coins = { gold: 0, silver: 0, copper: 0, ...char.coins };
  const v = {
    T, X, lang, tab, nav, char, data, look, hero, heroArt, view, setView, combat, setCombat, lists, tabs, list, kind, detail, relPage, setRelPage,
    navTo: n => setTab(n === 'equipment' || n === 'world' ? (n === 'world' ? 'world-all' : 'equipment') : n),
    total: all.length, query: q, setQuery: x => { setQuery(o => ({ ...o, [kind]: x })); setStart(null); }, filterCount: fl.length, openFilter: () => setPanel('filter'),
    pick: id => pick(kind, id), selId: entry?.id, add: () => openNew(kind), go, use: spend, usesLeft: (k, e) => usesLeft(k, e, char),
    news, open: name => setPanel(name), rest: setRest, artHero: () => setPanel({ art: true, kind: 'char' }),
    coins: ['gold', 'silver', 'copper'].map(k => ({ key: k, n: parseInt(coins[k]) || 0, label: X[k], edit: e => openPad(e, { title: X.coins[k], mode: 'delta', value: parseInt(coins[k]) || 0, max: 999999, onSet: n => setChar(c => ({ ...c, coins: { ...c.coins, [k]: n } })) }) })),
    equippedN: data.inventory.filter(i => i.equipped).length,
    relCounts: ['ally', 'hostile', 'neutral', 'unknown', 'dead'].map(r => [r, data.npcs.filter(n => (T.REL_LABELS[n.relation] ? n.relation : 'unknown') === r).length]),
    slots: Object.entries(char.spellSlots || {}).filter(([, s]) => parseInt(s?.max) > 0).map(([lv, s]) => ({ lv, label: T.LABELS.spellLevel[lv], max: parseInt(s.max), left: Math.max(0, parseInt(s.max) - (parseInt(s.used) || 0)) })),
    chron: chron && {
      view: chronView, setView: setChronView, items: chron, total: all.length, sel: chronSel, start: first7, setStart: x => setStart(Math.max(0, Math.min(x, Math.max(0, chron.length - WINDOW)))),
      window: chron.slice(first7, first7 + WINDOW), months: monthsOf(chron, lang, X), inThis: rel.nodes.filter(n => n.tab !== 'sessions'),
    },
  };

  const Skin = SKINS[look.style];
  const artTarget = panel?.art && (panel.kind === 'char' ? char : data[panel.kind].find(e => e.id === panel.id));
  return (
    <div className="lk-root">
      <Suspense fallback={<div className="lk-wait">{T.UI.loadingTab}</div>}><Skin v={v}/></Suspense>

      {panel === 'settings' && <SettingsView T={T} X={X} lang={lang} look={look} setLook={setLook} hero={hero} api={{ ...api, openLibrary: () => setPanel('library'), openBackups: () => setPanel('backups'), openTrash: () => setPanel('trash'), trashN: trash.length, story: data.sessions.some(s => (s.notes || '').trim()),
        shareStory: () => { close(); share(shareText(X.share.book(hero.name), chronicleText(data.sessions, X, lang))); },
        saveStory: () => { close(); share(shareFile(`${X.share.book(hero.name).replace(/[^\p{L}\p{N}]+/gu, '_')}.html`, chronicleHtml(data.sessions, hero.name, X, lang))); } }} onClose={close}/>}
      {panel === 'library' && <LibraryView X={X} lang={lang} onClose={() => setPanel('settings')}/>}
      {panel === 'trash' && <TrashView T={T} X={X} lang={lang} items={trash} onRestore={restore} onClose={() => setPanel('settings')}/>}
      {panel === 'backups' && <BackupsView X={X} lang={lang} onLoad={json => { close(); api.onImport(json); }} onClose={() => setPanel('settings')}/>}
      {panel === 'handy' && <Handy T={T} X={X} lang={lang} pid={pid} data={data} matcher={matcher} hero={hero} rolls={rolls} roller={roller} fight={fight} setFight={setFight} onFight={() => setCombat(true)} onShare={s => { close(); share(shareText(nameOf(s), entryText(s, X, lang))); }} page={handyPage} setPage={setHandyPage} onNote={saveNote} onClose={close}
        onNew={(k, name) => { close(); setTab(k); openNew(k, name); }} onOpen={(k, e) => { close(); go(k, e.name ?? e.title, e.id); }}/>}
      {panel === 'map' && <MapView T={T} X={X} data={data} matcher={matcher} onClose={close} onOpen={(k, e) => { close(); go(k, e.name, e.id); }}/>}
      {panel === 'help' && <HelpView X={X} nav={nav} fresh={news} onNews={() => setPanel('news')} onClose={close}/>}
      {panel === 'news' && <NewsView X={X} onSeen={() => { markNews(); setNews(false); }} onGo={(to, page) => { if (page) setHandyPage(page); setPanel(to); }} onClose={close}/>}
      {panel === 'filter' && kind && list && <FilterView X={X} lang={lang} groups={filterGroups(kind, all, T, X)} value={fl} count={list.shown} onChange={f => setFilters(o => ({ ...o, [kind]: f }))} onClose={close}/>}
      {panel === 'sheet' && <HeroSheet T={T} X={X} char={char} onClose={close} onEdit={openSheet} onDetails={() => setPanel('details')} onArt={() => setPanel({ art: true, kind: 'char' })}/>}
      {panel === 'details' && <HeroDetailsModal T={T} char={char} setChar={fn => setChar(c => keepArt('char', c, typeof fn === 'function' ? fn(c) : fn))} onClose={() => setPanel('sheet')}/>}
      {panel === 'xp' && <XpModal T={T} char={char} setChar={setChar} onClose={close} startWithLevelUp/>}
      {panel === 'conditions' && <ConditionsView T={T} X={X} char={char} setChar={setChar} conc={fight.conc} onBreak={() => setConc(null)} onClose={close}/>}
      {panel === 'exhaustion' && <ExhaustionModal T={T} char={char} setChar={setChar} onClose={close}/>}
      {panel === 'slots' && <SlotsModal T={T} X={X} char={char} setChar={setChar} openPad={openPad} onClose={close}/>}
      {artTarget && <ArtChange X={X} lang={lang} kind={panel.kind} entry={artTarget} onClose={close}
        onPick={image => (panel.kind === 'char' ? saveSheet({ image }) : patch(panel.kind, panel.id, { image }))}/>}
      {rest && <RestModal type={rest} char={char} setChar={setChar} inventory={data.inventory} setInventory={restAll} onClose={() => setRest(null)}/>}
      {edit && <EditWindow key={edit.key} edit={edit} pid={pid} T={T} X={X} lang={lang} data={data} toast={setToast} onClose={() => setEdit(null)}
        onSave={(ch, full) => (edit.kind === 'sheet' ? saveSheet(ch) : edit.isNew ? create(edit.kind, full) : patch(edit.kind, edit.entry.id, cleanName(edit.kind, ch)))}
        onDelete={edit.isNew ? null : () => removeEntry(edit.kind, edit.entry)}/>}
      {pad && <NumberPad pad={pad} X={X} onClose={closePad}/>}
      <Toast toast={panel || edit || pad || rest ? null : toast} X={X} onClose={() => setToastRaw(null)}/>
    </div>
  );
}

const cleanName = (kind, ch) => { const k = NAME_KEY(kind); return typeof ch[k] === 'string' ? { ...ch, [k]: ch[k].trim() } : ch; };

/* Treść karty wpisu: podtytuł, wyróżnione pole, liczby i teksty */
function describe(kind, e, { T, X, rel, lang }) {
  const L = T.LABELS;
  const some = arr => arr.filter(([, val]) => !isBlank(val));
  const linked = (tab, text) => rel.nodes.find(n => n.tab === tab && [X.link.faction, X.link.leaderOf, X.link.leader].includes(n.label) && text);
  switch (kind) {
    case 'inventory': {
      const st = itemStat(e);
      const weapon = e.type === 'weapon';
      const mod = e.modifier !== '' && e.modifier != null ? parseInt(e.modifier) || 0 : null;
      return {
        tag: L.itemType[e.type] || L.itemType.general, sub: parseInt(e.qty) > 1 ? `${X.qty}: ${e.qty}` : '',
        stats: weapon ? some([[X.bonus, mod == null ? '' : mod >= 0 ? `+${mod}` : mod], [X.damage, e.damage], [X.dmgType, L.damageType[e.damageType]]]) : st ? [[X.armorClass, st.replace(/\D*/, '')]] : [],
        toggle: { key: 'equipped', label: X.equipped, on: !!e.equipped },
        texts: [{ title: X.effect, text: e.effect }, { title: e.effect ? X.desc : null, text: e.note }, { title: X.charges, text: parseInt(e.uses?.max) > 0 || (e.charges && e.effect?.includes(e.charges)) ? '' : e.charges }].filter(t => t.text),
      };
    }
    case 'skills': return {
      tag: L.skillCat[e.category] || L.skillCat.skill, sub: '', stats: parseInt(e.level) > 0 ? [[X.level, e.level]] : [], toggle: { key: 'inUse', label: X.usedInCombat, on: !!e.inUse }, texts: [{ text: e.description }].filter(t => t.text),
    };
    case 'spells': return {
      tag: L.spellLevel[e.level] || L.spellLevel.cantrip, sub: L.spellSchool[e.school] || '', stats: some([[X.cast, e.castingTime], [X.range, e.zakres], [X.lasts, e.duration]]), toggle: { key: 'inUse', label: X.prepared, on: !!e.inUse },
      texts: [{ text: e.description }, { title: X.higher, text: e.notes }, { title: X.components, text: e.components }].filter(t => t.text),
    };
    case 'npcs': {
      const f = linked('factions', e.affiliation);
      return {
        tag: X.relOne[e.relation] || X.relOne.unknown, sub: isBlank(e.role) ? '' : e.role, stats: [], texts: [{ text: e.notes }].filter(t => t.text),
        box: f ? { label: X.factionBox, name: f.name, note: f.label, icon: f.icon, tab: f.tab } : !isBlank(e.affiliation) ? { label: X.affiliation, name: e.affiliation, icon: 'flag' } : null,
        fields: some([...(f && plainText(e.affiliation).trim() !== f.name ? [[X.affiliation, e.affiliation]] : []), [X.metAt, e.metAt], [X.connections, e.connections]]),
      };
    }
    case 'locations': return { tag: L.locType[e.type] || L.locType.other, sub: '', stats: [], texts: [{ text: e.notes }].filter(t => t.text) };
    case 'factions': {
      const l = rel.nodes.find(n => n.tab === 'npcs' && n.label === X.link.leader);
      return {
        tag: L.factionRank[e.rank] || L.factionRank.unknown, sub: L.factionType[e.type] || '', stats: [], texts: [{ text: e.notes }].filter(t => t.text),
        box: !isBlank(e.leader) ? { label: X.leaderBox, name: e.leader, icon: 'crown', tab: l?.tab, target: l?.name } : null, fields: some([[X.hq, e.headquarters], [X.goal, e.goal]]),
      };
    }
    case 'quests': {
      const r = rel.nodes.find(n => n.label === X.link.reward);
      return { tag: L.questStatus[e.status] || L.questStatus.active, sub: '', stats: [], texts: [{ text: e.description }].filter(t => t.text), box: e.reward ? { label: X.rewardBox, name: e.reward, icon: 'sparkles', tab: r?.tab, target: r?.name } : null };
    }
    case 'sessions': return { tag: '', sub: e.date ? formatDay(e.date, lang) : '', stats: [], texts: [{ text: e.notes }].filter(t => t.text) };
    default: return { texts: [], stats: [] };
  }
}
