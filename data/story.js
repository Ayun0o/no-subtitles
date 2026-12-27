// The Sublet: chapters as lists of steps.
// say = a character speaks, note = narration, free = she answers in her own words,
// pick = she decides, code / memo / steps = listening puzzles, end = chapter ends.
window.kids = s => [...(s.opts || []).map(o => o.go), ...(s.intents || []).map(o => o.go), s.other, ...(s.ok && typeof s.ok === 'object' && !Array.isArray(s.ok) ? Object.values(s.ok) : [])].filter(Boolean);
window.STORY = {
  title: 'The Sublet', ja: '又貸し', cast: {
    dev: 'Dev', ruth: 'Ruth', claire: 'Claire', victor: 'Victor', june: 'June'
  },
  chapters: [
    {
      id: 'c1', title: 'Four flights up', ja: '4階まで', img: 's_stoop',
      pitch: 'ブルックリン、夜7時。1か月だけ借りた部屋の前で待っている。鍵を持って来るはずのクレアが、来ない。',
      steps: [
        { t: 'say', id: 'c1_01', who: 'dev', img: 's_stoop', en: "You've been standing there for twenty minutes.", ja: 'もう20分も、そこに立ってるよ。', g: [["You've been standing", 'さっきからずっと立っている（今も続いている動作）']] },
        { t: 'say', id: 'c1_02', who: 'dev', en: 'Are you waiting for somebody?', ja: '誰か待ってるの？', g: [['wait for', '〜を待つ（for を忘れやすい）']] },
        {
          t: 'free', id: 'c1_f1', ja: 'デヴに説明して。クレアを待っている。彼女の部屋を1か月借りることになっている。',
          hints: ["I'm waiting for…", "I'm renting…", 'She was supposed to…'],
          models: ["I'm waiting for Claire. I'm renting her apartment for a month.", "I'm subletting Claire's place. She was supposed to meet me here at seven."],
          mja: ['クレアを待っています。彼女の部屋を1か月借りるんです。', 'クレアの部屋を又借りするんです。7時にここで会うはずだったのに。'],
          tip: 'be supposed to は「〜するはず」。来ない人を待っているときにぴったりの形です。'
        },
        { t: 'say', id: 'c1_03', who: 'dev', en: "Claire? Huh. That's weird. She left two days ago.", ja: 'クレア？ へえ、変だな。2日前に出ていったけど。', g: [['weird', '変な、妙な（strange よりくだけた言い方）'], ['two days ago', '2日前に']] },
        { t: 'say', id: 'c1_04', who: 'dev', en: 'Two suitcases, no goodbye.', ja: 'スーツケース2つで、さよならもなし。' },
        { t: 'say', id: 'c1_05', who: 'dev', en: "I'm Dev, by the way. Third floor. If you hear loud music, that's me.", ja: 'あ、僕はデヴ。3階。うるさい音楽が聞こえたら、僕だから。', g: [['by the way', 'ところで、ちなみに'], ["that's me", 'それは僕です（僕のしわざです）']] },
        {
          t: 'pick', ja: 'デヴに何を聞く？', opts: [
            { en: 'Do you know how I can reach her?', ja: '連絡のとり方を聞く', go: [{ t: 'say', id: 'c1_06a', who: 'dev', en: "Her phone's been off since Tuesday. Believe me, I've tried.", ja: '火曜からずっと電源が切れてる。かけたんだよ、何度も。', g: [['reach', '（人に）連絡をとる'], ['Believe me', '本当に、信じて']] }] },
            { en: 'Is there another way to get in?', ja: '中に入る方法を聞く', go: [{ t: 'say', id: 'c1_06b', who: 'dev', en: 'Good question. Ruth has a key to every door in this building.', ja: 'いい質問。ルースは、この建物のドアの鍵を全部持ってる。', g: [['a key to', '〜の鍵（of ではなく to）']] }] },
            { en: 'Why are you telling me all this?', ja: 'なぜ教えてくれるのか聞く', go: [{ t: 'say', id: 'c1_06c', who: 'dev', en: "Because it's freezing, and you look like you're about to cry. I'm kidding. Mostly.", ja: '凍えそうに寒いし、今にも泣きそうな顔してるから。冗談だよ。半分は。', g: [['freezing', '凍えるほど寒い'], ['about to', '今にも〜しそう、ちょうど〜するところ'], ["I'm kidding", '冗談だよ']] }] }
          ]
        },
        { t: 'say', id: 'c1_07', who: 'dev', en: "Come on, let's go talk to Ruth. Second floor, on the left.", ja: 'おいで、ルースのところへ行こう。2階の左側。', g: [['go talk to', '〜に話しに行く（会話では and が落ちる）']] },
        { t: 'say', id: 'c1_08', who: 'dev', en: "Oh, and don't sit in the green chair. Just don't.", ja: 'あ、緑の椅子には座らないで。とにかく、だめ。' },

        { t: 'say', id: 'c1_09', who: 'ruth', img: 's_ruth', en: "It's late. This had better be good.", ja: 'もう遅いよ。ちゃんとした用なんだろうね。', g: [['had better be good', 'それなりの話なんだろうね（軽いおどし）']] },
        { t: 'say', id: 'c1_10', who: 'ruth', en: 'Dev tells me you have no key and nowhere to sleep.', ja: '鍵もなければ寝る所もない、とデヴから聞いたよ。', g: [['nowhere to sleep', '寝る場所がどこにもない']] },
        { t: 'say', id: 'c1_11', who: 'ruth', en: "So how do I know you're not a thief?", ja: 'で、あんたが泥棒じゃないって、どうして分かる？', g: [['how do I know', 'どうして分かる？（＝証拠は？）'], ['thief', '泥棒']] },
        {
          t: 'free', id: 'c1_f2', ja: 'ルースを納得させて。あなたは誰で、どこから来て、なぜここにいるのか。',
          hints: ["My name's…", "I'm from…, and I'm here for…", 'I can show you…'],
          models: ["I'm Tomomi. I'm from Japan, and I'm staying at Claire's for a month. I can show you her messages.", "If I were a thief, I wouldn't knock."],
          mja: ['トモミです。日本から来て、クレアの部屋に1か月泊まります。彼女からのメッセージ、見せましょうか。', '泥棒だったら、ノックなんてしません。'],
          tip: '冗談で返すのも、りっぱな答えです。If I were a thief,…（もし私が泥棒なら…）'
        },
        { t: 'say', id: 'c1_12', who: 'ruth', en: 'Hm. You look people in the eye. I like that.', ja: 'ふうん。ちゃんと人の目を見るね。気に入った。', g: [['look people in the eye', '相手の目をまっすぐ見る']] },
        { t: 'say', id: 'c1_13', who: 'ruth', en: 'Claire always looks at the floor.', ja: 'クレアは、いつも床を見るんだ。' },
        { t: 'say', id: 'c1_14', who: 'ruth', en: "All right. Here's the key. It sticks, so pull the door toward you before you turn it.", ja: 'いいだろう。はい、鍵。引っかかるから、回す前にドアを手前に引くんだよ。', g: [['It sticks', '（鍵やドアが）引っかかる'], ['toward you', '自分のほうへ、手前に']] },
        { t: 'take', id: 'c1_14b', who: 'ruth', ja: 'ルースがくれるものを、バッグに入れて。', on: ['key', 'lamp', 'redlamp', 'photo', 'glass'], ok: ['key', 'redlamp'], mask: ['lamp', 'green', 'red'], en: "And take the lamp. The bulb upstairs is dead. Not the green one. That one's mine.", jal: 'それから、●●●を持っていきな。上は電球が切れてる。●のはだめ。あれは私の。', jaf: 'それから、ランプを持っていきな。上は電球が切れてる。緑のはだめ。あれは私の。', g: [['The bulb', '電球'], ['is dead', '（電球や電池が）切れている']],
          wrong: { t: 'say', id: 'c1_14x', who: 'ruth', en: "That's not what I said.", ja: 'そんなこと、言ってないよ。' } },
        { t: 'say', id: 'c1_15', who: 'ruth', mask: ['two', 'seven', 'oh', 'four'], en: "And the code for the door upstairs is two, seven, oh, four. I won't say it twice.", ja: '上の階のドアの番号は、●●●●。二度は言わないよ。' },
        {
          t: 'code', answer: '2704', img: 's_ruth', ja: '上の階のドア。暗証番号は？', replay: 'c1_15b', replayWho: 'ruth',
          replayLine: { t: 'say', id: 'c1_15b', who: 'ruth', mask: ['Two', 'Seven', 'Oh', 'Four'], en: 'Fine. Two. Seven. Oh. Four. Write it down this time.', ja: 'しょうがないね。●、●、●、●。今度はメモしな。' },
          tip: '電話番号や暗証番号の 0 は、zero ではなく oh（アルファベットの O）と読むのがふつうです。'
        },

        { t: 'use', img: 's_room', dark: 2, ja: '4階。真っ暗な廊下。バッグから、何を出す？', ok: { key: [] }, wrong: { t: 'note', a: 'nx01', en: 'Not yet. First, you need to get in.', ja: 'まだ早い。まずは、中に入らないと。' } },
        { t: 'note', a: 'nx02', dark: 2, en: "The key goes in, but the door doesn't move.", ja: '鍵は入った。でも、ドアが動かない。' },
        { t: 'steps', ja: 'ルースは、なんと言っていた？', replay: 'c1_14', wrong: { t: 'note', a: 'nx03', en: 'Nothing. It sticks.', ja: 'だめだ。引っかかっている。' }, rows: [{ opts: ['Push the door', 'Pull the door toward you'], ok: 1 }, { opts: ['Take the key out', 'Turn the key'], ok: 1 }], tip: 'pull は「引く」、push は「押す」。toward you は「自分のほうへ」です。' },
        { t: 'note', img: 's_room', dark: 1, en: 'Fourth floor. The room is dark, but the record is still playing.', ja: '4階。部屋は暗い。でも、レコードはまだ回っている。' },
        { t: 'use', dark: 1, ja: '暗くて、よく見えない。', ok: { redlamp: [] }, fx: 'light', wrong: { t: 'note', a: 'nx04', en: 'You need some light.', ja: '必要なのは、明かり。' } },
        { t: 'note', img: 's_machine', en: 'On the desk, a red light is blinking. One new message.', ja: '机の上で、赤いランプが点滅している。新しい伝言が、1件。', btn: '再生する' },
        { t: 'say', id: 'c1_17', who: 'claire', en: "Hi, Tomomi, it's Claire. If you're hearing this, you got in. Well done.", ja: 'もしもしトモミ、クレアです。これを聞いてるってことは、入れたんだね。さすが。', g: [['got in', '中に入れた'], ['Well done', 'さすが、よくやった']] },
        { t: 'say', id: 'c1_18', who: 'claire', en: "I'm so sorry I'm not there. Something came up.", ja: 'そこにいなくて、本当にごめんね。急に用事ができて。', g: [['Something came up', '急用ができた（理由をぼかす便利な一言）']] },
        { t: 'say', id: 'c1_19', who: 'claire', en: "Three things. The heat takes about an hour to kick in, so don't panic.", ja: '3つだけ。暖房は効きはじめるまで1時間くらいかかるから、慌てないで。', g: [['kick in', '（暖房や薬が）効きはじめる'], ['takes about an hour', '1時間くらいかかる']] },
        { t: 'say', id: 'c1_20', who: 'claire', en: "If a man in a grey coat asks about me, you've never heard my name.", ja: 'グレーのコートの男に私のことを聞かれたら、そんな名前は聞いたこともない、って言って。', g: [['asks about me', '私のことを尋ねる'], ['in a grey coat', 'グレーのコートを着た']] },
        { t: 'say', id: 'c1_21', who: 'claire', en: "And please, whatever you do, don't open the blue door.", ja: 'それからお願い。何があっても、青いドアだけは開けないで。', g: [['whatever you do', '何をするにしても（＝絶対に）']] },
        {
          t: 'pick', ja: 'さて、最初に何をする？', img: 's_room', opts: [
            { en: 'Turn on the heat.', ja: '暖房をつける', go: [{ t: 'note', en: "The pipes start knocking. At least, you hope it's the pipes.", ja: '配管がコツコツ鳴りはじめる。配管だと、いいけれど。' }] },
            { en: 'Listen at the blue door.', ja: '青いドアに耳を当てる', go: [{ t: 'note', en: 'Something is humming on the other side. Low and steady, like a machine.', ja: '向こう側で、何かが低くうなっている。機械のような音。' }] },
            { en: 'Call Dev.', ja: 'デヴに電話する', go: [{ t: 'say', id: 'c1_22c', who: 'dev', en: "She said what? Tomomi, there's a guy in a grey coat outside. Right now.", ja: '彼女が、何だって？ トモミ、外にグレーのコートの男がいる。今。', g: [['a guy', '男の人（くだけた言い方）']] }] }
          ]
        },
        { t: 'say', id: 'c1_23', who: 'victor', img: 's_victor', en: "Good evening. I'm sorry to bother you so late. Is Claire home?", ja: 'こんばんは。夜分にすみません。クレアはいますか？', g: [['bother', 'じゃまをする、迷惑をかける'], ['Is Claire home', 'クレアは家にいますか']] },
        { t: 'end', ja: 'グレーのコートの男が、あなたの答えを待っている。' }
      ],
      keep: [{ en: 'Something came up.', ja: '急用ができた。', ex: "I'm so sorry I'm not there. Something came up.", exja: 'そこにいなくて、本当にごめんね。急に用事ができて。', a: 'c1_18' }, { en: 'be supposed to', ja: '〜するはず、〜することになっている', ex: 'She was supposed to meet me here at seven.', exja: '7時にここで会うはずだったのに。', a: 'c1_f1_m1~4' }, { en: 'be about to', ja: '今にも〜しそう、ちょうど〜するところ', ex: "Because it's freezing, and you look like you're about to cry.", exja: '凍えそうに寒いし、今にも泣きそうな顔してるから。', a: 'c1_06c~0' }, { en: 'nowhere to…', ja: '〜する場所がどこにもない', ex: 'Dev tells me you have no key and nowhere to sleep.', exja: '鍵もなければ寝る所もない、とデヴから聞いたよ。', a: 'c1_10' }, { en: "whatever you do, don't…", ja: '何があっても〜しないで', ex: "And please, whatever you do, don't open the blue door.", exja: 'それからお願い。何があっても、青いドアだけは開けないで。', a: 'c1_21' }, { en: 'kick in', ja: '（暖房や薬が）効きはじめる', ex: "The heat takes about an hour to kick in, so don't panic.", exja: '暖房は効きはじめるまで1時間くらいかかるから、慌てないで。', a: 'c1_19~2' }, { en: "I'm kidding.", ja: '冗談だよ。', ex: "I'm kidding. Mostly.", exja: '冗談だよ。半分は。', a: 'c1_06c~11' }]
    },

    {
      id: 'c2', title: 'A man in a grey coat', ja: 'グレーのコートの男', img: 's_victor',
      pitch: 'ドアの向こうに、クレアを探す男。正直に話すか、知らないふりをするか。決めるのは、あなた。',
      steps: [
        { t: 'say', id: 'c2_01', who: 'victor', img: 's_victor', en: 'Hello? Is anybody there?', ja: 'もしもし？ どなたか、いらっしゃいますか？' },
        {
          t: 'free', id: 'c2_f1', ja: 'クレアの伝言を思い出して。本当のことを言う？ それとも、知らないふりをする？',
          hints: ["I'm afraid…", "I've never heard…", 'You must have the wrong…'],
          models: ["I'm sorry, I've never heard that name.", "I'm afraid she's not here. I'm just renting the place."],
          mja: ['すみません、そんな名前は聞いたことがありません。', 'あいにく、彼女はいません。私は部屋を借りているだけです。'],
          tip: "I'm afraid… は「怖い」ではなく「あいにく…」。断るときのクッションになります。",
          intents: [
            { re: "never|don'?t know|not know|do not know|wrong|no idea|who('s| is)|nobody|no one|no claire|no,? there", go: [{ t: 'say', id: 'c2_02a', who: 'victor', en: "That's strange. Her name is still on the mailbox.", ja: 'おかしいですね。郵便受けには、まだ彼女の名前があるのに。' }] },
            { re: "not here|isn'?t here|not home|isn'?t home|left|gone|away|out|rent|stay|sublet|month|new|sorry", go: [{ t: 'say', id: 'c2_02b', who: 'victor', en: "Ah. So you're the one who's renting the place. She works fast.", ja: 'ああ、部屋を借りた方ですね。彼女は仕事が早い。', g: [["you're the one who", 'あなたが〜した人ですね']] }] }
          ],
          other: [{ t: 'say', id: 'c2_02c', who: 'victor', en: "Forgive me, the line is terrible. I'll keep it short.", ja: 'すみません、音がひどくて。手短に申し上げます。', g: [['keep it short', '短くすませる']] }]
        },
        { t: 'say', id: 'c2_03', who: 'victor', en: 'My name is Victor Hale. Claire has something that belongs to my family.', ja: 'ヴィクター・ヘイルと申します。クレアは、私の家のものを持っているんです。', g: [['belongs to', '〜のものである']] },
        { t: 'say', id: 'c2_04', who: 'victor', en: 'Would you give her a message?', ja: '伝言をお願いできますか？', g: [['give her a message', '彼女に伝言を伝える']] },
        { t: 'say', id: 'c2_05', who: 'victor', mask: ['Thursday', 'quarter', 'past', 'six'], en: "Tell her I'll be back on Thursday, at a quarter past six.", ja: '●曜の●時●分に、また来ると伝えてください。', jaf: '木曜の6時15分に、また来ると伝えてください。', g: [["I'll be back", '戻ってくる、また来る']] },
        { t: 'say', id: 'c2_06', who: 'victor', mask: ['photograph'], en: 'And tell her I still have the photograph.', ja: 'それから、●●はまだ私が持っている、と。' },
        {
          t: 'memo', ja: 'クレアへの伝言をメモする。', replay: ['c2_05', 'c2_06'],
          fields: [
            { label: 'Day', opts: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'], ok: 2 },
            { label: 'Time', opts: ['5:45', '6:15', '6:45', '6:50'], ok: 1 },
            { label: 'He still has…', opts: ['the telephone', 'the photograph', 'the paragraph'], ok: 1 }
          ],
          tip: 'quarter は「4分の1」、つまり15分。a quarter past six は6時15分、a quarter to six は5時45分です。'
        },

        { t: 'note', img: 's_june', en: 'The next morning. The café on the corner.', ja: '翌朝。角のカフェ。' },
        { t: 'say', id: 'c2_07', who: 'june', en: 'Morning! What can I get you?', ja: 'おはよう！ 何にする？', g: [['What can I get you', 'ご注文は？']] },
        {
          t: 'free', id: 'c2_f2', ja: '飲み物と、何か食べるものを注文して。',
          hints: ['Can I get…?', "I'll have…", 'Do you have anything…?'],
          models: ['Can I get a flat white and a cinnamon roll, please?', "I'll have a black coffee, and whatever's warm."],
          mja: ['フラットホワイトとシナモンロールをください。', 'ブラックコーヒーと、何かあたたかいものを。'],
          tip: '注文は I want… より Can I get…? が自然です。'
        },
        { t: 'say', id: 'c2_08', who: 'june', en: 'You got it. For here, or to go?', ja: '了解。店内？ それとも持ち帰り？', g: [['You got it', '了解、かしこまりました'], ['to go', '持ち帰りで']] },
        {
          t: 'pick', ja: 'どうする？', opts: [
            { en: 'For here, please.', ja: '店内で', go: [{ t: 'say', id: 'c2_09a', who: 'june', en: 'Great. Sit anywhere you like.', ja: 'どうぞ、好きな席に座って。', g: [['anywhere you like', 'どこでも好きなところに']] }] },
            { en: 'To go, please.', ja: '持ち帰りで', go: [{ t: 'say', id: 'c2_09b', who: 'june', en: "Sure. But it's a lot warmer in here.", ja: 'いいけど、中のほうがずっと暖かいよ。', g: [['a lot warmer', 'ずっと暖かい（比較の強調）']] }] }
          ]
        },
        { t: 'take', id: 'c2_09c', who: 'june', into: 'tray', ja: 'カウンターの上。あなたの分を取って。', on: ['glass', 'coffee', 'paper', 'croissant', 'oranges'], ok: ['coffee', 'croissant'], mask: ['coffee', 'croissant\'s', 'croissant', 'wine'], en: "We're out of everything but coffee. So that's yours, and the croissant's on the house. The wine is mine. Don't ask.", jal: '●●●●しか残ってないの。だからそれと、●●●●●●はサービス。●●●は、私の。聞かないで。', jaf: 'コーヒーしか残ってないの。だからそれと、クロワッサンはサービス。ワインは、私の。聞かないで。', g: [['out of everything but', '〜以外は全部切らしている'], ['on the house', '店のおごりで、サービスで']],
          wrong: { t: 'say', id: 'c2_09x', who: 'june', en: 'Nope. Not that one.', ja: 'だめだめ。それじゃない。' } },
        { t: 'say', id: 'c2_10', who: 'june', en: "You're staying at Claire's, aren't you? Word gets around.", ja: 'クレアの部屋にいる人でしょ？ うわさは早いの。', g: [['Word gets around', 'うわさはすぐ広まる'], ["at Claire's", 'クレアの家に（place が省略されている）']] },
        {
          t: 'pick', ja: 'ジューンに何を聞く？', opts: [
            { en: "What's she like?", ja: 'クレアはどんな人？', go: [{ t: 'say', id: 'c2_11a', who: 'june', en: "Claire? Funny. Generous. Never on time. She's the kind of person you miss right away.", ja: 'クレア？ 面白くて、気前がよくて、時間は絶対に守らない。いなくなると、すぐ恋しくなる人。', g: [["What's she like", 'どんな人？（性格。見た目なら What does she look like?）'], ['the kind of person', '〜なタイプの人'], ['Generous', '気前がいい、心が広い']] }] },
            { en: 'Do you know a man called Victor?', ja: 'ヴィクターという男を知ってる？', go: [{ t: 'say', id: 'c2_11b', who: 'june', en: 'Grey coat? He came in on Monday. Ordered nothing, asked about everything.', ja: 'グレーのコート？ 月曜に来たよ。何も頼まないで、何でも聞いていった。' }] }
          ]
        },
        { t: 'say', id: 'c2_12', who: 'june', en: 'Listen. The night she left, she gave me this.', ja: 'ねえ。出ていった夜に、これを預かったの。', g: [['The night she left', '彼女が出ていった夜（when が省略されている）']] },
        { t: 'say', id: 'c2_13', who: 'june', en: "She said, give it to the woman with the suitcase. So I guess that's you.", ja: '「スーツケースの女性に渡して」って。たぶん、あなたのことね。', g: [['I guess', 'たぶん〜かな']] },
        { t: 'note', img: 's_key', en: 'A small brass key. On the napkin: “Trust Ruth. Not the photograph.”', ja: '小さな真鍮の鍵。紙ナプキンには「ルースを信じて。写真は信じないで。」' },
        { t: 'take', ja: '両方、バッグに入れておく。', on: ['key', 'napkin'], ok: ['key', 'napkin'] },

        { t: 'say', id: 'c2_14', who: 'dev', img: 's_roof', en: 'Okay, let me get this straight. A stranger, a message, and now a secret key?', ja: 'ちょっと整理させて。知らない男に、伝言に、今度は秘密の鍵？', g: [['let me get this straight', '話を整理させて、確認させて']] },
        { t: 'say', id: 'c2_15', who: 'dev', en: 'I went to work for eight hours. Tell me everything. From the beginning.', ja: '僕が8時間働いてる間に？ 全部話して。最初から。' },
        {
          t: 'free', id: 'c2_f3', ja: '昨日の夜からのことを、順番に話して。男のこと、伝言、そして鍵。',
          hints: ['First, a man…', 'He told me…', 'Then June gave me…'],
          models: ["A man came last night and asked about Claire. He said he'd be back on Thursday. Then this morning, June gave me this key."],
          mja: ['昨日の夜、男が来てクレアのことを聞いたの。木曜にまた来るって。それから今朝、ジューンがこの鍵をくれた。'],
          tip: '過去の話は First、Then、After that とつなぐと、文が短くても伝わります。'
        },
        { t: 'say', id: 'c2_16', who: 'dev', en: "Wow. Okay. That's not normal, even for this building.", ja: 'うわ。それは普通じゃないよ。この建物の基準でも。', g: [['even for', '〜にしても']] },
        { t: 'say', id: 'c2_17', who: 'dev', en: "Wait, hold that key up to the light. I've seen it before. It's on Ruth's wall, in a photo.", ja: '待って、その鍵、光にかざしてみて。見たことある。ルースの家の壁の、写真の中だ。', g: [['up to the light', '光にかざして'], ["I've seen it before", '前に見たことがある']] },
        { t: 'use', ja: 'デヴの言うとおりにして。', ok: { key: [] }, fx: 'glow', wrong: { t: 'say', id: 'c3_09x', who: 'dev', en: 'Not that. Focus!', ja: 'それじゃない。集中！' } },
        {
          t: 'pick', ja: 'どうする？', opts: [
            { en: "Let's go and ask her.", ja: 'ルースに聞きに行く', go: [
              { t: 'say', id: 'c2_18a', who: 'dev', en: "Now? It's midnight. Yeah, okay. Now.", ja: '今から？ 夜中だよ。……うん、行こう。今。' },
              { t: 'note', en: "Ruth doesn't answer. Her door isn't locked, and her chair is empty.", ja: 'ルースは出てこない。鍵は開いていて、椅子は空っぽ。' }] },
            { en: 'I want to try the blue door first.', ja: '先に青いドアを試す', go: [
              { t: 'say', id: 'c2_18b', who: 'dev', en: 'She told you not to open it. So obviously, we have to open it.', ja: '開けるなって言われたんだよね。じゃあ当然、開けるしかない。', g: [['told you not to', '〜するなとあなたに言った'], ['obviously', '当然、どう見ても']] },
              { t: 'note', en: 'You walk down to the fourth floor together. Neither of you says a word.', ja: '二人で4階へ下りる。どちらも、ひとことも話さない。' }] }
          ]
        },
        { t: 'note', img: 's_bluedoor', en: 'The blue door is already open.', ja: '青いドアは、もう開いていた。' },
        { t: 'end', ja: 'ドアの向こうで、誰かがあなたを待っている。' }
      ],
      keep: [{ en: 'Word gets around.', ja: 'うわさはすぐ広まる。', ex: "You're staying at Claire's, aren't you? Word gets around.", exja: 'クレアの部屋にいる人でしょ？ うわさは早いの。', a: 'c2_10' }, { en: 'Let me get this straight.', ja: '話を整理させて。', ex: 'Okay, let me get this straight. A stranger, a message, and now a secret key?', exja: 'ちょっと整理させて。知らない男に、伝言に、今度は秘密の鍵？', a: 'c2_14' }, { en: "What's she like?", ja: '彼女はどんな人？', ex: "What's she like? She's the kind of person you miss right away.", exja: 'どんな人？ いなくなると、すぐ恋しくなる人。' }, { en: 'belong to', ja: '〜のものである', ex: 'Claire has something that belongs to my family.', exja: 'クレアは、私の家のものを持っている。', a: 'c2_03~5' }, { en: "I'm afraid…", ja: 'あいにく…、残念ですが…', ex: "I'm afraid she's not here.", exja: 'あいにく、彼女はいません。', a: 'c2_f1_m1~0' }, { en: 'a quarter past six', ja: '6時15分', ex: "Tell her I'll be back on Thursday, at a quarter past six.", exja: '木曜の6時15分に、また来ると伝えてください。', a: 'c2_05' }, { en: 'For here, or to go?', ja: '店内ですか、持ち帰りですか？', ex: 'You got it. For here, or to go?', exja: '了解。店内？ それとも持ち帰り？', a: 'c2_08' }]
    },

    {
      id: 'c3', title: 'The blue door', ja: '青いドア', img: 's_cinema', bag: ['key', 'napkin'],
      pitch: '開けてはいけないドアの向こうに、赤い椅子が6つ。そして、あなたにしか読めない言葉が見つかる。',
      steps: [
        { t: 'note', img: 's_cinema', en: 'A narrow room. Six red seats. Something is flickering on the wall.', ja: '細長い部屋。赤い椅子が6つ。壁で、何かがちらちら光っている。' },
        { t: 'say', id: 'c3_01', who: 'ruth', en: "Close the door, dear. You're letting the light in.", ja: 'ドアを閉めてちょうだい。光が入るよ。', g: [['letting the light in', '光を中に入れている'], ['dear', '親しみをこめた呼びかけ']] },
        { t: 'say', id: 'c3_02', who: 'ruth', en: "Don't look so shocked. I have a key to every door, remember?", ja: 'そんなに驚かないで。どのドアの鍵も持ってるって、聞いたろう？' },
        { t: 'say', id: 'c3_03', who: 'ruth', en: "You have questions. Go ahead. But I'm almost eighty, so don't take all night.", ja: '聞きたいことがあるんだろう。どうぞ。もうすぐ80なんだから、朝までかけないでおくれ。', g: [['Go ahead', 'どうぞ（始めて）'], ['take all night', '一晩中かける']] },
        {
          t: 'free', id: 'c3_f1', ask: 2, ja: 'ルースに、2つ質問する。ここは何？ この映画は？ クレアはどこ？',
          hints: ['What is…?', 'Who built…?', 'Do you know where…?'],
          models: ['What is this place?', 'What film is this?', 'Do you know where Claire went?'],
          mja: ['ここは、どういう場所ですか？', 'これは何の映画ですか？', 'クレアがどこへ行ったか、知っていますか？'],
          tip: 'Do you know where Claire went? のように、文の中に入った疑問文は、ふつうの語順に戻ります。（× where did Claire go）',
          intents: [
            { re: 'claire|where (is|did|has) she|why did she', go: [{ t: 'say', id: 'c3_04c', who: 'ruth', en: 'Claire is looking for the last reel. The film stops eleven minutes before the end.', ja: 'クレアは最後の1巻を探してる。この映画は、終わる11分前で切れているんだ。', g: [['reel', '（映画フィルムの）1巻'], ['eleven minutes before the end', '終わる11分前']] }] },
            { re: 'film|movie|watch|screen|woman|picture|actress|title|video', go: [{ t: 'say', id: 'c3_04b', who: 'ruth', en: "It's called Goodnight, Montauk. This is the only copy left in the world.", ja: '「グッドナイト、モントーク」。世界に残っているのは、この1本だけ。', g: [['the only copy left', '残っている唯一の1本'], ["It's called", '〜という名前です']] }] },
            { re: 'place|room|here|this|built|build|made|theater|theatre|cinema|seat|you', go: [{ t: 'say', id: 'c3_04a', who: 'ruth', en: 'My husband built it in nineteen seventy-six. Six seats, one projector, no popcorn. He hated the noise.', ja: '夫が1976年に作ったんだよ。席は6つ、映写機が1台、ポップコーンはなし。あの音が嫌いな人でね。', g: [['projector', '映写機']] }] }
          ],
          other: [{ t: 'say', id: 'c3_04d', who: 'ruth', en: "That's not what you really want to ask. Try again.", ja: '本当に聞きたいのは、それじゃないだろう。もう一度。' }]
        },
        { t: 'say', id: 'c3_05', who: 'ruth', en: "The woman on the screen? That's me.", ja: 'スクリーンの女？ あれは、私だよ。' },
        { t: 'say', id: 'c3_06', who: 'ruth', en: "I was twenty-nine. I couldn't act, but I knew how to walk into a room.", ja: '29歳だった。演技はだめだったけど、部屋に入ってくるのだけは上手かった。', g: [['knew how to', '〜のしかたを心得ていた']] },
        { t: 'say', id: 'c3_07', who: 'ruth', en: "Victor's father made it. Then he decided nobody should ever see it.", ja: '撮ったのはヴィクターの父親。それから、誰にも見せてはいけないと決めたのさ。' },
        {
          t: 'pick', ja: 'どちらを聞く？', opts: [
            { en: 'Why? What happens at the end?', ja: '結末に何があるのか', go: [{ t: 'say', id: 'c3_08a', who: 'ruth', en: "The ending tells the truth about someone. That's all I'll say tonight.", ja: '結末が、ある人の本当のことを語ってしまうから。今夜はここまで。', g: [['tells the truth', '真実を語る'], ["That's all I'll say", '言えるのはそれだけ']] }] },
            { en: 'So what does Victor want?', ja: 'ヴィクターは何が望みか', go: [{ t: 'say', id: 'c3_08b', who: 'ruth', en: "To burn it, or to sell it. In that family, it's the same thing.", ja: '燃やすか、売るか。あの一家には、同じことさ。' }] }
          ]
        },
        { t: 'note', img: 's_projector', en: 'The picture freezes. Dev runs to the projector.', ja: '映像が止まる。デヴが映写機に駆け寄る。' },
        { t: 'say', id: 'c3_09', who: 'dev', en: "It's stuck. I need your hands. Do exactly what I say, okay?", ja: '引っかかった。手を貸して。言うとおりにしてね。', g: [["It's stuck", '引っかかって動かない'], ['exactly what I say', '言ったことをそのまま正確に']] },
        { t: 'take', id: 'c3_09b', who: 'dev', into: 'scene', ja: 'デヴに言われたものを、動かして。', on: ['glass', 'reel', 'notebook', 'coffee', 'paper'], ok: ['reel', 'glass'], mask: ['reel', 'wine'], en: 'Hand me the other reel. And move that wine. Far, far away from the film.', jal: 'もう1つの●●●●を取って。それと、その●●●をどけて。フィルムから、遠くへ、うんと遠くへ。', jaf: 'もう1つのリールを取って。それと、そのワインをどけて。フィルムから、遠くへ、うんと遠くへ。', g: [['Hand me', '〜を手渡して'], ['far away from', '〜から遠く離して']],
          wrong: { t: 'say', id: 'c3_09x', who: 'dev', en: 'Not that. Focus!', ja: 'それじゃない。集中！' } },
        { t: 'say', id: 'c3_10', who: 'dev', mask: ['Lift', 'toward', 'you', 'clicks'], en: 'Lift the arm, turn the wheel toward you, then hold it until it clicks.', ja: 'アームを●●、ホイールを●●に回して、●●というまで押さえてて。' },
        {
          t: 'steps', ja: 'デヴの言うとおりに動かす。', replay: 'c3_10', wrong: { t: 'say', id: 'c3_10x', who: 'dev', en: 'No, no, the other way!', ja: 'ちがう、逆！' },
          rows: [
            { opts: ['Push the arm down', 'Lift the arm'], ok: 1 },
            { opts: ['Turn the wheel toward you', 'Turn the wheel away'], ok: 0 }
          ],
          hold: 'Hold it', tip: 'the other way は「反対の向き」。道案内でも、ふたを開けるときでも使えます。'
        },
        { t: 'say', id: 'c3_11', who: 'dev', en: 'Yes! Remind me never to play cards with you.', ja: 'よし！ 君とは絶対トランプしないでおこう。', g: [['Remind me never to', '〜しないように覚えておかないと（ほめ言葉の冗談）']] },

        { t: 'note', img: 's_knock', en: 'Thursday. A quarter past six. Someone knocks, exactly three times.', ja: '木曜日、6時15分。ノックが、きっちり3回。' },
        { t: 'say', id: 'c3_12', who: 'victor', en: "Good evening. I did say I'd be back.", ja: 'こんばんは。また来ると、申し上げましたね。', g: [['I did say', '確かに言いましたよ（did で強調）']] },
        {
          t: 'free', id: 'c3_f2', ja: 'ヴィクターを部屋に入れたくない。丁寧に、時間をかせいで。',
          hints: ["Now's not a good time…", 'Could you come back…?', "I'm in the middle of…"],
          models: ["I'm sorry, now's not a good time. Could you come back tomorrow?", "I'm in the middle of something. Can it wait?"],
          mja: ['すみません、今は都合が悪くて。明日また来ていただけますか？', '今ちょっと手が離せなくて。あとでもいいですか？'],
          tip: 'in the middle of something は「今ちょっと手が離せない」。何をしているかは言わなくて大丈夫です。',
          intents: [{ re: 'come in|please enter|welcome', go: [{ t: 'say', id: 'c3_13b', who: 'victor', en: "No, thank you. I'd rather not come in.", ja: 'いえ、結構。中には入らないでおきます。', g: [["I'd rather not", 'できれば〜したくない（丁寧な断り）']] }] }],
          other: [{ t: 'say', id: 'c3_13', who: 'victor', en: 'How polite. Claire just slams the door.', ja: '礼儀正しい方だ。クレアなら、ドアをたたきつけるのに。', g: [['slams the door', 'ドアをバタンと閉める']] }]
        },
        { t: 'say', id: 'c3_14', who: 'victor', en: "I'll just leave this under the door. Look at the back.", ja: 'これだけ、ドアの下に置いていきます。裏を見てください。', g: [['the back', '裏、裏側']] },
        { t: 'note', img: 's_photo', en: 'A photograph. A beach, a film crew, nineteen seventy-six. There is writing on the back.', ja: '一枚の写真。海辺、撮影隊、1976年。裏に、何か書いてある。' },
        { t: 'flip', o: 'photo', ja: '写真を、裏返して。', back: '最後の一巻は、私が持っています。\n京都で待っています。\n文子' },
        { t: 'say', id: 'c3_15', who: 'dev', en: 'Is that Japanese? What does it say?', ja: 'それ、日本語？ なんて書いてある？', g: [['What does it say', 'なんて書いてある？']] },
        {
          t: 'free', id: 'c3_f3', ja: '読めるのは、あなただけ。二人に英語で伝えて。',
          letter: '最後の一巻は、私が持っています。\n京都で待っています。\n文子',
          hints: ['It says…', 'I have…', "I'm waiting…"],
          models: ["It says, “I have the last reel. I'm waiting for you in Kyoto.” It's signed Fumiko."],
          mja: ['「最後の一巻は、私が持っています。京都で待っています」って。文子、と署名があります。'],
          tip: '「〜と書いてある」は It says… で言えます。It is written… より、ずっと自然です。'
        },
        { t: 'say', id: 'c3_16', who: 'ruth', img: 's_ruth2', en: 'Say that again. Slowly.', ja: 'もう一度、言って。ゆっくり。' },
        { t: 'say', id: 'c3_17', who: 'ruth', en: 'Fumiko. She kept it. All these years, she kept it.', ja: 'フミコ。持っていてくれたんだ。何十年も、ずっと。', g: [['All these years', 'この長い年月、ずっと']] },
        { t: 'say', id: 'c3_18', who: 'ruth', en: 'She was the best friend I ever had, and I never said sorry.', ja: '生涯でいちばんの友達だった。なのに私は、謝らなかった。', g: [['the best friend I ever had', 'これまでで一番の友達']] },
        { t: 'say', id: 'c3_19', who: 'dev', en: 'So, how does your schedule look next week?', ja: 'それで……来週の予定、どうなってる？', g: [['how does your schedule look', '予定はどんな感じ？']] },
        { t: 'take', id: 'c3_20', who: 'ruth', into: 'suitcase', ja: 'ルースの言うとおりに、荷造りして。', on: ['record', 'photo', 'umbrella', 'phone', 'reel', 'lamp'], ok: ['photo', 'reel', 'umbrella'], mask: ['photograph', 'reel', 'umbrella', 'record', 'player'], en: "Kyoto. Fine. Pack the photograph, the reel, and an umbrella. The record player stays. I'm old, not crazy.", jal: '京都ね。いいよ。●●と、●●●●と、●を入れて。●●●●●●●●●は置いていく。年は取ったけど、正気だからね。', jaf: '京都ね。いいよ。写真と、リールと、傘を入れて。レコードプレーヤーは置いていく。年は取ったけど、正気だからね。', g: [['Pack', '荷物に入れる、荷造りする'], ['stays', '（ここに）残る、置いていく']],
          wrong: { t: 'say', id: 'c1_14x', who: 'ruth', en: "That's not what I said.", ja: 'そんなこと、言ってないよ。' } },
        { t: 'end', ja: '次の行き先は、京都。' }
      ],
      keep: [{ en: 'Go ahead.', ja: 'どうぞ（始めて）。', ex: 'You have questions. Go ahead.', exja: '聞きたいことがあるんだろう。どうぞ。', a: 'c3_03~0' }, { en: "I'd rather not.", ja: 'できれば遠慮したいです。', ex: "No, thank you. I'd rather not come in.", exja: 'いえ、結構。中には入らないでおきます。', a: 'c3_13b' }, { en: 'the other way', ja: '反対の向き、逆', ex: 'No, no, the other way!', exja: 'ちがう、逆！', a: 'c3_10x' }, { en: 'What does it say?', ja: 'なんて書いてある？', ex: 'Is that Japanese? What does it say?', exja: 'それ、日本語？ なんて書いてある？', a: 'c3_15' }, { en: 'in the middle of something', ja: '今ちょっと手が離せない', ex: "I'm in the middle of something. Can it wait?", exja: '今ちょっと手が離せなくて。あとでもいい？', a: 'c3_f2_m1' }, { en: "It's stuck.", ja: '引っかかって動かない。', ex: "It's stuck. I need your hands.", exja: '引っかかった。手を貸して。', a: 'c3_09~0' }, { en: 'the only … left', ja: '残っている唯一の〜', ex: 'This is the only copy left in the world.', exja: '世界に残っているのは、この1本だけ。', a: 'c3_04b~4' }]
    }
  ]
};
// the narrator's recordings are numbered in reading order
{ let n = 0; const walk = a => (a || []).forEach(s => { if (s.t === 'note' && !s.a) s.a = 'nt' + String(n++).padStart(2, '0'); (s.opts || []).forEach(o => walk(o.go)); (s.intents || []).forEach(o => walk(o.go)); walk(s.other) }); window.STORY.chapters.forEach(c => walk(c.steps)) }
