// Listen and take: a voice asks, the paper objects lie on the table, she puts the right ones in the bag.
// name of each object: English, French, Japanese
window.NAMES = {
  key: ['a key', 'une clé', '鍵'], letter: ['a letter', 'une lettre', '手紙'], photo: ['a photo', 'une photo', '写真'], paper: ['a newspaper', 'un journal', '新聞'], notebook: ['a notebook', 'un carnet', 'ノート'], napkin: ['a napkin', 'une serviette', 'ナプキン'],
  phone: ['a phone', 'un téléphone', '電話'], machine: ['an answering machine', 'un répondeur', '留守番電話'], record: ['a record player', 'un tourne-disque', 'レコードプレーヤー'], reel: ['a film reel', 'une bobine de film', 'フィルム'], lamp: ['a green lamp', 'une lampe verte', '緑のランプ'], redlamp: ['a red lamp', 'une lampe rouge', '赤いランプ'], lantern: ['a lantern', 'une lanterne', 'ちょうちん'],
  coffee: ['a mug of coffee', 'une tasse de café', 'コーヒー'], cup: ['an espresso', 'un café', 'エスプレッソ'], glass: ['a glass of wine', 'un verre de vin', 'ワイン'], croissant: ['a croissant', 'un croissant', 'クロワッサン'], baguette: ['a baguette', 'une baguette', 'バゲット'], oranges: ['oranges', 'des oranges', 'オレンジ'], leek: ['leeks', 'des poireaux', 'ねぎ'],
  umbrella: ['an umbrella', 'un parapluie', '傘'], suitcase: ['a suitcase', 'une valise', 'スーツケース'], dog: ['a dog', 'un chien', '犬'], chair: ['an armchair', 'un fauteuil', '椅子'], door: ['a door', 'une porte', 'ドア'], train: ['a train', 'un train', '電車'], bag: ['a paper bag', 'un sac en papier', '紙袋']
};
// id | level | voice | what is said | Japanese | on the table | what to take | the point of it
window.GRAB = { en: `ge01|1.3|f|Can you grab the umbrella? It's raining.|傘、取ってくれる？ 雨が降ってる。|umbrella,key,coffee,letter|umbrella|grab は「さっと取る」。take よりくだけた、毎日使う動詞です。
ge02|1.5|m|I'll have a coffee and a croissant, please.|コーヒーとクロワッサンをください。|coffee,croissant,glass,baguette,oranges|coffee,croissant|注文は I'll have… が自然です。I want… は、少し子どもっぽく聞こえます。
ge03|1.6|f|Don't forget your key. And take the letter, too.|鍵を忘れないで。それと、手紙も持っていって。|key,letter,photo,phone,paper|key,letter|Don't で始まっても、forget（忘れる）の否定なので、「持っていって」という意味です。
ge04|1.7|m|The red lamp, please. Not the green one.|赤いランプをお願い。緑のじゃなくて。|redlamp,lamp,lantern,chair|redlamp|one は、前に出た lamp の代わりです。
ge05|1.9|f|Put the photo in the bag, and leave the letter here.|写真は袋に入れて、手紙はここに置いといて。|photo,letter,notebook,key|photo|leave … here は「ここに置いておく」。持っていくのは写真だけです。
ge06|2.0|m|Could you pass me the newspaper? It's under the lamp.|新聞を取ってくれる？ ランプの下にある。|paper,lamp,letter,notebook,cup|paper|under the lamp は場所の説明。頼まれたのは、新聞だけです。
ge07|2.1|f|A coffee, please. Actually, you know what? Make it a wine.|コーヒーを。あ、やっぱり、ワインにして。|coffee,glass,croissant,cup|glass|Make it…（やっぱり〜にして）は、注文を変えるときの決まった言い方です。
ge08|2.1|m|Just the suitcase. Leave the phone. It doesn't even work.|スーツケースだけ。電話は置いといて。動きもしないんだから。|suitcase,phone,machine,record|suitcase|not even は「〜さえしない」。doesn't even work で「動きもしない」。
ge09|2.2|f|We're out of bread, and I need some leeks for the soup.|パンが切れてるの。それと、スープ用にねぎが要る。|baguette,leek,oranges,croissant,coffee|baguette,leek|be out of… は「〜を切らしている」。だから、要るものです。
ge10|2.2|m|It's pouring out there. You're gonna need this.|外は土砂降りだよ。これが要るね。|umbrella,coffee,paper,lamp|umbrella|pour は「ざあざあ降る」。rain と言わなくても、雨の話です。
ge11|2.3|f|I said the letter, not the napkin. Try to keep up.|手紙って言ったの、ナプキンじゃなくて。ついてきてよ。|letter,napkin,paper,notebook|letter|keep up は「遅れずについていく」。話の速さにも使えます。
ge12|2.3|m|Take everything except the photograph.|写真以外、全部持っていって。|key,notebook,photo,reel|key,notebook,reel|except は「〜以外」。accept（受け取る）と音が似ているので注意です。
ge13|2.4|f|I can't see a thing in here. Pass me that, would you?|ここ、何も見えない。それ、取ってくれる？|lamp,photo,phone,notebook,umbrella|lamp|can't see a thing は「何ひとつ見えない」。だから、明かりが要ります。
ge14|2.5|m|Not the key, and not the letter, either. The other one.|鍵じゃなくて、手紙でもない。もうひとつのほう。|key,letter,reel|reel|the other one は「残りの1つ」。3つ以上から選ぶときは another one です。
ge15|2.6|f|You can keep the photo. But I want my record player back.|写真はあげる。でも、レコードプレーヤーは返して。|photo,record,phone,reel|record|want … back は「返してほしい」。
ge16|2.6|m|Somebody should really write this down. Where's that notebook?|誰か、これを書いておかないと。あのノート、どこ？|notebook,paper,napkin,letter|notebook|write down は「書きとめる」。
ge17|2.7|f|I was going to bring wine, but it's ten in the morning. So, croissants.|ワインを持っていくつもりだったけど、朝の10時だし。だから、クロワッサン。|glass,croissant,coffee,baguette|croissant|was going to… は「〜するつもりだった」。つまり、やめたということです。
ge18|2.8|m|Don't touch the phone until I find the key. Okay, found it. Go ahead.|鍵が見つかるまで、電話にさわらないで。……あった。もういいよ。|phone,key,machine,letter|phone|until は「〜まで」。鍵は見つかったので、もう電話を取って大丈夫です。
ge19|2.9|f|I'd rather sit on the floor than in that chair. Just get me my coffee.|あの椅子に座るくらいなら、床のほうがまし。コーヒーだけ取って。|chair,coffee,glass,lamp|coffee|I'd rather A than B は「BするくらいならAのほうがいい」。
ge20|3.0|m|I'm keeping the dog. You can have the rest.|犬は僕がもらう。残りは、持っていっていいよ。|dog,record,suitcase,lamp|record,suitcase,lamp|the rest は「残り全部」。
ge21|3.1|f|Whatever you do, don't let her see the photo. Hide it. Quick!|何があっても、彼女にその写真を見せないで。隠して。早く！|photo,letter,reel,paper|photo|let + 人 + 動詞の原形で「人に〜させる、させておく」。
ge22|3.2|m|It's not much of a present, but at least it'll keep you dry.|たいしたプレゼントじゃないけど、少なくとも濡れずにすむよ。|umbrella,notebook,glass,lantern,photo|umbrella|not much of a… は「たいした〜ではない」。keep you dry で、傘だと分かります。
ge23|3.3|f|The last ten minutes are on here. Guard it with your life.|最後の10分が、ここに入ってる。命がけで守って。|reel,photo,record,machine|reel|映像や音が「入っている」は、in ではなく on を使います。
ge24|3.4|m|She's allergic to fur, and he can't have caffeine. So that leaves us with the wine.|彼女は毛にアレルギー、彼はカフェインがだめ。となると、残るはワイン。|dog,coffee,cup,glass|glass|That leaves us with… は「残るのは〜だけ」。
ge25|3.5|f|I'd bring both, to be honest. The forecast's a mess, and she never hears the doorbell.|正直、両方持っていくね。予報はめちゃくちゃだし、彼女は呼び鈴に気づいたためしがないから。|umbrella,key,paper,phone,glass|umbrella,key|forecast（天気予報）と doorbell（呼び鈴）から、傘と鍵だと分かります。
ge26|3.8|m|The letter's a copy. It's the photo he's after, so that stays with me. You take the decoy.|手紙はコピー。彼が狙ってるのは写真だから、それは僕が持つ。君は、おとりのほうを。|letter,photo,key,napkin|letter|be after… は「〜を狙っている」。decoy は「おとり」、ここでは手紙のことです。`, fr: `gf01|1.0|f|Prends la clé.|鍵を取って。|key,letter,cup|key|命令形では、主語の tu を言いません。Prends… で「〜を取って」。
gf02|1.0|m|Un café, s'il vous plaît.|コーヒーを1杯ください。|cup,glass,baguette,paper|cup|フランスで un café といえば、エスプレッソのことです。
gf03|1.1|f|Une baguette et un croissant, s'il vous plaît.|バゲット1本とクロワッサンを1つください。|baguette,croissant,cup,oranges|baguette,croissant|une は女性名詞に、un は男性名詞につきます。
gf04|1.1|m|Donne-moi le parapluie.|傘をちょうだい。|umbrella,suitcase,key,photo|umbrella|Donne-moi… は「私に〜をちょうだい」。
gf05|1.2|f|La lampe rouge, pas la verte.|赤いランプ。緑のじゃなくて。|redlamp,lamp,lantern,chair|redlamp|la verte は la lampe verte を短くした形。名詞を省いても、la は残ります。
gf06|1.2|m|Je voudrais un verre de vin.|ワインを1杯ください。|glass,cup,croissant,paper|glass|un verre de… は「グラス1杯の〜」。
gf07|1.3|f|Il pleut. N'oublie pas ton parapluie !|雨だよ。傘を忘れないで！|umbrella,paper,cup,lamp|umbrella|N'oublie pas… は「忘れないで」。つまり、持っていきます。
gf08|1.3|m|Où est mon journal ? Ah, merci.|新聞はどこ？ ああ、ありがとう。|paper,letter,notebook,photo|paper|le journal は「新聞」。日記も、同じ journal です。
gf09|1.4|f|Tu peux prendre la photo et la lettre ?|写真と手紙を持っていってくれる？|photo,letter,notebook,key,paper|photo,letter|Tu peux… ? は、親しい人に「〜してくれる？」と頼む形です。
gf10|1.4|m|Pas le téléphone. Le carnet, juste à côté.|電話じゃなくて。ノート、すぐ隣の。|phone,notebook,napkin,letter|notebook|à côté は「隣に」。juste がつくと「すぐ隣に」。
gf11|1.5|f|On n'a plus de pain, et il faut des oranges.|パンがもうないし、オレンジも要る。|baguette,oranges,leek,cup|baguette,oranges|ne… plus de は「もう〜がない」。だから、要るものです。
gf12|1.5|m|Un café… Non, attendez. Un verre de vin.|コーヒーを……いや、待って。ワインを1杯。|cup,glass,oranges,croissant|glass|attendez は「待ってください」。前の注文は取り消しです。
gf13|1.6|f|Prends ta valise et ferme la porte.|スーツケースを持って、ドアを閉めて。|suitcase,door,key,chair|suitcase|prends は「取る」、ferme は「閉める」。ドアは持っていきません。
gf14|1.6|m|Prends tout, sauf la photo.|写真以外、全部取って。|key,letter,photo,notebook|key,letter,notebook|sauf は「〜以外」。
gf15|1.7|f|Je ne bois jamais de café. Par contre, du vin, oui.|コーヒーは絶対に飲まないの。でも、ワインなら。|cup,glass,coffee,oranges|glass|ne… jamais は「決して〜ない」。par contre は「でも、その代わり」。
gf16|1.8|m|Laisse le chien tranquille et passe-moi le journal.|犬はそっとしておいて、新聞を取って。|dog,paper,chair,notebook|paper|laisse… tranquille は「そっとしておく」。
gf17|1.8|f|C'est pour la soupe. Il me faut des poireaux.|スープ用なの。ねぎが要る。|leek,oranges,baguette,croissant|leek|Il me faut… は「私には〜が必要」。
gf18|1.9|m|Je garde le chien. Toi, tu prends le reste.|犬は僕が。君は、残りを。|dog,record,suitcase,lamp|record,suitcase,lamp|garder は「手元に置いておく」、le reste は「残り」。
gf19|2.0|f|On n'y voit rien, ici. Passe-moi la lampe.|ここ、何も見えない。ランプを取って。|lamp,photo,phone,umbrella|lamp|On n'y voit rien は「（暗くて）何も見えない」。
gf20|2.1|m|J'ai encore oublié mes clés. Tu me les apportes ?|また鍵を忘れた。持ってきてくれる？|key,suitcase,paper,phone|key|les は mes clés のこと。動詞の前に置きます。
gf21|2.2|f|Ni la lettre, ni la clé. L'autre.|手紙でも、鍵でもない。もうひとつのほう。|letter,key,photo|photo|ni… ni… は「〜でも、〜でもない」。
gf22|2.3|m|J'allais apporter du vin, mais il est dix heures du matin. Prends plutôt des croissants.|ワインを持っていくつもりだったけど、朝の10時だ。クロワッサンにして。|glass,croissant,baguette,cup|croissant|j'allais + 不定詞で「〜するつもりだった」。plutôt は「むしろ、代わりに」。
gf23|2.5|f|S'il appelle, ne réponds pas. Note tout dans le carnet.|彼から電話が来ても、出ないで。全部ノートに書いて。|phone,notebook,letter,machine|notebook|ne réponds pas は「出ないで」。使うのは、ノートだけです。
gf24|2.7|m|Ce n'est pas grand-chose, mais au moins, tu seras au sec.|たいしたものじゃないけど、これで濡れずにすむよ。|umbrella,notebook,glass,photo|umbrella|au sec は「濡れない所に」。だから、傘のことです。
gf25|2.8|f|La lettre, c'est une copie. Ce qu'il cherche, c'est la photo. Alors cache-la bien.|手紙はコピーなの。彼が探しているのは、写真。だから、しっかり隠して。|letter,photo,key,paper|photo|cache-la の la は、直前の la photo を指します。` };
for (const l of ['en', 'fr']) GRAB[l] = GRAB[l].split('\n').map(x => { const [id, d, who, en, ja, on, ok, why] = x.split('|'); return { id, d: +d, who, en, ja, on: on.split(','), ok: ok.split(','), why } });
