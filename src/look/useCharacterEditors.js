import { STAT_KEYS, CONDITIONS } from '../constants/gameConstants';
import { applyDamage, applyHeal, applyTempHp, getClassLevelLabel, xpProgress } from '../utils/character';
import { clamp, numMod } from '../utils/math';
import { heroNumbers, nextProf, profState, withOverride, withProf } from './model';

const int = v => parseInt(v) || 0;

/* Liczby bohatera razem z tym, co się dzieje po ich dotknięciu */
export function useCharacterEditors({ char, setChar, T, X, openPad, openXp, onRoll, onHp, concentrating }) {
  const pb = char.profBonus || 2;
  const N = heroNumbers(char, pb);
  const hp = { current: int(char.hp?.current), max: Math.max(1, int(char.hp?.max)), temp: int(char.hp?.temp) };
  const { className, totalLevel } = getClassLevelLabel(char, T.CHAR);
  const xp = xpProgress(char);
  const field = (key, extra = {}) => value => setChar(c => ({ ...c, [key]: value ?? undefined, ...extra }));

  /* Klawiatura daje „Cofnij", bo pomyłka o jedną cyfrę potrafi położyć bohatera */
  const setHp = (op, n, pad) => {
    const was = { hp: char.hp, deathSaves: char.deathSaves }, left = op === 'damage' ? applyDamage(hp, n).current : op === 'heal' ? applyHeal(hp, n).current : hp.current;
    changeHp(op, n);
    if (n > 0 && ['damage', 'heal'].includes(op)) onHp({ op, n, left, down: left === 0 && hp.current > 0, undo: pad ? () => setChar(c => ({ ...c, ...was })) : null });
  };
  const changeHp = (op, n) => setChar(c => {
    const h = { ...c.hp, current: int(c.hp?.current), max: Math.max(1, int(c.hp?.max)), temp: int(c.hp?.temp) };
    if (op === 'max') { const max = Math.max(1, n); return { ...c, hp: { ...h, max, current: Math.min(h.current, max) } }; }
    if (op === 'temp') return { ...c, hp: n === 0 ? { ...h, temp: 0 } : applyTempHp(h, n) };
    const next = op === 'heal' ? applyHeal(h, n) : applyDamage(h, n);
    /* Leczenie z zera kończy rzuty przeciw śmierci */
    return { ...c, hp: next, ...(h.current === 0 && next.current > 0 && { deathSaves: { successes: 0, failures: 0 } }) };
  });

  const roll = (label, n, kind) => ({ label: X.handy.rollCheck(numMod(n)), icon: 'dice', run: () => onRoll(label, n, kind) });
  const stat = (key, value, opts, onSet) => ({ key, label: X.stat[key], short: X.statShort[key], value, text: opts.signed ? numMod(value) : String(value), edit: e => openPad(e, { title: X.stat[key], value, ...opts, onSet }) });
  const auto = (v, a) => ({ auto: a, isAuto: v === undefined || v === null || v === '' });
  const stats = [
    stat('ac', int(char.ac), { max: 40 }, field('ac')),
    stat('initiative', N.initiative, { signed: true, min: -20, max: 30, ...auto(char.initiativeBonus, N.auto.initiative), extra: roll(X.stat.initiative, N.initiative, 'check') }, field('initiativeBonus')),
    stat('speed', int(char.speed), { max: 500 }, field('speed')),
    stat('prof', pb, { signed: true, min: 1, max: 12 }, field('profBonus')),
    stat('perception', N.perception, { max: 50, ...auto(char.passivePerceptionOverride, N.auto.perception) }, field('passivePerceptionOverride')),
    stat('dc', N.dc, { max: 50, ...auto(char.skillDCOverride, N.auto.dc) }, field('skillDCOverride')),
    stat('attack', N.attack, { signed: true, min: -20, max: 30, ...auto(char.spellAttackOverride, N.auto.attack), extra: roll(X.stat.attack, N.attack, 'attack') }, field('spellAttackOverride')),
  ];

  const line = (set, { key, label, attr }) => {
    const st = profState(char, set, key);
    const computed = N.val(attr, st);
    const raw = char[`${set}Override`]?.[key];
    const value = N.over(raw, computed);
    return {
      key, label, attr, state: st, value, text: numMod(value), manual: value !== computed, cycle: () => setChar(c => withProf(c, set, key, nextProf[profState(c, set, key)])),
      edit: e => openPad(e, { title: label, value, signed: true, min: -20, max: 40, auto: computed, isAuto: raw === undefined || raw === '', extra: roll(`${label}${set === 'skill' ? '' : ` (${X.save})`}`, value, set === 'skill' ? 'check' : `save:${attr}`), onSet: x => setChar(c => withOverride(c, set, key, x)) }),
    };
  };
  const saves = T.SAVING_THROWS.map(s => line('savingThrow', s));
  const skills = T.GENERIC_SKILLS.map(s => line('skill', { ...s, label: X.skillName[s.key] || s.label }));

  const abilities = STAT_KEYS.map((k, i) => {
    const score = int(char.stats?.[k]) || 10;
    return { key: k, icon: `stat-${k.toLowerCase()}`, label: T.SAVING_THROWS[i].label, score, mod: numMod(N.mod(k)), save: saves[i], strong: saves[i].state !== 'none',
      edit: e => openPad(e, { title: T.SAVING_THROWS[i].label, value: score, min: 1, max: 30, extra: roll(T.SAVING_THROWS[i].label, N.mod(k), 'check'), onSet: x => setChar(c => ({ ...c, stats: { ...c.stats, [k]: x } })) }) };
  });

  const conds = CONDITIONS.filter(c => char.conditions?.[c.key]).map(c => T.CONDITIONS[c.key]).concat(concentrating ? X.fight.conc : []);
  const ds = { successes: int(char.deathSaves?.successes), failures: int(char.deathSaves?.failures) };
  const xpPad = e => openPad(e, { title: X.xp, mode: 'delta', value: xp.xp, max: 9999999, onSet: n => setChar(c => ({ ...c, xp: n })), extra: { label: xp.canLevelUp ? T.HERO.levelUpTitle(xp.level + 1) : X.pad.levelUp, run: openXp } });
  return {
    name: char.name?.trim() || '—', className, level: totalLevel, classLabel: `${className}, ${X.levelN(totalLevel)}`, race: char.race || '', pb, initiative: N.initiative, spellAttack: N.attack,
    hp: { ...hp, pct: clamp((hp.current / hp.max) * 100, 0, 100), step: d => setHp(d > 0 ? 'heal' : 'damage', Math.abs(d)), edit: e => openPad(e, { title: X.hp, sub: X.pad.now(`${hp.current} / ${hp.max}`), mode: 'hp', value: hp, onHp: (op, n) => setHp(op, n, true) }),
      editTemp: e => openPad(e, { title: X.temp, value: hp.temp, onSet: n => setChar(c => ({ ...c, hp: { ...c.hp, temp: n } })) }) },
    xp: { ...xp, edit: xpPad }, stats, abilities, saves, skills, conditions: conds, exhaustion: int(char.conditions?.exhaustion),
    death: { ...ds, set: (k, i) => setChar(c => ({ ...c, deathSaves: { ...ds, [k]: ds[k] === i ? i - 1 : i } })) },
  };
}
