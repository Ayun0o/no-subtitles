// A complete little story in French, same step format as story.js. Lines come in three wordings: base, e (easier), h (richer).
window.STORY_FR = {
  title: 'La lettre', ja: '宛名のちがう手紙', lv: [1.5, 2.2], cast: { gerard: 'Gérard', nadia: 'Nadia', momo: 'Momo', colette: 'Colette' },
  chapters: [{
    id: 'f1', title: 'Troisième gauche', ja: '3階、左のドア', img: 'f_stairs', pitch: '階段で、上の階の紳士が手紙を差し出す。住所はあなたの家。でも、名前はあなたではない。',
    steps: [
      { t: 'say', id: 'f1_g1', who: 'gerard', img: 'f_stairs', en: "Ah, bonjour ! C'est vous, la nouvelle voisine ?", ja: 'ああ、こんにちは！ 新しいお隣さんは、あなたですか？', g: [['la nouvelle voisine', '新しいお隣さん（女性）']] },
      { t: 'say', id: 'f1_g2', who: 'gerard', en: "Moi, c'est Gérard. J'habite au quatrième depuis quarante ans.", ja: '私はジェラール。4階に、もう40年住んでいます。', g: [["Moi, c'est", '私は〜です（くだけた自己紹介）'], ['au quatrième', '4階に（日本の数え方では5階）'], ['depuis quarante ans', '40年前から、今もずっと']] },
      { t: 'free', id: 'f1_f1', ja: '自己紹介をして。名前と、どこから来たか。', hints: ["Je m'appelle…", 'Je viens…', "J'habite…"], models: ["Bonjour, je m'appelle Tomomi. Je viens du Japon.", "Moi, c'est Tomomi. J'habite au troisième, à gauche."], mja: ['こんにちは、トモミといいます。日本から来ました。', 'トモミです。3階の左側に住んでいます。'], tip: 'Moi, c’est + 名前 は、ご近所どうしの気軽な自己紹介。Je m’appelle… は、どこでも使える形です。' },
      { t: 'say', id: 'f1_g3', who: 'gerard', en: "Enchanté. Tenez, j'ai une lettre pour vous. Enfin… pour votre adresse.", ja: 'はじめまして。はい、あなたに手紙です。いや……あなたの住所に。', g: [['Tenez', 'はい、どうぞ（物を渡すとき）'], ['Enfin', 'いや、つまり（言い直すとき）']] },
      { t: 'say', id: 'f1_g4', who: 'gerard', en: "Regardez le nom : Madame Renard. Ce n'est pas vous, si ?", ja: '名前を見てください。ルナール夫人。あなたじゃ、ないですよね？', g: [['Regardez', '見てください'], ["Ce n'est pas vous", 'あなたではない']] },
      { t: 'pick', ja: 'なんと言う？', opts: [
        { en: 'Non. Vous la connaissez ?', ja: '知っている人か聞く', go: [{ t: 'say', id: 'f1_g5a', who: 'gerard', en: 'Moi ? Non, non. Pas du tout. Enfin… un peu.', ja: '私？ いやいや。全然。まあ……少しは。', g: [['Pas du tout', '全然'], ['un peu', '少し']] }] },
        { en: "On peut l'ouvrir ?", ja: '開けてもいいか聞く', go: [{ t: 'say', id: 'f1_g5b', who: 'gerard', en: "Ah non ! Une lettre, c'est personnel. Il faut trouver la dame.", ja: 'だめです！ 手紙は、個人的なものですから。ご本人を見つけないと。', g: [['Il faut', '〜しなければならない'], ['la dame', 'その女性、ご婦人']] }] },
        { en: 'Je la jette ?', ja: '捨てるか聞く', go: [{ t: 'say', id: 'f1_g5c', who: 'gerard', en: 'Jeter une lettre ? Jamais de la vie !', ja: '手紙を捨てる？ とんでもない！', g: [['Jamais de la vie', 'とんでもない、絶対にだめ']] }] }] },
      { t: 'take', id: 'f1_g4b', who: 'gerard', ja: 'ジェラールが差し出すものを、受け取って。', on: ['paper', 'letter', 'key', 'cup'], ok: ['letter'], mask: ['lettre', 'journal'], en: "Prenez la lettre. Mais laissez-moi mon journal, je n'ai pas fini les mots croisés.", jal: '●●を持っていってください。でも、●●は置いていって。クロスワードが、まだ途中なんです。', jaf: '手紙を持っていってください。でも、新聞は置いていって。クロスワードが、まだ途中なんです。', g: [['laissez-moi', '（私のところに）置いていって'], ['les mots croisés', 'クロスワード']],
        wrong: { t: 'say', id: 'f1_g4x', who: 'gerard', en: "Ah non, ça, c'est à moi !", ja: 'いやいや、それは私のです！' } },
      { t: 'say', id: 'f1_g6', who: 'gerard', en: 'Demandez à la boulangerie. Nadia connaît tout le monde.', ja: 'パン屋で聞いてごらんなさい。ナディアは、みんなのことを知っています。', g: [['Demandez', '聞いてください'], ['tout le monde', 'みんな']] },
      { t: 'note', img: 'f_bakery', en: 'La boulangerie du coin. Ça sent bon le pain chaud.', ja: '角のパン屋。焼きたてのパンの、いい匂い。' },
      { t: 'say', id: 'f1_n1', who: 'nadia', en: "Bonjour ! Qu'est-ce qu'il vous faut ?", ja: 'いらっしゃい！ 何にします？', g: [["Qu'est-ce qu'il vous faut", '何が必要ですか？（お店で「何にします？」）']] },
      { t: 'free', id: 'f1_f2', ja: 'パンを何か注文して、それから、ルナールさんを知っているか聞いて。', hints: ['Je voudrais…', 'Je cherche…', 'Vous connaissez…'], models: ["Une baguette, s'il vous plaît. Et je cherche Madame Renard.", 'Je voudrais deux croissants. Vous connaissez Madame Renard ?'], mja: ['バゲットを1本ください。それから、ルナールさんを探しているんです。', 'クロワッサンを2つください。ルナールさんをご存じですか？'], tip: 'Je voudrais… は、お店でいちばん使う形。Je cherche… は「〜を探しています」で、うしろに pour は入りません。' },
      { t: 'say', id: 'f1_n2', who: 'nadia', en: 'Madame Renard ? Colette ! Elle prenait une tradition tous les jours. Pas trop cuite.', ja: 'ルナールさん？ コレットね！ 毎日、トラディションを1本買ってた。焼きすぎてないのを。', g: [['tous les jours', '毎日'], ['Pas trop cuite', '焼きすぎていない（パンの注文の定番）']] },
      { t: 'say', id: 'f1_n3', who: 'nadia', en: 'Elle a déménagé il y a longtemps. Mais Momo la voit encore, au marché.', ja: 'ずっと前に引っ越したの。でも、モモは今も市場で会ってるわよ。', g: [['a déménagé', '引っ越した（出ていった）'], ['il y a longtemps', 'ずっと前に'], ['encore', '今も、まだ']] },
      { t: 'take', id: 'f1_n4', who: 'nadia', ja: 'ナディアの言うものを、バッグに入れて。', on: ['cup', 'baguette', 'oranges', 'croissant', 'napkin'], ok: ['baguette', 'croissant'], mask: ['baguette', 'croissants', 'café'], en: "Voilà : la baguette, c'est pour vous, et les croissants, c'est pour Gérard. Mais le café, c'est le mien !", jal: 'はい、●●●●はあなたに、●●●●●●はジェラールに。でも、●●●●は私のよ！', jaf: 'はい、バゲットはあなたに、クロワッサンはジェラールに。でも、コーヒーは私のよ！', g: [["c'est pour vous", 'あなたのです、あなたにあげます'], ["c'est le mien", 'それは私のです']],
        wrong: { t: 'say', id: 'f1_n4x', who: 'nadia', en: 'Non, non, pas ça !', ja: 'ちがう、ちがう、それじゃない！' } },
      { t: 'note', img: 'f_market', en: "Samedi matin, au marché. Quelqu'un crie plus fort que les autres.", ja: '土曜の朝、市場。ひときわ大きな声がする。' },
      { t: 'say', id: 'f1_m1', who: 'momo', en: 'Approchez, approchez ! Il est beau, mon poireau !', ja: 'さあ寄ってって！ きれいだろう、うちのねぎは！', g: [['Approchez', '近くに来てください']] },
      { t: 'pick', ja: 'モモに、どう話しかける？', opts: [
        { en: 'Vous connaissez Colette Renard ?', ja: 'まっすぐ聞く', go: [{ t: 'say', id: 'f1_m2a', who: 'momo', en: "Colette ? Bien sûr ! C'est ma meilleure cliente.", ja: 'コレット？ もちろん！ 一番のお得意さんだよ。', g: [['Bien sûr', 'もちろん'], ['meilleure cliente', '一番いいお客さん']] }] },
        { en: 'Il est à combien, votre poireau ?', ja: 'まず、ねぎの値段を聞く', go: [{ t: 'say', id: 'f1_m2b', who: 'momo', en: "Pour vous ? Cadeau ! Mais vous cherchez quelqu'un, non ?", ja: 'あなたには、プレゼント！ でも、誰か探してるんでしょ？', g: [['Cadeau', 'プレゼント、おまけ'], ["cherchez quelqu'un", '誰かを探している']] }] }] },
      { t: 'take', id: 'f1_m2c', who: 'momo', ja: 'モモがくれるものを、もらって。', on: ['dog', 'leek', 'glass', 'oranges'], ok: ['leek', 'oranges'], mask: ['poireau', 'oranges', 'chien'], en: "Tenez, un poireau et des oranges, c'est pour moi. Mais pas le chien ! Le chien, je le garde.", jal: 'はい、●●と●●●●、これはおごり。でも、●はだめ！ ●は、うちの子だからね。', jaf: 'はい、ねぎとオレンジ、これはおごり。でも、犬はだめ！ 犬は、うちの子だからね。', g: [["c'est pour moi", '私のおごりです（「私のもの」ではない）'], ['je le garde', '（それは）手元に置いておく']],
        wrong: { t: 'say', id: 'f1_m2x', who: 'momo', en: 'Hé ! Pas ça !', ja: 'おい！ それはだめ！' } },
      { t: 'say', id: 'f1_m3', who: 'momo', mask: ['dix-huit', 'heures', 'douze'], en: 'Vous avez de la chance. Ce soir, elle prend le train de dix-huit heures douze.', ja: '運がいいね。今夜、彼女は●時●分の電車に乗るよ。', jaf: '運がいいね。今夜、彼女は18時12分の電車に乗るよ。', g: [['Vous avez de la chance', '運がいいですね']] },
      { t: 'say', id: 'f1_m4', who: 'momo', mask: ['parapluie', 'rouge'], en: 'Elle a toujours un parapluie rouge. Même quand il fait beau !', ja: 'いつも●●を持ってる。晴れの日でもね！', jaf: 'いつも赤い傘を持ってる。晴れの日でもね！', g: [['toujours', 'いつも'], ['Même quand', '〜のときでさえ'], ['il fait beau', '天気がいい']] },
      { t: 'memo', ja: '聞いたことをメモする。', replay: ['f1_m3', 'f1_m4'], fields: [{ label: 'Heure', opts: ['16 h 12', '18 h 02', '18 h 12'], ok: 2 }, { label: 'Elle a…', opts: ['un manteau rouge', 'un parapluie rouge', 'une valise rouge'], ok: 1 }], tip: 'フランスの電車は24時間制。dix-huit heures douze は18時12分です。douze（12）と deux（2）は、最後の z の音で聞き分けます。' },
      { t: 'note', img: 'f_rer', en: "Dix-huit heures. Il pleut. Au bout du quai, quelqu'un attend.", ja: '18時。雨。ホームの端で、誰かが待っている。' },
      { t: 'free', id: 'f1_f3', ja: '赤い傘の人に、声をかけて。ルナールさんか確かめて、手紙のことを伝えて。', hints: ['Excusez-moi…', 'Vous êtes…', "J'ai une lettre…"], models: ["Excusez-moi, vous êtes Madame Renard ? J'ai une lettre pour vous.", 'Pardon, madame. Vous êtes bien Colette Renard ?'], mja: ['すみません、ルナールさんですか？ お手紙をお預かりしています。', '失礼します。コレット・ルナールさんで、間違いないですか？'], tip: 'Vous êtes bien…? の bien は「〜で、間違いないですか？」と確かめる言葉です。' },
      { t: 'say', id: 'f1_c1', who: 'colette', en: "Oui, c'est moi. Une lettre ? Pour moi ?", ja: 'ええ、私です。手紙？ 私に？' },
      { t: 'use', ja: '彼女に渡すものは？', ok: { letter: [] }, spend: 1, wrong: { t: 'say', id: 'f1_c1x', who: 'colette', en: "C'est gentil, mais… et ma lettre ?", ja: 'ご親切に。でも……私の手紙は？' } },
      { t: 'say', id: 'f1_c2', who: 'colette', en: 'Oh… Je connais cette écriture.', ja: 'あら……この字、知っているわ。', g: [['écriture', '筆跡、字']] },
      { t: 'note', en: 'Elle lit. Elle sourit. La lettre a vingt-sept ans.', ja: '彼女は読む。ほほえむ。手紙は、27年前のもの。' },
      { t: 'say', id: 'f1_c3', who: 'colette', en: 'Dites-moi… Gérard habite toujours au quatrième ?', ja: 'ねえ……ジェラールは、今も4階に住んでる？', g: [['Dites-moi', 'ねえ、教えて'], ['toujours', '今も、まだ（「いつも」の意味もある）']] },
      { t: 'pick', ja: 'なんと答える？', opts: [
        { en: 'Oui. Et il vous attend.', ja: '彼は待っている、と言う', go: [{ t: 'say', id: 'f1_c4a', who: 'colette', en: 'Vingt-sept ans… Il a toujours été en retard, lui.', ja: '27年……あの人は、いつだって遅刻なのよ。', g: [['en retard', '遅れて、遅刻して']] }] },
        { en: 'Oui. On y va ensemble ?', ja: 'いっしょに行こうと誘う', go: [{ t: 'say', id: 'f1_c4b', who: 'colette', en: "Avec vous ? D'accord. Mais c'est moi qui tiens le parapluie.", ja: 'あなたと？ いいわ。でも、傘を持つのは私よ。', g: [["c'est moi qui", '〜するのは私'], ['tiens', '（手に）持つ']] }] }] },
      { t: 'note', img: 'f_stairs', en: 'Quatrième étage. Gérard ouvre la porte. Un long silence.', ja: '4階。ジェラールがドアを開ける。長い沈黙。' },
      { t: 'say', id: 'f1_g7', who: 'gerard', en: 'Tu as toujours ton parapluie rouge.', ja: 'まだ持っていたんだね、その赤い傘。', g: [['Tu as toujours', '今も持っている']] },
      { t: 'use', ja: '二人とも、黙ってしまった。バッグの中のものを1つ出して、沈黙を破って。', spend: 1, ok: {
        croissant: [{ t: 'say', id: 'f1_g8a', who: 'gerard', en: 'Des croissants ! Entrez, entrez. Je fais du café.', ja: 'クロワッサン！ さあ、入って、入って。コーヒーをいれますよ。', g: [['Entrez', '入ってください']] }],
        baguette: [{ t: 'say', id: 'f1_g8b', who: 'gerard', en: "Du pain ! Parfait, j'ai du fromage. Entrez donc.", ja: 'パン！ ちょうどいい、チーズがあります。さあ、どうぞ。', g: [['Entrez donc', 'さあ、どうぞお入りください']] }],
        leek: [{ t: 'say', id: 'f1_g8c', who: 'gerard', en: 'Un poireau ? Eh bien… on fera une soupe. Entrez !', ja: 'ねぎ？ まあ……スープにしましょう。入って！', g: [['on fera', '（みんなで）作りましょう（faire の未来形）']] }],
        oranges: [{ t: 'say', id: 'f1_g8d', who: 'gerard', en: 'Des oranges… Comme à Nice, tu te souviens ? Entrez, entrez.', ja: 'オレンジか……ニースのときみたいだね、覚えてる？ さあ、入って、入って。', g: [['tu te souviens', '覚えてる？']] }] } },
      { t: 'end', ja: '手紙を書いたのは、ジェラールだった。' }],
    keep: [{ en: "Moi, c'est…", ja: '私は〜です（くだけた自己紹介）', ex: "Moi, c'est Gérard.", exja: '私はジェラールです。', a: 'f1_g2~0' }, { en: 'Je cherche…', ja: '〜を探しています', ex: 'Et je cherche Madame Renard.', exja: 'それから、ルナールさんを探しているんです。', a: 'f1_f2_m0~5' }, { en: 'il y a longtemps', ja: 'ずっと前に', ex: 'Elle a déménagé il y a longtemps.', exja: '彼女は、ずっと前に引っ越した。', a: 'f1_n3~0' }, { en: 'Vous avez de la chance.', ja: '運がいいですね', ex: 'Vous avez de la chance.', exja: '運がいいですね。', a: 'f1_m3~0' }, { en: 'toujours', ja: 'いつも、今もまだ', ex: 'Gérard habite toujours au quatrième ?', exja: 'ジェラールは、今も4階に住んでる？', a: 'f1_c3~1' }]
  }]
};
Object.assign(window.STORY_LV, {
f1_g1:{e:['Bonjour ! Vous êtes la nouvelle voisine ?','こんにちは！ 新しいお隣さんですか？'],h:["Ah, bonjour ! Alors, c'est vous qui avez emménagé au troisième ?",'ああ、こんにちは！ では、3階に引っ越してきたのは、あなたですね？']},
f1_g2:{e:["Je m'appelle Gérard. J'habite ici, au quatrième étage.",'ジェラールといいます。ここの4階に住んでいます。'],h:["Gérard, enchanté. Quarante ans que je monte ces escaliers, et l'ascenseur n'a jamais marché.",'ジェラールです、よろしく。この階段を上り下りして40年、エレベーターが動いたためしがない。']},
f1_g3:{e:["J'ai une lettre. C'est votre adresse.",'手紙があります。あなたの住所です。'],h:["Ravi de vous connaître. Tenez, j'ai là une lettre pour vous. Enfin, pour votre adresse, surtout.",'お会いできてうれしいです。はい、あなたに手紙を。いや、どちらかというと、あなたの住所に。']},
f1_g4:{e:["Mais le nom, c'est Madame Renard. C'est vous ?",'でも、名前はルナール夫人。あなたですか？'],h:['Seulement, regardez le nom : Madame Renard. Vous ne vous appelez pas Renard, par hasard ?','ただ、名前を見てください。ルナール夫人。ひょっとして、ルナールさんというお名前では？']},
f1_g5a:{e:['Moi ? Non ! Un petit peu.','私？ いいえ！ ほんの少しだけ。'],h:['Moi ? Mais pas du tout, voyons. Enfin… de vue, disons.','私が？ まさか、とんでもない。まあ……顔くらいは、ということで。']},
f1_g5b:{e:["Non ! C'est sa lettre. Il faut trouver Madame Renard.",'だめです！ 彼女の手紙ですよ。ルナールさんを見つけないと。'],h:["Ah, malheureuse ! Une lettre, ça ne s'ouvre pas comme ça. Il faut retrouver la dame.",'なんてことを！ 手紙は、そう簡単に開けるものじゃない。ご本人を見つけ出さなければ。']},
f1_g5c:{e:['Non, non, non ! Pas à la poubelle !','だめ、だめ、だめ！ ごみ箱はだめです！'],h:['La jeter ? Une lettre ? Vous voulez ma mort ?','捨てる？ 手紙を？ 私を殺す気ですか？']},
f1_g6:{e:['Allez à la boulangerie. Nadia connaît tout le monde.','パン屋さんに行ってください。ナディアは、みんなを知っています。'],h:['Allez voir Nadia, à la boulangerie. Dans le quartier, rien ne lui échappe.','パン屋のナディアに聞いてごらんなさい。この辺りのことで、彼女が知らないことはない。']},
f1_n1:{e:['Bonjour madame ! Vous désirez ?','いらっしゃいませ！ 何にしましょう？'],h:["Bonjour, bonjour ! Qu'est-ce qui vous ferait plaisir, ce matin ?",'いらっしゃい、いらっしゃい！ 今朝は、何がお好みかしら？']},
f1_n2:{e:['Madame Renard ? Oui ! Colette ! Elle aime la tradition, pas trop cuite.','ルナールさん？ ええ！ コレットね！ トラディションが好きなの、焼きすぎてないのが。'],h:['Colette Renard ? Mon Dieu, ça fait une éternité ! Une tradition par jour, jamais trop cuite.','コレット・ルナール？ まあ、なんて懐かしい！ 1日1本トラディション、焼きすぎは絶対だめだったわ。']},
f1_n3:{e:["Elle n'habite plus ici. Mais Momo la connaît. Il est au marché.",'もう、ここには住んでいないの。でも、モモが知ってるわ。市場にいるわよ。'],h:["Elle a déménagé il y a des années. Mais demandez à Momo, au marché. Je crois qu'il la voit toujours.",'何年も前に引っ越したの。でも、市場のモモに聞いてみて。今も会ってるはずよ。']},
f1_m1:{e:['Bonjour ! Regardez mon beau poireau !','こんにちは！ 見て、このきれいなねぎ！'],h:['Allez, on goûte, on touche, on se régale ! Il est pas beau, mon poireau ?','さあ、食べて、さわって、楽しんで！ きれいだろう、うちのねぎ！']},
f1_m2a:{e:['Colette ? Oui ! Elle est très gentille.','コレット？ うん！ とてもいい人だよ。'],h:['Colette ? Et comment ! Ma meilleure cliente.','コレット？ 知ってるも何も！ 一番のお得意さんさ。']},
f1_m2b:{e:["Pour vous, c'est gratuit ! Vous cherchez quelqu'un ?",'あなたには、ただであげる！ 誰か探してる？'],h:["Pour vous, c'est cadeau ! Mais vous n'êtes pas venue pour un poireau, je me trompe ?",'あなたには、おまけだ！ でも、ねぎを買いに来たんじゃないね、違う？']},
f1_m3:{e:['Ce soir, elle prend le train. À dix-huit heures douze.','今夜、彼女は電車に乗るよ。●時●分に。'],h:['Vous avez une sacrée chance. Ce soir, elle reprend son train à dix-huit heures douze.','ものすごく運がいいね。今夜、彼女は●時●分の電車で帰るんだ。']},
f1_m4:{e:['Elle a un parapluie rouge.','●●を持ってるよ。'],h:['Vous ne pouvez pas la rater. Un parapluie rouge, même en plein soleil.','すぐ分かるよ。●●だ、かんかん照りの日でもね。']},
f1_c1:{e:["Oui, c'est moi. Une lettre pour moi ?",'はい、私です。私に手紙ですか？'],h:["C'est bien moi, oui. Une lettre ? Ça alors, plus personne ne m'écrit.",'ええ、確かに私よ。手紙？ まあ驚いた、もう誰も手紙なんてくれないのに。']},
f1_c2:{e:['Oh ! Je sais qui a écrit cette lettre.','まあ！ この手紙を書いた人、分かるわ。'],h:['Oh… Cette écriture, je la reconnaîtrais entre mille.','ああ……この字なら、千人の中からでも見分けられる。']},
f1_c3:{e:['Gérard habite encore au quatrième étage ?','ジェラールは、まだ4階に住んでる？'],h:["Dites-moi une chose… Gérard est toujours au quatrième, n'est-ce pas ?",'ひとつ教えて……ジェラールは今も4階にいるのよね？']},
f1_c4a:{e:['Vingt-sept ans ! Il est très en retard.','27年！ 大遅刻だわ。'],h:['Vingt-sept ans de retard. Ça lui ressemble bien.','27年の遅刻。あの人らしいわ。']},
f1_c4b:{e:["Avec vous ? D'accord ! Allons-y !",'あなたと？ いいわ！ 行きましょう！'],h:["Si vous m'accompagnez, oui. Quatre étages, à mon âge, ça se partage.",'いっしょに来てくれるなら。この年で4階までは、誰かと分け合わないとね。']},
f1_g7:{e:['Tu as encore ton parapluie rouge !','まだ持ってるんだね、赤い傘！'],h:["Tu ne l'as donc jamais quitté, ce parapluie rouge.",'ずっと手放さなかったんだね、その赤い傘を。']}
});
Object.assign(window.STORY_LV, {
f1_g4b:{e:["Prenez la lettre, s'il vous plaît. Pas le journal. C'est mon journal.",'●●を持っていってください。●●はだめです。私の●●ですから。','手紙を持っていってください。新聞はだめです。私の新聞ですから。'],h:["Gardez donc la lettre. En revanche, rendez-moi mon journal : mes mots croisés m'attendent.",'●●は、どうぞお持ちください。ただし、●●は返してください。クロスワードが待っているので。','手紙は、どうぞお持ちください。ただし、新聞は返してください。クロスワードが待っているので。']},
f1_n4:{e:['Tenez. La baguette est pour vous. Les croissants sont pour Gérard. Le café est à moi.','どうぞ。●●●●はあなたに。●●●●●●はジェラールに。●●●●は私の。','どうぞ。バゲットはあなたに。クロワッサンはジェラールに。コーヒーは私の。'],h:["Alors, la baguette, c'est pour vous, et les croissants, vous les donnerez à Gérard, il adore ça. Par contre, on ne touche pas à mon café !",'じゃあ、●●●●はあなたに、●●●●●●はジェラールに渡してね、大好物だから。でも、私の●●●●には、さわらないこと！','じゃあ、バゲットはあなたに、クロワッサンはジェラールに渡してね、大好物だから。でも、私のコーヒーには、さわらないこと！']},
f1_m2c:{e:["Prenez un poireau et des oranges. C'est gratuit. Mais pas le chien !",'●●と●●●●を、どうぞ。お金はいらない。でも、●はだめ！','ねぎとオレンジを、どうぞ。お金はいらない。でも、犬はだめ！'],h:["Allez, un poireau, quelques oranges, c'est moi qui régale. Et laissez mon chien tranquille, il fait la sieste !",'ほら、●●と●●●●、私のおごりだ。それから、うちの●はそっとしておいて。昼寝中なんだ！','ほら、ねぎとオレンジ、私のおごりだ。それから、うちの犬はそっとしておいて。昼寝中なんだ！']}
});
Object.assign(window.STORY_RX, {
  gerard: [['rxf_g1', 'Pardon, je parle trop vite. Je répète.', 'すみません、早口でしたね。もう一度。'], ['rxf_g2', 'Attendez, je vous le dis autrement.', '待って、言い方を変えましょう。']],
  nadia: [['rxf_n1', 'Oh, pardon ! Plus doucement, alors.', 'あら、ごめんなさい！ もっとゆっくりね。']],
  momo: [['rxf_m1', 'Ah, je crie trop fort ! Je recommence.', 'ああ、声が大きすぎた！ もう一回。']],
  colette: [['rxf_c1', 'Pardon. Je vais parler plus lentement.', 'ごめんなさい。もっとゆっくり話しますね。']]
});
{ let n = 0; const walk = a => (a || []).forEach(s => { if (s.t === 'note' && !s.a) s.a = 'nf' + String(n++).padStart(2, '0'); (s.opts || []).forEach(o => walk(o.go)); (s.intents || []).forEach(o => walk(o.go)); walk(s.other) }); window.STORY_FR.chapters.forEach(c => walk(c.steps)) }
