// Everything Nora and Antoine can say in a conversation, all of it recorded: she always hears a real voice.
// id | kind | words that call it | what is said | Japanese
// kinds: pos neu agr dis sur neg fun = a short reaction; ask = keeps her going; rep = when something was not understood; yes no may = answers to her questions
// q = a question on a subject; s = about the teacher; op = to begin; end = to finish
window.CHAT = { en: `nr01|pos||Oh, I love that.|いいね、それ。
nr02|pos||That sounds amazing.|すごく、よさそう。
nr03|pos||Good for you!|えらい！ よかったね。
nr04|pos||Oh, nice.|あ、いいね。
nr05|pos||That's so cool.|それ、かっこいいね。
nr06|pos||Lucky you.|うらやましい。
nr07|pos||I'm so happy for you.|それは、私もうれしい。
nr08|pos||Okay, that made me smile.|今の話で、笑顔になっちゃった。
nr09|pos||Now I want to try it.|私も、やってみたくなった。
nr10|neu||I see.|なるほど。
nr11|neu||That makes sense.|それは、分かる。
nr12|neu||Fair enough.|それも、そうだね。
nr13|neu||Okay, I get it.|うん、分かった。
nr14|neu||Interesting.|へえ、面白い。
nr15|neu||Huh. I never thought about it that way.|ふうん。そんなふうに考えたこと、なかった。
nr16|neu||Right, right.|うん、うん。
nr17|neu||Good to know.|それは、いいことを聞いた。
nr18|agr||Same here.|私も、同じ。
nr19|agr||Oh, totally.|ほんと、そう。
nr20|agr||Tell me about it.|ほんとにね。よく分かる。
nr21|agr||Me too, honestly.|正直、私も。
nr22|agr||You're not the only one.|そう思うのは、あなただけじゃないよ。
nr23|dis||Really? I'm the opposite.|ほんと？ 私は、逆だな。
nr24|dis||Hm. I'm not so sure about that.|うーん、それは、どうかな。
nr25|dis||See, I would've said no.|私なら、断ってたな。
nr26|sur||Wait, seriously?|え、本当に？
nr27|sur||No way.|うそでしょ。
nr28|sur||I did not expect that.|それは、予想してなかった。
nr29|sur||Really? How come?|本当？ どうして？
nr30|sur||Hold on. Back up a second.|待って。ちょっと、話を戻して。
nr31|neg||Oh no. I'm sorry.|え……それは、大変だったね。
nr32|neg||That sounds hard.|それは、大変そう。
nr33|neg||Ugh, that's the worst.|うわ、それは最悪。
nr34|neg||That must have been tiring.|それは、疲れたでしょう。
nr35|neg||I can imagine.|想像がつくよ。
nr36|neg||That's so frustrating.|それは、もどかしいね。
nr37|neg||I hope it gets better soon.|早く、よくなるといいね。
nr38|neg||It happens.|よくあることだよ。
nr39|fun||Ha! I knew it.|はは！ やっぱり。
nr40|fun||Okay, that's actually funny.|それ、本当に面白い。
nr41|fun||You're terrible. I love it.|ひどい人。最高。
nr42|fun||Don't worry, I won't tell anyone.|大丈夫、誰にも言わないから。
nr43|fun||I'm writing that down.|それ、メモしておくね。
nr44|ask||Go on.|続けて。
nr45|ask||And then what happened?|それで、どうなったの？
nr46|ask||Tell me more about that.|そこ、もっと聞かせて。
nr47|ask||Like what?|たとえば、どんな？
nr48|ask||Why is that?|それは、どうして？
nr49|ask||What do you mean?|どういう意味？
nr50|ask||In a good way, or a bad way?|いい意味で？ それとも、悪い意味で？
nr51|ask||Can you give me an example?|たとえば、どういうこと？
nr52|ask||How did you feel about that?|それで、どう感じた？
nr53|rep||Sorry, I didn't catch that. Can you say it again?|ごめん、聞き取れなかった。もう一度、言ってくれる？
nr54|rep||Let me say it another way.|言い方を変えるね。
nr55|rep||Let's talk about something else.|別の話を、しようか。
nr56|rep||No rush. Take your time.|急がなくていいよ。ゆっくりどうぞ。
nr57|rep||Short answers are fine, too.|短い答えでも、いいよ。
nr58|yes||Yeah, all the time.|うん、しょっちゅう。
nr59|no||Not really, no.|いや、そうでもない。
nr60|may||Sometimes. It depends on the day.|ときどき。日による、かな。
nr61|may||Good question. I have no idea.|いい質問。全然、分からない。
nr62|yes||I'd love to.|ぜひ。
nr63|may||Maybe one day.|いつか、ね。
nq01|q|gen|What was the best part?|いちばん良かったのは、どこ？
nq02|q|gen|What was the hardest part?|いちばん大変だったのは、何？
nq03|q|gen|Who were you with?|誰と一緒だったの？
nq04|q|gen|When was that?|それは、いつの話？
nq05|q|gen|How long did it take?|どのくらい、かかった？
nq06|q|gen|Do you do that a lot?|よく、やるの？
nq07|q|gen|When did you start?|いつ、始めたの？
nq08|q|gen|What made you decide to do that?|どうして、そうしようと思ったの？
nq09|q|gen|Would you do it again?|もう一度、やりたい？
nq10|q|gen|So what did you do?|それで、どうしたの？
nq11|q|gen|What are you going to do about it?|これから、どうするの？
nq12|q|gen|Did it work?|うまくいった？
nq13|q|gen|Is that normal in Japan?|それって、日本では普通？
nq14|q|gen|Is it different in France?|フランスだと、違う？
nq15|q|gen|How do you say that in Japanese?|それ、日本語で、なんて言うの？
nq16|q|gen|What does your husband think?|旦那さんは、どう思ってる？
nq17|q|gen|Were you nervous?|緊張した？
nq18|q|gen|Was it worth it?|それだけの価値は、あった？
nq19|q|gen|What would you change?|変えるとしたら、どこ？
nq20|q|gen|What's next?|次は、何をするの？
nq21|q|day|So, what have you been up to today?|それで、今日は何をしてたの？
nq22|q|day|What time did you get up?|何時に起きた？
nq23|q|day sleep|Did you sleep well?|よく眠れた？
nq24|q|day|Was it a long day?|長い一日だった？
nq25|q|day plan|What are you doing tonight?|今夜は、何するの？
nq26|q|day plan|Do you have any plans for the weekend?|週末の予定は？
nq27|q|day|What's the first thing you do in the morning?|朝いちばんに、することは？
nq28|q|sleep|What do you do when you can't sleep?|眠れないときは、どうする？
nq29|q|day|Did anything funny happen today?|今日、何か面白いことはあった？
nq30|q|day|What did you do yesterday?|昨日は、何した？
nq31|q|food|What did you have for lunch?|お昼は、何を食べた？
nq32|q|food|Who does the cooking at your place?|家では、誰が料理するの？
nq33|q|food|What do you like to cook?|何を作るのが好き？
nq34|q|food|Is it hard to make?|作るのは、難しい？
nq35|q|food|What's in it?|何が入ってるの？
nq36|q|food japan|What do you miss about Japanese food?|日本の食べ物で、恋しいのは？
nq37|q|food france|Can you find the ingredients in France?|材料は、フランスで手に入る？
nq38|q|food|Sweet or salty?|甘いのと、しょっぱいの、どっち派？
nq39|q|food|What's the strangest thing you've ever eaten?|今までに食べた、いちばん変なものは？
nq40|q|food|Where would you take me for dinner?|私を夕飯に連れていくなら、どこ？
nq41|q|work|How's work going?|仕事は、どう？
nq42|q|work day|What does a normal day look like for you?|ふだんの一日は、どんな感じ？
nq43|q|work|Do you like the people you work with?|一緒に働いている人たちは、好き？
nq44|q|work|What's the best thing about your job?|仕事の、いちばんいいところは？
nq45|q|work|And the worst?|じゃあ、いちばん嫌なところは？
nq46|q|work|Are you busy at the moment?|今、忙しい？
nq47|q|past work|What did you want to be when you were little?|小さい頃は、何になりたかった？
nq48|q|work dream|What would you do if you didn't have to work?|働かなくていいなら、何する？
nq49|q|dance|How long have you been dancing?|踊りはじめて、どのくらい？
nq50|q|dance|What kind of dance do you like watching?|どんな踊りを見るのが好き？
nq51|q|dance|Do you still get nervous on stage?|舞台では、今でも緊張する？
nq52|q|dance|What do you do right before a show?|本番の直前は、何をする？
nq53|q|dance body|Does your body hurt sometimes?|体が痛むことも、ある？
nq54|q|dance music|What music makes you want to move?|どんな音楽だと、体が動きだす？
nq55|q|home|What's your neighborhood like?|近所は、どんな感じ？
nq56|q|home|What can you see from your window?|窓から、何が見える？
nq57|q|home|Do you know your neighbors?|ご近所さんのことは、知ってる？
nq58|q|home|Do you like living there?|そこに住むのは、好き？
nq59|q|home|What's your favorite room at home?|家の中で、いちばん好きな場所は？
nq60|q|home dream|If you could move anywhere, where would you go?|どこへでも引っ越せるなら、どこに行く？
nq61|q|japan|Where in Japan are you from?|日本の、どこの出身？
nq62|q|japan|How often do you go back to Japan?|日本には、どのくらい帰るの？
nq63|q|france|What surprised you about France?|フランスで、驚いたことは？
nq64|q|japan|What do people get wrong about Japan?|日本について、よく誤解されることは？
nq65|q|japan travel|What should I do first if I go to Japan?|日本に行ったら、まず何をすればいい？
nq66|q|japan shop|What do you always bring back from Japan?|日本から、いつも持って帰るものは？
nq67|q|lang|Why English?|どうして、英語なの？
nq68|q|lang|Which is harder, English or French?|英語とフランス語、どっちが難しい？
nq69|q|lang|When do you use English?|英語は、いつ使う？
nq70|q|lang|Is there a word you always forget?|いつも忘れてしまう言葉、ある？
nq71|q|lang sleep|What language do you dream in?|夢は、何語で見る？
nq72|q|lang home|What language do you speak at home?|家では、何語で話すの？
nq73|q|travel|Where did you go on your last trip?|この前の旅行は、どこへ行った？
nq74|q|travel|How was the trip?|旅行は、どうだった？
nq75|q|travel|Do you pack light, or do you take everything?|荷物は少ないほう？ それとも、全部持っていく？
nq76|q|travel|Have you ever missed a flight or a train?|飛行機や電車に、乗り遅れたことは？
nq77|q|travel|Beach or mountains?|海と山、どっち？
nq78|q|travel|Do you like traveling alone?|一人旅は、好き？
nq79|q|weather|What's the weather like over there?|そっちの天気は、どう？
nq80|q|weather|What's your favorite season?|好きな季節は？
nq81|q|weather|What do you do when it rains all day?|一日中雨の日は、何する？
nq82|q|pet|Do you have any pets?|ペットは、飼ってる？
nq83|q|pet|What's your dog like?|あなたの犬は、どんな子？
nq84|q|pet|Does your dog understand Japanese?|その犬は、日本語が分かるの？
nq85|q|pet|How old is he?|何歳なの？
nq86|q|love|How did you two meet?|二人は、どうやって出会ったの？
nq87|q|people love|What's he like?|彼は、どんな人？
nq88|q|people|What's she like?|彼女は、どんな人？
nq89|q|people|Do you see your friends often?|友達とは、よく会う？
nq90|q|people|Who do you call when something goes wrong?|困ったとき、誰に電話する？
nq91|q|family|Are you close to your family?|家族とは、仲がいい？
nq92|q|family|Do you have brothers or sisters?|きょうだいは、いる？
nq93|q|film|Have you seen anything good lately?|最近、何かいいものを見た？
nq94|q|film|What's it about?|どんな話？
nq95|q|music|What are you listening to these days?|最近は、何を聴いてる？
nq96|q|film lang|Do you watch films with subtitles?|映画は、字幕つきで見る？
nq97|q|film|Which film have you seen the most times?|いちばん何度も見た映画は？
nq98|q|shop|What's the last thing you bought?|最後に買ったものは？
nq99|q|shop|New or second-hand?|新品派？ それとも、古着や中古？
nq100|q|shop|Was it expensive?|高かった？
nq101|q|body|How are you feeling now?|今は、どんな感じ？
nq102|q|body free|What do you do to relax?|リラックスしたいときは、何をする？
nq103|q|body work|Are you getting enough rest?|ちゃんと、休めてる？
nq104|q|body free|Do you do any sport?|何か、スポーツはしてる？
nq105|q|feel|What made you laugh this week?|今週、何で笑った？
nq106|q|feel|What are you proud of?|自分で、誇りに思っていることは？
nq107|q|feel|What are you afraid of?|怖いものは、何？
nq108|q|day feel|Are you a morning person?|朝型？
nq109|q|feel|Are you a patient person?|気は、長いほう？
nq110|q|feel|What's one thing you'd never do?|絶対にやらないことを、ひとつ教えて。
nq111|q|plan|What are you looking forward to?|楽しみにしていることは？
nq112|q|plan dream|Where do you see yourself in five years?|5年後は、どうしていると思う？
nq113|q|plan|What do you want to learn next?|次は、何を習いたい？
nq114|q|past|What were you like as a kid?|子どもの頃は、どんな子だった？
nq115|q|past|What's your earliest memory?|いちばん古い記憶は？
nq116|q|past|What was your school like?|学校は、どんなところだった？
nq117|q|past|What did you do before that?|その前は、何をしていたの？
nq118|q|party|What do you do at New Year?|お正月は、何をする？
nq119|q|party|Did you have a good Christmas?|クリスマスは、楽しかった？
nq120|q|party shop|What's the best present you ever got?|今までで、いちばんうれしかったプレゼントは？
nq121|q|phone|How much time do you spend on your phone?|スマホは、1日にどのくらい見る？
nq122|q|free|What do you do in your free time?|空いた時間は、何をしてる？
nq123|q|free dream|Is there something you've always wanted to try?|ずっとやってみたかったことは、ある？
nq124|q|free|Can you teach me?|私にも、教えてくれる？
nm01|s|you|Me? I'm good. Too much coffee, as usual.|私？ 元気だよ。コーヒーの飲みすぎは、いつものこと。
nm02|s|home|I'm from Brooklyn. Born here, never left.|ブルックリン出身。ここで生まれて、一度も出たことがない。
nm03|s|work|I teach English, but mostly I just talk.|英語を教えてる。でも、ほとんど、しゃべってるだけ。
nm04|s|home|I live alone, with forty plants. Well, thirty-nine now.|一人暮らし。植物が40鉢。まあ、今は39鉢だけど。
nm05|s|food|Coffee. Black, no sugar, and no talking before the second cup.|コーヒー。ブラックで、砂糖なし。2杯目までは、話しかけないで。
nm06|s|food|I can make exactly one dish. It's toast.|作れる料理は、ひとつだけ。トースト。
nm07|s|japan travel|I've been to Japan once. I cried when I left.|日本には、一度だけ行ったことがある。帰るとき、泣いちゃった。
nm08|s|lang|My Japanese? I know four words, and three of them are food.|私の日本語？ 知ってる言葉は4つ。そのうち3つは、食べ物。
nm09|s|day sleep|I'm a night person. Mornings are a rumor.|夜型なの。朝なんて、うわさでしか知らない。
nm10|s|film|I love old films. The sadder, the better.|古い映画が大好き。悲しければ悲しいほど、いい。
nm11|s|dance|I can't dance at all. I clap on the wrong beat.|踊りは、まったくだめ。手拍子も、ずれる。
nm12|s|family|I have a sister. She's the organized one.|姉がいる。しっかりしてるのは、あっち。
nm13|s|pet|No dog. The plants already need me too much.|犬はいない。植物だけで、もう手いっぱい。
nm14|s|day|Last weekend? I cleaned one shelf and felt like a hero.|先週末？ 棚をひとつ片づけて、英雄の気分だった。
nm15|s|travel dream|I'd go to Lisbon tomorrow if I could.|行けるなら、明日にでもリスボンに行く。
nm16|s|weather|Winter. You can hide in a big sweater.|冬。大きなセーターに、隠れていられるから。
nm17|s|feel|I'm scared of pigeons. They know.|鳩が怖い。あいつら、分かってるの。
nm18|s|free|I read on the subway. I miss my stop twice a week.|地下鉄で本を読む。週に2回は、降りる駅を逃す。
nm19|s|past music|I wanted to be a singer. My neighbors said no.|歌手になりたかった。近所の人たちに、反対されたけど。
nm20|s|music|Music? Anything with a sad trumpet.|音楽？ 悲しげなトランペットが入っていれば、何でも。
nm21|s|shop|I'm terrible with money. I buy books I never open.|お金の使い方は、最悪。開きもしない本を買っちゃう。
nm22|s|gen|I don't know much about that. Explain it to me.|それは、よく知らないな。説明してくれる？
nm23|s|gen|I've never tried it. Should I?|やったことない。やってみるべき？
nm24|s|love|There's no husband. There was a drummer.|旦那は、いない。ドラマーなら、いたけど。
ne01|end||I have to run, but this was fun.|もう行かないと。でも、楽しかった。
ne02|end||Let's stop here for today. You did all the talking.|今日は、ここまでにしようか。ずっと話してくれたね。
ne03|end||Talk to you soon.|またね。
ne04|op||Hey, good to see you again.|あ、また会えてうれしい。
ne05|op||There you are. How was your day?|あ、来た来た。今日は、どうだった？
ne06|op||Okay, tell me one good thing that happened today.|じゃあ、今日あった、いいことをひとつ教えて。
ne07|op||I've got coffee, I've got time. What's new?|コーヒーもある、時間もある。最近、どう？
t07_a|t07||I work with Sam. Well, I used to. It's a long story.|サムとは、仕事仲間。まあ、元、だけど。話せば長いの。
t07_b|t07||Oh, you know Sam too? Small world.|あなたもサムの知り合い？ 世間は狭いね。
t07_c|t07||I only came for the food, to be honest.|正直に言うと、食べ物目当てで来たの。
t07_d|t07||I live around the corner. That's why I'm always the last to arrive.|すぐそこに住んでるの。だから、来るのは、いつもいちばん最後。
t07_e|t07||Do you know anyone else here?|ほかに知ってる人、いる？
t07_f|t07||Have you tried the cake? Don't. I made it.|あのケーキ、食べた？ やめておいて。私が作ったの。
t07_g|t07||I love your jacket, by the way. Where did you get it?|ところで、そのジャケット、すてき。どこで買ったの？
t07_h|t07||It was really nice talking to you.|お話しできて、本当に楽しかった。
t08_a|t08||It's a one-bedroom, about five hundred square feet.|寝室が1つで、45平米くらいです。
t08_b|t08||Utilities aren't included. Count on another hundred and twenty.|光熱費は、含まれていません。あと120ドルほど、みておいてください。
t08_c|t08||Dogs are fine, but there's a deposit.|犬は大丈夫ですが、敷金がかかります。
t08_d|t08||It's free from the first of March.|3月1日から、入居できます。
t08_e|t08||There's no elevator, I'm afraid. But think of your legs.|あいにく、エレベーターはありません。でも、足は鍛えられます。
t08_f|t08||The neighbors are very quiet. The one upstairs plays the piano.|ご近所は、とても静かです。上の階の方は、ピアノを弾きますけど。
t08_g|t08||The subway's five minutes away. Seven, if you stop for coffee.|地下鉄まで5分です。コーヒーを買うなら、7分。
t08_h|t08||You'd need two months' rent to move in.|入居には、家賃2か月分が必要です。
t08_i|t08||I can hold it for you until tomorrow at noon.|明日の正午までなら、お取り置きできます。
t08_j|t08||What do you do for a living, if you don't mind me asking?|差し支えなければ、お仕事は何を？
t08_k|t08||I could ask the owner about the price. No promises.|値段のことは、大家さんに聞いてみます。お約束は、できませんが。
t09_a|t09||Where exactly does it hurt?|具体的に、どこが痛みますか？
t09_b|t09||Does it hurt when you move?|動くと、痛みますか？
t09_c|t09||Is it worse in the morning or at night?|朝と夜、どちらがひどいですか？
t09_d|t09||Have you had this before?|前にも、同じことがありましたか？
t09_e|t09||Did something happen? Did you fall?|何か、ありましたか？ 転んだとか？
t09_f|t09||Are you allergic to anything?|アレルギーは、ありますか？
t09_g|t09||Take a deep breath for me. And again.|大きく息を吸ってください。もう一度。
t09_h|t09||Okay. Let me take a look.|分かりました。ちょっと、見てみましょう。
t09_i|t09||Do you have any questions for me?|何か、質問はありますか？
t10_a|t10||I'm so sorry about that. Let me check.|大変申し訳ございません。確認いたします。
t10_b|t10||Could you spell your name for me, please?|お名前のつづりを、お願いできますか？
t10_c|t10||When did you place the order?|ご注文は、いつでしたか？
t10_d|t10||What did you receive instead?|代わりに、何が届きましたか？
t10_e|t10||Could you send us a photo of it?|写真を送っていただけますか？
t10_f|t10||Would you like a refund, or a replacement?|返金と交換、どちらがよろしいですか？
t10_g|t10||I'm afraid I can only offer you ten percent off.|あいにく、10パーセント引きまでしか、ご用意できません。
t10_h|t10||I see your point. Let me talk to my manager.|おっしゃるとおりです。上の者と、相談いたします。
t10_i|t10||All right. I can give you a full refund.|承知しました。全額、返金いたします。
t10_j|t10||You'll have it in three to five days.|3日から5日で、お手元に届きます。
t10_k|t10||Is there anything else I can help you with?|ほかに、お手伝いできることはございますか？
t11_a|t11||So, what position are you here for?|それで、どの職種のご応募ですか？
t11_b|t11||What would you say is your biggest strength?|ご自身のいちばんの強みは、何ですか？
t11_c|t11||And what's something you're still working on?|では、まだ努力中だと思うことは？
t11_d|t11||How do you deal with stress?|ストレスには、どう対処しますか？
t11_e|t11||Do you prefer working alone, or with other people?|一人で働くのと、人と一緒と、どちらがいいですか？
t11_f|t11||Why did you leave your last job?|前のお仕事を辞めた理由は？
t11_g|t11||When could you start?|いつから始められますか？
t11_h|t11||That's a good example. Thank you.|いい例ですね。ありがとうございます。
t11_i|t11||We'll let you know by the end of the week.|今週中に、ご連絡します。
t11_j|t11||Take your time. There's no wrong answer.|ゆっくりで大丈夫です。間違った答えは、ありません。
t12_a|t12||It's only three floors. No elevator, but still.|たったの3階だよ。エレベーターは、ないけど。
t12_b|t12||What about Sunday, then?|じゃあ、日曜は？
t12_c|t12||You could just carry the pillows.|枕を運ぶだけでも、いいから。
t12_d|t12||Everyone else said no. You're my last hope.|ほかのみんなには、断られたの。あなたが、最後の希望。
t12_e|t12||I helped you move, remember?|あなたの引っ越し、手伝ったよね？
t12_f|t12||Are you mad at me?|私のこと、怒ってる？
t12_g|t12||Okay, okay. I get it.|分かった、分かった。
t12_h|t12||No, that's fair. Thanks for being honest.|ううん、もっともだね。正直に言ってくれて、ありがとう。
t12_i|t12||Do you know anyone with a van?|バンを持ってる人、誰か知らない？`,
fr: `ar01|pos||Ah, j'adore !|ああ、いいね！
ar02|pos||C'est super, ça !|それ、最高！
ar03|pos||Ah, très bien.|ああ、いいね。
ar04|pos||Tu as de la chance.|うらやましいな。
ar05|pos|food|Ça a l'air délicieux.|おいしそう。
ar06|pos||Bravo !|すごい！
ar07|pos||Ça me donne envie.|僕も、やりたくなった。
ar08|pos||Je suis content pour toi.|それは、僕もうれしい。
ar09|neu||D'accord.|なるほど。
ar10|neu||Je comprends.|分かるよ。
ar11|neu||Ah oui, je vois.|ああ、なるほどね。
ar12|sur||Ah bon ?|へえ、そうなの？
ar13|sur||C'est vrai ?|本当？
ar14|sur||Non, c'est pas possible !|うそ、信じられない！
ar15|sur||Attends, attends. Raconte.|待って、待って。話して。
ar16|neu||Je ne savais pas.|知らなかった。
ar17|neu||Intéressant.|面白いね。
ar18|agr||Moi aussi.|僕も。
ar19|agr||Moi non plus.|僕も、そうじゃない。
ar20|agr||Tu as raison.|そのとおりだね。
ar21|agr||Exactement !|まさに！
ar22|may||Ça dépend.|場合によるね。
ar23|dis||Moi, c'est le contraire.|僕は、逆だな。
ar24|dis||Je ne suis pas d'accord, mais je t'écoute.|賛成はしないけど、聞くよ。
ar25|neg||Oh, mince.|ああ、残念。
ar26|neg||Ma pauvre !|かわいそうに！
ar27|neg||C'est dur, ça.|それは、つらいね。
ar28|neg||Ce n'est pas grave.|大丈夫、たいしたことないよ。
ar29|neg||Ça arrive.|よくあることだよ。
ar30|neg||Tu dois être fatiguée.|疲れたでしょう。
ar31|neg||Courage !|がんばって！
ar32|fun||Ha ! J'en étais sûr.|はは！ やっぱりね。
ar33|fun||Tu es drôle, toi.|面白い人だね。
ar34|fun||Je ne le dirai à personne.|誰にも言わないよ。
ar35|ask||Et alors ?|それで？
ar36|ask||Et après ?|そのあとは？
ar37|ask||Pourquoi ?|どうして？
ar38|ask||Comment ça ?|どういうこと？
ar39|ask||Par exemple ?|たとえば？
ar40|ask||Vas-y, continue.|どうぞ、続けて。
ar41|rep||Pardon, je n'ai pas compris. Tu peux répéter ?|ごめん、分からなかった。もう一度、言ってくれる？
ar42|rep||Prends ton temps.|ゆっくりでいいよ。
ar43|rep||Tu peux répondre en trois mots, ça me va.|3語で答えてくれても、大丈夫だよ。
ar44|rep||On parle d'autre chose ?|別の話を、しようか？
ar45|rep||Je répète plus lentement.|もっとゆっくり、もう一度言うね。
ar46|yes||Oui, souvent.|うん、よくある。
ar47|no||Non, jamais.|いや、全然。
ar48|may||Un peu, oui.|うん、少し。
ar49|may||Je ne sais pas. Bonne question.|分からないな。いい質問だ。
ar50|yes||Avec plaisir !|喜んで！
ar51|may||Peut-être un jour.|いつか、もしかしたらね。
aq01|q|gen|C'était comment ?|どうだった？
aq02|q|gen|C'était bien ?|よかった？
aq03|q|gen|Avec qui ?|誰と？
aq04|q|gen|C'était quand ?|いつのこと？
aq05|q|gen|C'est où ?|それは、どこ？
aq06|q|gen|Ça a pris combien de temps ?|どのくらい、かかった？
aq07|q|gen|Tu fais ça souvent ?|よく、やるの？
aq08|q|gen|Tu as commencé quand ?|いつ、始めたの？
aq09|q|gen|Et maintenant ?|それで、今は？
aq10|q|gen|Qu'est-ce que tu as fait ?|それで、どうしたの？
aq11|q|gen|Qu'est-ce que tu vas faire ?|どうするつもり？
aq12|q|gen|C'est difficile ?|難しい？
aq13|q|gen|Ça te plaît ?|気に入ってる？
aq14|q|gen|C'est pareil au Japon ?|日本でも、同じ？
aq15|q|gen|Comment on dit ça en japonais ?|それ、日本語で、なんて言うの？
aq16|q|gen love|Et ton mari, qu'est-ce qu'il en pense ?|旦那さんは、どう思ってる？
aq17|q|gen|Tu es contente ?|うれしい？
aq18|q|day|Tu t'es levée à quelle heure ?|何時に起きた？
aq19|q|day sleep|Tu as bien dormi ?|よく眠れた？
aq20|q|day|Tu as fait quoi, ce matin ?|今朝は、何をした？
aq21|q|day|Et hier, tu as fait quoi ?|昨日は、何をした？
aq22|q|day plan|Tu fais quoi, ce soir ?|今夜は、何をする？
aq23|q|day plan|Tu as des projets pour le week-end ?|週末の予定は、ある？
aq24|q|day body|Tu es fatiguée ?|疲れてる？
aq25|q|food|Tu as mangé quoi, aujourd'hui ?|今日は、何を食べた？
aq26|q|food|C'était bon ?|おいしかった？
aq27|q|food|Qui fait la cuisine, chez toi ?|家では、誰が料理する？
aq28|q|food|Tu sais cuisiner ?|料理は、できる？
aq29|q|food|Qu'est-ce qu'il y a dedans ?|何が入ってるの？
aq30|q|food|C'est quoi, ton plat préféré ?|いちばん好きな料理は？
aq31|q|food france|Tu aimes le fromage ?|チーズは、好き？
aq32|q|food|Tu préfères le thé ou le café ?|紅茶とコーヒー、どっちが好き？
aq33|q|food shop|Tu achètes ton pain où ?|パンは、どこで買う？
aq34|q|japan food|Qu'est-ce qui te manque, du Japon ?|日本の、何が恋しい？
aq35|q|work|Tu travailles beaucoup ?|仕事は、忙しい？
aq36|q|work|Tu fais quoi, dans la vie ?|お仕事は、何をしてるの？
aq37|q|work|Tu aimes ton travail ?|仕事は、好き？
aq38|q|work plan|Tu travailles demain ?|明日は、仕事？
aq39|q|past work|Tu voulais faire quoi, quand tu étais petite ?|小さい頃は、何になりたかった？
aq40|q|dance|Tu danses depuis combien de temps ?|踊りは、いつから？
aq41|q|dance|Tu danses où ?|どこで踊ってるの？
aq42|q|dance|Tu as peur, avant un spectacle ?|公演の前は、怖い？
aq43|q|music dance|Tu écoutes quelle musique ?|どんな音楽を聴く？
aq44|q|home|Tu habites où ?|どこに住んでるの？
aq45|q|home|C'est calme, chez toi ?|家のまわりは、静か？
aq46|q|home people|Tu connais tes voisins ?|ご近所さんは、知ってる？
aq47|q|home|C'est à quel étage ?|何階？
aq48|q|home|Tu as un jardin ?|庭は、ある？
aq49|q|home|Qu'est-ce que tu vois par la fenêtre ?|窓から、何が見える？
aq50|q|france|Tu es en France depuis quand ?|フランスには、いつから？
aq51|q|france|Qu'est-ce que tu aimes, en France ?|フランスの、何が好き？
aq52|q|france gen|Et qu'est-ce que tu n'aimes pas ?|じゃあ、好きじゃないものは？
aq53|q|japan|Tu viens de quelle ville ?|どこの町の出身？
aq54|q|japan travel|Tu rentres au Japon cette année ?|今年は、日本に帰る？
aq55|q|lang france|Les Français parlent trop vite ?|フランス人は、早口すぎる？
aq56|q|lang|Pourquoi tu apprends le français ?|どうして、フランス語を勉強してるの？
aq57|q|lang|Le français, c'est plus dur que l'anglais ?|フランス語は、英語より難しい？
aq58|q|lang|Tu parles français avec qui ?|フランス語は、誰と話す？
aq59|q|lang|C'est quoi, ton mot français préféré ?|好きなフランス語の言葉は？
aq60|q|travel|Tu prends le métro ?|地下鉄に乗る？
aq61|q|travel|Tu aimes voyager ?|旅行は、好き？
aq62|q|travel|Tu es partie où, la dernière fois ?|この前は、どこへ行った？
aq63|q|travel|Tu préfères le train ou l'avion ?|電車と飛行機、どっちが好き？
aq64|q|travel|La mer ou la montagne ?|海？ 山？
aq65|q|weather|Il fait quel temps, chez toi ?|そっちの天気は、どう？
aq66|q|weather|Tu as froid ?|寒い？
aq67|q|weather|C'est quoi, ta saison préférée ?|好きな季節は？
aq68|q|pet|Tu as un chien ou un chat ?|犬か猫は、いる？
aq69|q|pet|Il s'appelle comment ?|名前は、なんていうの？
aq70|q|pet|Il a quel âge ?|何歳？
aq71|q|pet|Il est gentil ?|いい子？
aq72|q|pet|Tu le promènes où ?|どこを散歩するの？
aq73|q|family|Tu as des frères et sœurs ?|きょうだいは、いる？
aq74|q|love|Il est comment, ton mari ?|旦那さんは、どんな人？
aq75|q|love|Vous vous êtes rencontrés où ?|二人は、どこで出会ったの？
aq76|q|people|Tu as des amis français ?|フランス人の友達は、いる？
aq77|q|family|Elle habite où, ta famille ?|ご家族は、どこに住んでる？
aq78|q|free|Tu fais quoi, pendant ton temps libre ?|空いた時間は、何をしてる？
aq79|q|film|Tu as vu un bon film ?|いい映画、見た？
aq80|q|film|Ça parle de quoi ?|どんな話？
aq81|q|free|Tu lis en ce moment ?|今、何か読んでる？
aq82|q|body free|Tu fais du sport ?|スポーツは、してる？
aq83|q|shop|Tu as acheté quelque chose ?|何か買った？
aq84|q|shop|C'était cher ?|高かった？
aq85|q|shop food|Tu vas souvent au marché ?|市場には、よく行く？
aq86|q|feel|Qu'est-ce qui te fait rire ?|何で笑う？
aq87|q|feel day|Tu es plutôt du matin ou du soir ?|朝型？ 夜型？
aq88|q|feel|Tu as peur de quoi ?|何が怖い？
aq89|q|feel|De quoi tu rêves ?|どんなことを、夢見てる？
aq90|q|party|Tu as passé un bon Noël ?|クリスマスは、楽しかった？
aq91|q|party|Tu fais quoi, pour le Nouvel An ?|お正月は、何をする？
aq92|q|party|C'est quand, ton anniversaire ?|誕生日は、いつ？
aq93|q|plan travel|Tu veux aller où, cette année ?|今年は、どこに行きたい？
aq94|q|plan|Tu voudrais apprendre quoi ?|何を習ってみたい？
aq95|q|plan france|Tu veux rester en France ?|フランスに、ずっといたい？
aq96|q|gen|Tu me montres ?|見せてくれる？
am01|s|you|Moi, ça va. J'ai trop de travail et pas assez de café.|僕は元気だよ。仕事が多すぎて、コーヒーが足りない。
am02|s|work|J'ai un petit café, dans le onzième.|11区で、小さなカフェをやってるんだ。
am03|s|home|Je suis né à Lyon, mais j'habite à Paris depuis vingt ans.|生まれはリヨン。でも、パリにもう20年住んでる。
am04|s|food family|Je suis nul en cuisine. Le chef, c'est ma sœur.|料理は、全然だめ。シェフは、妹なんだ。
am05|s|food|Un café. Toujours un café.|コーヒー。いつだって、コーヒー。
am06|s|japan|J'adore le Japon ! Enfin… j'adore les sushis.|日本、大好き！ まあ……寿司が大好き。
am07|s|day sleep|Je me lève à cinq heures. C'est horrible.|5時に起きるんだ。ひどいもんだよ。
am08|s|dance|Je danse très mal. Mais avec passion.|踊りは、すごく下手。でも、情熱はある。
am09|s|pet|J'ai un chat. Il me déteste.|猫を飼ってる。僕は、嫌われてる。
am10|s|free day|Le week-end, je dors.|週末は、寝てる。
am11|s|weather|J'aime la pluie. Les gens restent au café.|雨は好きだよ。みんな、カフェに長居するから。
am12|s|love|Je ne suis pas marié. Je suis très occupé.|結婚はしてない。とても忙しいんでね。
am13|s|lang|Je parle un peu anglais. Très mal.|英語は、少し話せる。とても下手だけど。
am14|s|travel|La mer, sans hésiter.|迷わず、海。
am15|s|gen|Je ne connais pas. Explique-moi.|知らないな。説明してくれる？
am16|s|gen|Je n'ai jamais essayé. C'est bien ?|やったことないな。いいの？
am17|s|feel|J'ai peur des dentistes. Et des fourmis.|歯医者が怖い。あと、蟻も。
am18|s|day|Hier, j'ai cassé six tasses.|昨日は、カップを6個割ったよ。
am19|s|music|J'écoute de la vieille musique française. Très fort.|古いフランスの歌を聴いてる。すごい音量で。
am20|s|dream|Mon rêve ? Une semaine sans téléphone.|夢？ 電話のない一週間。
ax01|end||Bon, je retourne travailler. À demain !|さて、仕事に戻るよ。また明日！
ax02|end||On s'arrête là ? C'était très bien.|ここまでにしようか？ とてもよかったよ。
ax03|end||Allez, à bientôt !|じゃあ、またね！
ax04|op||Ah, te voilà ! Tu vas bien ?|あ、来たね！ 元気？
ax05|op||Assieds-toi. Quoi de neuf ?|座って。最近、どう？
ax06|op||Alors, ta journée ? Raconte-moi.|それで、今日はどうだった？ 話して。
ax07|op||Dis-moi une chose que tu as faite aujourd'hui.|今日したことを、ひとつ教えて。
v03_a|v03||Des croissants ? Il m'en reste deux.|クロワッサンですか？ あと2つ残っています。
v03_b|v03||Ah, désolé, il n'y en a plus.|ああ、すみません、もうないんです。
v03_c|v03||Bien cuite ou pas trop cuite ?|よく焼けたのと、焼きすぎてないの、どちらに？
v03_d|v03||Je vous mets un sac ?|袋に、お入れしますか？
v03_e|v03||Ça fait trois euros quarante.|3ユーロ40です。
v03_f|v03||La tarte, c'est trois euros la part.|タルトは、1切れ3ユーロです。
v03_g|v03||La carte, c'est à partir de cinq euros.|カードは、5ユーロからです。
v03_h|v03||Oui, bien sûr. Autre chose ?|はい、もちろん。ほかには？
v03_i|v03||Elle sort du four. Attention, c'est chaud !|焼きたてです。気をつけて、熱いですよ！
v04_a|v04||Où est-ce que vous avez mal ?|どこが痛いですか？
v04_b|v04||Ça fait mal quand j'appuie ?|押すと、痛いですか？
v04_c|v04||Vous dormez bien ?|よく眠れますか？
v04_d|v04||Vous êtes allergique à quelque chose ?|アレルギーは、ありますか？
v04_e|v04||Respirez fort. Encore.|大きく息をして。もう一度。
v04_f|v04||Ouvrez la bouche, s'il vous plaît.|口を開けてください。
v04_g|v04||D'accord, je note.|分かりました、書いておきます。
v04_h|v04||Vous avez une question ?|質問は、ありますか？
v05_a|v05||Moi, j'habite au deuxième, depuis trente ans.|私は2階に、もう30年住んでいます。
v05_b|v05||Vous avez un chien ? Il est adorable !|犬を飼っていらっしゃる？ かわいいですね！
v05_c|v05||Vous travaillez dans le quartier ?|お仕事は、この辺りで？
v05_d|v05||Le facteur est passé, vous savez ?|郵便屋さんが来ましたよ、ご存じでした？
v05_e|v05||Il fait froid, hein ?|寒いですねえ。
v05_f|v05||Vous parlez très bien français !|フランス語、とてもお上手ですね！
v05_g|v05||Si vous avez besoin de quelque chose, vous sonnez.|何かあったら、ベルを鳴らしてください。
v06_a|v06||Depuis quand il ne mange plus ?|いつから、食べていませんか？
v06_b|v06||Il boit beaucoup ?|水は、よく飲みますか？
v06_c|v06||Il a mangé quelque chose dans la rue ?|道で、何か食べましたか？
v06_d|v06||Posez-le sur la table, s'il vous plaît.|台の上に、のせてください。
v06_e|v06||Il pèse combien ?|体重は、どのくらいですか？
v06_f|v06||Il est très courageux.|とても勇敢な子ですね。
v06_g|v06||On va regarder ça ensemble.|一緒に、見てみましょう。
v06_h|v06||Vous pouvez le tenir ?|押さえていてもらえますか？
v07_a|v07||Ah, jeudi, ce n'est pas possible.|あいにく、木曜は難しいですね。
v07_b|v07||Vendredi à quinze heures, ça vous va ?|金曜の15時は、いかがですか？
v07_c|v07||Plutôt le matin ou l'après-midi ?|午前と午後、どちらがよろしいですか？
v07_d|v07||C'est la première fois ?|初めてですか？
v07_e|v07||Votre numéro de téléphone, s'il vous plaît ?|お電話番号を、お願いします。
v07_f|v07||Ne quittez pas, je regarde.|そのままお待ちください、確認します。
v07_g|v07||C'est à quel nom ?|お名前は？
v07_h|v07||Vous pouvez répéter plus lentement ?|もう少しゆっくり、もう一度お願いします。
v08_a|v08||Vous avez rendez-vous ?|ご予約は、ありますか？
v08_b|v08||Une facture d'électricité, par exemple.|電気の請求書などです。
v08_c|v08||Elle a plus de trois mois. Ça ne marche pas.|3か月以上前のものですね。これは使えません。
v08_d|v08||Remplissez ce formulaire, s'il vous plaît.|この用紙に、記入してください。
v08_e|v08||Vous signez ici, et ici.|ここと、ここに、署名してください。
v08_f|v08||Vous pouvez le faire sur Internet.|インターネットでも、できます。
v08_g|v08||Il faut compter trois semaines.|3週間ほど、かかります。
v08_h|v08||Voilà, c'est fait. Bonne journée !|はい、終わりました。よい一日を！
v09_a|v09||Goûtez-moi ça ! Alors ?|ちょっと食べてみて！ どう？
v09_b|v09||Les tomates ? Quatre euros le kilo.|トマト？ 1キロ4ユーロ。
v09_c|v09||Avec un peu de beurre, c'est une merveille.|バターを少し入れると、絶品だよ。
v09_d|v09||Dix minutes à la poêle, pas plus !|フライパンで10分、それ以上はだめ！
v09_e|v09||Et avec ça ?|ほかには？
v09_f|v09||Ça vous fait six euros cinquante.|全部で、6ユーロ50。
v09_g|v09||Pour vous, je fais un prix.|あなたには、おまけするよ。
v09_h|v09||C'est la fin de la saison, profitez !|旬も終わりだよ、今のうち！
v10_a|v10||Samedi, je ne peux pas. Dimanche ?|土曜は、だめなんだ。日曜は？
v10_b|v10||Je ne mange pas de poisson. C'est grave ?|魚は、食べないんだ。まずいかな？
v10_c|v10||Je peux venir avec quelqu'un ?|誰か、連れていってもいい？
v10_d|v10||J'apporte le dessert, d'accord ?|デザートを持っていくよ、いい？
v10_e|v10||On sera combien ?|何人になる？
v10_f|v10||C'est quel métro ?|地下鉄は、どの駅？
v10_g|v10||Parfait, c'est noté. J'ai hâte !|完璧、メモしたよ。楽しみ！` };
for (const l of ['en', 'fr']) CHAT[l] = CHAT[l].split('\n').map(x => { const [id, k, t, en, ja] = x.split('|'); return { id, k, t: t ? t.split(' ') : [], en, ja } });
// words that show what she is talking about, when Claude cannot help choosing
window.ABOUT = {
  en: [['food', /\b(eat|ate|eating|food|cook|cooked|cooking|lunch|dinner|breakfast|restaurant|delicious|rice|bread|soup|noodles?|ramen|sushi|coffee|tea|hungry|cake|wine)\b/], ['dance', /\b(danc\w*|stage|rehears\w*|show|performance|choreograph\w*|ballet|audition)\b/], ['work', /\b(work\w*|job|boss|office|colleagues?|busy|meeting|project)\b/], ['pet', /\b(dog|dogs|cat|cats|puppy|pet|walk him|kuro)\b/], ['love', /\b(husband|boyfriend|married|wedding|partner|my man)\b/], ['family', /\b(family|mother|father|mom|dad|parents|sister|brother|grandmother|grandfather)\b/], ['people', /\b(friends?|people|neighbors?|teacher|colleague)\b/], ['japan', /\b(japan|japanese|tokyo|kyoto|osaka|niigata)\b/], ['france', /\b(france|french|paris)\b/], ['lang', /\b(english|language|speak|speaking|word|words|learn\w*|study\w*|lesson)\b/], ['travel', /\b(travel\w*|trip|train|plane|flight|airport|hotel|holiday|vacation|beach|mountains?|sea)\b/], ['weather', /\b(rain\w*|snow\w*|cold|hot|sunny|weather|winter|summer|spring|autumn)\b/], ['sleep', /\b(sleep\w*|slept|tired|bed|dream\w*|awake)\b/], ['film', /\b(films?|movies?|series|netflix|cinema|watch\w*|actor|actress)\b/], ['music', /\b(music|songs?|concert|sing\w*|piano|guitar|listen\w*)\b/], ['shop', /\b(buy|bought|shop\w*|store|expensive|cheap|money|clothes|euros?)\b/], ['body', /\b(sick|hurts?|pain|headache|doctor|tired|health\w*|sport|yoga|gym|back|knee)\b/], ['party', /\b(christmas|new year|birthday|party|present|gift)\b/], ['home', /\b(home|house|apartment|room|garden|kitchen|clean\w*|neighborhood|live|living)\b/], ['past', /\b(when i was|child\w*|school|remember|years ago)\b/], ['plan', /\b(tomorrow|next week|next year|will|going to|want to|weekend|tonight)\b/], ['phone', /\b(phone|instagram|internet|app|computer)\b/], ['feel', /\b(happy|sad|angry|afraid|scared|nervous|worried|proud|love|hate)\b/], ['day', /\b(today|morning|yesterday|afternoon|evening|woke|got up)\b/]],
  fr: [['food', /(mang|cuisin|déjeuner|dîner|restaurant|délicieu|riz|pain|soupe|café|thé|faim|gâteau|vin|fromage|bon\b)/], ['dance', /(dans|spectacle|scène|répétition|chorégraph|audition)/], ['work', /(travail|boulot|bureau|patron|collègue|occupé)/], ['pet', /(chien|chat\b|kuro|promen)/], ['love', /(mari\b|marié|copain|amoureu)/], ['family', /(famille|mère|père|parents|sœur|soeur|frère|maman|papa)/], ['people', /(ami|amie|amis|voisin|gens|professeur)/], ['japan', /(japon|tokyo|kyoto|osaka)/], ['lang', /(anglais|langue|parler|mot\b|mots|appren|étudi|leçon|cours\b)/], ['france', /(france|français|paris)/], ['travel', /(voyag|train|avion|métro|hôtel|vacances|plage|montagne|mer\b|parti)/], ['weather', /(pleu|pluie|neige|froid|chaud|soleil|temps|hiver|été\b)/], ['sleep', /(dormi|dors|dormir|fatigu|lit\b|rêv)/], ['film', /(film|cinéma|série|regard)/], ['music', /(musique|chanson|concert|chant|piano|écout)/], ['shop', /(achet|magasin|cher|argent|vêtement|euro|marché)/], ['body', /(malade|mal\b|douleur|médecin|sport|yoga|santé|dos|genou)/], ['party', /(noël|nouvel an|anniversaire|fête|cadeau)/], ['home', /(maison|appartement|chambre|jardin|cuisine|ménage|habite|chez moi)/], ['plan', /(demain|semaine prochaine|week-end|ce soir|je vais|je veux|je voudrais)/], ['feel', /(content|triste|peur|heureu|colère|aime|déteste)/], ['day', /(aujourd|matin|hier|après-midi|levé)/]]
};
