'use client';

import { useEffect, useMemo, useState } from 'react';
import { PACK_BY_ID } from '../../data/packs';
import type { Word } from '../../data/types';
import { packUnlocked, wordLevel } from '../../lib/selectors';
import { playSfx } from '../../lib/sfx';
import { useGame } from '../GameProvider';
import { LevelBadge, WordCard } from '../LearningCard';
import { PracticeShell } from '../practice/PracticeShell';
import { optionsFor, shuffle } from '../practice/practiceUtils';
import { SpeakButton } from '../ui/SpeakButton';

/** Học một gói từ: xem từng thẻ, làm bài kiểm tra nhanh, nhận XP và huy hiệu. */
export function PackScreen({ packId }: { packId: string }) {
  const { state, go, seeWords, finishPack } = useGame();
  const pack = PACK_BY_ID[packId];
  const words = pack?.words ?? [];
  const [phase, setPhase] = useState<'learn' | 'quiz' | 'done'>('learn');
  const [i, setI] = useState(0);
  const [seen, setSeen] = useState<Set<string>>(() => new Set(words[0] ? [words[0].id] : []));
  const questions = useMemo(() => shuffle(words).map((word) => ({ word, options: optionsFor(word, words, 3) })), [words]);
  const [qi, setQi] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const firstId = words[0]?.id;
  useEffect(() => {
    if (firstId) seeWords([firstId]);
  }, [firstId, seeWords]);

  const back = () => go({ name: 'packs' }, { kind: 'fade' });

  if (!pack || !packUnlocked(state, pack.unlockStars)) {
    return (
      <PracticeShell title="Gói từ vựng" titleJp="ことば" backLabel="Các gói" onBack={back} scene="garden">
        <div className="stepdone paper">
          <div className="sd-ic" aria-hidden>
            🔒
          </div>
          <h2>Gói này chưa mở</h2>
          <p>Chơi thêm các chặng để kiếm đủ sao nhé!</p>
          <button type="button" className="btn btn-primary btn-lg" onClick={back}>
            Về danh sách gói
          </button>
        </div>
      </PracticeShell>
    );
  }

  const word: Word = words[i];
  const q = questions[qi];
  const allSeen = seen.size >= words.length;

  const goTo = (k: number) => {
    setI(k);
    seeWords([words[k].id]);
    setSeen((s) => new Set(s).add(words[k].id));
  };

  const choose = (id: string) => {
    if (picked) return;
    const ok = id === q.word.id;
    playSfx(ok ? 'good' : 'bad');
    if (ok) setScore((s) => s + 1);
    setPicked(id);
  };

  const next = () => {
    if (qi + 1 >= questions.length) {
      finishPack(pack.id, words.map((w) => w.id), score, questions.length);
      playSfx('star');
      setPhase('done');
    } else {
      setQi(qi + 1);
      setPicked(null);
    }
  };

  return (
    <PracticeShell title={pack.title} titleJp={pack.titleJp} backLabel="Các gói" onBack={back} scene="garden" className="pack-screen">
      {phase === 'learn' && (
        <div className="vocab pack-learn">
          <div className="vocab-card-wrap">
            <WordCard word={word} level={wordLevel(state, word.id)} />
            <div className="vocab-nav">
              <button type="button" className="btn btn-ghost" disabled={i === 0} onClick={() => goTo(i - 1)}>
                ◀ Từ trước
              </button>
              <span className="muted">
                {i + 1}/{words.length}
              </span>
              {i + 1 < words.length ? (
                <button type="button" className="btn btn-primary" onClick={() => goTo(i + 1)}>
                  Từ tiếp ▶
                </button>
              ) : (
                <button type="button" className="btn btn-primary btn-lg" disabled={!allSeen} onClick={() => setPhase('quiz')}>
                  Thử tài nhớ ✨
                </button>
              )}
            </div>
          </div>
          <aside className="vocab-list paper">
            <h3>
              {pack.icon} {pack.title}
            </h3>
            <ul>
              {words.map((w, k) => (
                <li key={w.id}>
                  <button type="button" className={`vl-item${k === i ? ' on' : ''}${seen.has(w.id) ? ' seen' : ''}`} onClick={() => goTo(k)}>
                    <span className="vl-ic" aria-hidden>
                      {w.icon}
                    </span>
                    <span className="vl-jp" lang="ja">
                      {w.jp}
                    </span>
                    <span className="vl-vi">{w.vi}</span>
                  </button>
                </li>
              ))}
            </ul>
            {!allSeen && <p className="muted">Xem hết các thẻ để mở phần thử tài nhớ.</p>}
            {allSeen && i + 1 < words.length && (
              <button type="button" className="btn btn-ghost btn-block" onClick={() => setPhase('quiz')}>
                Mình nhớ rồi — thử luôn ✨
              </button>
            )}
          </aside>
        </div>
      )}

      {phase === 'quiz' && (
        <div className="quiz paper pack-quiz">
          <div className="quiz-head">
            <span className="pill">
              Câu {qi + 1}/{questions.length}
            </span>
            <span className="muted">Chọn nghĩa đúng của từ</span>
          </div>
          <div className="quiz-word">
            <span lang="ja" className="qw-jp">
              {q.word.jp}
            </span>
            <SpeakButton text={q.word.jp} size="lg" label="Nghe" />
          </div>
          <div className="quiz-opts">
            {q.options.map((o) => {
              const cls = picked ? (o.id === q.word.id ? ' right' : o.id === picked ? ' wrong' : ' faded') : '';
              return (
                <button key={o.id} type="button" className={`quiz-opt${cls}`} disabled={!!picked} onClick={() => choose(o.id)}>
                  <span className="qo-ic" aria-hidden>
                    {o.icon}
                  </span>
                  <span>{o.vi}</span>
                </button>
              );
            })}
          </div>
          {picked && (
            <div className={`pr-fb ${picked === q.word.id ? 'ok' : 'no'}`} role="status">
              <span>
                {picked === q.word.id ? '🌸 Đúng rồi!' : '🍃 Gần đúng rồi!'} <b lang="ja">{q.word.jp}</b> nghĩa là “{q.word.vi}”.
              </span>
              <button type="button" className="btn btn-primary" onClick={next}>
                {qi + 1 >= questions.length ? 'Xong ✨' : 'Câu tiếp ▶'}
              </button>
            </div>
          )}
        </div>
      )}

      {phase === 'done' && (
        <div className="stepdone paper">
          <div className="sd-ic" aria-hidden>
            {pack.icon}
          </div>
          <h2>Xong gói “{pack.title}”!</h2>
          <p>
            Bé nhớ đúng {score}/{questions.length} từ. Những từ này đã vào bộ sưu tập — vào <b>Luyện tập</b> để ôn cùng các từ khác nhé.
          </p>
          <div className="sd-words">
            {words.map((w) => (
              <span key={w.id} className="sd-word">
                <span aria-hidden>{w.icon}</span>
                <b lang="ja">{w.jp}</b>
                <LevelBadge level={wordLevel(state, w.id)} />
              </span>
            ))}
          </div>
          <div className="pr-done-actions">
            <button type="button" className="btn btn-primary btn-lg" onClick={() => go({ name: 'practice' }, { kind: 'fade' })}>
              Sang Luyện tập ▶
            </button>
            <button type="button" className="btn btn-ghost btn-lg" onClick={back}>
              Các gói khác
            </button>
          </div>
        </div>
      )}
    </PracticeShell>
  );
}
