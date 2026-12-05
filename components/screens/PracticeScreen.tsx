'use client';

import { useEffect, useMemo, useState } from 'react';
import type { Word } from '../../data/types';
import { learnedWordIds } from '../../lib/selectors';
import { playSfx } from '../../lib/sfx';
import { useGame } from '../GameProvider';
import { PracticeShell } from '../practice/PracticeShell';
import { optionsFor, pickPracticeWords } from '../practice/practiceUtils';
import { SpeakButton } from '../ui/SpeakButton';
import { useSpeech } from '../ui/useSpeech';
import { WORDS } from '../../data/words';

type Mode = 'cards' | 'match' | 'listen' | 'speak';

const MODES: { id: Mode; icon: string; title: string; desc: string }[] = [
  { id: 'cards', icon: '🃏', title: 'Thẻ ghi nhớ', desc: 'Lật thẻ, tự nói “mình nhớ” hay “chưa nhớ”.' },
  { id: 'match', icon: '🖼️', title: 'Nối từ với hình', desc: 'Nhìn chữ Nhật, chọn hình đúng.' },
  { id: 'listen', icon: '👂', title: 'Nghe và chọn nghĩa', desc: 'Nghe từ rồi chọn nghĩa tiếng Việt.' },
  { id: 'speak', icon: '🎤', title: 'Đọc theo mẫu', desc: 'Nghe mẫu, đọc to thành tiếng cùng Osano.' },
];

const ROUND = 8;

/** Màn Luyện tập: ôn các từ đã gặp bằng mini-game và luyện đọc to theo mẫu. */
export function PracticeScreen() {
  const { state, go } = useGame();
  const [mode, setMode] = useState<Mode | null>(null);
  const [runKey, setRunKey] = useState(0);
  const ids = useMemo(() => learnedWordIds(state), [state]);
  const enough = ids.length >= 4;

  const back = () => (mode ? setMode(null) : go({ name: 'world' }, { kind: 'wash' }));

  return (
    <PracticeShell
      title="Luyện tập"
      titleJp="れんしゅう"
      backLabel={mode ? 'Chọn trò' : 'Bản đồ'}
      onBack={back}
      className="practice-play"
    >
      {!mode && (
        <div className="pr-menu paper">
          <h2>Hôm nay mình chơi gì nào?</h2>
          <p className="muted pr-sub">
            Đã gặp <b>{ids.length}</b> từ. Những từ còn hay nhầm sẽ được ưu tiên xuất hiện.
          </p>
          {!enough && (
            <div className="pr-empty">
              <span aria-hidden>🌱</span> Học thêm vài từ ở chặng đầu (hoặc mở một <b>Gói từ mới</b>) để có đủ 4 từ ôn tập nhé!
              <div className="pr-empty-actions">
                <button type="button" className="btn btn-primary" onClick={() => go({ name: 'packs' }, { kind: 'fade' })}>
                  🎒 Mở gói từ mới
                </button>
              </div>
            </div>
          )}
          <div className="pr-modes">
            {MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                className="pr-mode"
                disabled={!enough}
                onClick={() => {
                  playSfx('tap');
                  setRunKey((k) => k + 1);
                  setMode(m.id);
                }}
              >
                <span className="pm-ic" aria-hidden>
                  {m.icon}
                </span>
                <span className="pm-tx">
                  <b>{m.title}</b>
                  <small>{m.desc}</small>
                </span>
              </button>
            ))}
          </div>
          <button type="button" className="btn btn-ghost" onClick={() => go({ name: 'packs' }, { kind: 'fade' })}>
            🎒 Gói từ vựng mới
          </button>
        </div>
      )}
      {mode === 'cards' && <CardsRun key={runKey} ids={ids} onExit={() => setMode(null)} />}
      {(mode === 'match' || mode === 'listen') && <QuizRun key={runKey} kind={mode} ids={ids} onExit={() => setMode(null)} />}
      {mode === 'speak' && <SpeakRun key={runKey} ids={ids} onExit={() => setMode(null)} />}
    </PracticeShell>
  );
}

/* ---------------------------------------------------------------- */

function Summary({
  icon,
  title,
  text,
  onAgain,
  onExit,
  extra,
}: {
  icon: string;
  title: string;
  text: string;
  onAgain: () => void;
  onExit: () => void;
  extra?: React.ReactNode;
}) {
  return (
    <div className="stepdone paper pr-done">
      <div className="sd-ic" aria-hidden>
        {icon}
      </div>
      <h2>{title}</h2>
      <p>{text}</p>
      {extra}
      <div className="pr-done-actions">
        <button type="button" className="btn btn-primary btn-lg" onClick={onAgain}>
          Chơi lại 🔁
        </button>
        <button type="button" className="btn btn-ghost btn-lg" onClick={onExit}>
          Chọn trò khác
        </button>
      </div>
    </div>
  );
}

/* ---- Thẻ ghi nhớ ---- */
function CardsRun({ ids, onExit }: { ids: string[]; onExit: () => void }) {
  const { state, recordPractice } = useGame();
  const [deck, setDeck] = useState<Word[]>(() => pickPracticeWords(state, ids, ROUND));
  const [i, setI] = useState(0);
  const [flip, setFlip] = useState(false);
  const [results, setResults] = useState<{ id: string; correct: boolean }[]>([]);
  const [done, setDone] = useState(false);
  const w = deck[i];

  const rate = (ok: boolean) => {
    playSfx(ok ? 'good' : 'pop');
    const next = [...results, { id: w.id, correct: ok }];
    setResults(next);
    setFlip(false);
    if (i + 1 >= deck.length) {
      recordPractice(next, true);
      playSfx('star');
      setDone(true);
    } else {
      setI(i + 1);
    }
  };

  if (done) {
    const ok = results.filter((r) => r.correct).length;
    return (
      <Summary
        icon="🃏"
        title="Lật hết các thẻ rồi!"
        text={`Bé nhớ ${ok}/${results.length} từ. Những từ “chưa nhớ” sẽ xuất hiện nhiều hơn lần sau.`}
        onAgain={() => {
          setDeck(pickPracticeWords(state, ids, ROUND));
          setI(0);
          setResults([]);
          setDone(false);
        }}
        onExit={onExit}
      />
    );
  }

  return (
    <div className="pr-play">
      <div className="quiz-head">
        <span className="pill">
          Thẻ {i + 1}/{deck.length}
        </span>
        <span className="muted">Nhìn chữ, nhớ nghĩa rồi lật thẻ để kiểm tra</span>
      </div>
      <button type="button" className={`pr-flash${flip ? ' flip' : ''}`} onClick={() => setFlip((f) => !f)} aria-label="Lật thẻ">
        {!flip ? (
          <>
            <span lang="ja" className="pf-jp">
              {w.jp}
            </span>
            {state.settings.romaji && <span className="pf-ro">{w.romaji}</span>}
            <span className="pf-hint">Chạm để lật thẻ</span>
          </>
        ) : (
          <>
            <span className="pf-ic" aria-hidden>
              {w.icon}
            </span>
            <span className="pf-vi">{w.vi}</span>
            <span lang="ja" className="pf-ex">
              {w.example.jp.replace('{name}', 'bé')}
            </span>
          </>
        )}
      </button>
      <div className="pr-row">
        <SpeakButton text={w.jp} size="lg" label="Nghe" />
      </div>
      {flip ? (
        <div className="pr-row">
          <button type="button" className="btn btn-lg pr-no" onClick={() => rate(false)}>
            🍃 Chưa nhớ
          </button>
          <button type="button" className="btn btn-primary btn-lg" onClick={() => rate(true)}>
            🌸 Mình nhớ rồi
          </button>
        </div>
      ) : (
        <div className="pr-row">
          <button type="button" className="btn btn-primary btn-lg" onClick={() => setFlip(true)}>
            Lật thẻ
          </button>
        </div>
      )}
    </div>
  );
}

/* ---- Nối từ–hình & Nghe chọn nghĩa ---- */
function QuizRun({ kind, ids, onExit }: { kind: 'match' | 'listen'; ids: string[]; onExit: () => void }) {
  const { state, recordPractice } = useGame();
  const { canSpeak, play } = useSpeech();
  const pool = useMemo(() => ids.map((id) => WORDS[id]).filter(Boolean), [ids]);
  const build = () => pickPracticeWords(state, ids, ROUND).map((word) => ({ word, options: optionsFor(word, pool, 4) }));
  const [qs, setQs] = useState(build);
  const [qi, setQi] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [results, setResults] = useState<{ id: string; correct: boolean }[]>([]);
  const [done, setDone] = useState(false);
  const q = qs[qi];
  // Nghe chọn nghĩa: nếu máy không có giọng Nhật, hiện chữ Nhật thay vì để bé không có gì để làm.
  const textMode = kind === 'match' || !canSpeak;

  useEffect(() => {
    if (kind === 'listen' && canSpeak && q && !done) {
      const t = window.setTimeout(() => play(q.word.jp, 0.8), 250);
      return () => window.clearTimeout(t);
    }
  }, [kind, canSpeak, q, done, play]);

  const choose = (id: string) => {
    if (picked) return;
    const ok = id === q.word.id;
    playSfx(ok ? 'good' : 'bad');
    setPicked(id);
    setResults((r) => [...r, { id: q.word.id, correct: ok }]);
  };

  const next = () => {
    if (qi + 1 >= qs.length) {
      recordPractice(results, true);
      playSfx('star');
      setDone(true);
    } else {
      setQi(qi + 1);
      setPicked(null);
    }
  };

  if (done) {
    const ok = results.filter((r) => r.correct).length;
    return (
      <Summary
        icon={ok === results.length ? '🌟' : '🌸'}
        title={ok === results.length ? 'Tuyệt vời, đúng hết!' : 'Hoàn thành lượt chơi!'}
        text={`Bé trả lời đúng ${ok}/${results.length} câu.${ok < results.length ? ' Những từ nhầm sẽ quay lại sớm để mình ôn tiếp.' : ''}`}
        onAgain={() => {
          setQs(build());
          setQi(0);
          setPicked(null);
          setResults([]);
          setDone(false);
        }}
        onExit={onExit}
      />
    );
  }

  return (
    <div className="pr-play pr-quiz paper">
      <div className="quiz-head">
        <span className="pill">
          Câu {qi + 1}/{qs.length}
        </span>
        <span className="muted">{kind === 'match' ? 'Chọn hình đúng với từ' : 'Nghe và chọn nghĩa đúng'}</span>
      </div>
      <div className="quiz-word">
        {textMode ? (
          <span lang="ja" className="qw-jp">
            {q.word.jp}
          </span>
        ) : (
          <span className="qw-jp" aria-hidden>
            🔊
          </span>
        )}
        <SpeakButton text={q.word.jp} size="lg" label="Nghe" />
      </div>
      {kind === 'match' && state.settings.romaji && <div className="pr-ro">{q.word.romaji}</div>}
      <div className={`quiz-opts pr-opts${kind === 'listen' ? ' quiz-opts-text' : ''}`}>
        {q.options.map((o) => {
          const cls = picked ? (o.id === q.word.id ? ' right' : o.id === picked ? ' wrong' : ' faded') : '';
          return (
            <button key={o.id} type="button" className={`quiz-opt${cls}`} disabled={!!picked} onClick={() => choose(o.id)}>
              {kind === 'match' ? (
                <span className="qo-ic" aria-hidden>
                  {o.icon}
                </span>
              ) : (
                <>
                  <span className="qo-ic qo-small" aria-hidden>
                    {o.icon}
                  </span>
                  <span>{o.vi}</span>
                </>
              )}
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
            {qi + 1 >= qs.length ? 'Xong ✨' : 'Câu tiếp ▶'}
          </button>
        </div>
      )}
    </div>
  );
}

/* ---- Đọc theo mẫu ---- */
function SpeakRun({ ids, onExit }: { ids: string[]; onExit: () => void }) {
  const { state, recordSpoken } = useGame();
  const { canSpeak, play } = useSpeech();
  const [list, setList] = useState<Word[]>(() => pickPracticeWords(state, ids, 6));
  const [i, setI] = useState(0);
  const [said, setSaid] = useState(false);
  const [done, setDone] = useState(false);
  const w = list[i];

  const confirm = () => {
    playSfx('star');
    recordSpoken(w.id);
    setSaid(true);
  };
  const next = () => {
    if (i + 1 >= list.length) {
      playSfx('star');
      setDone(true);
    } else {
      setI(i + 1);
      setSaid(false);
    }
  };

  if (done) {
    return (
      <Summary
        icon="🎤"
        title="Giọng đọc dễ thương quá!"
        text={`Bé vừa đọc to ${list.length} từ. Càng đọc nhiều lần, từ càng dễ nhớ.`}
        onAgain={() => {
          setList(pickPracticeWords(state, ids, 6));
          setI(0);
          setSaid(false);
          setDone(false);
        }}
        onExit={onExit}
      />
    );
  }

  return (
    <div className="pr-play pr-speak paper">
      <div className="quiz-head">
        <span className="pill">
          Từ {i + 1}/{list.length}
        </span>
        <span className="muted">Nghe một lần, rồi đọc to theo nhé</span>
      </div>
      <div className="ps-pic" aria-hidden>
        {w.icon}
      </div>
      <div lang="ja" className="ps-jp">
        {w.jp}
      </div>
      {state.settings.romaji && <div className="ps-ro">{w.romaji}</div>}
      <div className="ps-vi">{w.vi}</div>
      <div className="pr-row">
        <SpeakButton text={w.jp} size="lg" label="Nghe mẫu" />
        <SpeakButton text={w.jp} size="lg" label="Chậm" slow />
      </div>
      {!canSpeak && <p className="muted pr-note">Máy này chưa có giọng đọc tiếng Nhật — hãy đọc theo chữ romaji ở trên nhé!</p>}
      <div className="ps-line" lang="ja">
        <span>{w.example.jp.replace('{name}', state.profile?.name ?? 'きみ')}</span>
        <button
          type="button"
          className="speak speak-sm"
          aria-label="Nghe câu mẫu"
          onClick={() => canSpeak && play(w.example.jp.replace('{name}', state.profile?.name ?? ''), 0.8)}
        >
          🔊
        </button>
      </div>
      {!said ? (
        <button type="button" className="btn btn-primary btn-lg" onClick={confirm}>
          🎤 Mình đã đọc!
        </button>
      ) : (
        <div className="pr-fb ok" role="status">
          <span>🌸 Giỏi quá! Lần nữa cho thật chắc nhé?</span>
          <button type="button" className="btn" onClick={() => setSaid(false)}>
            Đọc lại
          </button>
          <button type="button" className="btn btn-primary" onClick={next}>
            {i + 1 >= list.length ? 'Xong ✨' : 'Từ tiếp ▶'}
          </button>
        </div>
      )}
    </div>
  );
}
