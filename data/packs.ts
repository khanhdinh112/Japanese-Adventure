import type { Word } from './types';

/**
 * Gói từ vựng theo chủ đề (ngoài 10 chặng của câu chuyện). Mỗi gói mở bằng tổng số sao đã kiếm.
 * Câu ví dụ đơn giản, tự soạn. Romaji dùng nguyên âm kép (ou, aa, uu) cho nhất quán với data/words.ts.
 * `{name}` trong câu ví dụ sẽ được thay bằng tên bé.
 */
export interface WordPack {
  id: string;
  title: string;
  titleJp: string;
  icon: string;
  blurb: string;
  /** Tổng số sao cần có để mở gói */
  unlockStars: number;
  words: Word[];
}

export const PACKS: WordPack[] = [
  {
    id: 'pack-numbers',
    title: 'Đếm số',
    titleJp: 'かずを かぞえよう',
    icon: '🔢',
    blurb: 'Đếm từ 1 đến 10 như bé người Nhật.',
    unlockStars: 3,
    words: [
      { id: 'n-ichi', jp: 'いち', romaji: 'ichi', vi: 'một (1)', icon: '1️⃣', example: { jp: 'りんごが いち。', romaji: 'ringo ga ichi.', vi: 'Một quả táo.' } },
      { id: 'n-ni', jp: 'に', romaji: 'ni', vi: 'hai (2)', icon: '2️⃣', example: { jp: 'ねこが に。', romaji: 'neko ga ni.', vi: 'Hai chú mèo.' } },
      { id: 'n-san', jp: 'さん', romaji: 'san', vi: 'ba (3)', icon: '3️⃣', example: { jp: 'さん、に、いち!', romaji: 'san, ni, ichi!', vi: 'Ba, hai, một!' }, memo: 'Đếm ngược "san, ni, ichi" như khi phóng tên lửa.' },
      { id: 'n-yon', jp: 'よん', romaji: 'yon', vi: 'bốn (4)', icon: '4️⃣', example: { jp: 'ほしが よん。', romaji: 'hoshi ga yon.', vi: 'Bốn ngôi sao.' }, memo: 'Còn đọc là し (shi), nhưng よん dễ nghe hơn.' },
      { id: 'n-go', jp: 'ご', romaji: 'go', vi: 'năm (5)', icon: '5️⃣', example: { jp: 'ゆびが ご ほん。', romaji: 'yubi ga go hon.', vi: 'Năm ngón tay.' } },
      { id: 'n-roku', jp: 'ろく', romaji: 'roku', vi: 'sáu (6)', icon: '6️⃣', example: { jp: 'ろく じに おきます。', romaji: 'roku ji ni okimasu.', vi: 'Sáu giờ thì dậy.' } },
      { id: 'n-nana', jp: 'なな', romaji: 'nana', vi: 'bảy (7)', icon: '7️⃣', example: { jp: 'なな いろの にじ。', romaji: 'nana iro no niji.', vi: 'Cầu vồng bảy màu.' }, memo: 'Còn đọc là しち (shichi).' },
      { id: 'n-hachi', jp: 'はち', romaji: 'hachi', vi: 'tám (8)', icon: '8️⃣', example: { jp: 'たこは あしが はち。', romaji: 'tako wa ashi ga hachi.', vi: 'Bạch tuộc có tám chân.' } },
      { id: 'n-kyuu', jp: 'きゅう', romaji: 'kyuu', vi: 'chín (9)', icon: '9️⃣', example: { jp: 'きゅう まで かぞえた。', romaji: 'kyuu made kazoeta.', vi: 'Mình đếm đến chín rồi.' }, memo: 'Còn đọc là く (ku).' },
      { id: 'n-juu', jp: 'じゅう', romaji: 'juu', vi: 'mười (10)', icon: '🔟', example: { jp: 'じゅう まで いえるよ。', romaji: 'juu made ieru yo.', vi: 'Mình nói được đến mười đó.' } },
    ],
  },
  {
    id: 'pack-colors',
    title: 'Màu sắc',
    titleJp: 'いろ',
    icon: '🎨',
    blurb: 'Tám màu quen thuộc trong tranh vẽ của bé.',
    unlockStars: 8,
    words: [
      { id: 'c-aka', jp: 'あか', romaji: 'aka', vi: 'màu đỏ', icon: '🔴', example: { jp: 'あかい りんご。', romaji: 'akai ringo.', vi: 'Quả táo đỏ.' }, memo: 'Thêm い phía sau để mô tả đồ vật: あかい (đỏ).' },
      { id: 'c-ao', jp: 'あお', romaji: 'ao', vi: 'màu xanh dương', icon: '🔵', example: { jp: 'あおい そら。', romaji: 'aoi sora.', vi: 'Bầu trời xanh.' } },
      { id: 'c-kiiro', jp: 'きいろ', romaji: 'kiiro', vi: 'màu vàng', icon: '🟡', example: { jp: 'きいろい はな。', romaji: 'kiiroi hana.', vi: 'Bông hoa vàng.' } },
      { id: 'c-midori', jp: 'みどり', romaji: 'midori', vi: 'màu xanh lá', icon: '🟢', example: { jp: 'みどりの は。', romaji: 'midori no ha.', vi: 'Chiếc lá xanh.' } },
      { id: 'c-shiro', jp: 'しろ', romaji: 'shiro', vi: 'màu trắng', icon: '⚪', example: { jp: 'しろい くも。', romaji: 'shiroi kumo.', vi: 'Đám mây trắng.' } },
      { id: 'c-kuro', jp: 'くろ', romaji: 'kuro', vi: 'màu đen', icon: '⚫', example: { jp: 'くろい ねこ。', romaji: 'kuroi neko.', vi: 'Chú mèo đen.' } },
      { id: 'c-momoiro', jp: 'ももいろ', romaji: 'momoiro', vi: 'màu hồng', icon: '🌸', example: { jp: 'ももいろの さくら。', romaji: 'momoiro no sakura.', vi: 'Hoa anh đào màu hồng.' }, memo: 'もも là quả đào, いろ là màu: "màu quả đào".' },
      { id: 'c-murasaki', jp: 'むらさき', romaji: 'murasaki', vi: 'màu tím', icon: '🟣', example: { jp: 'むらさきの ぶどう。', romaji: 'murasaki no budou.', vi: 'Chùm nho tím.' } },
    ],
  },
  {
    id: 'pack-animals',
    title: 'Con vật',
    titleJp: 'どうぶつ',
    icon: '🐾',
    blurb: 'Những người bạn bốn chân (và hai chân) ở làng Saga.',
    unlockStars: 14,
    words: [
      { id: 'a-inu', jp: 'いぬ', romaji: 'inu', vi: 'con chó', icon: '🐶', example: { jp: 'いぬが はしる。', romaji: 'inu ga hashiru.', vi: 'Chú chó chạy.' } },
      { id: 'a-tori', jp: 'とり', romaji: 'tori', vi: 'con chim', icon: '🐦', example: { jp: 'とりが うたう。', romaji: 'tori ga utau.', vi: 'Chú chim hót.' } },
      { id: 'a-usagi', jp: 'うさぎ', romaji: 'usagi', vi: 'con thỏ', icon: '🐰', example: { jp: 'うさぎは みみが ながい。', romaji: 'usagi wa mimi ga nagai.', vi: 'Thỏ có đôi tai dài.' } },
      { id: 'a-saru', jp: 'さる', romaji: 'saru', vi: 'con khỉ', icon: '🐵', example: { jp: 'さるが きに のぼる。', romaji: 'saru ga ki ni noboru.', vi: 'Chú khỉ leo cây.' } },
      { id: 'a-kuma', jp: 'くま', romaji: 'kuma', vi: 'con gấu', icon: '🐻', example: { jp: 'くまは はちみつが すき。', romaji: 'kuma wa hachimitsu ga suki.', vi: 'Gấu thích mật ong.' } },
      { id: 'a-zou', jp: 'ぞう', romaji: 'zou', vi: 'con voi', icon: '🐘', example: { jp: 'ぞうは おおきい。', romaji: 'zou wa ookii.', vi: 'Con voi to lớn.' } },
      { id: 'a-uma', jp: 'うま', romaji: 'uma', vi: 'con ngựa', icon: '🐴', example: { jp: 'うまが はやい。', romaji: 'uma ga hayai.', vi: 'Con ngựa chạy nhanh.' } },
      { id: 'a-kaeru', jp: 'かえる', romaji: 'kaeru', vi: 'con ếch', icon: '🐸', example: { jp: 'あめの ひ、かえるが なく。', romaji: 'ame no hi, kaeru ga naku.', vi: 'Ngày mưa, ếch kêu.' }, memo: 'かえる còn nghĩa là "trở về" nên người Nhật coi ếch là may mắn khi đi xa.' },
    ],
  },
  {
    id: 'pack-family',
    title: 'Gia đình',
    titleJp: 'かぞく',
    icon: '👨‍👩‍👧‍👦',
    blurb: 'Gọi tên những người thân yêu trong nhà.',
    unlockStars: 20,
    words: [
      { id: 'f-okaasan', jp: 'おかあさん', romaji: 'okaasan', vi: 'mẹ', icon: '👩', example: { jp: 'おかあさん、ありがとう。', romaji: 'okaasan, arigatou.', vi: 'Cảm ơn mẹ.' }, memo: 'Kéo dài "aa" nhé. Nói về mẹ của mình với người ngoài thì dùng はは (haha).' },
      { id: 'f-otousan', jp: 'おとうさん', romaji: 'otousan', vi: 'bố', icon: '👨', example: { jp: 'おとうさんは げんき。', romaji: 'otousan wa genki.', vi: 'Bố khỏe.' } },
      { id: 'f-oniisan', jp: 'おにいさん', romaji: 'oniisan', vi: 'anh trai', icon: '👦', example: { jp: 'おにいさんと あそぶ。', romaji: 'oniisan to asobu.', vi: 'Chơi cùng anh trai.' } },
      { id: 'f-oneesan', jp: 'おねえさん', romaji: 'oneesan', vi: 'chị gái', icon: '👧', example: { jp: 'おねえさんは やさしい。', romaji: 'oneesan wa yasashii.', vi: 'Chị gái hiền.' } },
      { id: 'f-otouto', jp: 'おとうと', romaji: 'otouto', vi: 'em trai', icon: '🧒', example: { jp: 'おとうとは ちいさい。', romaji: 'otouto wa chiisai.', vi: 'Em trai còn nhỏ.' } },
      { id: 'f-imouto', jp: 'いもうと', romaji: 'imouto', vi: 'em gái', icon: '👶', example: { jp: 'いもうとと うたう。', romaji: 'imouto to utau.', vi: 'Hát cùng em gái.' } },
      { id: 'f-ojiichan', jp: 'おじいちゃん', romaji: 'ojiichan', vi: 'ông', icon: '👴', example: { jp: 'おじいちゃんの にわ。', romaji: 'ojiichan no niwa.', vi: 'Khu vườn của ông.' }, memo: 'Ghép đôi với おばあちゃん (bà) bé đã học ở chặng 1.' },
      { id: 'f-tomodachi', jp: 'ともだち', romaji: 'tomodachi', vi: 'bạn bè', icon: '🤝', example: { jp: 'ともだちと いっしょ。', romaji: 'tomodachi to issho.', vi: 'Cùng với bạn bè.' } },
    ],
  },
  {
    id: 'pack-food',
    title: 'Đồ ăn thức uống',
    titleJp: 'たべもの・のみもの',
    icon: '🍙',
    blurb: 'Bữa ăn vui hơn khi biết gọi tên món.',
    unlockStars: 26,
    words: [
      { id: 'd-tamago', jp: 'たまご', romaji: 'tamago', vi: 'quả trứng', icon: '🥚', example: { jp: 'たまごを たべます。', romaji: 'tamago o tabemasu.', vi: 'Ăn trứng.' } },
      { id: 'd-pan', jp: 'パン', romaji: 'pan', vi: 'bánh mì', icon: '🍞', example: { jp: 'あさ、パンを たべます。', romaji: 'asa, pan o tabemasu.', vi: 'Buổi sáng ăn bánh mì.' }, memo: 'Viết bằng chữ Katakana vì là từ mượn.' },
      { id: 'd-onigiri', jp: 'おにぎり', romaji: 'onigiri', vi: 'cơm nắm', icon: '🍙', example: { jp: 'おにぎりが おいしい。', romaji: 'onigiri ga oishii.', vi: 'Cơm nắm ngon.' } },
      { id: 'd-ringo', jp: 'りんご', romaji: 'ringo', vi: 'quả táo', icon: '🍎', example: { jp: 'りんごを ひとつ ください。', romaji: 'ringo o hitotsu kudasai.', vi: 'Cho mình một quả táo.' } },
      { id: 'd-mikan', jp: 'みかん', romaji: 'mikan', vi: 'quả quýt', icon: '🍊', example: { jp: 'みかんは あまい。', romaji: 'mikan wa amai.', vi: 'Quýt ngọt.' } },
      { id: 'd-mizu', jp: 'みず', romaji: 'mizu', vi: 'nước', icon: '💧', example: { jp: 'みずを のみます。', romaji: 'mizu o nomimasu.', vi: 'Uống nước.' } },
      { id: 'd-gyuunyuu', jp: 'ぎゅうにゅう', romaji: 'gyuunyuu', vi: 'sữa bò', icon: '🥛', example: { jp: 'ぎゅうにゅうを のみます。', romaji: 'gyuunyuu o nomimasu.', vi: 'Uống sữa.' } },
      { id: 'd-okashi', jp: 'おかし', romaji: 'okashi', vi: 'bánh kẹo', icon: '🍡', example: { jp: 'おかしが すき。', romaji: 'okashi ga suki.', vi: 'Mình thích bánh kẹo.' } },
    ],
  },
];

export const PACK_BY_ID: Record<string, WordPack> = Object.fromEntries(PACKS.map((p) => [p.id, p]));

/** Mọi từ thuộc gói (để nạp vào từ điển chung). */
export const PACK_WORDS: Word[] = PACKS.flatMap((p) => p.words);

const OWNER: Record<string, string> = {};
for (const p of PACKS) for (const w of p.words) OWNER[w.id] = p.id;
export function packOfWord(wordId: string): string | undefined {
  return OWNER[wordId];
}
