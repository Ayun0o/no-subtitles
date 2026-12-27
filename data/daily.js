// One line a day for the home screen. k = the piece worth keeping.
window.DAILY = [
  { id: 'd01', v: 'f1', img: 's_june', en: "I'm running on coffee and good intentions.", ja: 'コーヒーと、やる気だけで動いてる。', k: 'run on…', kja: '〜で動く、〜でなんとか持ちこたえる', note: '寝不足の日や、忙しい日の一言に。I ran on three hours of sleep. なら「3時間睡眠で乗り切った」。' },
  { id: 'd02', v: 'm1', img: 's_roof', en: "Let's play it by ear.", ja: 'その場の流れで決めよう。', k: 'play it by ear', kja: '前もって決めず、成り行きで決める', note: '楽譜なしで耳で弾く、というのが元の意味。予定がまだ決まらないときに。' },
  { id: 'd03', v: 'f2', img: 's_room', en: 'I could get used to this.', ja: 'こういうの、悪くないね。', k: 'get used to', kja: '〜に慣れる', note: '気持ちのいい場所や、ぜいたくな時間に。「癖になりそう」という、ひかえめな感激。' },
  { id: 'd04', v: 'f1', img: 's_stoop', en: "No offense, but I've heard better excuses.", ja: '悪いけど、もっとましな言い訳を聞いたことがある。', k: 'No offense, but…', kja: '悪気はないんだけど…', note: 'このあとには、たいてい少し失礼なことが続きます。言われたら、身がまえてください。' },
  { id: 'd05', v: 'f3', img: 'x_party', en: "I'm not ignoring you. I'm just out of battery. Socially.", ja: '無視してるんじゃなくて、充電切れなの。人づきあいの。', k: 'out of…', kja: '〜が切れた、〜がなくなった', note: 'out of milk（牛乳が切れた）、out of time（時間切れ）。なくなったものなら、何にでも使えます。' },
  { id: 'd06', v: 'm2', img: 's_projector', en: 'Can we just take a second?', ja: 'ちょっと落ち着こう。', k: 'take a second', kja: 'ひと呼吸おく', note: '話が速すぎるとき、感情的になったときに。会話を止めても、失礼にならない言い方です。' },
  { id: 'd07', v: 'f2', img: 'f_rer', en: "It's not you, it's the weather.", ja: 'あなたのせいじゃない、天気のせい。', k: "It's not you, it's…", kja: 'あなたじゃなくて、〜のせい', note: "別れ話の決まり文句 It's not you, it's me. のもじり。不機嫌を軽く謝りたいときに。" },
  { id: 'd08', v: 'm1', img: 'x_party', en: 'I was this close to saying yes.', ja: 'もう少しで、うんって言うところだった。', k: 'this close to + -ing', kja: 'あとほんの少しで〜するところ', note: '親指と人さし指で、すき間を作りながら言います。to のあとは -ing。' },
  { id: 'd09', v: 'f3', img: 't_antoine', en: 'You had me at free dessert.', ja: '「デザート無料」の時点で、もう決まりだった。', k: 'You had me at…', kja: '〜と聞いた時点で、心は決まっていた', note: '映画のせりふ You had me at hello. から広まった言い方です。' },
  { id: 'd10', v: 'f1', img: 's_ruth2', en: "Let me sleep on it.", ja: '一晩、考えさせて。', k: 'sleep on it', kja: '一晩寝て考える', note: '大きな買い物や、大事な返事の前に。その場で決めなくていい、便利な一言。' },
  { id: 'd11', v: 'm2', img: 's_roof', en: "It's on the tip of my tongue.", ja: 'ここまで出かかってるのに。', k: 'on the tip of my tongue', kja: '（言葉が）喉まで出かかっている', note: '日本語は「喉」、英語は「舌の先」。英単語が出てこないときにも、そのまま使えます。' },
  { id: 'd12', v: 'f2', img: 'x_studio', en: "That's easier said than done.", ja: '言うのは簡単だけどね。', k: 'easier said than done', kja: '言うほど簡単ではない', note: 'もっともなアドバイスに、軽くため息をつきながら。' },
  { id: 'd13', v: 'f3', img: 's_key', en: "I'm torn.", ja: 'どっちにするか、迷ってる。', k: "I'm torn", kja: '（二つの間で）迷っている', note: 'tear（引き裂く）の過去分詞。二つに引っぱられて、裂けそうなイメージです。' },
  { id: 'd14', v: 'm1', img: 's_room', en: 'Long story short, I missed the flight.', ja: '早い話が、飛行機に乗り遅れた。', k: 'Long story short', kja: '手短に言うと、早い話が', note: '長い説明をとばして、結果だけ言うときに。' },
  { id: 'd15', v: 'f1', img: 'x_kyoto', en: "Don't take it personally. She's like that with everyone.", ja: '気にしないで。彼女は誰にでもああだから。', k: 'take it personally', kja: '自分への当てつけだと受け取る', note: '誰かの冷たい態度に傷ついた友達を、なぐさめるときに。' },
  { id: 'd16', v: 'm2', img: 's_machine', en: "Ignore me, I'm just thinking out loud.", ja: '気にしないで、ただの独り言。', k: 'think out loud', kja: '考えていることを口に出す', note: '会議でも、台所でも。まだ結論ではない、という合図になります。' },
  { id: 'd17', v: 'f2', img: 'x_hotel', en: "I just want to make sure we're on the same page.", ja: '認識が合っているか、確かめておきたくて。', k: 'on the same page', kja: '同じ認識でいる', note: '仕事でも、旅行の計画でも。確認したいけれど、疑っているわけではないときに。' },
  { id: 'd18', v: 'f3', img: 's_stoop', en: 'I kind of miss being bored.', ja: '退屈だった頃が、ちょっと恋しい。', k: 'miss + -ing', kja: '〜していた頃が恋しい', note: 'miss は人にも、物にも、時間にも使えます。I miss living by the sea.（海のそばの暮らしが恋しい）' },
  { id: 'd19', v: 'm1', img: 's_june', en: 'Tell me about it.', ja: 'ほんと、それ。', k: 'Tell me about it.', kja: '（同じ経験があって）よく分かる', note: '「教えて」ではありません。下げ調子で言えば「言われなくても分かる」という共感です。' },
  { id: 'd20', v: 'f1', img: 's_roof', en: "I'd love to, but I can't stand the cold.", ja: '行きたいけど、寒いのは耐えられない。', k: "can't stand", kja: '〜に耐えられない、大嫌い', note: "I hate… より大人っぽい言い方。I'd love to, but… と組み合わせれば、角の立たない断り方に。" },
  { id: 'd21', v: 'f2', img: 't_nora', en: 'Same time next week?', ja: '来週も同じ時間で？', k: 'Same time…?', kja: '同じ時間で？', note: 'レッスンの終わりに、このまま使えます。主語も動詞もいりません。' }
];
