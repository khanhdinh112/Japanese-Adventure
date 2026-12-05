import type { Word } from '../../data/types';
import { WORDS } from '../../data/words';
import type { GameState } from '../../lib/gameState';

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Từ bé đã gặp, ưu tiên từ hay sai / mức thuộc thấp, rồi xáo trộn nhẹ để mỗi lượt khác nhau. */
export function pickPracticeWords(state: GameState, ids: string[], count: number): Word[] {
  const scored = ids
    .filter((id) => WORDS[id])
    .map((id) => {
      const p = state.words[id];
      const weak = (p?.wrong ?? 0) - (p?.correct ?? 0) + (3 - (p?.level ?? 0));
      return { w: WORDS[id], score: weak + Math.random() * 2.5 };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map((x) => x.w);
  return shuffle(scored);
}

/** Tạo `n` đáp án gồm từ đúng và các từ gây nhiễu khác nghĩa, đã xáo trộn. */
export function optionsFor(word: Word, pool: Word[], n = 4): Word[] {
  const others = shuffle(pool.filter((w) => w.id !== word.id && w.vi !== word.vi && w.icon !== word.icon));
  return shuffle([word, ...others.slice(0, n - 1)]);
}
