// Conversations with Antoine, in French.
window.TALK_FR = [
  { id: 'v01', title: 'Ta journée', ja: '今日のこと', role: '', goal: '今日したことを、短い文で3つ。',
    q: ["Bonjour ! Alors, qu'est-ce que tu as fait aujourd'hui ?", 'Tu as mangé quoi à midi ?', "Tu as parlé avec quelqu'un en français ?", "C'était facile ou difficile ?", 'Et ce soir, tu fais quoi ?'],
    qja: ['こんにちは！ それで、今日は何をした？', 'お昼は何を食べた？', '誰かとフランス語で話した？', '簡単だった？ 難しかった？', '今夜は何をする？'] },
  { id: 'v02', title: 'Ce que tu aimes', ja: '好きなもの', role: '', goal: '好きなもの、嫌いなものを、理由と一緒に。',
    q: ["Qu'est-ce que tu aimes faire le week-end ?", 'Pourquoi tu aimes ça ?', "Et qu'est-ce que tu n'aimes pas du tout ?", 'Tu préfères la mer ou la montagne ?', "C'est quoi, ton endroit préféré à Paris ?"],
    qja: ['週末は何をするのが好き？', 'どうして好きなの？', '逆に、全然好きじゃないものは？', '海と山、どっちが好き？', 'パリで一番好きな場所は？'] },
  { id: 'v03', title: 'À la boulangerie', ja: 'パン屋さんで', role: 'Antoine plays a friendly baker in a small neighbourhood bakery. He uses vous. One of the things she asks for has just run out.', goal: 'パンを2つ注文して、値段を聞いて、払う。', play: 1,
    q: ['Bonjour madame ! Vous désirez ?', 'Et avec ceci ?', 'Je vous la coupe en deux ?', 'Ça fait quatre euros vingt. Vous payez par carte ?', 'Voilà, merci ! Bonne journée !'],
    qja: ['いらっしゃいませ。何になさいますか？', 'ほかにご注文は？', '半分に切りますか？', '4ユーロ20です。カードで払いますか？', 'はい、どうぞ。よい一日を！'] },
  { id: 'v04', title: 'Chez le médecin', ja: 'お医者さんで', role: 'Antoine plays a calm doctor. He uses vous. Language practice only: invented symptoms, ordinary questions, no real medical advice.', goal: 'どこが痛いか、いつからか。（作り話でOK）', play: 1,
    q: ["Bonjour, asseyez-vous. Qu'est-ce qui vous arrive ?", 'Ça a commencé quand ?', 'Vous avez de la fièvre ?', 'Vous prenez des médicaments en ce moment ?', "D'accord. Vous avez votre carte Vitale ?"],
    qja: ['こんにちは、おかけください。どうされましたか？', 'いつからですか？', '熱はありますか？', '今、飲んでいるお薬はありますか？', '分かりました。保険証（カルト・ヴィタル）はお持ちですか？'] },
  { id: 'v05', title: 'Dans l’escalier', ja: '階段でご近所さんと', role: 'Antoine plays an elderly, talkative neighbour met on the stairs. He uses vous. He is kind, a little curious, and complains gently about the lift.', goal: 'あいさつして、少し世間話をして、感じよく別れる。', play: 1,
    q: ['Ah, bonjour ! Vous êtes la nouvelle voisine, non ?', 'Vous habitez à quel étage ?', "Et vous venez d'où ?", "L'ascenseur est encore en panne, vous avez vu ?", "Bon, je ne vous retiens pas. Bonne soirée !"],
    qja: ['ああ、こんにちは！ 新しいお隣さんですよね？', '何階にお住まいですか？', 'どちらのご出身ですか？', 'エレベーター、また故障中なの、見ました？', 'では、お引き止めしません。よい夜を！'] },
  { id: 'v06', title: 'Chez le vétérinaire', ja: '動物病院で', role: 'Antoine plays a gentle vet. He uses vous. Language practice only: ordinary questions about the dog, no real veterinary advice.', goal: '犬の様子を説明する。名前、年齢、いつから。', play: 1,
    q: ["Bonjour ! Alors, qu'est-ce qu'il a, ce petit chien ?", 'Il a quel âge ?', 'Il mange bien ?', 'Ça dure depuis combien de temps ?', 'Il est à jour de ses vaccins ?'],
    qja: ['こんにちは！ さて、このワンちゃん、どうしました？', '何歳ですか？', 'よく食べますか？', 'どのくらい続いていますか？', 'ワクチンは済んでいますか？'] },
  { id: 'v07', title: 'Au téléphone', ja: '電話で予約', role: 'Antoine plays a receptionist on the phone. He uses vous. He first proposes a time that does not suit her.', goal: '予約を取る。日にち、時間、名前のつづり。', play: 1,
    q: ['Allô, bonjour ! Je vous écoute.', "C'est pour quel jour ?", "J'ai une place jeudi à neuf heures. Ça vous convient ?", 'Votre nom, s’il vous plaît ? Vous pouvez épeler ?', 'Parfait, c’est noté. À jeudi !'],
    qja: ['もしもし、こんにちは。ご用件をどうぞ。', '何曜日をご希望ですか？', '木曜の9時が空いています。ご都合いかがですか？', 'お名前をお願いします。つづりを言っていただけますか？', '承りました。では、木曜に！'] },
  { id: 'v08', title: 'À la mairie', ja: '役所の窓口で', role: 'Antoine plays a clerk at a town hall desk, tired but fair. He uses vous. One paper is missing and he explains what to do.', goal: '何の用で来たか伝えて、足りない書類を確かめる。', play: 1,
    q: ["Bonjour. C'est à quel sujet ?", 'Vous avez une pièce d’identité ?', 'Et un justificatif de domicile ?', "Il manque un document. Vous pouvez revenir demain ?", 'Vous avez une autre question ?'],
    qja: ['こんにちは。どういったご用件ですか？', '身分証明書はお持ちですか？', '住所を証明する書類は？', '書類が1枚足りません。明日また来られますか？', 'ほかにご質問は？'] },
  { id: 'v09', title: 'Au marché', ja: '市場で', role: 'Antoine plays a loud, funny market seller who gives cooking advice. He uses vous and offers something extra at the end.', goal: '野菜を買って、食べ方を聞く。', play: 1,
    q: ["Allez, approchez ! Qu'est-ce qu'il vous faut aujourd'hui ?", 'Un kilo ? Deux kilos ?', "C'est pour manger aujourd'hui ou demain ?", 'Vous savez comment on les prépare ?', 'Allez, je vous mets un citron, cadeau !'],
    qja: ['さあ、どうぞどうぞ！ 今日は何がいる？', '1キロ？ 2キロ？', '食べるのは今日？ 明日？', '料理のしかた、知ってる？', 'ほら、レモンを1個おまけだ！'] },
  { id: 'v10', title: 'Inviter quelqu’un', ja: '人を誘う', role: 'Antoine plays a friend she wants to invite to dinner. He uses tu. He has one food he does not eat and arrives with a question.', goal: '夕食に誘って、日時と場所を決める。', play: 1,
    q: ["Salut ! Ça fait longtemps ! Tu voulais me dire quelque chose ?", 'Ah, avec plaisir ! C’est quand ?', "J'arrive à quelle heure ?", "Qu'est-ce que j'apporte ?", "Super. Tu me donnes l'adresse ?"],
    qja: ['やあ、久しぶり！ 何か話があったんでしょ？', 'わあ、喜んで！ いつ？', '何時に行けばいい？', '何を持っていこうか？', '最高。住所を教えてくれる？'] }
];
window.DAILY_FR = [
  { id: 'e01', v: 'f', img: 'f_bakery', en: 'Ça tombe bien !', ja: 'ちょうどよかった！', k: 'ça tombe bien', kja: 'タイミングがいい', note: 'tomber は「落ちる」。うまいところに落ちてきた、というイメージ。逆は ça tombe mal。' },
  { id: 'e02', v: 'm', img: 'f_market', en: 'On fait comme ça ?', ja: 'じゃあ、そうしよっか？', k: 'on fait comme ça', kja: 'その方向で決まり', note: '話がまとまったときの一言。相手に確認するときも、語尾を上げるだけ。' },
  { id: 'e03', v: 'f', img: 'f_rer', en: 'Tant pis.', ja: 'まあ、しょうがないね。', k: 'tant pis', kja: '仕方ない', note: '電車を逃したとき、パンが売り切れだったとき。怒らず、あっさりあきらめる言い方です。' },
  { id: 'e04', v: 'm', img: 'f_stairs', en: 'Je vous en prie.', ja: 'どういたしまして。／お先にどうぞ。', k: 'je vous en prie', kja: 'どういたしまして、どうぞ', note: 'お礼への返事にも、ドアで人に先を譲るときにも。ご近所さんに使うと、とても感じがいい。' },
  { id: 'e05', v: 'f', img: 't_antoine', en: "C'est pas grave.", ja: '大丈夫、気にしないで。', k: "c'est pas grave", kja: '大したことじゃない', note: '正しくは ce n’est pas grave。会話では ne が消えます。謝られたら、これ。' },
  { id: 'e06', v: 'm', img: 'x_party', en: "T'inquiète !", ja: '心配いらないよ。', k: "t'inquiète", kja: '心配しないで（くだけた言い方）', note: 'ne t’inquiète pas の、前も後ろも落とした形。友達どうしで使います。' },
  { id: 'e07', v: 'f', img: 'f_doctor', en: 'Ça dépend.', ja: '場合によるね。', k: 'ça dépend', kja: '〜による', note: '「〜による」と続けるなら ça dépend de。例えば ça dépend du temps（天気による）。' },
  { id: 'e08', v: 'f', img: 'f_vet', en: "Je n'y arrive pas.", ja: 'うまくできない。', k: "je n'y arrive pas", kja: '（やってみたけど）できない', note: 'ふたが開かない、書類が書けない。助けてほしいときの、いちばん自然な一言。' },
  { id: 'e09', v: 'm', img: 'x_studio', en: 'Allez, on y va !', ja: 'さあ、行こう！', k: 'on y va', kja: '行こう、始めよう', note: '出かけるときも、食べ始めるときも、作業を始めるときも。' },
  { id: 'e10', v: 'f', img: 'f_rer', en: "J'en ai marre.", ja: 'もう、うんざり。', k: "j'en ai marre de", kja: '〜にはうんざり', note: 'J’en ai marre de la pluie.（雨はもうたくさん）。フランスの冬に、よく聞きます。' },
  { id: 'e11', v: 'm', img: 'f_market', en: "Ça me dit rien.", ja: 'あんまり気が乗らないな。', k: 'ça me dit', kja: '気が向く、やってみたい', note: '誘われたら Ça me dit !（いいね！）か、Ça me dit rien.（気が乗らない）。' },
  { id: 'e12', v: 'f', img: 'f_bakery', en: 'Bon courage !', ja: 'がんばってね！', k: 'bon courage', kja: '（大変そうな人に）がんばって', note: '仕事に向かう人、書類と戦う人に。bonne chance は「幸運を」で、運まかせのときに使います。' },
  { id: 'e13', v: 'm', img: 'f_stairs', en: 'Ça fait un bail !', ja: '久しぶりだね！', k: 'ça fait un bail', kja: '長いこと会ってなかった', note: 'bail は「賃貸契約」。契約が一つ終わるほど長い、というユーモアのある言い方です。' },
  { id: 'e14', v: 'f', img: 't_antoine', en: 'Tu me manques.', ja: '会いたいな。', k: 'manquer à', kja: '（人が）恋しい', note: '直訳は「あなたが私に欠けている」。「私があなたを」ではなく、主語は会いたい相手です。' }
];
window.IMPROV = {
  en: [
    { id: 'train', img: 'x_train', title: 'The night train', ja: '夜行列車', pitch: '雪山を走る寝台車。向かいの席の女性が、鍵のかかった鞄を膝にのせて、あなたを見ている。', seed: 'A night train crossing snowy mountains. Opposite her sits a woman of sixty in a red coat, with a small locked suitcase on her knees. She needs a favour before the next border. Elegant suspense.' },
    { id: 'hotel', img: 'x_hotel', title: 'Room nine', ja: '9号室', pitch: '季節はずれの海辺のホテル。壁の鍵が、1本だけ足りない。', seed: 'A small seaside hotel out of season, in the fog. The night porter gives her a room, but the key to room nine is missing, and somebody is walking upstairs. Gentle ghost story with a human explanation.' },
    { id: 'party', img: 'x_party', title: 'A friend of Sam’s', ja: 'サムの友達', pitch: '知らない人ばかりのパーティー。台所で話しかけてきた彼は、あなたを誰かと勘違いしている。', seed: 'A crowded house party. A shy man in the kitchen has mistaken her for someone else, and she can correct him or play along. Romantic comedy, light and grown-up.' },
    { id: 'studio', img: 'x_studio', title: 'The day before', ja: '初日の前日', pitch: '公演は明日。主役が来ない。振付家が、あなたを見る。', seed: 'A dance rehearsal studio the day before opening night. The lead has not turned up, and the choreographer asks her to step in. Backstage drama with humour, rehearsal vocabulary, counts, notes, nerves.' },
    { id: 'kyoto', img: 'x_kyoto', title: 'The red lantern', ja: '赤い提灯', pitch: '雨あがりの京都。道に迷った外国人が、英語であなたに助けを求める。', seed: 'Kyoto after the rain. She knows the city; a lost traveller does not. The traveller is looking for a bar that closed thirty years ago, and she must explain, guide and translate in English. Quiet, nostalgic mystery. The traveller speaks, the old woman in the doorway only appears.' }
  ],
  fr: [
    { id: 'bakery', img: 'f_bakery', title: 'La dernière baguette', ja: '最後のバゲット', pitch: '朝7時のパン屋。最後の1本を、あなたともう一人が欲しがっている。', seed: 'Seven in the morning in a small bakery. One baguette is left and two people want it. The baker lets her decide. Light neighbourhood comedy, very simple words: bread, money, greetings, neighbours.' },
    { id: 'stairs', img: 'f_stairs', title: 'La lettre', ja: '宛名のない手紙', pitch: '階段で、上の階の紳士が手紙を差し出す。あなた宛てではない。でも、あなたの住所。', seed: 'An old Paris staircase. The gentleman from upstairs hands her a letter: the address is hers, the name is not. Together they look for the person. Gentle mystery in simple French: floors, names, dates, neighbours.' },
    { id: 'vet', img: 'f_vet', title: 'Un chien sans nom', ja: '名前のない犬', pitch: '駅で見つけた犬を連れてきた。獣医さんが聞く。「この子、誰の犬？」', seed: 'She found a dog at the station and brings him to a young vet. Whose dog is it? The dog has a red collar and a phone number with one digit missing. Warm, simple French: animals, body, places, times.' },
    { id: 'rer', img: 'f_rer', title: 'Le parapluie rouge', ja: '赤い傘', pitch: '雨のホーム。電車は来ない。赤い傘の人が、あなたに話しかける。', seed: 'A suburban station in the rain, no more trains tonight. A stranger with a red umbrella proposes a solution. Quiet, funny, a little romantic. Simple French: trains, time, weather, directions, politeness.' },
    { id: 'market', img: 'f_market', title: 'La recette', ja: '秘密のレシピ', pitch: '市場の野菜売りが、あなたに賭けを持ちかける。', seed: 'A winter market. The seller bets that she cannot cook leeks as well as his grandmother, and gives her one clue at each stall. Playful, simple French: food, quantities, cooking, prices.' }
  ]
};
