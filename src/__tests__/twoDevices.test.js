/* Dwa urządzenia i jedna chmura: losowe zmiany, przerwy w internecie i synchronizacje.
   Żadna treść nie może zniknąć po cichu: jest w chmurze, na urządzeniu albo w kopii. */
import { describe, expect, it, vi } from 'vitest';

const net = vi.hoisted(() => ({ docs: new Map(), online: true, copies: [] }));
vi.mock('../firebase/index.js', () => ({ db: {} }));
vi.mock('firebase/firestore', () => ({
  doc: (...a) => a.at(-1), collection: () => 0, serverTimestamp: () => 0,
  setDoc: async (key, d) => { if (!net.online) throw new Error('siec'); net.docs.set(key, JSON.parse(JSON.stringify(d))); },
  getDocFromServer: async key => { if (!net.online) throw Object.assign(new Error('siec'), { code: 'unavailable' }); return { data: () => net.docs.get(key) }; },
  getDocsFromServer: async () => { if (!net.online) throw Object.assign(new Error('siec'), { code: 'unavailable' }); return { forEach: f => [...net.docs].forEach(([id, d]) => f({ id, data: () => d })) }; },
}));
vi.mock('../utils/backups.js', () => ({ saveLosing: async (cloud, keys) => { keys.forEach(k => net.copies.push(JSON.stringify(cloud.get(k).value))); } }));

const { saveChecked, syncNow } = await import('../firebase/firestore.js');
const { save, load } = await import('../utils/storage.js');

describe('dwa urządzenia', () => {
  it('nic nie ginie po cichu w 60 losowych przebiegach', async () => {
    for (let seed = 1; seed <= 60; seed++) {
      let x = seed * 7919; const rnd = n => { x = (x * 1103515245 + 12345) & 0x7fffffff; return (x >> 8) % n; };
      net.docs.clear(); net.copies = []; net.online = true; localStorage.clear();
      save('hj_profiles', [{ id: 'a' }]); save('hj_npcs_a', ['start']); await syncNow('u');
      const disks = [0, 1].map(() => ({ ...localStorage }));
      const keys = ['hj_npcs_a', 'hj_sessions_a'], notes = [];
      const use = i => { localStorage.clear(); Object.entries(disks[i]).forEach(([k, v]) => localStorage.setItem(k, v)); };
      for (let step = 0; step < 40; step++) {
        const i = rnd(2), what = rnd(6); use(i); net.online = rnd(4) > 0;
        if (what < 4) { const k = keys[rnd(2)], note = `${i}/${step}`; save(k, [...load(k, []), note]); notes.push(note); if (rnd(2)) await saveChecked('u', k, load(k)).catch(() => {}); }
        else await syncNow('u');
        disks[i] = { ...localStorage };
      }
      net.online = true;
      for (const i of [0, 1, 0]) { use(i); await syncNow('u'); disks[i] = { ...localStorage }; }
      expect(keys.map(k => disks[0][k])).toEqual(keys.map(k => disks[1][k]));
      const all = JSON.stringify([...net.docs.values()].map(d => d.value)) + net.copies.join();
      expect(notes.filter(n => !all.includes(`"${n}"`)), `przebieg ${seed}`).toEqual([]);
    }
  });
});
