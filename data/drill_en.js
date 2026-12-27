// Exercises, English. One line = one sentence that can be asked in several ways.
// skill | level | sentence with {right/wrong/wrong:verb} | Japanese | why | flags (x = never as "find the mistake")
window.DRILL = window.DRILL || {};
window.DRILL.en = { skills: { tense: '時制', form: '動詞の形', art: '冠詞と数', prep: '前置詞', word: '似た単語', phr: '句動詞', q: '語順と質問', cond: '助動詞と仮定' }, raw: `
tense|1.5|I {left/have left/leave:leave} my umbrella on the train yesterday.|昨日、電車に傘を忘れた。|yesterday があるので過去形。現在完了（have left）は、過去の時点を表す語と一緒に使えません。
tense|2.2|I've {lived/live/living:live} here for three years.|ここに3年住んでいる。|3年前から今まで続いていることは、have＋過去分詞。
tense|1.8|Have you ever {been/went/be:be} to Kyoto?|京都に行ったことはありますか？|経験を聞くときは Have you ever been to…?。went は過去形なので、have のあとには置けません。
tense|2.5|Sorry, I {was sleeping/slept/have slept:sleep} when you called.|ごめん、電話をくれたとき、寝てた。|電話が鳴ったとき「ちょうど途中だったこと」は、過去進行形。|x
tense|2.0|We {met/have met/meet:meet} at a wedding ten years ago.|10年前に、結婚式で出会った。|ten years ago があるので、過去形。
tense|2.8|I've {known/been knowing/knew:know} her since we were kids.|彼女とは、子どもの頃からの知り合い。|know は状態を表す動詞なので、進行形（been knowing）にしません。
tense|2.3|It {was raining/rains/has rained:rain} when I left the house.|家を出たとき、雨が降っていた。|「出た」瞬間の背景は、過去進行形。|x
tense|2.6|I {haven't eaten/don't eat/not eaten:not eat} anything yet today.|今日はまだ何も食べていない。|yet（まだ）は、現在完了と相性のいい言葉です。
tense|3.0|By the time we got there, the film {had started/has started/starts:start}.|着いたときには、映画はもう始まっていた。|「着いた」より前に起きたことは、had＋過去分詞で一段前に戻します。
tense|1.6|She {doesn't/don't/isn't:do not} eat meat.|彼女はお肉を食べない。|主語が she / he / it のときは doesn't。
tense|1.5|He {works/work/working:work} from home on Fridays.|彼は金曜は在宅勤務。|he / she / it の現在形には s。話すときに、いちばん落としやすい音です。
tense|2.4|I'm so tired. I've {been working/being working/am working:work} since six this morning.|すごく疲れた。今朝6時からずっと働いている。|「ずっと〜し続けている」は have been -ing。
tense|2.7|This time next week, {I'll be lying/I lie/I was lying:lie} on a beach.|来週の今ごろは、ビーチで寝そべっているよ。|「そのころ、ちょうど〜している最中」は will be -ing。
tense|2.2|I'll call you when I {get/will get/got:get} home.|家に着いたら電話するね。|when や if の中では、未来のことでも現在形。will は主文に1回だけ。
tense|2.9|He {used to smoke/was used to smoke/use to smoke:smoke}, but he quit.|彼は前は吸っていたけれど、やめた。|used to＋動詞で「昔は〜していた」。be used to は「慣れている」で、別物です。
tense|1.9|What time {did you get up/you got up/did you got up:you get up} this morning?|今朝は何時に起きた？|did が過去を引き受けるので、動詞は元の形（get）に戻ります。
tense|2.0|I {didn't see/didn't saw/don't saw:not see} you there.|そこにいるの、気づかなかった。|didn't のあとは動詞の原形。過去のしるしは1回だけ。
tense|3.2|I would have {called/call/calling:call}, but my phone died.|電話したかったけど、充電が切れちゃって。|「〜したのに（できなかった）」は would have＋過去分詞。
tense|1.7|My sister {is coming/come/coming:come} to see me this weekend.|今週末、妹が会いに来る。|もう決まっている予定は、現在進行形で言うのが自然です。
tense|2.4|How long {have you been/you have been/did you be:you be} in France?|フランスに来て、どのくらいですか？|今までの長さを聞くときは have you been。
tense|1.6|I {was/am/were:be} at home last night.|昨日の夜は、家にいた。|last night なので過去形。I の過去は was。
tense|2.6|She's {gone/been/went:go} to the bank. She'll be back soon.|彼女は銀行に行っています。すぐ戻ります。|gone は「行ったまま、まだ戻っていない」。been は「行って、もう戻ってきた」。|x
form|2.0|I'm looking forward to {seeing/see/saw:see} you.|お会いできるのを楽しみにしています。|この to は前置詞なので、うしろは -ing。
form|1.8|I enjoy {cooking/to cook/cook:cook} when I have time.|時間があるときは、料理を楽しんでいます。|enjoy のうしろは、必ず -ing。
form|1.9|We decided {to stay/staying/stay:stay} at home.|家にいることにした。|decide のうしろは to＋動詞。「これからすること」は to、と覚えると楽です。
form|1.6|Could you {help/helping/to help:help} me move this?|これを動かすの、手伝ってくれる？|could のような助動詞のうしろは、動詞の原形。
form|2.4|She made me {laugh/to laugh/laughing:laugh}.|彼女に笑わされた。|make＋人＋動詞の原形。to は入りません。
form|2.5|I want you {to meet/meet/meeting:meet} my parents.|両親に会ってほしい。|「人に〜してほしい」は want＋人＋to。
form|2.2|I'm {bored/boring/bore}. Let's go out.|退屈。出かけようよ。|人の気持ちは -ed、原因になる物は -ing。I'm boring だと「私はつまらない人間」になります。
form|2.1|The film was really {interesting/interested/interest}.|その映画は、本当に面白かった。|映画は「興味を起こさせる側」なので -ing。
form|2.6|I'm used to {getting up/get up/got up:get up} early.|早起きには慣れている。|be used to（慣れている）の to は前置詞なので、うしろは -ing。
form|2.3|He left without {saying/say/to say:say} goodbye.|彼は、さよならも言わずに帰った。|前置詞（without）のうしろの動詞は -ing。
form|2.7|My bag was {stolen/stole/steal:steal} on the metro.|地下鉄で鞄を盗まれた。|「〜された」は be＋過去分詞。steal–stole–stolen。
form|2.9|I need to get my hair {cut/cutting/to cut:cut}.|髪を切ってもらわないと。|人にやってもらうときは get＋物＋過去分詞。cut は過去分詞も cut。
form|2.0|It's hard {to explain/explain/explained:explain}.|説明するのが難しい。|It's＋形容詞＋to＋動詞。
form|2.7|Would you mind {closing/to close/close:close} the window?|窓を閉めていただけますか？|mind のうしろは -ing。「いいですよ」と答えるなら No, not at all.
form|2.4|I forgot {to lock/locking/lock:lock} the door. I have to go back.|鍵をかけ忘れた。戻らなきゃ。|「〜するのを忘れた」は forget to。forget -ing は「したことを忘れる」。|x
form|2.6|Stop {worrying/to worry/worry:worry} about it.|そのことは、もう心配しないで。|stop -ing で「〜するのをやめる」。
form|3.0|She suggested {taking/to take/took:take} the train.|彼女は、電車で行こうと提案した。|suggest のうしろは -ing。suggest to… とは言いません。
form|2.8|I can't help {smiling/to smile/smile:smile} when I see that dog.|あの犬を見ると、つい笑顔になる。|can't help -ing で「〜せずにはいられない」。
form|2.4|This was {made/making/make:make} by my grandmother.|これは祖母が作ったものです。|「作られた」ものなので、be＋過去分詞。
form|2.5|Let me {know/to know/knowing:know} when you arrive.|着いたら教えてね。|let＋人＋動詞の原形。
form|3.0|I'd rather {stay/to stay/staying:stay} in tonight.|今夜は家にいるほうがいいな。|would rather のうしろは、動詞の原形。
form|2.0|I'd like {to try/trying/try:try} this on.|これ、試着してみたいのですが。|would like のうしろは to＋動詞。
art|1.5|She's {a/the/-} nurse.|彼女は看護師です。|職業を言うときは a が必要。日本語にないので、いちばん忘れやすい a です。|x
art|1.8|Can you close {the/a/-} door, please?|ドアを閉めてくれる？|二人とも「どのドアか」分かっているものは the。|x
art|1.6|I had {-/a/the} breakfast at eight.|8時に朝ごはんを食べた。|breakfast、lunch、dinner には、ふつう冠詞をつけません。
art|2.0|I need some {advice/advices/an advice}.|アドバイスがほしい。|advice は数えられない名詞。a も s もつきません。
art|1.9|How {much/many/any} money do you have on you?|今、お金いくら持ってる？|money は数えられない名詞なので much。
art|2.1|There were too {many/much/lot} people.|人が多すぎた。|people は数えられる複数なので many。
art|2.2|I go to {-/the/a} work by bike.|自転車で通勤しています。|go to work、go to bed、go to school（通う）には、冠詞が入りません。
art|2.3|{The/A/-} sun is really strong today.|今日は日差しがとても強い。|世界に一つしかないもの（the sun、the moon）は the。
art|2.4|I've got {a/-/an} headache.|頭が痛い。|headache は数えられるので a headache。
art|2.1|We don't have any {furniture/furnitures/a furniture} yet.|まだ家具がひとつもない。|furniture は数えられない名詞。s はつきません。
art|2.5|I love {-/the/a} dogs.|犬が大好き。|「〜というもの全般」は、冠詞なしの複数形。the dogs は「その犬たち」です。|x
art|2.6|It was {such a/so a/so} beautiful day.|本当にきれいな日だった。|such a＋形容詞＋名詞。so のうしろは形容詞だけ（so beautiful）。
art|2.2|She has {-/a/the} long black hair.|彼女は長い黒髪だ。|髪全体は数えません。a hair だと「髪の毛1本」。
art|2.7|Most {people/of people/peoples} don't know that.|ほとんどの人は、それを知らない。|most＋名詞。of を入れるなら most of the people。
art|2.8|He's {an/a/-} honest man.|彼は正直な人だ。|h を発音しないので、母音で始まる扱い。an honest、an hour。
art|1.7|There's {a/the/-} good café near here.|この近くに、いいカフェがあるよ。|初めて話に出すものは a。There's a… で紹介します。|x
art|2.4|I have two {pieces of/-/of} luggage.|荷物が2つあります。|luggage は数えられないので、pieces of をはさみます。
art|2.9|It's one of my favorite {films/film/a film}.|お気に入りの映画のひとつ。|one of のうしろは、必ず複数形。
art|2.6|I'll be there in {an/a/the} hour.|1時間後に行くね。|hour は h を読まないので an。
art|1.8|I don't have {any/some/no} plans tonight.|今夜は何も予定がない。|否定文では any。
prep|1.5|The meeting is {on/in/at} Monday.|会議は月曜です。|曜日と日付は on。
prep|1.6|I usually wake up {at/in/on} seven.|たいてい7時に起きます。|時刻は at。
prep|1.7|My birthday is {in/on/at} March.|誕生日は3月です。|月、季節、年は in。
prep|2.0|It depends {on/of/by} the weather.|天気次第だね。|depend on。of と言いたくなりますが on です。
prep|2.1|She's married {to/with/-} a chef.|彼女の夫はシェフです。|married with とは言いません。結びつく相手は to。
prep|1.9|I've been waiting {for/-/to} the bus for ages.|もうずっとバスを待っている。|wait には for が必要。
prep|2.2|Let's discuss {-/about/on} it tomorrow.|それについては、明日話し合おう。|discuss は「〜について」を中に含んでいるので、about は不要です。
prep|2.3|I'm good {at/in/on} remembering faces.|人の顔を覚えるのは得意。|「〜が得意」は good at。
prep|2.0|We arrived {at/to/-} the station late.|駅に着くのが遅れた。|arrive は to をとりません。建物や地点は at、街や国は in。
prep|2.4|I'll finish it {by/until/in} Friday.|金曜までに終わらせます。|「〜までに（期限）」は by、「〜までずっと」は until。日本語の「まで」に注意。
prep|2.4|I'm staying here {until/by/to} Sunday.|日曜まで、ここにいるよ。|日曜まで「ずっと」いるので until。
prep|2.1|Thank you {for/to/of} coming.|来てくれてありがとう。|お礼の理由は for。うしろの動詞は -ing に。
prep|2.5|I ran {into/to/on} an old friend yesterday.|昨日、昔の友達にばったり会った。|run into で「偶然会う」。|x
prep|2.6|There's something wrong {with/on/of} my phone.|携帯の調子がおかしい。|「〜の調子が悪い」は wrong with。
prep|2.2|He's interested {in/about/for} photography.|彼は写真に興味がある。|interested in。
prep|2.3|I agree {with/to/-} you.|あなたに賛成。|人に賛成するときは agree with。
prep|2.3|She's been here {since/for/from} 2019.|彼女は2019年からここにいる。|始まった時点は since、長さは for。
prep|1.8|I'll see you {in/after/at} ten minutes.|10分後にね。|「今から〜後」は in。after ten minutes とは、ふつう言いません。
prep|2.8|I'm tired {of/from/with} waiting. Let's just go.|待つのは、もううんざり。行こう。|tired of は「うんざり」。tired from は「〜で疲れた」。|x
prep|2.5|Don't worry, I'll pay {for/-/to} dinner.|心配しないで、夕食は私が払うから。|払って手に入れるものには for。
prep|1.5|The keys are {on/in/at} the table.|鍵はテーブルの上だよ。|面にくっついていれば on。
prep|2.9|I'm not used {to/with/for} this cold.|この寒さには慣れていない。|be used to で「〜に慣れている」。
prep|1.8|Listen {to/-/at} this song.|この曲、聞いてみて。|listen には to が必要。hear には要りません。
word|1.8|Can you {tell/say/speak} me your name?|お名前を教えていただけますか？|tell＋人＋内容。say のすぐうしろに人は置けません。
word|1.9|She {said/told/talked} she was tired.|彼女は疲れたと言った。|「誰に」が出てこないときは say。
word|2.0|Can I {borrow/lend/rent} your charger for a minute?|充電器、ちょっと借りていい？|借りるのは borrow、貸すのは lend。|x
word|2.1|Could you {lend/borrow/rent} me ten euros?|10ユーロ貸してくれる？|「（人に）貸す」は lend＋人＋物。
word|1.9|I {watched/looked/seen} TV all evening.|夜はずっとテレビを見ていた。|動くものをしばらく見るのは watch。
word|2.0|{Look/See/Watch} at this photo.|この写真、見て。|目を向けるのは look at。
word|2.2|I {made/did/took} a mistake.|間違えちゃった。|mistake は make と組みます。
word|2.1|I have to {do/make/take} the dishes.|お皿を洗わなきゃ。|家事は do。the dishes、the laundry。
word|2.3|Let's {hang out/play/enjoy} this weekend.|週末、遊ぼうよ。|大人が友達と「遊ぶ」は hang out。play だと、子どもの遊びかスポーツに聞こえます。|x
word|2.2|Can you {bring/take/carry} me a glass of water?|お水を持ってきてくれる？|話し手のほうへ来るのは bring、離れるのは take。
word|2.4|We had a {fun/funny/enjoy} evening.|楽しい夜だった。|楽しいのは fun。funny は「笑える、おかしい」。|x
word|2.5|I {missed/lost/failed} the last train.|終電を逃した。|乗り遅れるのは miss。lose は「なくす」。
word|2.3|I {lost/missed/disappeared} my keys somewhere in the park.|公園のどこかで鍵をなくした。|物をなくすのは lose–lost。
word|2.6|Can you {remind/remember/memorize} me to call the vet?|獣医に電話するの、思い出させて。|「人に思い出させる」は remind。remember は、自分が覚えていること。
word|2.4|What do you {call/say/name} this in English?|これ、英語で何て言うの？|What do you call this? が決まった形です。
word|2.7|I want to {try/challenge/dare} skiing this winter.|この冬は、スキーに挑戦したい。|「挑戦する」は try で十分。challenge は「人に勝負を挑む」。
word|2.8|She lives in a small {apartment/mansion/apart}.|彼女は小さなマンションに住んでいる。|mansion は「大邸宅」。日本の「マンション」は apartment か condo。|x
word|2.3|My hotel room was really {small/narrow/short}.|ホテルの部屋が、すごく狭かった。|部屋が「狭い」は small。narrow は道や橋など、幅がないもの。|x
word|2.5|I finally {found/looked for/searched} my glasses. They were on my head.|やっと眼鏡が見つかった。頭の上にあった。|見つけるのは find–found。look for は「探す」。|x
word|2.6|He {looks like/looks/looks as} his father.|彼はお父さんに似ている。|名詞の前は look like、形容詞の前は look（He looks tired.）。
word|2.4|It's {already/yet/soon} ten o'clock! We have to go.|もう10時だ！ 行かなきゃ。|「もう」は already。yet は否定文と疑問文で使います。
word|2.7|{Most/Almost/Mostly} of my friends live abroad.|友達のほとんどは、海外に住んでいる。|「〜のほとんど」は most of。almost は「もう少しで」で、名詞にはつきません。
phr|2.2|I'll pick you {up/on/out} at the airport.|空港まで迎えに行くね。|pick up で「車などで迎えに行く」。
phr|2.0|Could you turn the music {down/under/low} a little?|音楽、少し下げてくれる？|音量を下げるのは turn down、消すのは turn off。
phr|2.8|I can't put up {with/to/for} this noise anymore.|この騒音には、もう耐えられない。|put up with で「我慢する」。
phr|2.5|We had to put {off/up/out} the trip until spring.|旅行は、春まで延期するしかなかった。|put off で「延期する、先延ばしにする」。
phr|2.6|I'm trying to cut {down/off/under} on coffee.|コーヒーを控えようとしている。|cut down on で「量を減らす」。
phr|2.9|I came {across/into/up} this book in a tiny shop.|この本は、小さな店で偶然見つけた。|come across で「偶然見つける」。
phr|2.1|{Hold/Stay/Keep} on a second, I'm looking for my keys.|ちょっと待って、鍵を探してるの。|hold on は「ちょっと待って」。電話でも使います。
phr|2.7|It turns {out/up/in} that he's my neighbor.|なんと、彼は隣の人だった。|It turns out (that)… で「（あとで）分かったんだけど」。話のオチに使えます。
phr|2.8|I ended {up/in/out} staying until midnight.|結局、夜中までいた。|end up -ing で「結局〜することになる」。
phr|2.4|We've run {out/off/up} of milk.|牛乳がなくなった。|run out of で「使い切る」。
phr|2.2|I need to figure {out/up/in} how this works.|これがどう動くのか、考えなきゃ。|figure out で「考えて理解する、解決する」。
phr|2.5|Let's catch {up/on/out} over coffee.|コーヒーでも飲みながら、近況を話そう。|catch up で「久しぶりに近況を話す」。
phr|2.3|He gave {up/off/away} smoking last year.|彼は去年、たばこをやめた。|give up＋-ing で「〜をやめる」。
phr|1.8|Take {off/out/down} your shoes, please.|靴を脱いでください。|take off で「脱ぐ」。着るのは put on。|x
phr|2.6|I'll look {after/over/up} your dog while you're away.|留守の間、犬の面倒を見るよ。|look after で「世話をする」。|x
phr|3.0|It took me a week to get {over/off/up} the flu.|インフルエンザから回復するのに、1週間かかった。|get over で「（病気や失恋から）立ち直る」。
phr|3.1|I can't make {up/out/on} my mind.|どうしても決められない。|make up one's mind で「決心する」。
phr|2.4|My alarm didn't go {off/on/up} this morning.|今朝、目覚ましが鳴らなかった。|アラームが「鳴る」は go off。|x
phr|2.8|Could you fill {in/up/on} this form, please?|この用紙に記入していただけますか？|fill in（または fill out）で「記入する」。
phr|2.1|I'm {on/in/at} my way.|今、向かってるよ。|on my way は「向かっている途中」。in my way だと「じゃまになっている」。|x
phr|2.7|I'm exhausted. Let's call it a {day/time/work}.|もうへとへと。今日はここまでにしよう。|call it a day で「（仕事を）切り上げる」。
q|2.5|Do you know where {the station is/is the station/the station}?|駅がどこにあるか、分かりますか？|文の中に入った疑問文は、ふつうの語順（主語→動詞）に戻ります。
q|2.2|Why {didn't you/you didn't/don't you} tell me yesterday?|どうして昨日、言ってくれなかったの？|疑問文は didn't を主語の前へ。
q|2.6|I don't know what {he wants/does he want/wants he}.|彼が何を望んでいるのか、分からない。|I don't know のうしろも、ふつうの語順。
q|1.7|{Do/Are/Does} you like spicy food?|辛いものは好き？|like は一般動詞なので Do で聞きます。
q|1.9|How {was/did/were} your weekend?|週末はどうだった？|your weekend は一つなので was。
q|2.4|Could you tell me how much {it costs/does it cost/costs it}?|おいくらか、教えていただけますか？|Could you tell me のうしろは、ふつうの語順。丁寧に聞くときの基本形です。
q|2.0|{What/How/Which} do you think of it?|どう思う？|日本語の「どう」につられて How と言いがちですが、What do you think です。
q|2.7|I have no idea what {to do/do/doing}.|どうしたらいいか、全然分からない。|疑問詞＋to＋動詞で「何を〜すべきか」。
q|2.8|{Who told/Who did tell/Who does told} you that?|誰がそれを言ったの？|who が主語のときは did を使わず、そのまま動詞。
q|2.1|I {always have/have always/always am have} coffee in the morning.|朝は、いつもコーヒーを飲む。|always や often は、ふつうの動詞の前。
q|2.6|She speaks {English very well/very well English/English very good}.|彼女は英語がとても上手。|動詞と目的語の間には何も入れません。「どんなふうに」は最後。
q|2.7|You're coming tomorrow, {aren't you/don't you/isn't it}?|明日、来るよね？|付加疑問は、前の動詞をひっくり返してくり返します。You're … aren't you?
q|1.8|There {are/is/have} three people waiting.|3人待っています。|three people は複数なので There are。
q|2.5|I gave {her the keys/the keys her/to her the keys}.|彼女に鍵を渡した。|give＋人＋物。物を先に言うなら the keys to her。
q|2.6|What {a/-/an} great idea!|すごくいい考え！|What a＋形容詞＋名詞！
q|2.4|How long {does it take/it takes/takes it} to get there?|そこまで、どのくらいかかる？|時間がかかるのは it takes。疑問文なので does it take。
q|2.3|I don't like it {either/too/neither}.|私もそれ、好きじゃない。|否定文の「私も」は either。
q|2.8|The woman {who/which/where} lives upstairs is a singer.|上の階に住んでいる女性は歌手だ。|人の説明をつなぐのは who。
q|3.0|That's the café {where/which/who} we first met.|あれが、私たちが初めて会ったカフェ。|場所の説明をつなぐのは where。
q|2.2|My brother is {taller than/more tall than/taller that} me.|兄は私より背が高い。|短い形容詞の比較は -er than。more tall とは言いません。
cond|2.5|If I {were/am/will be:be} you, I'd say yes.|私があなただったら、うんって言うけどな。|ありえない仮定は過去の形。If I were you は決まり文句です。
cond|2.6|If I had more time, I {would/will/can} learn the piano.|もっと時間があれば、ピアノを習うのに。|if のほうが過去形なら、もう一方は would。
cond|2.2|If it {rains/will rain/rained:rain}, we'll stay home.|雨が降ったら、家にいよう。|十分ありえる条件は、if＋現在形。if の中に will は入れません。
cond|2.0|You {should/should to/must to} see a doctor.|お医者さんに行ったほうがいいよ。|should のうしろは原形。to は入りません。
cond|2.3|You {don't have to/must not/don't must} bring anything.|何も持ってこなくていいよ。|don't have to は「しなくていい」。must not は「してはいけない」で、意味が逆になります。|x
cond|2.4|Take a coat. It {might/must/should to} snow.|コートを持っていって。雪が降るかもしれないから。|might は「〜かもしれない」。|x
cond|3.0|You should have {told/tell/telling:tell} me.|言ってくれればよかったのに。|「〜すればよかったのに」は should have＋過去分詞。
cond|2.8|I wish I {could/can/will} come with you.|一緒に行けたらいいのに。|wish のうしろは、一つ過去にずらします。can → could。
cond|3.2|If I had known, I would {have called/called/have call:call} you.|知っていたら、電話したのに。|過去の「もしも」は、had＋過去分詞と would have＋過去分詞。
cond|2.0|{Would/Do/Are} you like some more tea?|お茶のおかわりはいかがですか？|すすめるときは Would you like…?。Do you want…? より丁寧です。
cond|1.9|{Could/Would/Do} I have the menu, please?|メニューをいただけますか？|お願いするときは Could I have…?
cond|2.9|He's never late. He must have {forgotten/forget/forgot:forget}.|遅れない人なのに。きっと忘れたんだ。|過去のことへの確信は must have＋過去分詞。
cond|1.6|I {can't/don't can/not can} hear you very well.|よく聞こえません。|can の否定は can't。do は使いません。
cond|2.6|We'd better {leave/to leave/leaving:leave} now.|もう出たほうがいいね。|had better のうしろは、動詞の原形。
cond|3.1|Unless you {hurry/don't hurry/will hurry:hurry}, we'll miss it.|急がないと、乗り遅れるよ。|unless は「〜しないかぎり」。もう否定が入っているので don't は不要です。
cond|2.4|I was able {to find/find/finding:find} it online.|ネットで見つけることができた。|be able のうしろは to＋動詞。
cond|1.7|Can I {ask/to ask/asking:ask} you something?|ひとつ聞いてもいい？|can のうしろは、動詞の原形。
tense|2.1|I {just saw/just see/just seen:just see} your message. Sorry!|今メッセージを見たところ。ごめん！|just saw は「たった今見た」。アメリカ英語では、過去形＋just がふつうです。
tense|2.3|We {were going to/are going to/will} call you, but it got late.|電話するつもりだったんだけど、遅くなっちゃって。|「〜するつもりだった（でもしなかった）」は was / were going to。
tense|1.7|{Did you sleep/Do you slept/Did you slept:you sleep} well?|よく眠れた？|did のあとは、動詞の元の形。
tense|2.5|She hasn't {called/call/calling:call} me back yet.|彼女から、まだ折り返しの電話がない。|yet と一緒に、have＋過去分詞。call back は「かけ直す」。
tense|2.0|Don't move. {I'll get/I get/I'm getting:I get} it.|動かないで。私が出るから。（電話や呼び鈴に）|その場で決めたことは I'll。前から決まっている予定なら I'm -ing です。
tense|2.8|I {was about to/was going/am about to} leave when the phone rang.|出かけようとしたら、電話が鳴った。|be about to は「ちょうど〜するところ」。
form|2.2|Sorry to keep you {waiting/wait/to wait:wait}.|お待たせして、すみません。|keep＋人＋-ing で「〜させたままにする」。
form|2.6|It's worth {trying/to try/try:try}.|やってみる価値はあるよ。|worth のうしろは -ing。
form|2.1|I don't feel like {going/to go/go:go} out tonight.|今夜は出かける気分じゃない。|feel like -ing で「〜したい気分」。
form|2.3|Can I get you something {to drink/drinking/drink:drink}?|何か飲み物、持ってこようか？|something to drink で「飲むもの」。
form|2.8|He told me {not to/to don't/don't} touch it.|さわらないでって言われた。|「〜しないように」は not to＋動詞。
form|1.7|Let's {take/to take/taking:take} a break.|休憩しよう。|Let's のうしろは、動詞の原形。
art|1.7|Can I have {a/the/-} glass of water, please?|お水を1杯もらえますか？|水は数えられなくても、a glass of をつければ「1杯」と数えられます。
art|2.5|It's {the/a/-} first time I've seen snow here.|ここで雪を見るのは、初めて。|first の前は the。
art|1.9|There's {some/a/many} cheese in the fridge.|冷蔵庫にチーズがあるよ。|数えられないものが「いくらかある」は some。
prep|2.2|I'm afraid {of/for/to} heights.|高いところが苦手。|afraid of で「〜が怖い」。
prep|2.4|She's mad {at/to/for} me.|彼女、私に怒ってる。|人に怒っているのは mad at。
prep|1.7|I'll be back {by/until/on} six.|6時までには戻るね。|「〜までに」は by。until だと「6時までずっと」。
prep|2.1|What's {on/in/at} TV tonight?|今夜、テレビで何やってる？|テレビ、電話、ラジオは on。
prep|2.7|It's up {to/for/with} you.|あなた次第だよ。|up to you で「決めるのはあなた」。
word|2.2|I'm {full/enough/finish}, thanks. It was delicious.|もうおなかいっぱい。おいしかった。|食べ終わって、もう入らないときは I'm full。
word|2.3|How was your {trip/travel/voyage}?|旅行はどうだった？|1回の「旅行」は a trip。travel は「旅すること」全般です。
word|2.6|I {recognized/realized/admitted} her voice right away.|声ですぐ彼女だと分かった。|見たり聞いたりして「あの人だ」と分かるのは recognize。
word|2.1|This dress doesn't {fit/match/enter} me anymore.|このワンピース、もう入らない。|サイズが合うのは fit、色や物どうしが合うのは match。
word|2.5|Sorry, I {forgot/lost/missed} your name.|ごめん、お名前を忘れちゃった。|頭から消えたことは forget。物をなくすのが lose です。
word|2.4|I {fell/felt/fallen} on the stairs this morning.|今朝、階段で転んだ。|fall の過去形は fell。felt は feel（感じる）の過去形です。
phr|2.3|Can you turn {off/down/out} the light before you go?|出る前に、電気を消してくれる？|turn off は「消す」、turn on は「つける」。
phr|2.6|I'll think it {over/up/on} and let you know.|よく考えてから、連絡するね。|think over は「じっくり考える」。
phr|2.4|Something came {up/out/on}. I can't make it.|急用ができて、行けなくなった。|come up は「（急に）起こる」。
phr|2.9|I'm really looking forward {to/for/at} it.|本当に楽しみ。|look forward to で「楽しみに待つ」。
phr|2.2|Let's eat {out/up/off} tonight.|今夜は外で食べよう。|eat out は「外食する」。
phr|2.7|Don't give {up/off/out} now. We're almost there.|今あきらめないで。もう少しだよ。|give up は「あきらめる」。
phr|2.0|Come {on/over/up}, we're late!|ほら、早く！ 遅れるよ！|Come on は「ほら、早く」。Come over だと「うちに来て」です。
q|1.8|What {are you/you are/do you} doing this weekend?|今週末は、何するの？|進行形の疑問文は、be を主語の前に。
q|2.3|Which one {do you/you/are you} prefer?|どっちのほうが好き？|which one のあとも、do you の語順です。
q|2.5|Do you know if {it's/is it/does it} open on Sunday?|日曜に開いているか、分かりますか？|if（〜かどうか）のうしろは、ふつうの語順。
q|2.0|How often {do you/are you/you} dance?|どのくらいの頻度で踊りますか？|回数を聞くのは how often。
q|2.2|Whose {coat is this/is this coat/coat this is}?|これ、誰のコート？|whose のすぐうしろに「もの」、それから動詞です。
q|1.9|What's {it like/like it/it look} over there?|そっちは、どんな感じ？|What's it like? で「どんな感じ？」。
cond|1.8|{Could you/Would you to/Do you can} say that again?|もう一度言ってもらえますか？|お願いは Could you＋動詞の原形。
cond|2.5|It would be great if you {came/will come/coming:come}.|来てくれたら、うれしいな。|would のときの if は、過去形にずらします。
cond|2.7|You {don't need to/need not to/not need to} apologize.|謝らなくていいよ。|don't need to は「〜する必要はない」。
cond|2.4|He {can't be/mustn't be/don't can be} serious.|彼、本気のはずがないよ。|「〜のはずがない」は can't。must（〜にちがいない）の反対です。
cond|2.9|If I'd known, I {wouldn't have/won't have/didn't} come.|知っていたら、来なかったのに。|過去の「もしも」は、if＋had と would have＋過去分詞。
` };
