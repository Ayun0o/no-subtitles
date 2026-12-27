// Second helping: more scenes, clips, answers, pictures, objects, and a town map to walk through by ear.
Object.assign(window.NAMES, {
  broom: ['a broom', 'un balai', 'ほうき'], kitten: ['a kitten', 'un chaton', '子猫'], score: ['sheet music', 'une partition', '楽譜'], cake: ['a cake', 'un gâteau', 'ケーキ'], quiche: ['a quiche', 'une quiche', 'キッシュ'], cheese: ['cheese', 'du fromage', 'チーズ'], candle: ['a candle', 'une bougie', 'ろうそく'], kettle: ['a kettle', 'une bouilloire', 'やかん'], slippers: ['slippers', 'des chaussons', 'スリッパ'], tea: ['a pot of tea', 'du thé', 'お茶'],
  cushion: ['a cushion', 'un coussin', '座布団'], map: ['a map', 'un plan', '地図'], pot: ['a big pot', 'une grande casserole', '鍋'], onion: ['an onion', 'un oignon', '玉ねぎ'], bell: ['a bell', 'une sonnette', '呼び鈴'], stamp: ['a rubber stamp', 'un tampon', 'はんこ'], jacket: ['a jacket', 'un blouson', '上着'], backpack: ['a backpack', 'un sac à dos', 'リュック'], dogphoto: ['a photo of a dog', 'une photo de chien', '犬の写真']
});
const kp = (s, ...k) => { s.keep = k.map(([en, ja, n]) => ({ en, ja, ex: s.lines[n].en || s.lines[n][1], exja: s.lines[n].ja || s.lines[n][2], a: s.id + '_' + n })); return s };
SCENES.en.push(
  kp({ id: 'm13', d: 2.2, title: 'The wrong map', ja: '道に迷った人', img: 'x_lost', lines: [
    ['b', 'Excuse me, sorry. Is this Queen Street?', 'すみません。ここは、クイーン通りですか？'],
    ['a', "No, it isn't. Where are you trying to go?", 'いいえ、違います。どこへ行きたいんですか？'],
    ['b', 'My hotel. It should be right here, next to a bank.', 'ホテルです。ここにあるはずなんです、銀行のとなりに。'],
    ['a', 'Can I see your map? Oh. This is Glasgow.', '地図、見せてもらえます？ あ。これ、グラスゴーの地図ですよ。'],
    ['b', "And we're not in Glasgow?", 'ここは、グラスゴーじゃないんですか？'],
    ['a', "We're in Edinburgh.", 'エディンバラです。'],
    ['b', 'That explains a lot. My whole day, actually.', 'それで、いろいろ分かりました。今日一日のこと、全部。'],
    ['a', "The station's that way. I can draw you a map.", '駅は、あっちです。地図を描きましょうか。'],
    ['b', 'Please. No more maps.', 'お願いです。地図は、もうたくさん。']],
    q: '彼は、なぜ道に迷った？', opts: ['別の街の地図を見ていたから', '電車を乗り間違えたから', 'ホテルの名前を忘れたから'], ok: 0, f: { pre: 'That', gap: 'explains a lot', post: '.', line: 6 },
    sound: 'where are you trying to → where’re ya tryna', note: 'trying to は「トライナ」。会話では、to がほとんど消えます。' }, ['It should be right here.', 'ここにあるはず', 2], ['That explains a lot.', 'それで、いろいろ分かった', 6]),
  kp({ id: 'm14', d: 2.4, title: 'Just a trim', ja: '美容院で', img: 'x_salon', lines: [
    ['b', 'So, what are we doing today?', '今日は、どうしましょう？'],
    ['a', 'Just a trim, please. Two centimeters, no more.', '毛先だけ、お願いします。2センチで、それ以上はなしで。'],
    ['b', 'Two centimeters. Got it. Have you ever thought about bangs?', '2センチ。了解です。前髪をつくろうと思ったことは？'],
    ['a', 'Once. I was going through a breakup.', '一度だけ。失恋したときに。'],
    ['b', 'Say no more. No bangs.', 'もう何も言わないで。前髪は、なしで。'],
    ['a', 'So? How does it look?', 'それで？ どんな感じですか？'],
    ['b', "It's beautiful. And it'll grow back by Christmas.", 'きれいですよ。それに、クリスマスまでには、また伸びます。']],
    q: '彼女が頼んだのは？', opts: ['毛先を少しだけ切ること', '前髪をつくること', '短く切ること'], ok: 0, f: { pre: 'Have you ever', gap: 'thought about', post: 'bangs?', line: 2 },
    sound: 'what are we doing → whadda we doin’', note: 'what are は「ワダ」。thought about は、t がつながって「ソータバウ」に近くなります。' }, ['Just a trim.', '毛先だけ（切ってください）', 1], ['Say no more.', 'もう何も言わないで、分かった', 4]),
  kp({ id: 'm15', d: 2.2, title: 'The secret ingredient', ja: 'おばあさんのスープ', img: 'x_kitchen', lines: [
    ['a', 'Mmm. What smells so good?', 'うーん。何の匂い？ すごくいい匂い。'],
    ['b', "My grandmother's onion soup. It's a family secret.", 'うちの祖母の、オニオンスープ。門外不出の味なんだ。'],
    ['a', "Ooh. What's in it?", 'へえ。何が入ってるの？'],
    ['b', "Onions, butter, a little wine. And one thing I can't tell you.", '玉ねぎ、バター、ワインを少し。それと、言えないものがひとつ。'],
    ['a', 'Is it in this box? The one that says "instant soup"?', 'この箱の中身？「インスタントスープ」って書いてある。'],
    ['b', 'My grandmother was a very busy woman.', '祖母は、とても忙しい人だったんだ。'],
    ['a', 'Can I have seconds?', 'おかわり、もらっていい？']],
    q: '秘密の材料は、なんだった？', opts: ['インスタントスープ', '赤ワイン', '特別なバター'], ok: 0, f: { pre: 'And one thing', gap: "I can't tell", post: 'you.', line: 3 },
    sound: 'What’s in it? → whatsinnit', note: 'can と can’t は、t ではなく強さで聞き分けます。can は弱く短く、can’t は強く長く。' }, ["What's in it?", '何が入ってるの？', 2], ['have seconds', 'おかわりする', 6]),
  kp({ id: 'm16', d: 2.7, title: 'Five minutes', ja: '開演5分前', img: 'x_stage', lines: [
    ['a', 'Five minutes, everybody. This is your five-minute call.', 'みなさん、5分前です。開演5分前。'],
    ['b', 'Thank you, five. Has anyone seen my left shoe?', '5分、了解。誰か、僕の左の靴、見なかった？'],
    ['a', 'What does it look like?', 'どんな靴？'],
    ['b', 'Like the right one.', '右のと、同じ。'],
    ['a', 'Is it the one holding the door open?', 'ドアに挟まってる、あれのこと？'],
    ['b', 'Who uses a shoe as a doorstop?', '誰だよ、靴をドアストッパーにするのは。'],
    ['a', 'You did. Yesterday. Places, please!', 'あなた。昨日。はい、位置について！']],
    q: '靴は、どこにあった？', opts: ['ドアに挟まっていた', '客席に落ちていた', 'かばんの中にあった'], ok: 0, f: { pre: 'Is it the one', gap: 'holding the door open', post: '?', line: 4 },
    sound: 'has anyone seen → ’zanyone seen', note: 'Has の h は、よく消えます。Places, please! は「位置について」。開演の直前に、舞台監督が言う言葉です。' }, ['What does it look like?', 'どんな見た目？', 2], ['Places, please!', '位置について！（開演直前の合図）', 6]),
  kp({ id: 'm17', d: 2.2, title: "You're on mute", ja: 'オンライン会議', img: 't_nora', lines: [
    ['a', "Hi, Ben! I can see you, but I can't hear you.", 'もしもし、ベン！ 顔は見えるけど、声が聞こえない。'],
    ['a', "You're on mute. The little microphone, bottom left.", 'ミュートになってる。左下の、小さいマイク。'],
    ['b', "Is that better? Sorry. So, yeah, that's my idea.", 'これでどう？ ごめん。で、まあ、それが僕の案です。'],
    ['a', 'I love it. Could you say it one more time?', 'すごくいい。もう一回、言ってもらえる？'],
    ['b', 'Sure. Which part?', 'いいよ。どの部分？'],
    ['a', 'Everything after "hi."', '「もしもし」の、あと全部。']],
    q: '彼女に聞こえていたのは？', opts: ['ほとんど何も聞こえていなかった', '最初の案だけ', '最後まで、全部'], ok: 0, f: { pre: 'Could you say it', gap: 'one more time', post: '?', line: 3 },
    sound: 'Could you → couldja', note: 'Could you は「クジュ」。d と y が合わさると、j の音になります。' }, ["You're on mute.", 'ミュートになってるよ', 1], ['one more time', 'もう一回', 3]),
  kp({ id: 'm18', d: 2.3, title: 'Where to?', ja: 'タクシーで空港へ', img: 'x_taxi', lines: [
    ['a', 'Hey there. Where to?', 'こんばんは。どちらまで？'],
    ['b', "The airport, please. My flight's at six.", '空港まで。6時の便なんです。'],
    ['a', "Six? Honey, it's a quarter past five.", '6時？ お客さん、いま5時15分よ。'],
    ['b', 'I know. Is there any chance we can make it?', '分かってます。間に合う可能性は、ありますか？'],
    ['a', "There's always a chance. Are you scared of flying?", '可能性は、いつだってある。飛ぶのは怖い？'],
    ['b', 'A little bit, yeah.', 'ええ、少し。'],
    ['a', 'Good. You can practice now. Put your seat belt on.', 'ちょうどいい。今から練習できるよ。シートベルトを締めて。']],
    q: '今、何時？', opts: ['5時15分', '6時15分', '4時45分'], ok: 0, f: { pre: "it's", gap: 'a quarter past', post: 'five.', line: 2 },
    sound: 'quarter past → quorder past', note: 'quarter の t は、「ダ」に近い音になります。a quarter past five は5時15分、a quarter to five なら4時45分。' }, ['make it', '間に合う', 3], ['be scared of…', '〜が怖い', 4]),
  kp({ id: 'm19', d: 2.4, title: 'It runs small', ja: '小さめの上着', img: 'x_shop', lines: [
    ['b', 'Excuse me, do you have this in a large?', 'すみません、これのLサイズはありますか？'],
    ['a', 'That is a large. It runs small.', 'それがLです。小さめの作りなんです。'],
    ['b', 'Oh. An extra large, then?', 'ああ。じゃあ、XLは？'],
    ['a', "That's the one you're wearing.", '今、着ていらっしゃるのがXLです。'],
    ['b', 'Right. Does it look okay, at least?', 'なるほど。せめて、似合ってはいますか？'],
    ['a', 'You look great. Just try not to breathe.', 'とてもすてきです。ただ、なるべく息をしないで。'],
    ['b', "I'll take it.", 'これ、ください。']],
    q: '彼が着ているのは？', opts: ['XLサイズ', 'Lサイズ', 'Mサイズ'], ok: 0, f: { pre: 'Excuse me, do you have', gap: 'this in a large', post: '?', line: 0 },
    sound: 'this in a → thissinuh', note: 'this in a は、つながって「ディスィナ」。サイズや色をたずねるときは、in を使います。' }, ['It runs small.', '小さめの作りです', 1], ["I'll take it.", 'これ、ください', 6]),
  kp({ id: 'm20', d: 2.6, title: 'Down the middle', ja: '割り勘', img: 'f_table', lines: [
    ['b', 'So, should we just split it down the middle?', 'じゃあ、ちょうど半分ずつにする？'],
    ['a', 'Well, I only had a salad.', 'うーん、私、サラダしか食べてないんだけど。'],
    ['b', 'A salad, three glasses of wine, and most of my fries.', 'サラダと、ワイン3杯と、僕のポテトをほとんどね。'],
    ['a', 'Down the middle sounds fair.', '半分ずつが、公平だね。'],
    ['b', "That's what I thought.", 'だと思った。'],
    ['a', "Next time, it's on me. I promise.", '次は、私のおごり。約束する。'],
    ['b', 'You said that last time.', 'この前も、そう言ってたよ。']],
    q: '支払いは、どうなった？', opts: ['半分ずつ払う', '彼女が全部払う', '食べた分だけ払う'], ok: 0, f: { pre: "That's", gap: 'what I thought', post: '.', line: 4 },
    sound: 'what I thought → whuddeye thought', note: 'what の t は、うしろの I とつながって「ワライ」のようになります。' }, ['split it down the middle', '半分ずつ払う', 0], ["Next time, it's on me.", '次は、私のおごり', 5]),
  kp({ id: 'm21', d: 2.5, title: 'The third one', ja: '下の階の人', img: 'f_landing', lines: [
    ['b', 'Hi. I live downstairs. Is somebody jumping up here?', 'どうも。下の階の者です。誰か、跳びはねてます？'],
    ['a', "I'm so sorry. I'm a dancer. I was practicing.", '本当にすみません。ダンサーなんです。練習していて。'],
    ['b', 'At six in the morning?', '朝の6時に？'],
    ['a', "The show's tonight, and there's this one jump I keep getting wrong.", '今夜が本番で、どうしてもうまくいかないジャンプがひとつあって。'],
    ['b', 'Well, the third one was the best.', 'まあ、3回目のが、いちばんよかったですよ。'],
    ['a', 'Really? You could tell?', '本当に？ 分かるんですか？'],
    ['b', "My lamp didn't move. Good luck tonight.", 'うちのランプが、揺れなかったので。今夜、がんばって。']],
    q: '彼は、なぜ3回目がよかったと分かった？', opts: ['ランプが揺れなかったから', '上まで見に来ていたから', '音楽が聞こえたから'], ok: 0, f: { pre: "there's this one jump", gap: 'I keep getting wrong', post: '.', line: 3 },
    sound: 'keep getting → keep gedding', note: 'getting の t は「ディ」に近い音。keep + -ing は「何度も〜してしまう」です。舞台に出る人には、Break a leg! とも言います。' }, ['I keep getting it wrong.', '何度やっても、まちがえる', 3], ['You could tell?', '分かったの？', 5]),
  kp({ id: 'm22', d: 2.9, title: 'The front row', ja: 'オーディション', img: 'x_studio', lines: [
    ['a', 'Thank you, that was lovely. Can you do a cartwheel?', 'ありがとう、すてきでした。側転は、できますか？'],
    ['b', 'In these pants?', 'このズボンで？'],
    ['a', 'Is that a problem?', '何か問題でも？'],
    ['b', 'Not for me. Maybe for the front row.', '僕は平気です。最前列の人には、あるかも。'],
    ['a', 'Fair enough. Any experience with animals?', 'なるほど。動物と仕事をした経験は？'],
    ['b', 'I have two roommates.', 'ルームメイトが、二人います。'],
    ['a', "You're hired. We start Monday.", '採用です。月曜から始めます。']],
    q: 'オーディションの結果は？', opts: ['採用された', '不採用だった', 'もう一度、踊ることになった'], ok: 0, f: { pre: 'Any', gap: 'experience with', post: 'animals?', line: 4 },
    sound: 'Do you have any experience → Any experience', note: '会話では、文の頭の Do you have がまるごと消えて、Any…? だけで質問になります。' }, ['Fair enough.', 'なるほど、もっともです', 4], ["You're hired.", '採用です', 6]),
  kp({ id: 'm23', d: 2.6, title: 'The last umbrella', ja: '透明の傘', img: 'k_claire', lines: [
    ['b', 'Excuse me. I think you have my umbrella.', 'すみません。それ、僕の傘だと思うんですが。'],
    ['a', 'This one? How can you tell?', 'これ？ どうして分かるんですか？'],
    ['b', "It's clear plastic, with a white handle.", '透明のビニールで、持ち手が白くて。'],
    ['a', 'Look around. They all are.', 'まわりを見て。みんなそうですよ。'],
    ['b', 'Mine had a little scratch. Right there.', '僕のには、小さい傷があったんです。ほら、そこ。'],
    ['a', "Oh no. Then whose is that one you're holding?", 'うそ。じゃあ、あなたが持ってるそれは、誰の？'],
    ['b', "I was hoping you wouldn't ask.", '聞かれないといいなと思ってました。']],
    q: '二人の傘は、どうなっていた？', opts: ['どちらも、ほかの人の傘だった', 'どちらも、自分の傘だった', '彼女だけが、まちがえていた'], ok: 0, f: { pre: 'I was hoping', gap: "you wouldn't ask", post: '.', line: 6 },
    sound: 'wouldn’t ask → wouldn’ask', note: 'wouldn’t の t は、ほとんど聞こえません。I was hoping… は、やわらかく本音を言うときの形です。' }, ['How can you tell?', 'どうして分かるの？', 1], ['Look around.', 'まわりを見て', 3])
);
SCENES.fr.push(
  kp({ id: 'n13', d: 1.3, title: "C'est complet", ja: 'レストランで', img: 'f_table', lines: [
    ['b', "Bonsoir, une table pour deux, s'il vous plaît.", 'こんばんは。二人なんですが、席はありますか。'],
    ['a', 'Vous avez réservé ?', 'ご予約は？'],
    ['b', 'Non, malheureusement.', 'いえ、残念ながら。'],
    ['a', "Désolée, monsieur, c'est complet ce soir.", '申し訳ありません、今夜は満席です。'],
    ['b', 'Et cette table, là ?', 'じゃあ、あの席は？'],
    ['a', "C'est la mienne. C'est ma pause.", '私のです。今、休憩なので。'],
    ['b', 'Ah. Bon appétit !', 'ああ。どうぞ、ごゆっくり！']],
    q: '空いている席は、誰の席？', opts: ['店員さんの席', '予約した人の席', '彼の友達の席'], ok: 0, f: { pre: "c'est", gap: 'complet', post: 'ce soir.', line: 3 },
    sound: 'une table pour deux → une tabl’ pour deux', note: 'table の最後は「ブル」と息だけ。C’est complet は「満席、満室」。ホテルでも、劇場でも使います。' }, ["C'est complet.", '満席です、満室です', 3], ['Vous avez réservé ?', 'ご予約は？', 1]),
  kp({ id: 'n14', d: 1.5, title: 'La deuxième à droite', ja: '駅への道', img: 'x_lost', lines: [
    ['b', 'Excusez-moi, je cherche la gare.', 'すみません、駅を探しているんです。'],
    ['a', "C'est tout droit, puis la deuxième à droite.", 'まっすぐ行って、2つ目を右です。'],
    ['b', 'Tout droit, puis la deuxième à gauche.', 'まっすぐ行って、2つ目を左。'],
    ['a', 'Non, à droite !', 'いえ、右！'],
    ['b', "Pardon. C'est loin, à pied ?", 'すみません。歩くと、遠いですか？'],
    ['a', 'Dix minutes. Pour vous… disons vingt.', '10分。あなたなら……まあ、20分ですね。']],
    q: '駅へは、どう行く？', opts: ['まっすぐ行って、2つ目を右', 'まっすぐ行って、2つ目を左', '最初の角を右'], ok: 0, f: { pre: "C'est tout droit, puis", gap: 'la deuxième à droite', post: '.', line: 1 },
    sound: 'tout droit ↔ à droite', note: 'à droite（右）は最後に t の音が聞こえて、tout droit（まっすぐ）は聞こえません。この t ひとつで、行き先が変わります。' }, ['tout droit', 'まっすぐ', 1], ["C'est loin, à pied ?", '歩くと遠いですか？', 4]),
  kp({ id: 'n15', d: 1.4, title: 'Juste les pointes', ja: '美容院で', img: 'x_salon', lines: [
    ['b', "Alors, qu'est-ce qu'on fait aujourd'hui ?", 'さて、今日はどうしましょう？'],
    ['a', "Juste les pointes, s'il vous plaît.", '毛先だけ、お願いします。'],
    ['b', 'Deux centimètres ?', '2センチくらい？'],
    ['a', 'Oui, pas plus !', 'はい、それ以上はだめです！'],
    ['b', "D'accord. Et vous faites quoi, dans la vie ?", '了解です。で、お仕事は？'],
    ['a', 'Je suis danseuse.', 'ダンサーです。'],
    ['b', 'Ah. Alors surtout, ne bougez pas.', 'ああ。じゃあ、絶対に動かないで。']],
    q: '切るのは、どのくらい？', opts: ['2センチだけ', '肩まで', '前髪だけ'], ok: 0, f: { pre: '', gap: 'Juste les pointes', post: ", s'il vous plaît.", line: 1 },
    sound: 'qu’est-ce qu’on fait → keskon fait', note: 'Qu’est-ce qu’on は「ケスコン」と一息です。Vous faites quoi dans la vie ? は「お仕事は？」。' }, ['juste les pointes', '毛先だけ', 1], ['Ne bougez pas.', '動かないでください', 6]),
  kp({ id: 'n16', d: 1.7, title: 'Il manque un papier', ja: '役所の窓口', img: 'x_office', lines: [
    ['a', 'Bonjour. Voilà mon dossier. Il est complet, cette fois.', 'こんにちは。書類です。今度は、全部そろっています。'],
    ['b', 'Passeport, photo, facture… Il manque un papier.', 'パスポート、写真、領収書……1枚、足りませんね。'],
    ['a', 'Lequel ?', 'どれですか？'],
    ['b', 'Le papier qui dit que le dossier est complet.', '「書類は全部そろっています」という書類です。'],
    ['a', 'Vous plaisantez ?', '冗談ですよね？'],
    ['b', 'Oui. Signez ici.', 'はい。ここにサインを。'],
    ['a', "Vous m'avez fait peur !", 'びっくりさせないでください！'],
    ['b', "C'est mon moment préféré de la journée.", '一日でいちばん、好きな時間なんです。']],
    q: '書類は、どうだった？', opts: ['全部そろっていた', '1枚足りなかった', '写真が古かった'], ok: 0, f: { pre: '', gap: 'Il manque', post: 'un papier.', line: 1 },
    sound: 'Il manque un papier → i’ manque un papier', note: 'il の l は、子音の前でよく消えます。Il manque… は「〜が足りない」。役所で、いちばん聞きたくない言葉です。' }, ['Il manque…', '〜が足りない', 1], ['Vous plaisantez ?', '冗談ですよね？', 4]),
  kp({ id: 'n17', d: 1.6, title: 'Commencez maintenant', ja: 'のどが痛い', img: 'f_doctor', lines: [
    ['a', 'Bonjour, je vous écoute.', 'こんにちは。どうされましたか？'],
    ['b', "J'ai mal à la gorge depuis deux jours.", '2日前から、のどが痛くて。'],
    ['a', 'Vous avez de la fièvre ?', '熱はありますか？'],
    ['b', 'Non, mais je tousse la nuit.', 'いえ。でも、夜に咳が出ます。'],
    ['a', 'Un sirop, trois fois par jour. Et ne parlez plus.', 'シロップを、1日3回。それから、もう話さないこと。'],
    ['b', 'Pendant combien de temps ?', 'どのくらいの間ですか？'],
    ['a', 'Commencez maintenant.', '今から、始めてください。']],
    q: 'シロップは、1日に何回？', opts: ['3回', '2回', '1回'], ok: 0, f: { pre: 'Un sirop,', gap: 'trois fois par jour', post: '.', line: 4 },
    sound: 'trois fois → troi foi', note: 'trois の s も、fois の s も読みません。「トロワ・フォワ」。' }, ["J'ai mal à la gorge.", 'のどが痛い', 1], ['trois fois par jour', '1日3回', 4]),
  kp({ id: 'n18', d: 1.6, title: 'Moins le quart', ja: 'タクシーで駅へ', img: 'x_taxi', lines: [
    ['a', 'Bonsoir ! On va où ?', 'こんばんは！ どちらまで？'],
    ['b', "Gare de Lyon, s'il vous plaît. Mon train est à vingt heures.", 'リヨン駅まで。20時の電車なんです。'],
    ['a', 'Vingt heures ? Il est moins le quart !', '20時？ もう15分前ですよ！'],
    ['b', 'Je sais. On a le temps ?', '分かってます。間に合いますか？'],
    ['a', 'Avec moi, oui. Attachez votre ceinture.', '私となら、ええ。シートベルトを締めて。'],
    ['b', 'Vous roulez toujours aussi vite ?', 'いつも、こんなに飛ばすんですか？'],
    ['a', "Non. Aujourd'hui, je fais attention.", 'いいえ。今日は、気をつけています。']],
    q: '今、何時？', opts: ['19時45分', '20時15分', '19時15分'], ok: 0, f: { pre: 'Il est', gap: 'moins le quart', post: '!', line: 2 },
    sound: 'Il est → ilé', note: 'moins le quart は「15分前」。20時の話なので、19時45分です。et quart なら「15分過ぎ」。' }, ['On a le temps ?', '間に合う？ 時間ある？', 3], ['moins le quart', '（〜時の）15分前', 2]),
  kp({ id: 'n19', d: 1.4, title: 'Taille unique', ja: 'フリーサイズ', img: 'x_shop', lines: [
    ['b', 'Vous avez cette veste en plus grand ?', 'この上着の、大きいサイズはありますか？'],
    ['a', "Ah non, c'est une taille unique.", 'いえ、フリーサイズなんです。'],
    ['b', 'Unique pour qui ?', '誰にとってのフリーですか？'],
    ['a', 'Essayez, essayez ! Alors ?', 'まあ、着てみてください！ どうです？'],
    ['b', 'Je ne peux plus lever les bras.', '腕が、もう上がりません。'],
    ['a', "C'est parfait. Les bras en bas, c'est très élégant.", '完璧です。腕は下ろしたほうが、とてもエレガントですよ。']],
    q: '上着のサイズは、どうだった？', opts: ['小さすぎた', '大きすぎた', 'ぴったりだった'], ok: 0, f: { pre: '', gap: 'Je ne peux plus', post: 'lever les bras.', line: 4 },
    sound: 'je ne peux plus → ch’peux plu', note: '会話では ne が消えます。plus の s を読まないときは「もう〜ない」の意味です。' }, ['en plus grand', 'もっと大きいサイズで', 0], ['Je ne peux plus…', 'もう〜できない', 4]),
  kp({ id: 'n20', d: 1.5, title: 'Une carte', ja: '管理人さんと荷物', img: 'f_gardien', lines: [
    ['a', 'Bonjour ! Vous avez un colis pour moi ?', 'こんにちは！ 私あての荷物、届いていますか？'],
    ['b', 'Oui, il est arrivé hier. Avec une carte.', 'ええ、昨日届きました。カードつきで。'],
    ['a', "Une carte ? Vous l'avez lue ?", 'カード？ 読んだんですか？'],
    ['b', 'Moi ? Jamais. Bon anniversaire !', '私が？ まさか。お誕生日おめでとう！'],
    ['a', "Merci. Et qu'est-ce qu'il y a dedans ?", 'どうも。で、中身はなんでした？'],
    ['b', "Un pull bleu. Enfin, j'imagine.", '青いセーター。いや、たぶんですよ。']],
    q: '管理人さんは、実は何をした？', opts: ['カードを読んで、中も見た', '荷物をなくした', '荷物を送り返した'], ok: 0, f: { pre: "Et qu'est-ce qu'il y a", gap: 'dedans', post: '?', line: 4 },
    sound: 'qu’est-ce qu’il y a → keskya', note: 'Qu’est-ce qu’il y a は、会話では「ケスキヤ」。「どうしたの？」の意味でも、毎日使います。' }, ['Bon anniversaire !', 'お誕生日おめでとう！', 3], ["Enfin, j'imagine.", 'いや、たぶんね', 5]),
  kp({ id: 'n21', d: 1.3, title: "Je te l'avais dit", ja: '熱いスープ', img: 'x_kitchen', lines: [
    ['a', "Ça sent bon ! C'est quoi ?", 'いい匂い！ なあに、それ？'],
    ['b', "Une soupe à l'oignon. Encore cinq minutes.", 'オニオンスープ。あと5分。'],
    ['a', 'Je peux goûter ?', '味見していい？'],
    ['b', "Attention, c'est très chaud !", '気をつけて、すごく熱いよ！'],
    ['a', "Aïe ! C'est brûlant !", 'あつっ！ やけどする！'],
    ['b', "Je te l'avais dit. Alors, c'est bon ?", '言ったのに。で、おいしい？'],
    ['a', 'Je crois. Je ne sens plus rien.', 'たぶん。もう、何も感じない。']],
    q: '彼女は、なぜ味が分からない？', opts: ['舌をやけどしたから', '風邪をひいているから', 'まだ食べていないから'], ok: 0, f: { pre: '', gap: "Je te l'avais dit", post: '.', line: 5 },
    sound: 'je te l’avais dit → j’te l’avais dit', note: 'je te は、会話では「シュトゥ」とくっつきます。「だから言ったでしょ」という一言です。' }, ['Ça sent bon !', 'いい匂い！', 0], ["Je te l'avais dit.", 'だから言ったのに', 5]),
  kp({ id: 'n22', d: 1.9, title: 'Le mot interdit', ja: '劇場の言い伝え', img: 'x_stage', lines: [
    ['b', 'Vous pouvez me passer la corde ?', 'そのロープ、取ってもらえます？'],
    ['a', 'Chut ! On ne dit jamais ce mot au théâtre !', 'しーっ！ その言葉は、劇場では絶対に言っちゃだめ！'],
    ['b', 'Ah bon ? Pourquoi ?', 'そうなんですか？ なぜ？'],
    ['a', 'Ça porte malheur.', '縁起が悪いの。'],
    ['b', "D'accord. Alors, bonne chance !", '分かりました。じゃあ、幸運を！'],
    ['a', 'Non ! Ça non plus !', 'だめ！ それも！'],
    ['b', "Mais alors, qu'est-ce qu'on dit ?", 'じゃあ、なんて言うんですか？'],
    ['a', 'On dit merde. Et surtout, pas merci.', '「メルド」って言うの。で、絶対に「ありがとう」とは返さない。']],
    q: '劇場で言ってはいけないのは？', opts: ['「ロープ」という言葉', '「開演」という言葉', '「おやすみ」という言葉'], ok: 0, f: { pre: 'Ça', gap: 'porte malheur', post: '.', line: 3 },
    sound: 'on ne dit jamais → on dit jamais', note: 'on のあとの ne は、ほとんど聞こえません。merde は、ふだんは汚い言葉。でも劇場では「幸運を」の意味です。ダンサーどうしも、本番前に言い合います。' }, ['Ça porte malheur.', '縁起が悪い', 3], ['Ah bon ?', 'そうなんですか？', 2]),
  kp({ id: 'n23', d: 1.6, title: 'Monter le son', ja: '夜の呼び鈴', img: 'f_landing', lines: [
    ['b', "Bonsoir. C'est vous, la musique ?", 'こんばんは。この音楽は、お宅ですか？'],
    ['a', "Oh, pardon ! C'est trop fort ?", 'あ、すみません！ うるさいですか？'],
    ['b', "Non, non. C'est quoi, le titre ?", 'いえいえ。曲の名前は、なんですか？'],
    ['a', "C'est une vieille chanson japonaise.", '日本の、古い歌です。'],
    ['b', 'Vous pouvez monter le son ?', '音を上げてもらえますか？'],
    ['a', 'Avec plaisir. Vous voulez un thé ?', '喜んで。お茶でも、いかがですか？']],
    q: '彼は、何をしに来た？', opts: ['曲の名前を聞きに来た', 'うるさいと言いに来た', 'お茶を飲みに来た'], ok: 0, f: { pre: 'Vous pouvez', gap: 'monter le son', post: '?', line: 4 },
    sound: 'qu’est-ce que c’est → c’est quoi', note: 'C’est quoi ? は、会話での「何？」。monter le son は「音を大きくする」、baisser le son は「小さくする」。' }, ['monter le son', '音を大きくする', 4], ["C'est trop fort ?", '音が大きすぎますか？', 1])
);
const ln = (en, ja, who = 'a') => ({ who, en, ja });
LISTEN.push(
  kp({ id: 'l17', d: 2.3, title: 'The bridge', ja: 'タクシーの運転手', img: 'x_taxi', lines: [ln("Traffic's terrible tonight, so I'm gonna take the bridge instead of the tunnel.", '今夜は道がひどく混んでるから、トンネルじゃなくて橋を行くね。'), ln("It's longer, but at least you get the view. No extra charge for the view.", '遠回りだけど、景色は見られるよ。景色の追加料金は、なし。')],
    q: '運転手は、どの道を行く？', opts: ['橋', 'トンネル', '高速道路'], ok: 0, f: { pre: "I'm", gap: 'gonna take the bridge', post: 'instead of the tunnel.', line: 0 }, sound: 'instead of the → insteada the', note: 'instead of は「インステダ」。A instead of B は「Bではなく、A」。行くのは橋です。' }, ['instead of…', '〜の代わりに、〜ではなく', 0], ['at least', '少なくとも', 1]),
  kp({ id: 'l18', d: 2.4, title: 'Half price', ja: '店員さんの案内', img: 'x_shop', lines: [ln('Everything on this rack is half price, except the jackets.', 'このラックのものは、上着以外、全部半額です。'), ln("Oh, and that one's not for sale. That's my coat.", 'あ、それは売り物じゃないです。私のコートです。')],
    q: '半額ではないのは？', opts: ['上着', 'スカート', '全部半額'], ok: 0, f: { pre: 'Everything on this rack is', gap: 'half price, except', post: 'the jackets.', line: 0 }, sound: 'half price → haf price', note: 'half の l は読みません。except は「〜以外」。accept と音が似ていますが、うしろに例外が来ます。' }, ['half price', '半額', 0], ['not for sale', '売り物ではない', 1]),
  kp({ id: 'l19', d: 2.5, title: 'Forty minutes', ja: 'スープの作り方', img: 'x_kitchen', lines: [ln('First, you chop the onions. Then you cry.', 'まず、玉ねぎを刻む。それから、泣く。'), ln("Then you put them in the butter, on low heat, for forty minutes. And no, you can't rush it. I've tried.", 'それからバターに入れて、弱火で40分。だめだめ、急げないんだ。試したことがあるから。')],
    q: '玉ねぎを炒める時間は？', opts: ['40分', '14分', '4分'], ok: 0, f: { pre: 'on low heat, for', gap: 'forty minutes', post: '.', line: 1 }, sound: 'forty ↔ fourteen', note: 'forty は前を強く「フォーディ」、fourteen はうしろを強く「フォーティーン」。強さの場所で聞き分けます。' }, ['on low heat', '弱火で', 1], ["You can't rush it.", '急いではできない', 1]),
  kp({ id: 'l20', d: 2.8, title: 'Lost and found', ja: '忘れ物センター', img: 'x_office', lines: [ln("So that's one black umbrella, left on the subway, last Tuesday.", 'つまり、黒い傘が1本、地下鉄に置き忘れ、先週の火曜ですね。'), ln("Ma'am, I've got two hundred black umbrellas back here. You're going to have to be more specific.", 'あのですね、ここには黒い傘が200本あるんです。もっと詳しく言っていただかないと。')],
    q: '係の人が困っているのは、なぜ？', opts: ['黒い傘が多すぎるから', '傘がこわれているから', '電車が止まっているから'], ok: 0, f: { pre: "You're", gap: 'going to have to', post: 'be more specific.', line: 1 }, sound: 'going to have to → gonna hafta', note: 'going to have to は「ガナ・ハフタ」と一息で。言いにくいことを頼むときの、少しやわらかい言い方です。' }, ['Can you be more specific?', 'もっと具体的に言ってもらえますか？', 1])
);
window.LISTEN_FR = [
  kp({ id: 'lf01', d: 1.4, title: 'Le cabinet est fermé', ja: 'お医者さんの留守電', img: 's_machine', lines: [ln("Bonjour, vous êtes bien au cabinet du docteur Morel. Le cabinet est fermé aujourd'hui.", 'こんにちは、モレル医院です。本日は休診です。'), ln('Rappelez demain, à partir de huit heures trente. Merci.', '明日の8時30分以降に、おかけ直しください。')],
    q: 'いつ、かけ直せばいい？', opts: ['明日の8時半以降', '今日の午後', '明日の午後8時'], ok: 0, f: { pre: 'à partir de', gap: 'huit heures trente', post: '.', line: 1 }, sound: 'vous êtes bien au… → vouzêt’ bien au', note: 'vous êtes bien au… は、留守電の「こちらは〜です」。à partir de は「〜から、以降」。' }, ['à partir de…', '〜以降、〜から', 1]),
  kp({ id: 'lf02', d: 1.7, title: 'Voie sept', ja: '駅のアナウンス', img: 'f_rer', lines: [ln("Votre attention, s'il vous plaît. Le train pour Lyon partira voie sept, et non voie trois.", 'お知らせいたします。リヨン行きの電車は、3番線ではなく、7番線から発車します。'), ln('Attention à la marche en montant dans le train.', 'ご乗車の際は、段差にお気をつけください。')],
    q: 'リヨン行きは、何番線から？', opts: ['7番線', '3番線', '13番線'], ok: 0, f: { pre: 'Le train pour Lyon partira', gap: 'voie sept', post: ', et non voie trois.', line: 0 }, sound: 'voie sept ↔ voie trois', note: 'voie は「〜番線」。et non… は「〜ではなく」。最後まで聞かないと、反対のホームに行ってしまいます。' }, ['Attention à la marche.', '段差にお気をつけください', 1]),
  kp({ id: 'lf03', d: 1.3, title: 'Deux euros le kilo', ja: '市場のかけ声', img: 'f_market', v: 'momo', lines: [ln("Allez, mesdames ! Deux euros le kilo, les clémentines ! Goûtez, c'est du sucre !", 'さあ、奥さん方！ クレマンチーヌ、1キロ2ユーロ！ 味見して、砂糖みたいに甘いよ！'), ln('Et pour vous, trois kilos, cinq euros !', 'お客さんには、3キロで5ユーロ！')],
    q: '3キロ買うと、いくら？', opts: ['5ユーロ', '6ユーロ', '3ユーロ'], ok: 0, f: { pre: 'Et pour vous,', gap: 'trois kilos', post: ', cinq euros !', line: 1 }, sound: 'deux euros → deuzeuro', note: 'deux euros は、s と x の音がつながって「ドゥズーロ」。trois euros は「トロワズーロ」。' }, ['deux euros le kilo', '1キロ2ユーロ', 0]),
  kp({ id: 'lf04', d: 1.6, title: "Pas d'eau demain", ja: '管理人さんからの知らせ', img: 'f_gardien', v: 'dasilva', lines: [ln("Bonjour, c'est le gardien. Demain matin, il n'y aura pas d'eau, de neuf heures à midi.", 'こんにちは、管理人です。明日の朝、9時から正午まで、水が出ません。'), ln('Pensez à remplir une bouteille ce soir. Bonne soirée !', '今夜のうちに、ボトルに水をくんでおいてくださいね。よい夜を！')],
    q: '水が止まるのは、いつ？', opts: ['明日の9時から12時まで', '今夜、ひと晩じゅう', '明日の午後'], ok: 0, f: { pre: "il n'y aura pas d'eau,", gap: 'de neuf heures à midi', post: '.', line: 0 }, sound: 'neuf heures → neuveur', note: 'neuf の f は、heures の前だと v の音になります。「ヌヴール」。' }, ["Il n'y aura pas d'eau.", '水が出なくなります', 0], ['Pensez à…', '〜するのを忘れずに', 1]),
  kp({ id: 'lf05', d: 1.5, title: 'La météo', ja: 'ラジオの天気予報', img: 'k_claire', lines: [ln("Demain, il fera gris toute la journée, avec un peu de pluie l'après-midi.", '明日は一日じゅう曇りで、午後は少し雨が降るでしょう。'), ln('Il fera huit degrés. Prenez un parapluie, et du courage.', '気温は8度。傘と、元気を持ってお出かけください。')],
    q: '明日の天気は？', opts: ['くもりで、午後に少し雨', '朝から晴れ', '一日じゅう雪'], ok: 0, f: { pre: 'Demain,', gap: 'il fera gris', post: 'toute la journée.', line: 0 }, sound: 'il fera gris', note: '天気は il fait…、明日のことなら il fera…。gris は「灰色」、つまり曇りです。' }, ['il fera…', '（天気が）〜でしょう', 0], ['toute la journée', '一日じゅう', 0]),
  kp({ id: 'lf06', d: 1.8, title: 'Trop de soupe', ja: 'コレットからの電話', img: 'f_colette', v: 'colette', lines: [ln("Allô, c'est Colette. J'ai encore fait trop de soupe, comme d'habitude.", 'もしもし、コレットよ。いつものように、またスープを作りすぎちゃったの。'), ln("Si vous avez faim, montez ! Et apportez un bol, je n'en ai plus de propre.", 'おなかがすいてたら、上がってきて！ それと、お椀を持ってきてね。きれいなのが、もうないの。')],
    q: '何を持っていけばいい？', opts: ['お椀', 'スープ', 'パン'], ok: 0, f: { pre: 'Et apportez', gap: 'un bol', post: ", je n'en ai plus de propre.", line: 1 }, sound: 'comme d’habitude → comme d’hab', note: 'comme d’habitude（いつものように）は、友達どうしだと comme d’hab と短くなります。bol は、カフェオレも飲む大きなお椀です。' }, ["comme d'habitude", 'いつものように', 0], ['Si vous avez faim…', 'おなかがすいていたら', 1]),
  kp({ id: 'lf07', d: 1.7, title: 'Dans dix minutes', ja: '閉店のお知らせ', img: 's_june', lines: [ln('Chers clients, votre magasin ferme ses portes dans dix minutes.', 'お客様にお知らせいたします。当店は、あと10分で閉店いたします。'), ln('Merci de vous diriger vers les caisses. Oui, vous aussi, monsieur, au rayon fromage.', 'レジのほうへお進みください。そうです、チーズ売り場の、そちらのお客様も。')],
    q: '客は、どうすればいい？', opts: ['レジに向かう', '10分待つ', 'チーズ売り場へ行く'], ok: 0, f: { pre: 'votre magasin ferme ses portes', gap: 'dans dix minutes', post: '.', line: 0 }, sound: 'dix minutes → di minutes', note: 'dix の x は、子音の前だと読みません。dans dix minutes は「10分後に」。' }, ['dans dix minutes', '10分後に', 0], ['Merci de…', '〜してください（ていねいな指示）', 1]),
  kp({ id: 'lf08', d: 1.9, title: 'Votre chien va bien', ja: '動物病院からの電話', img: 'f_vet', lines: [ln("Bonjour, c'est la clinique vétérinaire. Votre chien va très bien, vous pouvez venir le chercher.", 'こんにちは、動物病院です。ワンちゃんはとても元気ですので、お迎えに来ていただけます。'), ln('Par contre, il a mangé le sandwich de mon collègue.', 'ただ、うちの同僚のサンドイッチを食べてしまいまして。')],
    q: '犬は、何をした？', opts: ['同僚のサンドイッチを食べた', '病院から逃げ出した', '同僚をかんだ'], ok: 0, f: { pre: 'vous pouvez venir', gap: 'le chercher', post: '.', line: 0 }, sound: 'vous pouvez venir le chercher', note: 'venir chercher は「迎えに来る」。chercher だけなら「探す」です。Par contre… は、よくない知らせの前によく来ます。' }, ['venir chercher', '迎えに来る、取りに来る', 0], ['par contre', 'ただ、その代わり', 1]),
  kp({ id: 'lf09', d: 1.6, title: 'Du poisson', ja: '今日のおすすめ', img: 't_antoine', lines: [ln("Alors, aujourd'hui, en plat du jour, on a du poisson avec du riz.", 'さて、本日のおすすめは、魚とごはんです。'), ln("Et si vous n'aimez pas le poisson, on a du poisson avec des frites.", '魚がお嫌いでしたら、魚とフライドポテトがございます。')],
    q: '魚が嫌いな人には、何がある？', opts: ['やっぱり、魚', '肉とごはん', 'サラダ'], ok: 0, f: { pre: "Et si vous n'aimez pas", gap: 'le poisson', post: ', on a du poisson avec des frites.', line: 1 }, sound: 'poisson ↔ boisson', note: 'poisson は「魚」、boisson は「飲み物」。ss をひとつにした poison は「毒」です。' }, ['le plat du jour', '今日のおすすめ料理', 0]),
  kp({ id: 'lf10', d: 2.1, title: 'Patientez', ja: '電話の自動音声', img: 'x_office', lines: [ln('Pour prendre un rendez-vous, tapez un. Pour annuler, tapez deux. Pour parler à quelqu\'un, patientez.', '予約は1を、キャンセルは2を押してください。係の者と話す場合は、そのままお待ちください。'), ln("Votre temps d'attente est de quarante-cinq minutes. Merci de votre patience.", '待ち時間は、45分です。お待ちいただき、ありがとうございます。')],
    q: '係の人と話すには？', opts: ['そのまま待つ', '1を押す', '2を押す'], ok: 0, f: { pre: 'Pour parler', gap: "à quelqu'un", post: ', patientez.', line: 0 }, sound: 'quelqu’un → kelkun', note: 'tapez un は「1を押して」。patientez は「お待ちください」、attendez よりていねいです。' }, ['prendre un rendez-vous', '予約を取る', 0], ['Patientez.', 'お待ちください', 0])
];
{
  const R = (t, l) => REP[l].push(...t.trim().split('\n').map(x => { const [id, d, v, img, en, ja, r, rj, a, aj, b, bj, c, cj, why] = x.split('|'); return { id, d: +d, v, img, en, ja, right: [r, rj], wrong: [[a, aj], [b, bj], [c, cj]], why } })), P = (t, l) => PIC[l].push(...t.trim().split('\n').map(x => { const [id, d, v, en, ja, ok, no, why] = x.split('|'); return { id, d: +d, v, en, ja, ok, no: no.split(','), why } })), G = (t, l) => GRAB[l].push(...t.trim().split('\n').map(x => { const [id, d, who, en, ja, on, ok, why] = x.split('|'); return { id, d: +d, who, en, ja, on: on.split(','), ok: ok.split(','), why } }));
  R(`
re49|1.6|m|x_lost|Excuse me, do you live around here?|すみません、この辺の方ですか？|No, sorry. I'm just visiting.|いえ、すみません。旅行で来ています。|Yes, I'm leaving.|はい、出発します。|It's my first time in a hotel.|ホテルは初めてです。|About two kilometers.|2キロくらいです。|around here は「この辺り」。live を leave（出発する）と聞きまちがえないように。
re50|1.7|f|x_shop|Can I help you find anything?|何かお探しですか？|I'm just looking, thanks.|見ているだけです、ありがとう。|I found it yesterday.|昨日、見つけました。|You're welcome.|どういたしまして。|Yes, I'm helping.|はい、手伝っています。|お店でのこの一言には、I'm just looking, thanks. で十分です。
re51|1.8|F|x_taxi|Cash or card?|現金ですか、カードですか？|Card, please.|カードでお願いします。|Yes, thank you.|はい、ありがとう。|It's on the seat.|座席にあります。|Twenty minutes.|20分です。|A or B? には、どちらかで答えます。Can I tap?（かざせますか？）も使えます。
re52|1.9|m|x_salon|How short do you want it?|どのくらい短くしますか？|About two inches off, please.|2インチ（5センチ）くらい切ってください。|It's a short walk.|歩いてすぐです。|Since last summer.|去年の夏からです。|I'm not that short.|私、そんなに背は低くないです。|how short は「どのくらい短く」。inch は約2.5センチ。… off で「〜だけ切る」。
re53|2.0|f|x_shop|Do you want to try it on?|試着なさいますか？|Yes, please. Where are the fitting rooms?|はい。試着室はどこですか？|Yes, I'll try my best.|はい、全力でがんばります。|I tried to call you.|電話しようとしました。|No, I'm not tired.|いえ、疲れていません。|try on は「試着する」。try だけだと「やってみる」です。
re54|2.1|m|x_kitchen|Is there anything you don't eat?|食べられないものは、ある？|I don't eat raw onions. Everything else is fine.|生の玉ねぎだけ。ほかは大丈夫。|No, I didn't eat yet.|いえ、まだ食べていません。|Yes, it's delicious.|はい、おいしいです。|I'm full, thanks.|おなかがいっぱいです。|anything you don't eat は「食べないもの」。アレルギーがあれば、I'm allergic to… と言います。
re55|2.1|F|x_taxi|Is this your first time in the city?|この街は、初めて？|No, I was here two years ago.|いえ、2年前にも来ました。|Yes, I come every year.|はい、毎年来ます。|It's five o'clock.|5時です。|I don't have time.|時間がありません。|first time は「初めて」。Yes と答えるなら、そのあとに「毎年」は合いません。
re56|2.2|f|x_stage|You're on in two minutes. Ready?|出番まで2分。準備はいい？|Ready. How's the audience?|大丈夫。お客さんは、どう？|I'm on the train.|電車の中です。|It's two dollars.|2ドルです。|I read it already.|もう読みました。|You're on. は「あなたの出番」。舞台でもテレビでも使います。
re57|2.3|M|x_office|I'll need to see some ID.|身分証を見せてください。|Sure. Is my passport okay?|はい。パスポートでいいですか？|I have no idea.|見当もつきません。|I need it, too.|私も要ります。|Yes, I can see it.|はい、見えます。|I'll need to see… は、窓口の「〜を見せてください」。ID は「アイディー」と読みます。
re58|2.4|f|k_claire|Do you have any plans tonight?|今夜、何か予定ある？|Not yet. What did you have in mind?|まだない。何か考えてるの？|Yes, I planned it yesterday.|はい、昨日計画しました。|I don't mind.|気にしません。|The plan is on the wall.|図面は壁にあります。|What did you have in mind? は「どんなことを考えてたの？」。誘われそうなときに、ぴったりの返事です。
re59|2.5|m|x_kitchen|Could you give me a hand with this?|これ、ちょっと手伝ってくれる？|Sure, what do you need?|いいよ、何をすればいい？|My hands are clean.|手はきれいです。|On the other hand, no.|一方で、違います。|I gave it to you already.|もう渡しました。|give me a hand は「手を貸して」。本当に手を渡すわけではありません。
re60|2.6|F|k_fumiko|How do you take your coffee?|コーヒーには、何か入れます？|Just black, thanks.|ブラックで、お願いします。|I take it every morning.|毎朝、飲みます。|With both hands.|両手で。|By train, usually.|たいてい、電車で。|この take は「（砂糖やミルクを入れて）飲む」。Just black. か With milk, please. で答えます。
re61|2.7|m|x_lost|Would you mind taking a picture of me?|写真を撮ってもらえますか？|Not at all. Say cheese!|いいですよ。はい、チーズ！|Yes, I would. Smile!|はい、いやです。笑って！|I took it back.|返品しました。|It's a nice picture.|いい絵ですね。|Would you mind…? に「いいですよ」と答えるときは、Not at all。Yes だと「いやです」になります。
re62|2.8|f|x_stage|Break a leg tonight!|今夜、がんばって！|Thanks! I'll need it.|ありがとう！ 心強いです。|Oh no, which one?|えっ、どちらの脚を？|I'm sorry, did it hurt?|ごめんなさい、痛かった？|I didn't break it!|こわしてません！|Break a leg は、舞台に出る人への「がんばって」。本当に折るわけではありません。
re63|3.0|M|x_office|You're going to have to come back tomorrow.|明日、もう一度来ていただくことになります。|Isn't there anything you can do today?|今日、なんとかなりませんか？|I'll never come back.|二度と来ません。|I came back yesterday.|昨日、戻りました。|My back is fine.|背中は大丈夫です。|You're going to have to… は、言いにくいことを伝える言い方。「なんとかなりませんか」は、ねばる一言です。
re64|3.2|f|k_claire|I owe you an apology.|あなたに、謝らなきゃいけないことがある。|It's okay. What happened?|いいよ。何があったの？|How much is it?|いくらですか？|I don't own one.|私は持っていません。|You're welcome.|どういたしまして。|owe は「借りがある」。I owe you an apology は「謝るべきことがある」です。`, 'en');
  R(`
rf45|1.0|F|x_taxi|Bonsoir ! Vous allez où ?|こんばんは！ どちらまで？|À la gare de Lyon, s'il vous plaît.|リヨン駅まで、お願いします。|Je vais bien, merci.|元気です、ありがとう。|Je viens du Japon.|日本から来ました。|Il est vingt heures.|20時です。|où は「どこ」。Comment allez-vous ? なら「お元気ですか？」です。
rf46|1.1|f|x_shop|Vous faites quelle taille ?|サイズは、おいくつですか？|Je fais du trente-six.|36です。|Je fais la cuisine.|料理をします。|Il fait froid.|寒いです。|Je suis danseuse.|ダンサーです。|taille は「サイズ」。服は Je fais du 36、靴は Je fais du 37 のように答えます。
rf47|1.2|m|x_salon|On coupe un peu plus ?|もう少し切りますか？|Non, c'est parfait comme ça.|いえ、これで完璧です。|Oui, je suis occupée.|はい、忙しいです。|Un peu de sucre, merci.|砂糖を少し、お願いします。|Il pleut un peu.|少し雨が降っています。|comme ça は「このままで」。c'est parfait comme ça と言えば、そこで止めてもらえます。
rf48|1.3|M|x_office|Vous avez une pièce d'identité ?|身分証は、お持ちですか？|Oui, voilà mon passeport.|はい、パスポートです。|Oui, j'ai trois pièces.|はい、部屋は3つあります。|Non, pas de monnaie.|いえ、小銭はありません。|Je m'appelle Tomomi.|トモミといいます。|pièce は「部屋」も「硬貨」も指しますが、pièce d'identité なら「身分証」です。
rf49|1.4|M|f_gardien|Vous cherchez quelqu'un ?|どなたか、お探しですか？|Oui, madame Petit. C'est à quel étage ?|はい、プティさんを。何階ですか？|Oui, je cherche mes clés.|はい、鍵を探しています。|Non, il n'y a personne.|いえ、誰もいません。|Je suis au travail.|仕事中です。|quelqu'un は「誰か」、quelque chose は「何か」。ここが聞き分けのポイントです。
rf50|1.5|m|x_lost|Excusez-moi, vous êtes d'ici ?|すみません、この辺の方ですか？|Non, mais je connais un peu le quartier.|いえ、でもこの辺りは少し知っています。|Oui, je suis ici.|はい、ここにいます。|D'ici demain.|明日までに。|Non, je suis assise.|いえ、座っています。|être d'ici は「この土地の人」。道を聞く前に、よく使う一言です。
rf51|1.6|m|x_kitchen|C'est prêt ! À table !|できたよ！ ごはんだよ！|J'arrive !|今行く！|Je suis prête à partir.|出発の準備ができています。|La table est ronde.|テーブルは丸いです。|Je viens de Kyoto.|京都の出身です。|「今行く」は J'arrive。Je vais ではありません。相手のいる所へ「着く」と考えます。
rf52|1.7|F|f_colette|Vous prendrez bien un petit café ?|コーヒーでも、いかが？|Avec plaisir, merci.|喜んで、ありがとうございます。|Je prends le métro.|メトロに乗ります。|Il est tout petit.|とても小さいです。|Oui, très bien, et vous ?|はい、元気です、あなたは？|prendre un café は「コーヒーを飲む」。Avec plaisir（喜んで）は、とても感じのいい返事です。
rf53|1.8|f|x_shop|Ça vous va très bien !|とてもお似合いです！|Merci ! Vous l'avez en noir ?|ありがとう！ 黒もありますか？|Ça va, et vous ?|元気です、あなたは？|Oui, j'y vais.|はい、行ってきます。|Elle va arriver.|彼女は、もうすぐ来ます。|Ça vous va は「あなたに似合う」。Ça va ?（元気？）とは、別の意味です。
rf54|1.9|F|x_taxi|Je vous dépose où, exactement ?|正確には、どこで降ろしましょう？|Devant le théâtre, ça ira.|劇場の前で、大丈夫です。|Je dépose ma valise.|スーツケースを置きます。|C'est exactement ça.|まさに、それです。|Vous êtes très gentille.|とてもご親切ですね。|déposer quelqu'un は「（車で）人を降ろす」。ça ira は「それで大丈夫です」。
rf55|2.0|M|f_gardien|Il y a une fuite chez vous ?|お宅、水漏れしてますか？|Oui, sous l'évier, depuis ce matin.|はい、流しの下が、今朝から。|Non, je ne fume pas.|いえ、たばこは吸いません。|Oui, il fait nuit.|はい、夜です。|Je suis en retard.|遅刻しています。|fuite は「水漏れ」。困ったときは Il y a une fuite ! と言えば、すぐに通じます。
rf56|2.2|M|x_office|Votre dossier est incomplet.|書類が、そろっていません。|Il manque quoi, exactement ?|正確には、何が足りないんですか？|C'est complet, désolée.|満席です、すみません。|Mon dos va mieux.|背中は、よくなりました。|Oui, complètement.|はい、完全に。|Il manque quoi ? は「何が足りない？」。役所では、その場で必ず聞いておきたい質問です。
rf57|2.4|f|x_stage|Ça ne va pas du tout, la lumière !|照明、全然だめ！|On recommence ?|もう一度やりますか？|Je vais bien aussi.|私も元気です。|Il n'y a pas de quoi.|どういたしまして。|Elle est très légère.|とても軽いです。|pas du tout は「全然〜ない」。recommencer は「最初からやり直す」。
rf58|2.6|F|f_colette|Il ne fallait pas !|そんな、よかったのに！|C'est trois fois rien.|ほんの気持ちです。|Il faut le faire.|しなければなりません。|Pardon, je ne le ferai plus.|すみません、もうしません。|Ça fait trois euros.|3ユーロです。|贈り物をもらったときの決まり文句。「必要なかったのに」は、つまり「うれしい」です。C'est trois fois rien は「たいしたものじゃない」。`, 'fr');
  P(`
pe25|1.4|m|He's reading a map.|彼は地図を見ている。|x_lost|x_salon,f_gardien,s_stoop|read a map は「地図を見る」。watch は使いません。
pe26|1.5|f|He's got a pair of scissors in his hand.|彼は、はさみを手に持っている。|x_salon|x_kitchen,x_lost,s_projector|はさみは2枚の刃で1つ。a pair of scissors と数えます。
pe27|1.6|m|He's making soup.|彼はスープを作っている。|x_kitchen|x_salon,s_roof,x_party|make soup。スープには cook より make が自然です。
pe28|1.7|f|The dog is asleep, and so is the cat.|犬は眠っている。猫も。|f_dog|f_vet,f_gardien,f_market|so is… は「〜も同じ」。asleep は「眠っている」状態です。
pe29|1.8|m|She's playing the piano.|彼女はピアノを弾いている。|f_colette|s_ruth,x_train,k_fumiko|楽器には the をつけて play the piano。スポーツなら play tennis、the なしです。
pe30|1.9|f|There's bread hanging on the door.|ドアに、パンがかかっている。|f_landing|f_bakery,s_bluedoor,s_knock|hang は「かかっている」。There's… -ing で、様子を描けます。
pe31|2.0|m|You can see right through her umbrella.|彼女の傘は、向こうが透けて見える。|k_claire|f_rer,x_kyoto,f_colette|see through は「透けて見える」。right は「まっすぐ、完全に」という強めです。
pe32|2.1|f|She's got a headset on, and she needs one more minute.|彼女はヘッドセットをつけて、「あと1分」と合図している。|x_stage|x_studio,t_nora,x_shop|have … on は「身につけている」。one more minute は「あと1分」。
pe33|2.2|m|Someone left their shoes outside.|誰かが、靴を外に脱いでいる。|k_inn|s_room,x_shop,f_table|leave は「置いていく」。誰か分からないときは their で受けます。
pe34|2.3|f|She's looking over her shoulder, and smiling.|彼女は振り返って、笑っている。|x_taxi|x_shop,x_studio,s_june|look over your shoulder は「肩ごしに振り返る」。
pe35|2.4|m|Dinner's ready, but nobody's here yet.|夕食の支度はできたのに、まだ誰もいない。|f_table|s_cinema,x_party,k_inn|nobody's here yet は「まだ誰も来ていない」。
pe36|2.5|f|He's been sweeping since this morning.|彼は、今朝からずっと掃いている。|f_gardien|x_office,x_kitchen,s_stoop|have been -ing で「ずっと〜し続けている」。sweep は、ほうきで掃くことです。
pe37|2.6|m|Be nice to him. He's the one with the stamp.|彼には、やさしく。判を押すのは、彼だから。|x_office|x_hotel,s_victor,f_stairs|the one with… は「〜を持っている、その人」。役所では、いちばん大事な人です。
pe38|2.8|f|She makes every cup by hand, and she won't be rushed.|彼女は1杯ずつ手でいれる。急かしても、むだ。|k_fumiko|s_june,x_shop,f_bakery|won't be rushed は「急かされる気がない」。won't は、強い意志を表します。
pe39|3.0|m|They're barefoot, and they're laughing about something.|二人は裸足で、何かに笑っている。|k_beach|x_party,x_studio,h_ask|barefoot は「裸足で」。laugh about… は「〜のことで笑う」。
pe40|3.2|f|She's holding up a jacket that's one of a kind.|彼女が見せているのは、世界に1着の上着。|x_shop|x_salon,s_june,f_bakery|one of a kind は「ほかにない、唯一の」。`, 'en');
  P(`
pf23|1.0|m|Il regarde un plan.|彼は地図を見ている。|x_lost|x_salon,f_gardien,s_stoop|un plan は「街の地図」。国や地方の地図は une carte です。
pf24|1.0|f|Le chien dort.|犬が眠っている。|f_dog|f_vet,f_gardien,x_kitchen|dort は dormir（眠る）の形。je dors、il dort。
pf25|1.1|m|Elle joue du piano.|彼女はピアノを弾いている。|f_colette|x_studio,s_ruth,t_nora|楽器は jouer du、de la、de l'…。スポーツなら jouer au tennis です。
pf26|1.2|f|Il fait la cuisine.|彼は料理をしている。|x_kitchen|x_salon,f_market,t_antoine|faire la cuisine は「料理をする」。cuisiner とも言います。
pf27|1.2|m|Il y a un gâteau sur la table.|テーブルの上に、ケーキがある。|f_table|k_inn,s_june,f_bakery|sur は「〜の上に」。sous（〜の下に）と音が似ているので注意です。
pf28|1.3|f|Elle conduit un taxi.|彼女はタクシーを運転している。|x_taxi|x_train,x_shop,k_claire|conduit は conduire（運転する）の形。最後の t は読みません。
pf29|1.4|m|Il a un balai à la main.|彼はほうきを手に持っている。|f_gardien|f_stairs,x_office,x_lost|avoir … à la main で「手に持っている」。
pf30|1.5|f|On enlève ses chaussures avant d'entrer.|入る前に、靴を脱ぐ。|k_inn|f_landing,x_shop,s_room|enlever は「脱ぐ」。avant de + 不定詞で「〜する前に」。
pf31|1.6|m|Il coupe les cheveux.|彼は髪を切る。|x_salon|f_vet,x_hotel,x_office|cheveux は「髪」、ふつう複数形。chevaux（馬）と聞きまちがえないように。
pf32|1.7|f|Elle attend sous la pluie, avec un parapluie transparent.|彼女は透明な傘をさして、雨の中で待っている。|k_claire|f_rer,x_kyoto,f_colette|sous la pluie は「雨の中で」。フランス語では「雨の下で」と言います。
pf33|1.8|m|Quelqu'un a laissé du pain à la porte.|誰かが、ドアにパンを置いていった。|f_landing|f_bakery,s_knock,s_bluedoor|laisser は「置いていく、残す」。
pf34|2.0|f|Avec lui, il faut toujours un papier de plus.|彼が相手だと、いつもあと1枚、書類が要る。|x_office|x_hotel,f_stairs,s_victor|de plus は「さらに、もう」。un papier de plus で「もう1枚」。
pf35|2.2|m|Elle fait signe d'attendre : encore une minute.|彼女は「待って」と合図している。あと1分。|x_stage|x_studio,h_ask,x_shop|faire signe は「合図する」。encore une minute は「あと1分」。
pf36|2.4|f|Elles marchent pieds nus, au bord de la mer.|二人は裸足で、海辺を歩いている。|k_beach|f_rer,x_kyoto,x_studio|pieds nus は「裸足で」。au bord de… は「〜のほとりで」。`, 'fr');
  G(`
ge27|1.3|m|The cake, please. And the cheese.|ケーキをお願い。それと、チーズも。|cake,cheese,candle,quiche,onion|cake,cheese|And the… と足すだけで「それと、〜も」。
ge28|1.5|f|We need an onion and a big pot.|玉ねぎと、大きい鍋が要るね。|onion,pot,cheese,kettle,broom|onion,pot|onion は「アニャン」に近い音。最初の o は「ア」です。
ge29|1.7|m|Take the map. My phone's dead.|地図を持っていって。電話の電池が切れた。|map,phone,paper,backpack|map|My phone's dead. は「電池が切れた」。動かない電話は、要りません。
ge30|1.9|f|Grab your jacket. It's freezing out there.|上着を持って。外、すごく寒いよ。|jacket,umbrella,cushion,slippers|jacket|freezing は「凍えるほど寒い」。very cold の代わりに、よく使います。
ge31|2.0|m|Somebody broke a glass. Where's the broom?|誰かがグラスを割ったんだ。ほうき、どこ？|broom,glass,pot,candle|broom|Where's…? と聞いているものが、要るものです。割れたグラスではありません。
ge32|2.1|f|Let's have tea. Forget the wine, it's Monday.|お茶にしよう。ワインはやめとこう、月曜だし。|tea,glass,coffee,kettle|tea|Forget… は「〜はもういい、やめておこう」という意味でも使います。
ge33|2.2|m|Can you light the candle? The power's out.|ろうそくに火をつけてくれる？ 停電なんだ。|candle,lamp,redlamp,phone|candle|the power's out は「停電している」。だから、ランプは役に立ちません。
ge34|2.3|f|Bring me something soft to sit on.|何か、やわらかくて座れるものを持ってきて。|cushion,suitcase,pot,bell|cushion|something + 形容詞 + to do の順。「やわらかい、座るためのもの」です。
ge35|2.4|m|You can't go hiking with a suitcase. Take this instead.|スーツケースじゃ、山は歩けないよ。代わりに、これを。|backpack,suitcase,bag,cushion|backpack|instead は「代わりに」。hiking と聞いたら、背負えるものです。
ge36|2.5|f|He'll want proof. Show him the picture of the dog.|証拠が欲しいって言うよ。犬の写真を見せて。|dogphoto,photo,dog,letter|dogphoto|proof は「証拠」。the picture of the dog は、犬ではなく写真のほうです。
ge37|2.6|m|I've already got the cheese, so you're on dessert duty.|チーズはもう用意したから、君はデザート担当ね。|cake,cheese,quiche,onion|cake|be on … duty は「〜の担当」。dessert はうしろを強く読みます。desert（砂漠）は前です。
ge38|2.8|f|Nobody's at the desk. Just ring it and wait.|受付に誰もいない。それを鳴らして、待ってて。|bell,key,stamp,letter|bell|ring は「（ベルを）鳴らす」。at the desk は「受付に」。
ge39|3.0|m|It doesn't count until it's been stamped.|判が押されるまでは、無効だよ。|stamp,letter,bell,notebook|stamp|not … until は「〜して初めて」。count は「有効と認められる」。
ge40|3.3|f|She can't play a note without it, and she left it on the chair again.|あれがないと、彼女は一音も弾けないの。なのに、また椅子に忘れてる。|score,chair,record,notebook|score|can't play a note は「一音も弾けない」。it は、楽譜のことです。`, 'en');
  G(`
gf26|1.0|m|Un gâteau, s'il vous plaît.|ケーキを1つください。|cake,quiche,cheese,croissant|cake|gâteau は「ガトー」。複数形は gâteaux ですが、音は同じです。
gf27|1.1|f|Je voudrais du fromage et du pain.|チーズとパンをください。|cheese,baguette,quiche,onion|cheese,baguette|du は「いくらかの」。数えずに「チーズを」と言うときの形です。
gf28|1.2|m|Prends ton blouson, il fait froid.|上着を持って、寒いから。|jacket,umbrella,slippers,cushion|jacket|il fait froid は「（天気が）寒い」。自分が寒いときは j'ai froid です。
gf29|1.3|f|Tu veux du thé ou du café ? Moi, du thé.|お茶とコーヒー、どっちがいい？ 私はお茶。|tea,cup,coffee,kettle|tea|Moi, … は「私は」と強める言い方。話している人が欲しいのは、お茶です。
gf30|1.4|m|Il me faut un oignon et une grande casserole.|玉ねぎ1つと、大きい鍋が要る。|onion,pot,kettle,leek|onion,pot|oignon は「オニョン」。i は読みません。
gf31|1.5|f|N'oublie pas le plan de la ville.|街の地図を忘れないで。|map,paper,letter,notebook|map|plan には「計画」の意味もありますが、plan de la ville なら「街の地図」です。
gf32|1.6|m|Le verre est cassé. Va chercher le balai.|グラスが割れた。ほうきを取ってきて。|broom,glass,lamp,pot|broom|va chercher… は「〜を取ってきて」。cassé は「割れた、こわれた」。
gf33|1.7|f|Il n'y a plus d'électricité. Allume la bougie.|停電だよ。ろうそくをつけて。|candle,lamp,redlamp,phone|candle|allumer は「（火や明かりを）つける」、éteindre は「消す」。
gf34|1.8|m|Montre-lui la photo du chien.|彼に、犬の写真を見せて。|dogphoto,photo,dog,paper|dogphoto|montre-lui は「彼（彼女）に見せて」。lui は男女どちらにも使います。
gf35|2.0|f|Ne marche pas pieds nus, prends tes chaussons.|裸足で歩かないで、スリッパをはいて。|slippers,cushion,suitcase,broom|slippers|chaussons は「室内ばき」。バレエシューズも、りんごのパイも chausson です。
gf36|2.2|m|Sans elle, je ne peux pas jouer. Elle est sur le piano.|あれがないと、弾けないんだ。ピアノの上にある。|score,lamp,record,key|score|elle は人だけでなく、女性名詞のものも指します。ここでは la partition（楽譜）。
gf37|2.4|f|Pour la rando, laisse la valise. Il te faut plutôt un sac à dos.|ハイキングに、スーツケースは置いていって。要るのはリュックだよ。|backpack,suitcase,bag,jacket|backpack|rando は randonnée（ハイキング）の略。plutôt は「むしろ」。`, 'fr');
}
// The town map. at = street number, which way to turn, which side the door is on once she has turned (E = the end of the street). signs = shops she can use as landmarks.
window.WALK = { en: `me01|1.4|m|1Ll||Take the first left. It's on your left.|最初の角を左に。左側です。|first left は「最初の角を左に」。on your left は「（進む向きで）左側に」。
me02|1.6|f|2Rr||Go straight, then take the second right. It's on the right.|まっすぐ行って、2つ目の角を右に。右側です。|「2つ目を右に」が、英語では second right の2語で言えます。
me03|1.8|m|E||Go all the way to the end of the street.|通りの突き当たりまで、ずっと行って。|all the way は「ずっと、最後まで」。曲がらないので、left も right も出てきません。
me04|2.0|f|3Ll||It's the third street on your left, on the left-hand side.|左手の3本目の通り、その左側です。|left-hand side は「左手側」。on the left と同じ意味です。
me05|2.1|m|1Rl|1Rr:baguette|Turn right at the first corner. It's across from the bakery.|最初の角を右に。パン屋の向かいです。|across from… は「〜の向かい」。opposite とも言います。
me06|2.3|f|2Lr||Not this street, the next one. Take a left, and it's on your right.|この通りじゃなくて、次の。左に曲がって、右側。|the next one は「その次の」。1本目ではなく、2本目です。
me07|2.5|m|3Rr|1Rl:coffee,2Rl:reel,3Rl:train|Go past the café and the movie theater, then turn right. It's right across from the station.|カフェと映画館を通り過ぎて、右に。駅の真向かいです。|go past… は「〜を通り過ぎる」。曲がるのは、その先です。
me08|2.7|f|2Ll|2Lr:baguette,E:train|You'll want the second left, across from the bakery. If you get to the station, you've gone too far.|2つ目を左に、パン屋の向かいです。駅まで行ってしまったら、行きすぎです。|You'll want… は、道を教えるときのやわらかい言い方。go too far は「行きすぎる」。
me09|2.9|m|1Rl|2Rr:reel|It's right behind the movie theater, but the door's on the first street, so take the first right.|映画館の真裏です。でも入り口は1本目の通りなので、最初の角を右に。|right behind は「真裏」。この right は「右」ではなく「ちょうど」という意味です。
me10|3.2|f|3Lr||Stay on this road till the very last street, hang a left, and it's on your right.|この道を、いちばん最後の通りまで。左に曲がって、右側。|hang a left は、くだけた「左に曲がる」。the very last は「いちばん最後の」。`, fr: `mf01|1.0|f|1Ll||Prenez la première à gauche. C'est sur votre gauche.|最初の角を左に。左側です。|la première à gauche は「最初の角を左に」。gauche は「左」。
mf02|1.1|m|1Rr||Prenez la première à droite. C'est sur votre droite.|最初の角を右に。右側です。|à droite の最後の t は聞こえます。tout droit（まっすぐ）は聞こえません。
mf03|1.3|f|E||Allez tout droit, jusqu'au bout de la rue.|通りの突き当たりまで、まっすぐ行ってください。|tout droit は「まっすぐ」。右（droite）と、まちがえやすい言葉です。
mf04|1.5|m|2Lr||C'est la deuxième à gauche, et c'est sur la droite.|2つ目を左に、そして右側です。|deuxième は「2番目の」。数字のあとに -ième をつけると「〜番目」になります。
mf05|1.6|f|2Rl|2Rr:baguette|Tournez à droite à la deuxième rue. C'est en face de la boulangerie.|2本目の通りを右に。パン屋の向かいです。|en face de… は「〜の向かい」。
mf06|1.8|m|3Rl||Continuez jusqu'à la troisième rue, puis à droite. C'est à gauche.|3本目の通りまで進んで、右に。左側です。|jusqu'à… は「〜まで」。continuez は「そのまま進んで」。
mf07|2.0|f|3Ll|1Lr:coffee,2Lr:reel|Passez devant le café et le cinéma, puis tournez à gauche. C'est sur votre gauche.|カフェと映画館の前を通り過ぎて、左に。左側です。|passer devant… は「〜の前を通る」。曲がるのは、その次の通りです。
mf08|2.2|m|1Rl|2Rr:reel|C'est juste derrière le cinéma. Prenez la première à droite.|映画館の真裏です。最初の角を右に。|juste derrière は「真裏、すぐうしろ」。
mf09|2.4|f|2Ll|2Lr:train|Pas la première, la suivante. À gauche, en face de la gare.|最初の通りじゃなくて、次の。左に曲がって、駅の向かい。|la suivante は「その次の」。rue が女性名詞なので、la です。
mf10|2.7|m|3Rr|E:train|Si vous arrivez à la gare, c'est trop loin. C'est la rue juste avant, à droite, sur votre droite.|駅に着いてしまったら、行きすぎです。その手前の通りを右に、右側。|trop loin は「遠すぎる」。juste avant は「すぐ手前」。` };
for (const l of ['en', 'fr']) WALK[l] = WALK[l].split('\n').map(x => { const [id, d, who, at, sg, en, ja, why] = x.split('|'); return { id, d: +d, who, at, signs: Object.fromEntries(sg ? sg.split(',').map(s => s.split(':')) : []), en, ja, why } });
// More lines of the day.
{
  const D = (list, t) => list.push(...t.trim().split('\n').map(x => { const [id, v, img, en, ja, k, kja, note] = x.split('|'); return { id, v, img, en, ja, k, kja, note } }));
  D(DAILY, `
d22|m|s_june|Relax. It's not the end of the world.|落ち着いて。この世の終わりってわけじゃないんだから。|not the end of the world|たいしたことじゃない|失敗して落ち込んでいる人に。It's okay より、少しだけ大きな目で見せてあげる言い方です。
d23|f|s_roof|I was hoping you'd say that.|そう言ってくれるの、待ってた。|I was hoping…|〜だといいなと思っていた|誘いを受けてもらえたときに。素直で、大人っぽい喜び方です。
d24|m|s_projector|Well, that's news to me.|へえ、それは初耳だな。|That's news to me.|初めて聞いた|驚きにも、軽い皮肉にも。「聞いてないよ」と言いたいときに便利です。
d25|f|s_room|I'll believe it when I see it.|この目で見るまでは、信じない。|I'll believe it when I see it.|実際に見るまで信じない|「来週には直します」と、大家さんに言われたときなどに。
d26|f|x_train|Better late than never.|来ないより、遅れて来るほうがいい。|Better late than never.|遅くても、しないよりまし|遅刻した友達にも、自分の言い訳にも使えます。
d27|m|x_party|Don't get me started.|その話をさせたら、長いよ。|Don't get me started.|その話は始めさせないで|言いたいことが山ほどある話題に。たいてい、このあと話が始まります。
d28|f|t_nora|My brain isn't fully on yet.|頭が、まだちゃんと起きてない。|be on|（スイッチが）入っている|朝いちばんの電話や会議で。照明や機械と同じ on を、自分の頭にも使えます。
d29|f|x_studio|So far, so good.|今のところ、順調。|So far, so good.|今のところ順調|途中経過を聞かれたときの、決まり文句。このあと何が起こるかは、まだ分かりません。
d30|m|f_table|We should do this more often.|こういうの、もっとやろうよ。|We should…|〜しようよ、〜するといいね|楽しかった食事の帰りぎわに。社交辞令にも、本気にも聞こえる、ちょうどいい一言。
d31|f|k_claire|It is what it is.|まあ、そういうものだよね。|It is what it is.|仕方がない、そういうもの|「しょうがない」に、いちばん近い英語です。あきらめでも前向きでもない、まんなかの気持ち。
d32|m|s_stoop|Can I be honest with you?|正直に言っていい？|be honest with…|〜に正直に言う|大事なことを言う前の、ひと呼吸。このあとの言葉は、よく聞いたほうがいいです。
d33|f|x_shop|I can't promise anything, but I'll try.|約束はできないけど、やってみる。|I can't promise anything.|約束はできないけれど|Yes と言いきれない頼まれごとに。断らずに、期待もさせすぎない返事です。
d34|m|x_kitchen|You can say that again.|まったく、そのとおり。|You can say that again.|そのとおり、まったく同感|「もう一度言って」ではありません。強く賛成するときの決まり文句です。
d35|f|s_cinema|Let's call it a night.|今夜は、このへんでお開きに。|call it a night|今夜はここまでにする|仕事を切り上げるなら call it a day。夜の飲み会や作業なら night です。`);
  D(DAILY_FR, `
e15|f|f_colette|Ça me fait plaisir.|どうぞ、気持ちですから。|faire plaisir à…|〜を喜ばせる|プレゼントをあげるときにも、「うれしいです」と受け取るときにも使えます。
e16|m|f_gardien|On verra bien.|まあ、なんとかなるでしょう。|On verra.|そのうち分かる、様子を見よう|verra は voir（見る）の未来形。予定が読めないときに、毎日のように聞く一言。
e17|f|k_claire|Il fait un froid de canard !|ものすごく寒い！|un froid de canard|厳しい寒さ|直訳は「カモの寒さ」。カモ猟の季節の寒さ、というのが元の意味と言われます。
e18|m|t_antoine|Laisse tomber.|もういいよ、忘れて。|laisser tomber|あきらめる、放っておく|「落ちるままにしておく」が直訳。説明するのが面倒になったときに。
e19|f|x_shop|J'en ai pour cinq minutes.|5分で終わるから。|en avoir pour…|（時間が）〜かかる|人を待たせるときの一言。たいてい、15分かかります。
e20|m|x_kitchen|C'est pas mal du tout !|なかなか、いいじゃない！|pas mal|悪くない、なかなかいい|フランスでは、かなりのほめ言葉。がっかりしなくて大丈夫です。
e21|f|x_office|Je n'ai pas que ça à faire.|ほかにも、することがあるんですけど。|ne… pas que…|〜だけではない|窓口で待たされたときの、ちいさな抗議。言う相手には気をつけて。
e22|m|x_salon|Ça se voit.|見れば分かるよ。|se voir|目に見える、分かる|「疲れてるの」「うん、見れば分かる」のように使います。
e23|f|x_studio|C'est pas mon truc.|そういうの、私の趣味じゃない。|C'est pas mon truc.|好みじゃない、苦手|嫌いと言うより、やわらかい断り方。映画にも、牡蠣にも使えます。
e24|m|f_landing|Fais comme chez toi.|自分の家だと思って、くつろいで。|comme chez toi|自分の家のように|友達の家に入ったら、まず聞く一言。vous の相手なら Faites comme chez vous. です。
e25|f|f_dog|J'ai la flemme.|めんどくさい。やる気が出ない。|avoir la flemme|面倒で、やる気が出ない|雨の日曜の夜に。くだけた言葉ですが、大人もよく使います。
e26|m|x_party|Tu m'étonnes !|そりゃそうだよ！|Tu m'étonnes !|そりゃそうだ、当然だね|直訳は「君には驚く」。でも、意味は逆で「全然驚かない、そのとおり」です。
e27|f|x_taxi|On se tient au courant.|また連絡を取り合おう。|tenir au courant|（状況を）知らせる|別れぎわに。予定がまだ決まっていないときの、ちょうどいい終わり方です。
e28|m|f_market|À chacun ses goûts.|好みは、人それぞれ。|À chacun ses goûts.|好みは人それぞれ|パイナップルがのったピザを見たときなどに。争いを避ける、大人の一言です。`);
}
