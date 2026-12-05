'use client';

import { PACKS } from '../../data/packs';
import { packUnlocked, totalStars } from '../../lib/selectors';
import { playSfx } from '../../lib/sfx';
import { useGame } from '../GameProvider';
import { PracticeShell } from '../practice/PracticeShell';

/** Danh sách gói từ vựng theo chủ đề; mở dần bằng tổng số sao đã kiếm. */
export function PacksScreen() {
  const { state, go } = useGame();
  const stars = totalStars(state);
  return (
    <PracticeShell title="Gói từ vựng mới" titleJp="あたらしい ことば" backLabel="Bản đồ" onBack={() => go({ name: 'world' }, { kind: 'wash' })} scene="garden">
      <div className="packs paper">
        <div className="pk-head">
          <h2>Chọn một gói từ để khám phá</h2>
          <p className="muted">
            Bé đang có <b>⭐ {stars}</b> sao đã kiếm. Chơi thêm các chặng ở làng Saga để mở thêm gói nhé!
          </p>
        </div>
        <div className="pk-grid">
          {PACKS.map((p) => {
            const open = packUnlocked(state, p.unlockStars);
            const prog = state.packs[p.id];
            return (
              <button
                key={p.id}
                type="button"
                className={`pk-card${open ? '' : ' locked'}${prog?.done ? ' done' : ''}`}
                disabled={!open}
                onClick={() => {
                  playSfx('tap');
                  go({ name: 'pack', packId: p.id }, { kind: 'fade' });
                }}
              >
                <span className="pk-ic" aria-hidden>
                  {open ? p.icon : '🔒'}
                </span>
                <span className="pk-tx">
                  <b>{p.title}</b>
                  <small lang="ja">{p.titleJp}</small>
                  <span className="pk-blurb">{open ? p.blurb : `Cần ${p.unlockStars} sao để mở (còn ${p.unlockStars - stars})`}</span>
                </span>
                <span className="pk-meta">
                  <span className="pill">{p.words.length} từ</span>
                  {prog?.done && (
                    <span className="pill pk-done">
                      ✓ {prog.best}/{p.words.length}
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </PracticeShell>
  );
}
