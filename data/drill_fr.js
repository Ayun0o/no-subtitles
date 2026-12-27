// Exercises, French. Same format as drill_en.js.
window.DRILL = window.DRILL || {};
window.DRILL.fr = { skills: { pres: '現在形', pc: '過去と未来', genre: '性と冠詞', prep: '前置詞', neg: '否定と質問', pron: '代名詞と所有', adj: '形容詞', vie: '暮らしの一言' }, raw: `
pres|1.0|Je {suis/es/est:être} japonaise.|私は日本人です。|être は je suis、tu es、il / elle est。まずはこの3つから。
pres|1.0|J'{ai/as/a:avoir} un chien.|犬を飼っています。|avoir は j'ai、tu as、il / elle a。「持つ」も「飼う」も avoir です。
pres|1.1|Vous {avez/êtes/a:avoir} une carte de fidélité ?|ポイントカードはお持ちですか？|お店でよく聞かれる一言。avoir の vous は avez。
pres|1.1|Je {m'appelle/s'appelle/t'appelles:s'appeler} Tomomi.|トモミといいます。|je m'appelle の m' は「自分を」。丸ごと覚えてしまいましょう。
pres|1.2|Nous {habitons/habitez/habitent:habiter} près de Paris.|パリの近くに住んでいます。|-er 動詞の nous は -ons。
pres|1.2|Ils {parlent/parle/parlons:parler} trop vite.|彼らは話すのが速すぎる。|ils の語尾 -ent は書くだけで、発音しません。音は il parle と同じです。
pres|1.3|Je {vais/va/aller:aller} au marché.|市場に行きます。|aller は不規則。je vais、tu vas、il va。
pres|1.4|Tu {viens/vient/venez:venir} avec nous ?|一緒に来る？|venir は je viens、tu viens、il vient。
pres|1.3|Je ne {comprends/comprend/comprendre:comprendre} pas.|分かりません。|je と tu は -s、il / elle は -d で終わります。発音は同じです。
pres|1.5|Vous {pouvez/pouvoir/peuvent:pouvoir} répéter, s'il vous plaît ?|もう一度言っていただけますか？|pouvoir の vous は pouvez。この一文は、丸ごと覚えるとお守りになります。
pres|1.4|Elle {fait/fais/faire:faire} du yoga le mardi.|彼女は火曜にヨガをしている。|faire は je fais、tu fais、il / elle fait。
pres|1.6|On {prend/prends/prennent:prendre} le bus ?|バスに乗ろうか？|on は il / elle と同じ形。会話では nous より、ずっとよく使います。
pres|1.6|Je {dois/doit/devoir:devoir} partir.|もう行かなきゃ。|devoir は je dois、tu dois、il doit。
pres|1.5|Le magasin {ouvre/ouvres/ouvrir:ouvrir} à neuf heures.|お店は9時に開きます。|ouvrir は、-er 動詞と同じ語尾になります。
pres|1.7|Je me {lève/lèves/lever:lever} à sept heures.|7時に起きます。|「起きる」は se lever（自分を起こす）。je me lève。
pres|1.5|Vous {êtes/avez/est:être} sûr ?|確かですか？|être の vous は êtes。
pres|1.8|Les cours {finissent/finit/finissons:finir} à seize heures.|授業は16時に終わる。|-ir 動詞の ils / elles は -issent。
pres|1.4|Qu'est-ce que tu {veux/veut/voulez:vouloir} boire ?|何を飲みたい？|vouloir は je veux、tu veux、il veut。
pres|1.9|Je {connais/sais/connaît:connaître} bien ce quartier.|この辺りは、よく知っています。|人や場所を「知っている」は connaître。savoir は事実や方法。
pres|1.2|Ça {coûte/coûtes/coûter:coûter} combien ?|いくらですか？|ça は il / elle と同じ形。
pc|1.4|Hier, j'ai {mangé/manger/mange:manger} au restaurant.|昨日、レストランで食べた。|過去は avoir＋過去分詞。-er 動詞は -é になります。音は manger と同じです。
pc|1.6|Hier, je suis {allée/aller/vais:aller} chez le médecin.|昨日、お医者さんに行った。|aller は être で作る過去。女性が言うときは、最後に e がついて allée。
pc|1.5|Tu as {vu/voir/vois:voir} mon téléphone ?|私の携帯、見なかった？|voir の過去分詞は vu。
pc|1.5|J'ai {pris/prendre/prends:prendre} le train.|電車に乗った。|prendre の過去分詞は pris。
pc|1.6|On a {fait/faire/fais:faire} une belle balade.|気持ちのいい散歩をした。|faire の過去分詞は fait。
pc|1.8|Elle {est/a/es:être} arrivée en retard.|彼女は遅れて着いた。|arriver の過去は、avoir ではなく être。主語が女性なので arrivée。
pc|1.5|J'ai {oublié/oublier/oublie:oublier} mon parapluie.|傘を忘れた。|-er 動詞の過去分詞は -é。
pc|1.9|Quand j'{étais/ai/suis:être} petite, j'habitais à la campagne.|小さい頃は、田舎に住んでいた。|「〜だった頃」という背景は半過去。j'étais。
pc|1.9|Nous n'avons pas {eu/avoir/avons:avoir} le temps.|時間がなかった。|avoir の過去分詞は eu（「ユ」と読みます）。
pc|1.9|Je me suis {levée/lever/lève:lever} tôt.|早く起きた。（女性が話しています）|se lever の過去は être を使います。女性なら levée。
pc|1.7|Qu'est-ce que tu as {dit/dire/dis:dire} ?|なんて言ったの？|dire の過去分詞は dit。
pc|1.7|Demain, je vais {appeler/appelle/appelé:appeler} le propriétaire.|明日、大家さんに電話します。|近い未来は aller＋動詞の原形。会話なら、これで十分です。
pc|2.2|Elle est {née/naître/naît:naître} en 1996.|彼女は1996年に生まれた。|naître の過去分詞は né。女性なら née。
pc|2.1|J'ai {reçu/recevoir/reçois:recevoir} un courrier de la mairie.|市役所から手紙が届いた。|recevoir の過去分詞は reçu。「領収書」も un reçu です。
pc|2.3|Je {regardais/regarder/vais regarder:regarder} la télé quand il est rentré.|彼が帰ってきたとき、テレビを見ていた。|途中だったことは半過去、そこに起きたことは複合過去。
pc|2.0|Avant, on {habitait/habiter/a habiter:habiter} à Osaka.|前は、大阪に住んでいた。|「前は〜していた」という習慣や状態は半過去。
pc|1.8|Tu as bien {dormi/dormir/dors:dormir} ?|よく眠れた？|dormir の過去分詞は dormi。
genre|1.0|Je voudrais {une/un/des} baguette, s'il vous plaît.|バゲットを1本ください。|baguette は女性名詞。-ette で終わる名詞は、ほぼ女性です。
genre|1.1|C'est {un/une/des} problème.|それは困ったな。|problème は e で終わりますが、男性名詞。
genre|1.0|{La/Le/Les} boulangerie est fermée.|パン屋さんは閉まっている。|-erie で終わるお店の名前は女性名詞。
genre|1.1|J'ai {un/une/des} rendez-vous à dix heures.|10時に予約があります。|rendez-vous は男性名詞。
genre|1.2|Il y a {du/de la/des} lait dans le frigo.|冷蔵庫に牛乳がある。|量で考えるものには部分冠詞。lait は男性なので du。
genre|1.4|Tu veux {de l'eau/du eau/de la eau} ?|お水いる？|母音で始まる名詞の前は、男女どちらでも de l'。
genre|1.4|Je n'ai pas {de/des/du} monnaie.|小銭がありません。|否定文では、un / une / du / de la / des がみんな de になります。
genre|1.2|{L'appartement/Le appartement/La appartement} est au troisième étage.|部屋は4階です。|母音の前では le も la も l' に。フランスの troisième étage は、日本でいう4階です。
genre|1.4|J'adore {le/du/un} fromage.|チーズが大好き。|aimer や adorer のうしろは「〜というもの全般」なので le / la / les。|x
genre|1.4|C'est {une/un/des} bonne idée.|いい考えだね。|idée は女性名詞。
genre|1.3|Où sont {les/la/le} toilettes ?|お手洗いはどこですか？|「トイレ」は、いつも複数で les toilettes。
genre|1.5|Un kilo {de/des/les} tomates, s'il vous plaît.|トマトを1キロください。|量を言う言葉（un kilo、un peu、beaucoup）のうしろは de だけ。
genre|1.7|C'est {mon/ma/mes} amie Yuki.|友達のユキです。|amie は女性ですが、母音で始まるので ma ではなく mon。
genre|1.3|{Cette/Ce/Ces} rue est très calme.|この通りは、とても静か。|rue は女性なので cette。
genre|1.8|{Cet/Ce/Cette} immeuble a un ascenseur.|この建物にはエレベーターがある。|男性名詞でも、母音で始まるときは ce が cet になります。
genre|1.7|Il me faut {une/un/des} attestation d'assurance.|保険の証明書が必要です。|-tion で終わる名詞は女性。手続きでよく出てくる言葉です。
genre|1.1|C'est {la/le/les} clé de la cave.|これは地下倉庫の鍵です。|clé は女性名詞。
prep|1.2|Je vais {au/à la/à le} supermarché.|スーパーに行く。|à＋le は、くっついて au になります。
prep|1.2|Je vais {à la/au/à le} poste.|郵便局に行く。|poste は女性なので à la。
prep|1.3|Je vais {chez/à/au} le dentiste.|歯医者さんに行く。|「人のところ」へ行くときは chez。
prep|1.1|J'habite {en/à/au} France.|フランスに住んでいます。|女性名詞の国は en、男性名詞の国は au（au Japon）。
prep|1.1|Je viens {du/de la/de} Japon.|日本から来ました。|Japon は男性なので、de＋le で du。
prep|1.3|On se retrouve {à/en/sur} dix-huit heures ?|18時に待ち合わせる？|時刻は à。
prep|1.6|Je reviens {dans/après/à} cinq minutes.|5分後に戻ります。|「今から〜後」は dans。
prep|1.7|J'habite ici {depuis/pendant/il y a} deux ans.|ここに2年住んでいます。|今も続いていることは depuis。動詞は現在形のままです。
prep|1.8|J'ai acheté ce manteau {il y a/depuis/dans} deux ans.|このコートは2年前に買った。|「〜前に」は il y a。
prep|1.5|Un café {sans/pas/non} sucre, s'il vous plaît.|コーヒーを、砂糖なしで。|「〜なし」は sans。
prep|1.8|Je pense {à/sur/pour} toi.|あなたのことを考えている。|「〜のことを思う」は penser à。|x
prep|1.9|J'ai besoin {d'aide/à aide/aide}.|助けが必要です。|avoir besoin de。母音の前では d' になります。
prep|2.0|Elle joue {du/le/un} piano.|彼女はピアノを弾く。|楽器は jouer de、スポーツやゲームは jouer à。
prep|1.5|Je vais à Paris {en/à/dans} train.|電車でパリに行く。|中に乗り込むものは en（en train、en voiture）。歩きは à pied。
prep|1.4|Le médecin est à côté {de/à/-} la pharmacie.|お医者さんは薬局のとなりです。|à côté de で「〜のとなり」。de を忘れずに。
prep|1.6|Merci {pour/à/par} votre aide.|手伝ってくださって、ありがとうございます。|merci pour＋名詞。
neg|1.1|Je {ne mange pas/mange ne pas/ne pas mange} de viande.|お肉は食べません。|動詞を ne と pas ではさみます。会話では、ne がよく消えます。
neg|1.2|{Est-ce que/Qu'est-ce que/Quel} vous avez du pain complet ?|全粒粉のパンはありますか？|「はい・いいえ」で答える質問は Est-ce que。
neg|1.3|{Qu'est-ce que/Quoi/Quel} vous cherchez ?|何をお探しですか？|「何を」は Qu'est-ce que。
neg|1.4|{Quelle/Quel/Quels} heure est-il ?|何時ですか？|heure は女性なので quelle。
neg|1.5|Je n'ai {rien/pas rien/non} compris.|何も分からなかった。|ne … rien で「何も〜ない」。pas は一緒に使いません。
neg|1.6|Il n'y a {plus/pas plus/non} de pain.|パンは、もうありません。|ne … plus で「もう〜ない」。パン屋さんでよく聞く一言です。|x
neg|1.3|{Combien/Comment/Quelle} ça coûte ?|いくらですか？|値段は combien。
neg|1.7|Je {n'ai jamais/ai ne jamais/n'ai pas jamais} vu la mer.|海を見たことがない。|ne … jamais で「一度も〜ない」。pas は使いません。
neg|1.5|{Pourquoi/Parce que/Pour} tu ris ?|どうして笑ってるの？|聞くのは pourquoi、答えるのは parce que。
neg|1.8|{Depuis quand/Combien/Où} vous habitez ici ?|いつからここに住んでいますか？|始まりを聞くのは depuis quand。|x
neg|1.3|{Qui/Que/Quoi} est là ?|どなたですか？|人を聞くのは qui。ドアの向こうの人に言う決まり文句です。
neg|1.9|Je ne sais pas où {il est/est-il/est lui}.|彼がどこにいるか、分かりません。|文の中に入った疑問文は、ふつうの語順。
neg|2.0|Personne {n'a/n'a pas/ne pas} appelé.|誰も電話してこなかった。|personne が否定を表すので pas は不要。ただし ne は残ります。
neg|1.4|Je {ne peux pas/peux ne pas/ne pas peux} venir demain.|明日は行けません。|pouvoir の否定も、動詞を ne と pas ではさむだけ。
pron|1.1|C'est {mon/ma/mes} mari.|夫です。|mari は男性なので mon。
pron|1.1|{Ma/Mon/Mes} sœur habite à Osaka.|姉は大阪に住んでいます。|sœur は女性なので ma。
pron|1.8|Le pain ? Je {l'ai/le ai/ai le} acheté ce matin.|パン？ 今朝買ったよ。|le は母音の前で l' に。場所は avoir の前です。
pron|1.8|Je {lui/le/il} téléphone ce soir.|今夜、彼に電話する。|téléphoner à… なので、「彼に、彼女に」は lui。
pron|1.5|Tu peux {m'aider/aider moi/me aider} ?|手伝ってくれる？|代名詞は動詞の前。母音の前なので m' になります。
pron|1.6|J'{y/en/le} vais.|もう行くね。|y は「そこへ」。J'y vais は、別れぎわの決まり文句です。
pron|2.0|Des œufs ? J'{en/y/les} ai acheté six.|卵？ 6個買ったよ。|数を言うときは en で受けて、最後に数。
pron|1.4|{Moi/Je/Me}, je prends le poisson.|私は、お魚にします。|「私は」と強調するときは moi。注文のときに便利です。
pron|1.2|Et {toi/tu/te}, ça va ?|あなたは？ 元気？|単独で使う「あなた」は toi。
pron|1.6|C'est {à moi/à je/de je}.|それは私のです。|être à moi で「私のもの」。
pron|1.9|Ta voisine ? Je {la/lui/elle} connais bien.|お隣さん？ よく知ってるよ。|connaître は「〜を」なので la。
pron|2.1|C'est la dame {qui/que/quoi} habite au premier.|2階に住んでいる女性です。|うしろがすぐ動詞なら qui。フランスの premier は、日本でいう2階です。
pron|2.2|Le film {que/qui/quoi} j'ai vu hier était long.|昨日見た映画は長かった。|うしろに主語（je）が来るなら que。
pron|1.7|Donnez-{moi/me/je} une minute.|1分ください。|「〜してください」の形では、代名詞はうしろ。me は moi に変わります。
adj|1.1|Elle est {fatiguée/fatigué/fatigués}.|彼女は疲れている。|主語が女性なら e をつけます。音は同じです。
adj|1.2|La soupe est {chaude/chaud/chauds}.|スープが熱い。|soupe は女性。e がつくと、d の音が聞こえます。
adj|1.3|C'est une {belle/beau/bel} maison.|きれいな家だね。|beau の女性形は belle。
adj|1.4|Il est plus grand {que/de/comme} moi.|彼は私より背が高い。|比較は plus … que。
adj|1.6|Ce vin est {meilleur/plus bon/mieux} que l'autre.|こっちのワインのほうがおいしい。|bon の比較は meilleur。plus bon とは言いません。
adj|1.5|J'ai une {nouvelle/nouveau/nouvel} voisine.|新しいお隣さんができた。|nouveau の女性形は nouvelle。
adj|1.4|Les magasins sont {fermés/fermé/fermée} le dimanche.|日曜は、お店が閉まっている。|複数なので s。音は変わりません。
adj|1.5|C'est {trop/beaucoup/plus de} cher.|高すぎる。|形容詞を強めるのは très（とても）と trop（〜すぎる）。beaucoup は使いません。
adj|1.6|Elle parle {bien/bon/bonne} japonais.|彼女は日本語が上手。|動詞を説明するのは bien。bon は名詞につきます。
adj|1.6|Ma valise est trop {lourde/lourd/lourds}.|スーツケースが重すぎる。|valise は女性なので lourde。
adj|1.8|C'est le {meilleur/plus bon/mieux} croissant du quartier.|この辺で一番おいしいクロワッサン。|「一番いい」は le meilleur。
adj|1.7|Mes chaussures sont {neuves/neuf/neuve}.|靴は新品です。|chaussures は女性の複数なので neuves。
adj|2.0|Elle est aussi grande {que/comme/de} son frère.|彼女はお兄さんと同じくらい背が高い。|「同じくらい」は aussi … que。
vie|1.3|{J'ai/Je suis/Je fais} faim.|おなかがすいた。|「おなかがすいた、のどが渇いた、寒い」は、être ではなく avoir。
vie|1.4|J'ai {mal/malade/douleur} à la tête.|頭が痛いです。|avoir mal à＋体の部分。
vie|1.5|Vous pouvez parler plus {lentement/lent/lente} ?|もう少しゆっくり話していただけますか？|動詞を説明する言葉には -ment。
vie|1.1|{Bon/Bonne/Bien} appétit !|どうぞ召し上がれ。|appétit は男性名詞なので bon。
vie|1.1|{Bonne/Bon/Bien} journée !|よい一日を！|journée は女性名詞。お店を出るときの決まり文句です。
vie|1.6|Je suis {en retard/retard/au retard}.|遅刻だ。|予定に遅れるのは en retard。
vie|1.4|D'accord, ça {marche/marches/marcher}. À demain !|了解、それでいこう。また明日！|ça marche は「歩く」ではなく、「うまくいく、OK」。
vie|1.5|Je peux {payer/payé/paye:payer} par carte ?|カードで払えますか？|pouvoir のうしろは、動詞の原形。
vie|1.7|J'aimerais {prendre/prends/pris:prendre} rendez-vous.|予約を取りたいのですが。|J'aimerais は、電話での丁寧な切り出し方。うしろは原形です。
vie|1.5|{Il y a/C'est/Il est} un problème avec le chauffage.|暖房に問題があります。|「〜がある」は il y a。|x
vie|1.3|Mon chien {a/est/fait} deux ans.|うちの犬は2歳です。|年齢は avoir。英語の be とは違います。
vie|1.9|Ça fait {longtemps/long temps/beaucoup temps} !|久しぶり！|longtemps は一語で「長い間」。
vie|1.9|Je n'arrive pas {à/de/-} ouvrir la porte.|ドアがどうしても開かない。|ne pas arriver à… で「（やってみたけど）できない」。
vie|2.1|Il {vaut/faut/est} mieux réserver.|予約したほうがいいよ。|il vaut mieux＋原形で「〜したほうがいい」。
vie|1.8|Ne vous {inquiétez/inquiéter/inquiète:inquiéter} pas.|心配しないでください。|s'inquiéter の vous の命令形。
vie|1.2|Vous avez {l'heure/l'horloge/la montre}, s'il vous plaît ?|すみません、今何時ですか？|時刻を聞く決まり文句です。|x
vie|1.6|Je {voudrais/voudrait/vouloir:vouloir} un kilo de clémentines.|クレマンティーヌを1キロください。|Je veux は強く聞こえます。お店では Je voudrais。
vie|1.7|Mon chien {vomit/vomis/vomir:vomir} depuis hier.|犬が昨日から吐いています。|depuis があるので、「昨日からずっと」でも動詞は現在形。
pres|1.2|Tu {habites/habite/habiter:habiter} où ?|どこに住んでるの？|tu の語尾は -es。音は il habite と同じです。
pres|1.4|Je {cherche/cherches/chercher:chercher} une pharmacie.|薬局を探しています。|-er 動詞の je は -e。
pres|1.5|On se {voit/vois/voir:voir} demain ?|明日、会う？|on は il と同じ形。se voir で「会う」。
pres|1.6|Vous {prenez/prendre/prennent:prendre} la carte ?|カードは使えますか？|prendre の vous は prenez。
pres|1.7|Ils {sont/ont/être:être} en retard.|彼らは遅れている。|être は ils sont、avoir は ils ont。s が濁るかどうかで聞き分けます。
pres|1.8|Je ne {sais/connais/savoir:savoir} pas.|分かりません、知りません。|savoir は「（事実を）知っている」。会話では「シェパ」と聞こえます。
pres|1.3|Ça {va/vas/aller:aller} mieux, aujourd'hui ?|今日は、よくなった？|aller は ça va。mieux は「よりよく」。
pc|1.6|Vous avez {fini/finir/finissez:finir} ?|お済みですか？|finir の過去分詞は fini。レストランでお皿を下げるときに聞かれます。
pc|1.7|J'ai {perdu/perdre/perds:perdre} mes clés.|鍵をなくしました。|perdre の過去分詞は perdu。
pc|1.8|Il a {plu/pleuvoir/pleut:pleuvoir} toute la nuit.|ひと晩じゅう、雨が降った。|pleuvoir の過去分詞は plu。
pc|1.9|Je {suis/ai/es} tombée dans l'escalier.|階段で転びました。（女性が話しています）|tomber の過去は être。女性なら tombée。
pc|2.0|On va {être/est/sera:être} en retard !|遅刻しちゃう！|aller＋動詞の原形で、近い未来。
pc|2.1|Il {faisait/fait/faire:faire} froid, alors on est rentrés.|寒かったから、帰った。|天気など、出来事の背景は半過去。
pc|1.6|J'ai bien {compris/comprendre/comprends:comprendre}, merci.|よく分かりました、ありがとう。|comprendre の過去分詞は compris。
genre|1.2|{L'addition/Le addition/La addition}, s'il vous plaît.|お会計をお願いします。|addition は女性名詞。母音の前なので l' になります。
genre|1.3|Il vous reste {des/du/un} œufs ?|卵は残っていますか？|数えられるものの「いくつか」は des。
genre|1.5|Je prends {le/un/du} métro tous les jours.|毎日、地下鉄に乗ります。|乗り物の種類を言うときは、le や la をつけます。|x
genre|1.6|Elle a {les/ses/des} cheveux très longs.|彼女は髪がとても長い。|体の部分の説明は、ses ではなく les。|x
prep|1.4|Je rentre {à la/au/en} maison.|家に帰るね。|maison は女性なので à la maison。
prep|1.5|Le train part {de la/du/à le} voie trois.|電車は3番線から出ます。|voie は女性なので de la。
prep|1.6|Je travaille {de/en/par} neuf heures à midi.|9時から12時まで働いています。|de … à … で「〜から〜まで」。
prep|1.7|C'est {en face de/en face/face} la gare.|駅の向かいです。|en face de で「〜の向かい」。de を忘れずに。
prep|1.3|Il habite {à/en/au} Paris.|彼はパリに住んでいる。|街は à、国は en か au。
neg|1.2|Ce n'est {pas/rien/non} grave.|大丈夫、気にしないで。|ne … pas で否定。会話では C'est pas grave になります。
neg|1.5|{Comment/Combien/Quel} on dit ça en français ?|これ、フランス語で何て言うの？|「どう言う」なので comment。
neg|1.6|Je n'ai {pas encore/encore pas/pas déjà} mangé.|まだ食べていない。|「まだ〜ない」は ne … pas encore。
neg|1.7|{À quelle/Quelle/À quel} heure ça ferme ?|何時に閉まりますか？|「何時に」は à quelle heure。
neg|1.8|Il n'y a {personne/pas/aucun} à l'accueil.|受付に誰もいない。|人が「誰も〜ない」は ne … personne。
pron|1.5|Je {vous/votre/vos} écoute.|どうぞ、お話しください。|vous は形を変えずに、動詞の前に置きます。
pron|1.7|Je {te/toi/tu} rappelle ce soir.|今夜、かけ直すね。|動詞の前は te。toi は単独で使うとき。
pron|1.8|Cette veste, je {la/le/lui} prends.|この上着、これにします。|veste は女性なので la。お店で「これください」は Je la prends。
pron|1.9|On {y/en/le} va ?|行こうか？|y は「そこへ」。On y va ? は、出発の合図です。
pron|1.4|C'est {leur/leurs/eux} voiture.|彼らの車です。|持ち物がひとつなら leur、複数なら leurs。
adj|1.2|Je suis {contente/content/contents}.|うれしい。（女性が話しています）|女性が言うときは contente。t の音が聞こえます。
adj|1.4|C'est une {petite/petit/petits} rue.|小さな通りです。|rue は女性なので petite。
adj|1.5|Il fait {plus/très/beaucoup} chaud qu'hier.|昨日より暑い。|「〜より」は plus … que。
adj|1.7|Elle danse {mieux/meilleure/plus bien} que moi.|彼女は私より踊りがうまい。|動詞を比べるときは mieux。
adj|1.3|C'est {ouvert/ouverte/ouvrir} ?|開いてますか？|c'est のうしろは、いつも男性形。
vie|1.2|{Excusez-moi/Excuse/Désolé-moi}, je suis perdue.|すみません、道に迷いました。|知らない人には Excusez-moi。
vie|1.3|Je {peux/peut/pouvoir:pouvoir} essayer ?|試着していいですか？|pouvoir は je peux。服を指さして、この一言で通じます。
vie|1.4|C'est très {gentil/gentille/gentiment}, merci.|ご親切に、ありがとうございます。|c'est のうしろは男性形。
vie|1.5|J'ai {froid/froide/le froid}.|寒い。|自分が寒いときは avoir froid。
vie|1.6|Ça ne {marche/marches/marcher:marcher} pas.|動きません。|marcher は「（機械が）動く」の意味でも使います。
vie|1.7|Je vous {souhaite/souhaites/souhaiter:souhaiter} une bonne année !|よいお年を！ 新年おめでとうございます！|フランスでは、1月の終わりまで言い合います。
vie|2.0|J'ai {envie de/envie/envie à} dormir.|眠りたい。|avoir envie de＋原形で「〜したい」。
vie|2.2|Il faut que {j'y aille/j'y vais/j'y aller}.|もう行かないと。|il faut que のうしろは接続法。この一文は、丸ごと覚えてしまいましょう。
` };
