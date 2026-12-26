/*! (c) @LazyBee084 | 季諾的廚房 | 請勿轉載或盜用 */
// 夥伴：陪季諾一起去採買
const PAL={
林玄青:{w:0,k:'y0',at:'丟會追人的黃符',sn:'五雷符',cd:17,sd:'十四道雷劈下來，順便打掉子彈',ps:'敵人被符貼到會慢下來',ic:'fu',
 st:['「走著走著，我給您開路。」','「今兒宜出行，忌空手回家。」','「先說好，有老鼠我可不去。」'],sk:['「天雷，給個面子！」','「五雷，來！」'],bs:['「這位，怨氣挺重啊。」','「個頭是大。符也不小。」'],lo:['「臉都白了，往我後頭站！」','「別硬撐，我這兒還有符呢！」'],wn:['「得，超渡完了。下鍋吧。」','「收工！回去記得給我留一碗。」'],md:['「那根蔥罵得挺髒。」','「您這刀，比我那符利索。」','「慢點兒，道袍都跑歪了。」','「左邊左邊！……我的左邊！」'],en:'「今兒這卦準吧？我說了滿載而歸。」',ls:'「……我背您回去。別說話，省著氣。」',
 cp:[[['林玄青','您這火生得不錯。誰教的？'],['季諾','生意談到停電的時候，學的。'],['林玄青','得，連窮都窮得這麼體面。']],[['林玄青','我剛給前頭那扇門算了一卦。'],['季諾','結果呢。'],['林玄青','說有吃的。'],['季諾','我們是來採買的。'],['林玄青','所以說準嘛！']],[['林玄青','您說，這些蘿蔔有魂兒沒有？'],['季諾','你說呢。'],['林玄青','有。剛才那根，走之前罵了您一句。……我就不翻譯了。']]]},
伊芙琳:{w:1,k:'y1',at:'丟草藥瓶，砸到的會變慢',sn:'苦藥',cd:18,sd:'回四分之一的血，兩秒多不會受傷',ps:'每 14 秒替你擋一次',ic:'herbb',
 st:['「走吧。衣領翻好。」','「跟緊一點。我是說你，不是我。」','「回來之前，不准受傷。」'],sk:['「喝掉。一口氣。」','「苦也得喝。」'],bs:['「大呼小叫。沒有規矩。」','「站我身後。我擋得住。」'],lo:['「過來。……我說，過來。」','「誰准你流這麼多血。」'],wn:['「還行。鞋底記得擦。」','「很好。……我沒有在誇你。」'],md:['「背挺直。打架也是。」','「那邊還有一個。」','「小心腳下，都是汁。」','「我以前不是會做這種事的人。」'],en:'「東西先洗。人也是。」',ls:'「……睜開眼睛。這是命令。」',
 cp:[[['伊芙琳','手。'],['季諾','沒事。'],['伊芙琳','我沒有問你有沒有事。我說，手。'],['','（她包得很緊，打了一個很小的結。）']],[['伊芙琳','這種藥草，在我以前待的地方，要跪著摘。'],['季諾','現在呢。'],['伊芙琳','現在，我站著摘。摘完，還踩它一腳。']],[['伊芙琳','你看什麼。'],['季諾','你把水先倒給我了。'],['伊芙琳','……職業習慣。喝你的。']]]},
尼可萊:{w:2,k:'y2',at:'低著頭，直接撞過去',sn:'漢堡港到貨',cd:16,sd:'八個貨櫃從天上砸下來',ps:'撞飛的敵人會暈一下',ic:'crate',
 st:['「出發！我跑前面，你別攔我。」','「今天的穿搭，專門配你這把刀。」','「輸的人付酒錢？」'],sk:['「到貨了！請簽收！」','「漢堡港，問候你全家！」'],bs:['「哇，好大！我先上！」','「這個我要拍一張。……好，打。」'],lo:['「喂，別鬧。我還沒贏過你。」','「抓我手！快點！」'],wn:['「剛剛那下有沒有很帥？有吧？」','「這隻，運費我出。」'],md:['「頭有點痛。再來一次。」','「我的戒指！……喔，在手上。」','「你砍東西的樣子，超帥。」','「那個算我的！」'],en:'「下次還找我。我車都停好了。」',ls:'「靠著我。……沒事，我不會拍下來。」',
 cp:[[['尼可萊','拍一張吧，火光很好看。'],['季諾','不要。'],['尼可萊','那我拍火。'],['','（照片裡，火在很旁邊。）']],[['尼可萊','我十六歲那次開船，也是這樣，四面八方都是黑的。'],['季諾','怕嗎。'],['尼可萊','怕啊，所以我把音樂開到最大聲。……後來就撞了。']],[['尼可萊','你頭上有洋蔥。'],['季諾','你頭上有包。'],['尼可萊','扯平。']]]},
達米安:{w:3,k:'y3',at:'丟針筒，打中的會變慢',sn:'打針，數到三',cd:20,sd:'回三成的血，六秒內傷害多四成',ps:'清完一間會幫你補血，而且這趟回去不會帶傷',ic:'syr',
 st:['「急救包、針筒、小熊貼紙，都帶了！」','「先說好，受傷要講！不准忍！」','「我只是來撿標本的喔！」'],sk:['「一。……打完了！」','「不會痛！騙你的！」'],bs:['「好大！打倒了借我解剖！」','「它、它好兇！我尾巴在抖是因為冷！」'],lo:['「你血掉成這樣還不講！」','「坐下！褲管捲起來！現在！」'],wn:['「病例太精彩了！我要寫論文！」','「你超棒！來，小熊一張！」'],md:['「剛剛那隻的骨頭，超漂亮。」','「等一下，我在拍照！」','「別踩那個，那是我的標本！」','「你的脈搏太快了喔。」'],en:'「回去之前，傷口全部給我看一遍！」',ls:'「不准睡！看著我！看著我的角！」',
 cp:[[['達米安','來，張嘴。啊——'],['季諾','這是什麼。'],['達米安','維他命。小熊形狀的。'],['季諾','……我二十五歲。'],['達米安','所以給你兩顆。']],[['達米安','你剛剛左手抬不起來，對吧。'],['季諾','抬得起來。'],['達米安','你用右手把左手抬起來的！我看到了！']],[['達米安','這邊的光，打在你臉上好好看喔。'],['季諾','專心包紮。'],['達米安','我有在包啊。……包成蝴蝶結了，算了，更可愛。']]]},
伊萊亞斯:{w:8,k:'y4',at:'從天上落下一道光',sn:'審判',cd:19,sd:'每一個敵人頭上，都有一道光',ps:'打王和精英特別痛。但影子討厭他，大招會集得比較慢',ic:'lite',
 st:['「我陪你去吧。剛好，是散步的時間。」','「願今晚，一切平靜。」','「請走我旁邊。」'],sk:['「請安息。」','「很快就結束了。不會痛的。」'],bs:['「啊，找到了。」（他笑了。）','「這一位，就交給我吧。」'],lo:['「到我身後來。」','「請你，不要在這裡停下來。」'],wn:['「做得很好。祂會高興的。」','「結束了。……今晚的風，真舒服。」'],md:['「還有一個。在右邊。」','「你受傷了嗎？真的嗎？」','「那團影子，又在瞪我了。」','「辛苦了。再一下子就好。」'],en:'「謝謝你讓我同行。我今天，很愉快。」',ls:'「沒事的。我在這裡。閉上眼睛，也沒關係。」',
 cp:[[['伊萊亞斯','我可以坐這裡嗎？'],['季諾','地上而已，隨便坐。'],['伊萊亞斯','謝謝。……謝謝你。真的，謝謝。'],['季諾','你說三次了。']],[['伊萊亞斯','它不靠近火，是因為我嗎？'],['','（影子縮在最遠的牆角，只露出兩隻眼睛。）'],['季諾','牠怕生。'],['伊萊亞斯','沒關係。我也不太會，跟動物說話。']],[['伊萊亞斯','剛才那一刻，你有沒有覺得，很安靜？'],['季諾','因為都被你打倒了。'],['伊萊亞斯','嗯。（他笑得很溫柔。）我喜歡那樣的安靜。']]]},
塞拉斯:{w:9,k:'y5',at:'走過去，一鏟子',sn:'埋了',cd:18,sd:'把身邊的敵人全部拖進坑裡，動不了，還會一直痛',ps:'他收得很乾淨，食材比較容易掉',ic:'spade',
 st:['「……走。」','「鏟子帶了。」','「你打。我收。」'],sk:['「埋了。」','「躺好。」'],bs:['「坑要挖大一點。」','「……大單。」'],lo:['「還沒輪到你。」','「不收你。起來。」'],wn:['「入土。」','「這個，要挖兩天。」'],md:['「右邊。」','「……貓來過這裡。」','「土不錯。」','「不急。都會到我這裡來。」'],en:'「……下次，也可以叫我。」',ls:'「我背過很多人。你是第一個，會喘氣的。」',
 cp:[[['季諾','你在挖什麼。'],['塞拉斯','坑。'],['季諾','埋誰。'],['塞拉斯','……番薯。火底下，熟得快。']],[['','（一隻黑貓從黑暗裡走出來，坐在兩個人中間。）'],['季諾','你帶來的？'],['塞拉斯','牠自己走來的。'],['','（貓的脖子上，繫著一條跟他圍巾同色的線。）']],[['塞拉斯','有一個笑話。'],['季諾','說。'],['塞拉斯','說完了。'],['季諾','……'],['塞拉斯','你笑了。嘴角。']]]},
裘德:{w:10,k:'y6',at:'雙槍，一次兩發，打得很遠',sn:'子彈下雨',cd:15,sd:'轉一圈，三十六發會追人的銀子彈',ps:'專挑正要攻擊你的敵人打',ic:'sbul',
 st:['「耶！跟主廚去打獵！」','「糖要不要？咬著，手比較穩。」','「有懸賞犯同行，會不會太刺激？」'],sk:['「都給我蹲下！」','「下雨囉！」'],bs:['「哇塞，比我的懸賞還大！」','「這個分數最高，我先搶！」'],lo:['「喂，你撐住！我一個人會怕！」','「站我後面！現在！」'],wn:['「我們超強！擊掌！」','「老大，倒！晚餐，有！」'],md:['「手腕放鬆，對，就是這樣！」','「七、八……這隻算半個？」','「你剛剛那刀好帥，教我！」','「有告示牌嗎？沒有？安全！」'],en:'「下次再叫我！我隨時都有空，因為我沒工作！」',ls:'「別、別鬧了……前輩也是這樣嚇我的……你醒醒啊。」',
 cp:[[['裘德','問你喔，你為什麼敢跟我出來啊？五萬耶。'],['季諾','五萬太少。'],['裘德','……大家都這樣說，我是該高興嗎？']],[['裘德','以前在學校，我們出任務，也會這樣生火。'],['裘德','有一個前輩，都會把烤焦的那邊吃掉，說他喜歡焦的。'],['季諾','他不喜歡。'],['裘德','（他轉著糖果棍子。）……嗯。我後來才知道。']],[['裘德','來，分你一根。草莓的，最後一根了。'],['季諾','你自己吃。'],['裘德','不行，搭檔要一人一半。……那你舔一口還我？'],['季諾','不用了。']]]},
柳七:{w:13,k:'y7',at:'丟銅板打人',sn:'順手牽羊',cd:20,sd:'全場的敵人都被摸一遍口袋，掉金幣，偶爾掉食材',ps:'他會跑去把掉在遠處的東西撿給你',ic:'coin',
 st:['「說好了啊，您打，我撿。」','「我膽子小，您可得走前頭。」','「包袱我帶了三個。」'],sk:['「失禮失禮，借過借過！」','「哎，這位客官，東西掉了。」'],bs:['「這身殼，拆下來能賣不少。」','「您先請。我替您喊加油！」'],lo:['「東家！人在，錢才在啊！」','「咱撤吧？不丟人！」'],wn:['「發財了發財了！」','「我來點數，您歇著。」'],md:['「這個值三兩。那個，五兩！」','「後頭後頭！」','「掉那兒了，我去撿！」','「哎喲，我這老腰。」'],en:'「一人一半？……得，您七我三。誰叫我喜歡您這人。」',ls:'「東西都在，一樣沒少。……您也得在啊。」',
 cp:[[['柳七','您坐，我來數。金幣一、二、三……'],['季諾','袖子裡那枚。'],['柳七','……四。瞧我這記性。']],[['柳七','我爹說，人這一輩子，最重的不是銀子。'],['季諾','是什麼。'],['柳七','他沒來得及說完。……我猜，是帳。欠人的那種。']],[['柳七','您這鍋，這刀，這手藝，開三家店都行。'],['季諾','我以前開過更多。'],['柳七','那怎麼來這兒了？'],['季諾','無聊。'],['柳七','（他嘆氣。）有錢人的病，我什麼時候也能得一得。']]]},
氷室律:{w:14,k:'y8',at:'他不動手。他會指出誰有破綻',sn:'推理完畢',cd:18,sd:'八秒內，所有敵人的破綻全部看穿',ps:'有破綻的敵人，受到的傷害多五成',ic:'eye',
 st:['「我可以跟嗎？一個人的話，會走丟。」','「咖啡帶了。地圖忘了。」','「今天的犯人，是晚餐呢。」'],sk:['「好，我都看懂了。」','「推理完畢。請吧。」'],bs:['「牠怕痛。所以才這麼兇。」','「牠出手之前，都會先吸一口氣喔。」'],lo:['「你現在害怕，是對的。先退兩步。」','「血的顏色不太好。別逞強。」'],wn:['「動機，是肚子餓。我們也是。」','「結案。辛苦了。」'],md:['「牠的左邊，是弱點。」','「看肩膀，不要看刀。」','「我們剛剛，是從哪邊來的？」','「你出刀的習慣，很誠實呢。」'],en:'「好開心。……回家的路，是哪一邊？」',ls:'「看著我的眼睛。……很好。你還想活著，我看得出來。」',
 cp:[[['氷室律','你習慣坐在看得到出口的位置。'],['季諾','你也是。'],['氷室律','我是因為，不看著的話會忘記出口在哪。']],[['氷室律','我猜，你剛剛在想明天的菜單。'],['季諾','猜錯了。'],['氷室律','那是在想，怎麼不讓我猜到？'],['季諾','……'],['氷室律','對了。（他很高興地，喝了一口咖啡。）']],[['氷室律','那些食材，逃走的時候，都往暗的地方跑。'],['季諾','所以呢。'],['氷室律','人也是喔。所以我才會走夜路。說不定，能遇到誰。']]]},
巴拉萊卡:{w:15,k:'y9',at:'柺杖三拍，第三拍會震開敵人',sn:'頭兒',cd:18,sd:'他舉起一隻手。外面的人，開槍',ps:'站在他身邊，敵人不敢衝得太快',ic:'cane',
 st:['（咚、噠、噠。他已經在門口等了。）','（紙條：「走慢點。我的腿，不等人。」）','（他寫：「你走前面。背後歸我。」）'],sk:['（他舉起一隻手。）','（他把杯子，輕輕倒扣。）'],bs:['（他把柺杖換到右手。）','（紙條：「太吵。」）'],lo:['（他擋在你前面，左腿在抖。）','（筆尖戳穿了紙：「退後！」）'],wn:['（他點了一下頭。全場安靜。）','（紙條：「好。」句點很深。）'],md:['（咚、噠、噠。）','（他用柺杖，指了指右邊。）','（紙條：「左邊那個，歸你。」）','（他擦了擦柺杖上的醬汁。）'],en:'（紙條：「車在外面。湯，路上喝。」）',ls:'（他把你扛起來了。用那條壞的腿，一步，一步。）',
 cp:[[['','（他用手把左腿搬直，對著火。）'],['季諾','痛？'],['','（他寫：「冷而已。」）'],['','（季諾把鍋子移過去一點，熱氣剛好吹到他的膝蓋。）'],['','（他寫了一個「謝」，又把紙燒了。）']],[['','（他把黑麵包掰成兩半，大的那塊給季諾。）'],['季諾','沒味道。'],['','（他拿出小鐵盒，灑了一點鹽，像在灑金粉。）'],['季諾','……好多了。']],[['','（遠處有三個人影，站得筆直。）'],['季諾','你的人？'],['','（他寫：「不是。樹。」）'],['','（其中一棵樹，打了一個噴嚏。）']]]},
韓以俊:{w:17,k:'ya',at:'丟小炸藥，落地才炸',sn:'三分鐘',cd:20,sd:'放一顆大的。倒數三秒，全部清空',ps:'你被地上的紅圈炸到，只會痛一半',ic:'bomb',
 st:['「準備好了嗎？我跟在你右邊。」','「出口有兩個，我都看過了。走吧。」','「早點回來，栗子還沒吃飯。」'],sk:['「請後退！三、二——」','「耳朵摀起來喔！」'],bs:['「好，慢慢來。一次一條線。」','「這種大小，我處理過。」'],lo:['「看我。呼吸。我帶你出去。」','「不行，你不可以倒在這裡。」'],wn:['「辛苦了！沒有人受傷，最棒了。」','「好，解散！……啊，還沒。」'],md:['「小心腳邊，那個還會炸。」','「肩膀放低，對。」','「這朵花不要踩到，拜託。」','「累了跟我說，三分鐘也可以休息。」'],en:'「兩個人去，兩個人回來。……這樣，真的很好。」',ls:'「我抓到你了。我不會放手的。這次，不會。」',
 cp:[[['韓以俊','來，大麥茶。小心燙。'],['季諾','你帶著茶壺打架？'],['韓以俊','對啊。茶葉、急救包、炸藥。基本的。']],[['','（遠處的石頭塌了一塊，很大一聲。他停住了。）'],['季諾','火太小了。幫我拿柴。'],['韓以俊','……好。'],['','（他拿柴回來的時候，手已經不抖了。）'],['韓以俊','謝謝你，沒有問。']],[['韓以俊','我剛剛在路上，看到一種沒見過的小花。'],['季諾','你沒摘。'],['韓以俊','嗯，它長得好好的。明天經過，還可以再打一次招呼。']]]}};
const PN=Object.keys(PAL);
// 夥伴招式：[名字,說明,上限,進化的名字,說明,要配哪招]
{const Z={林玄青:[['多寫幾張','一次多丟一張符',3],['定身符','有機率把人定住',2],['天師陣','每 6 秒，他的符排成一個大圈，圈裡全部電一遍','zap']],
伊芙琳:[['熬濃一點','藥瓶更痛，範圍更大',3],['蜂蜜糖','打架的時候，她會定時塞一顆糖給你，回一點血',2],['管家的規矩','她擋得更勤快，擋的時候還會把旁邊的都震開','lid']],
尼可萊:[['再撞一次','每次多撞一個',3],['加急件','天上定時掉貨櫃下來',2],['整船都來','貨櫃變成兩倍大，砸完還會著火','big']],
達米安:[['多帶幾支','一次多丟一支針筒',3],['止痛藥','你受到的傷害變少',2],['加班不收費','你快倒下的時候，他會自己衝過來打針','vmp']],
伊萊亞斯:[['更亮一點','一次多一道光',3],['晚禱','快倒下的敵人，直接送走',2],['夜間清理','每 6 秒，最痛苦的那一個會先安息。王會很痛','exe']],
塞拉斯:[['挖深一點','鏟子更痛，揮得更大',3],['墓園的貓','貓會自己撲敵人',2],['整座墓園','被他打倒的地方會變成坑，走過去的都會慢下來、一直痛','slow']],
裘德:[['換彈快','開槍更快',3],['跳彈','子彈會彈到別人身上',2],['前輩教的','每 4 秒，瞄準血最多的那個，一發很重的','crit']],
柳七:[['成色十足','銅板更痛，一次多一枚',3],['夾帶','撿到的食材，有機率變兩份',2],['銀庫失竊','每打倒八隻，天上掉一堆銀子砸人','tip']],
氷室律:[['看肩膀','被看穿的敵人更痛',3],['連續犯','多看穿一個敵人',2],['完美犯罪','有破綻的敵人倒下時，旁邊的全部一起受傷','app']],
巴拉萊卡:[['更重','第三拍更痛，範圍更大',3],['守著','你要受傷的時候，他替你擋一次',2],['全城安靜','第三拍會讓附近的子彈消失，敵人停住','stomp']],
韓以俊:[['多包一點','炸藥更痛，炸得更大',3],['急救包','清完一間，回一點血',2],['清場','每顆炸藥會再分成三顆小的','mine']]};
for(const n of PN){const p=PAL[n],[a,b,e]=Z[n];SK[p.k+'a']=[a[0],n+'：'+a[1],a[2],p.ic,0,null,n];SK[p.k+'b']=[b[0],n+'：'+b[1],b[2],p.ic,0,null,n];SK[p.k+'e']=['合體：'+e[0],e[1],1,p.ic,2,[p.k+'a',2,e[2],1],n]}}
function art14(){const q=(n,w,h,f)=>S[n]=spr(w,h,f);
q('fu',34,18,x=>{B(x,3,3,28,12,P.go);B(x,3,3,28,3,P.cr);L(x,'M8 9H13M16 6V12M19 9H22M25 6V12',P.red,2)});
q('herbb',26,32,x=>{B(x,10,3,6,6,P.wd3);F(x,'M9 9H17V13L23 20Q24 28 13 29 2 28 3 20L9 13z',P.gr);F(x,'M6 19Q13 16 20 19L19 25Q13 28 7 25z',P.te);O(x,9,17,2,3,P.wh)});
q('crate',56,42,x=>{B(x,3,3,50,36,P.red);B(x,3,3,50,5,P.red2);for(let i=0;i<7;i++)B(x,7+i*7,10,3,25,P.n4);B(x,3,35,50,4,P.n4)});
q('syr',40,16,x=>{L(x,'M26 8H38',P.st3,2);B(x,9,4,17,8,P.wh);B(x,14,5,11,6,P.te);B(x,4,6,5,4,P.st2);B(x,2,3,3,10,P.st3)});
q('lite',30,42,x=>{F(x,'M9 2H21L27 38H3z',P.go2);F(x,'M12 2H18L22 38H8z',P.go);F(x,'M14 2H16L18 38H12z',P.wh)});
q('spade',26,48,x=>{B(x,8,2,10,4,P.wd);L(x,'M13 5V28',P.wd3,4);F(x,'M5 27H21V37Q19 44 13 46 7 44 5 37z',P.st);F(x,'M8 29H12V41Q8 39 8 36z',P.st3)});
q('sbul',22,10,x=>{F(x,'M2 2H13Q20 3 20 5 20 7 13 8H2z',P.st3);B(x,2,2,4,6,P.go)});
q('eye',36,28,x=>{F(x,'M3 14Q18 0 33 14 18 28 3 14z',P.wh);O(x,18,14,7,7,P.vi);O(x,18,14,3,3,P.ink);O(x,16,12,1.6,1.6,P.wh)});
q('cane',18,48,x=>{L(x,'M9 12V46',P.ink,4);L(x,'M8 14V44',P.n4,2);O(x,9,8,6,6,P.st3);O(x,7,6,2,2,P.wh);B(x,6,16,6,3,P.go)});
q('bomb',28,32,x=>{L(x,'M17 10Q18 3 24 5',P.wd3,3);O(x,24,5,3,3,P.or);O(x,13,19,10,10,P.n2);O(x,10,15,3,3,P.st3)});
q('camp',90,56,x=>{O(x,45,46,36,8,P.st2);L(x,'M20 46L66 34',P.wd,9);L(x,'M70 46L24 34',P.wd3,9);for(const[a,b]of[[14,44],[28,51],[46,53],[64,51],[77,44]])O(x,a,b,7,5,P.st)});
S.d_camp=spr(44,40,x=>{F(x,'M22 6Q31 16 29 24 27 30 22 30 17 30 15 24 13 18 22 6z',P.or);F(x,'M22 15Q26 21 24 27H20Q18 22 22 15z',P.go);L(x,'M12 33H32',P.wd3,4)});
}
function makePal(H){const{X,R,D,txt,C,rnd,cl,pick,fx,S:_}=H,E={};let p=null,bub=null,mk=[],all=0,buf=0,cnt=0;
const A=()=>H.A,U=()=>H.U,Q=()=>H.Q,I=()=>A()&&PAL[A().pt],r=s=>I()?H.rk(I().k+s):0,hearts=n=>C.lv(n),tr=n=>((C.G.pal||{})[n]||{}).n||0;
const pw=(n=A().pt)=>1+.08*hearts(n)+.02*Math.min(10,tr(n));
E.pw=pw;E.tr=tr;
const say=(k,f)=>{const i=I();if(!i||!p)return;const a=i[k];const t=Array.isArray(a)?pick(a):a;if(t&&(f||!bub||bub.l<.6))bub={t,l:2.2+t.length*.07}};E.say=say;
const dm=(e,m,c)=>{if(e.hp>0)H.hurt(e,H.base()*m*pw(),{q:1,pt:1,c})};
const kb=(a,v,l,o)=>H.kb(p.x,p.y-24,a,v,l,{p:0,b:0,pt:1,...o,d:o.d*pw()});
const to=e=>Math.atan2(e.y-e.r*.4-(p.y-24),e.x-p.x),es=()=>Q().es.filter(e=>e.hp>0&&!e.hid);
const boom=(x,y,R_,m,o={})=>{Q().zs.push({k:'puff',x,y,r:R_,l:.33,c:o.c||P.or});H.puff(x,y,o.n||12,o.cs||[P.or,P.go,P.cr],150);fx.noise(.16,o.f||420,.3);for(const e of es())if(Math.hypot(e.x-x,e.y-y)<R_+e.r){dm(e,m,o.c);H.knock(e,Math.atan2(e.y-y,e.x-x),o.kn??120);o.on&&o.on(e)}};
const lob=(e,s,l,f)=>{const x2=cl(e.x+rnd(-6,6),30,Q().w-30),y2=e.y;Q().zs.push({k:'pl',s,x:p.x,y:p.y-24,x2,y2,l,m:l,r:0});H.later(l,()=>f(x2,y2))};
const pil=(e,m,w=26)=>{Q().zs.push({k:'pil',x:e.x,y:e.y,l:.38,w,r:0});fx.tone(990,.12,.03,'sine');for(const o of es())if(Math.hypot(o.x-e.x,o.y-e.y)<w+o.r*.6){dm(o,m*(o.b||o.e?1.3:1),P.go);if(r('b')&&!o.b&&o.hp>0&&o.hp<o.mh*.1*r('b'))dm(o,99,P.go)}};
const crate=(x,y,m=1.5)=>{const big=r('e')?1.9:1;x=cl(x,36,Q().w-36);Q().zs.push({k:'crt',x,y,l:.42,m:.42,z:big,r:0});H.later(.42,()=>{boom(x,y,44*big,m,{c:P.red2,cs:[P.red2,P.wd3,P.cr],kn:170});C.shake(5);if(r('e'))Q().zs.push({x,y,r:20,l:2.4,k:'oil'})})};
const seq=(n,g,f)=>{for(let i=0;i<n;i++)H.later(i*g,()=>f(i))};
const melee={塞拉斯:1,尼可萊:1};
const AT={
林玄青:{iv:1.25,f(e){const n=1+r('a'),a=to(e);for(let i=0;i<n;i++)kb(a+(i-(n-1)/2)*.35,250,1.5,{s:'fu',hm:1,r:8,d:.78,on:e=>{e.sl=Math.max(e.sl,1);if(!e.b&&Math.random()<.2*r('b'))e.fz=1.2}});fx.noise(.05,3200,.07)}},
伊芙琳:{iv:1.75,f(e){lob(e,'herbb',.45,(x,y)=>boom(x,y,40+7*r('a'),.95+.28*r('a'),{c:P.gr,cs:[P.gr,P.te,P.wh],f:900,kn:30,on:e=>e.sl=2}))}},
尼可萊:{iv:1.7,f(e){p.da={a:Math.atan2(e.y-p.y,e.x-p.x),l:.34,n:r('a'),h:new Set()};fx.noise(.12,800,.2)}},
達米安:{iv:1.15,f(e){const n=1+r('a'),a=to(e);for(let i=0;i<n;i++)kb(a+(i-(n-1)/2)*.2,380,.9,{s:'syr',r:7,d:.72,on:e=>e.sl=1.4});fx.tone(1300,.04,.03)}},
伊萊亞斯:{iv:1.6,f(){const L=H.shuf(es()).sort((a,b)=>(b.b||b.e?1:0)-(a.b||a.e?1:0));for(let i=0;i<1+r('a');i++)if(L[i])pil(L[i],1.05)}},
塞拉斯:{iv:1.15,f(e){const a=to(e),R_=62+9*r('a');Q().zs.push({k:'arc',x:p.x,y:p.y-16,a,r:R_,l:.16});fx.tok();for(const o of es()){const g=Math.atan2(o.y-p.y,o.x-p.x);let q=Math.abs(g-a)%6.283;if(q>3.1416)q=6.283-q;if(q<1.4&&Math.hypot(o.x-p.x,o.y-p.y)<R_+o.r){dm(o,1.15+.35*r('a'),P.st3);H.knock(o,g,120)}}}},
裘德:{iv:.95,f(e){const L=es().filter(e=>e.wob&&Math.hypot(e.x-U().x,e.y-U().y)<300),t=L[0]||e;for(const o of[-7,7])H.later(o>0?.09:0,()=>{const a=to(t);H.kb(p.x-Math.sin(a)*o,p.y-24+Math.cos(a)*o,a,540,.75,{s:'sbul',p:0,b:r('b'),pt:1,r:5,d:.44*pw()});fx.noise(.05,2600,.16)})}},
柳七:{iv:.95,f(e){const n=1+r('a'),a=to(e);for(let i=0;i<n;i++)kb(a+(i-(n-1)/2)*.18,400,.8,{s:'coin',r:6,d:.4+.06*r('a')});fx.tone(1700,.04,.03,'sine')}},
氷室律:{iv:9,f(){}},
巴拉萊卡:{iv:.62,f(){const b=p.bt=((p.bt??-1)+1)%3;if(b!=2){fx.tone(b?300:220,.05,.04);H.puff(p.x+16,p.y,2,[P.st3],50);return}const R_=88+13*r('a');fx.tone(96,.2,.16,'triangle');fx.noise(.1,240,.3);Q().zs.push({k:'puff',x:p.x,y:p.y-4,r:R_,l:.35,c:P.st3});for(const e of es())if(Math.hypot(e.x-p.x,e.y-p.y)<R_+e.r){dm(e,1.35+.4*r('a'),P.st3);H.knock(e,Math.atan2(e.y-p.y,e.x-p.x),150);if(r('e')&&!e.b)e.fz=Math.max(e.fz||0,.7)}if(r('e'))Q().eb=Q().eb.filter(b=>Math.hypot(b.x-p.x,b.y-p.y)>R_+60)}},
韓以俊:{iv:1.95,f(e){lob(e,'bomb',.55,(x,y)=>{boom(x,y,46+8*r('a'),1.5+.38*r('a'));C.shake(3);if(r('e'))for(let i=0;i<3;i++){const a=i*2.09+rnd(0,1);H.later(.16+i*.06,()=>boom(cl(x+Math.cos(a)*48,30,Q().w-30),y+Math.sin(a)*40,32,.6,{n:7}))}})}}};
const SKL={
林玄青(){Q().eb=[];seq(14,.07,()=>{const e=pick(es());if(!e)return;Q().zs.push({k:'zap',x:e.x+rnd(-26,26),y:e.y-250,x2:e.x,y2:e.y-8,l:.16,r:0});dm(e,1.7,P.go);H.puff(e.x,e.y,6,[P.go,P.wh],110);fx.noise(.06,2200,.2)})},
伊芙琳(){H.mend(A().mhp*.25);U().inv=Math.max(U().inv,2.6);H.puff(U().x,U().y-20,26,[P.gr,P.te,P.wh],130);fx.tone(520,.3,.07,'sine')},
尼可萊(){seq(8,.13,()=>{const e=pick(es())||{x:U().x+rnd(-90,90),y:U().y-rnd(20,140)};crate(e.x+rnd(-12,12),e.y,1.9)})},
達米安(){H.mend(A().mhp*.3);buf=6;U().inv=Math.max(U().inv,1);H.puff(U().x,U().y-20,26,[P.te,P.pk,P.wh],130);H.num('藥效發作！',U().x,U().y-92,P.te,17)},
伊萊亞斯(){es().forEach((e,i)=>H.later(.05*i,()=>{if(e.hp>0){pil(e,3.4,30)}}));C.shake(6)},
塞拉斯(){const x=p.x,y=p.y-4;Q().zs.push({k:'pit',x,y,l:2.9,r:0});C.shake(7);fx.noise(.4,180,.5);seq(13,.2,()=>{for(const e of es()){const a=x-e.x,b=y-e.y,d=Math.hypot(a,b)||1;if(d<210){if(!e.b){e.x+=a*.45;e.y+=b*.45;e.fz=.4}dm(e,.55,P.st3)}}})},
裘德(){seq(36,.035,i=>{H.kb(p.x,p.y-24,i*.52,430,1.3,{s:'sbul',hm:1,p:0,b:r('b'),pt:1,r:5,d:.5*pw()});if(i%2)fx.noise(.04,2800,.14)})},
柳七(){for(const e of es()){dm(e,1,P.go);if(!e.b)e.fz=1.3;for(let i=0;i<(e.b?4:1);i++)H.drop('coin',e.x,e.y);if(Math.random()<.2&&!e.mini&&!e.b)H.drop(e.k,e.x,e.y);H.puff(e.x,e.y,6,[P.go,P.cr],110)}fx.tone(1500,.2,.07,'sine')},
氷室律(){all=8;fx.tone(660,.3,.06,'sine');C.shake(3);Q().eb=[]},
巴拉萊卡(){seq(4,.28,k=>{const y=Math.min(Q().h-12,U().y+190);C.shake(4);fx.noise(.12,900,.4);for(let x=24+(k%2)*13;x<Q().w-20;x+=27)H.kb(x,y,-1.571+rnd(-.04,.04),560,1.4,{s:'sbul',p:2,b:0,pt:1,r:6,d:.8*pw()})})},
韓以俊(){const e=H.near(p.x,p.y),x=e?(e.x+U().x)/2:p.x,y=e?(e.y+U().y)/2:p.y;Q().zs.push({k:'tb',x,y,l:3,r:0});[0,1,2].forEach(i=>H.later(i,()=>fx.tone(880,.09,.06,'square')));H.later(2.98,()=>{C.shake(16);Q().eb=[];boom(x,y,215,7.5,{n:60,kn:380,f:200});fx.noise(.5,160,.7)})}};
E.enter=()=>{mk=[];all=0;buf=0;if(!I()){p=null;return}const old=bub;p={x:U().x-34,y:U().y+4,cd:1,vx:0,f:1,t:0,h:0,ev:3};bub=A().k==1&&!old?null:old&&old.l>1?old:null;if(A().k==1&&!A().hi){A().hi=1;say('st',1)}else if(Q().d.t=='boss')setTimeout(()=>Q()&&Q().d.t=='boss'&&!Q().clr&&say('bs',1),1400)};
E.skill=()=>{if(!I()||!p||(A().pc||0)>0||Q().clr||H.st!='play')return 0;A().pc=I().cd*(hearts(A().pt)>2?.8:1);say('sk',1);H.num(I().sn+'！',p.x,p.y-126,P.te,18);p.h=.3;SKL[A().pt]();return 1};
E.mul=()=>buf>0?1.4:1;E.red=()=>A().pt=='達米安'?1-.08*r('b'):1;E.boom=d=>A().pt=='韓以俊'?d/2:d;E.ch=()=>A().pt=='伊萊亞斯'?.75:1;E.lk=()=>A().pt=='塞拉斯'?1.3:1;
E.hm=e=>I()&&A().pt=='氷室律'&&(all>0||mk.includes(e))?1+(.5+.15*r('a'))*(.75+.25*pw()):1;
E.tally=d=>{A().pd_=(A().pd_||0)+d};
E.guard=()=>{const n=A().pt;if(!p)return 0;let t=n=='伊芙琳'?14/(r('e')?2:1):n=='巴拉萊卡'&&r('b')?18/r('b'):0;if(!t||(A().pg||0)>0)return 0;A().pg=t;U().inv=.7;p.x=U().x+U().dx*18;p.y=U().y+U().dy*14;fx.tok();H.num('擋下',U().x,U().y-66,P.te,16);Q().zs.push({k:'puff',x:U().x,y:U().y-14,r:60,l:.3,c:P.te});if(n=='伊芙琳'&&r('e'))boom(U().x,U().y-10,110,1.6,{c:P.te,cs:[P.te,P.gr],kn:320,on:e=>{if(!e.b)e.fz=1}});return 1};
E.low=()=>{if(I()&&!((A().pl_||0)>A().t)){A().pl_=A().t+25;say('lo',1)}};
E.die=e=>{const n=A().pt;if(!n||!p)return;cnt++;if(e.b)setTimeout(()=>Q()&&Q().d.t=='boss'&&say('wn',1),900);if(n=='柳七'&&r('e')&&cnt%8==0)seq(7,.07,()=>{const o=pick(es());if(o)lob(o,'coin',.3,(x,y)=>{boom(x,y,34,1.3,{c:P.go,n:6,kn:40});if(Math.random()<.3)H.drop('coin',x,y)})});if(n=='塞拉斯'&&r('e'))Q().zs.push({k:'pit',x:e.x,y:e.y,l:3,r:0,s:1});if(n=='氷室律'&&r('e')&&(all>0||mk.includes(e))){const x=e.x,y=e.y;H.later(.06,()=>boom(x,y,70,1.5,{c:P.vi3,cs:[P.vi3,P.wh],kn:40}))}};
E.clr=()=>{const n=A().pt;if(n=='達米安')H.mend(A().mhp*.06);if(n=='韓以俊'&&r('b'))H.mend(6*r('b'));if(p&&Math.random()<.3)say('md')};
E.item=i=>{if(A().pt=='柳七'&&r('b')&&ING[i.k]&&Math.random()<.15*r('b')){H.add(i.k,i.g);H.num('夾帶一份',U().x,U().y-82,P.go,13)}};
E.upd=dt=>{const n=A().pt;if(!n||!p)return;const u=U(),q=Q(),L=es();A().pc=Math.max(0,(A().pc??5)-dt);A().pg=Math.max(0,(A().pg||0)-dt);all-=dt;buf-=dt;p.t+=dt;p.h-=dt;p.cd-=dt;if(bub)bub.l-=dt;
 if(L.length&&(p.md=(p.md??rnd(6,11))-dt)<=0){p.md=rnd(11,18);say('md')}
 let tx=u.x-(u.f=='l'?-42:42),ty=u.y+(u.f=='up'?14:4),sp=170;const near=H.near(p.x,p.y),dU=Math.hypot(p.x-u.x,p.y-u.y);
 if(p.da){const d=p.da;d.l-=dt;p.x+=Math.cos(d.a)*470*dt;p.y+=Math.sin(d.a)*470*dt;H.puff(p.x,p.y,1,[P.cr2,P.red2],30);for(const e of L)if(!d.h.has(e)&&Math.hypot(e.x-p.x,e.y-p.y)<e.r+24){d.h.add(e);dm(e,1.25,P.red2);H.knock(e,d.a,300);if(!e.b)e.fz=Math.max(e.fz||0,.6);fx.tok();C.shake(3)}if(d.l<=0){const e=d.n>0?H.near(p.x,p.y,d.h,300):null;if(e){d.n--;d.l=.3;d.a=Math.atan2(e.y-p.y,e.x-p.x)}else p.da=null}}
 else{if(n=='塞拉斯'&&near&&Math.hypot(near.x-u.x,near.y-u.y)<270){tx=near.x+(p.x<near.x?-1:1)*(near.r+24);ty=near.y+4;sp=205}
  if(n=='柳七'){const i=q.it.filter(i=>!i.pu&&i.t>.5&&i.k!='xp'&&Math.hypot(i.x-u.x,i.y-u.y)>55).sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y))[0];if(i){tx=i.x;ty=i.y;sp=260;if(Math.hypot(i.x-p.x,i.y-p.y)<18)i.pu=1}for(const i of q.it)if(i.pu){const a=Math.atan2(u.y-8-i.y,u.x-i.x);i.x+=Math.cos(a)*340*dt;i.y+=Math.sin(a)*340*dt}}
  const a=tx-p.x,b=ty-p.y,d=Math.hypot(a,b);if(dU>330){p.x=u.x-24;p.y=u.y}else if(d>5){const v=Math.min(sp*(d>120?1.6:1),d*7);p.x+=a/d*v*dt;p.y+=b/d*v*dt;p.vx=v;if(Math.abs(a)>6)p.f=a>0?1:-1}else p.vx=0}
 p.x=cl(p.x,20,q.w-20);p.y=cl(p.y,72,q.h-14);
 if(q.clr||!L.length)return;const near2=H.near(p.x,p.y,null,melee[n]&&n=='塞拉斯'?78+9*r('a'):n=='尼可萊'?230:n=='巴拉萊卡'?1e9:340);
 if(p.cd<=0&&!p.da&&near2){p.cd=AT[n].iv/(n=='裘德'?1+.18*r('a'):1);if(n!='巴拉萊卡')p.f=near2.x>p.x?1:-1;p.h=.14;AT[n].f(near2)}
 if(n=='氷室律'){mk=mk.filter(e=>e.hp>0&&q.es.includes(e));if(mk.length<1+r('b')){const e=L.filter(e=>!mk.includes(e)).sort((a,b)=>b.hp-a.hp)[0];if(e){mk.push(e);fx.tone(1200,.05,.03,'sine')}}}
 if(n=='巴拉萊卡')for(const e of L)if(!e.b&&Math.hypot(e.x-u.x,e.y-u.y)<115)e.sl=Math.max(e.sl,.15);
 if(n=='達米安'&&r('e')&&A().hp<A().mhp*.35&&!((A().dx_||0)>A().t)){A().dx_=A().t+30;SKL.達米安();say('sk',1)}
 for(const z of q.zs)if(z.k=='pit'&&z.s&&(z.tk=(z.tk||0)-dt)<=0){z.tk=.4;for(const e of L)if(Math.hypot(e.x-z.x,e.y-z.y)<30+e.r){e.sl=1;dm(e,.3,P.st3)}}
 if((p.ev-=dt)<=0){p.ev=['伊芙琳','尼可萊','塞拉斯'].includes(n)&&r('b')>1?4.5:6;if(n=='林玄青'&&r('e')){q.zs.push({k:'fz',x:u.x,y:u.y-6,l:1.1,r:0});seq(3,.3,()=>{for(const e of es())if(Math.hypot(e.x-u.x,e.y-u.y)<135+e.r){dm(e,.9,P.go);q.zs.push({k:'zap',x:e.x,y:e.y-120,x2:e.x,y2:e.y-6,l:.12,r:0})}fx.noise(.08,2000,.18)})}
  if(n=='伊芙琳'&&r('b'))H.mend(1+2*r('b'));if(n=='尼可萊'&&r('b'))seq(r('b'),.2,()=>{const e=pick(es());if(e)crate(e.x,e.y)});
  if(n=='伊萊亞斯'&&r('e')){const b=L.find(e=>e.b),e=b||[...L].sort((a,b)=>a.hp/a.mh-b.hp/b.mh)[0];if(e){pil(e,b?4.5:60,24);if(!b)H.num('安息',e.x,e.y-e.r-26,P.go,15)}}
  if(n=='塞拉斯'&&r('b'))seq(r('b')*2,.35,()=>{const e=pick(es());if(!e)return;q.zs.push({k:'kit',x:p.x,y:p.y,x2:e.x,y2:e.y,l:.3,r:0});H.later(.27,()=>{dm(e,1.6,P.go);H.puff(e.x,e.y,6,[P.n1,P.go],90)})});
  if(n=='裘德'&&r('e')){p.ev=4;const e=[...L].sort((a,b)=>b.hp-a.hp)[0];q.zs.push({k:'snp',x:p.x,y:p.y-24,x2:e.x,y2:e.y-e.r*.4,l:.5,m:.5,r:0,e});H.later(.38,()=>{if(e.hp>0){dm(e,5.5,P.go);H.puff(e.x,e.y,16,[P.go,P.wh],170);C.shake(4);fx.noise(.18,1100,.45)}})}}};
E.dz=z=>{if(z.k=='pl'){const u=1-z.l/z.m;D(S[z.s],z.x+(z.x2-z.x)*u,z.y+(z.y2-z.y)*u-Math.sin(u*3.14)*44,{r:u*5})}else if(z.k=='pil'){const w=z.w*Math.min(1,z.l*6);X.globalAlpha=Math.min(.85,z.l*3);R(z.x-w,z.y-420,w*2,424,P.go2);R(z.x-w*.65,z.y-420,w*1.3,424,P.go);R(z.x-w*.28,z.y-420,w*.56,424,P.wh);X.globalAlpha=1;O(X,z.x,z.y+2,w*1.25,w*.45,P.go)}else if(z.k=='crt'){const u=z.l/z.m;X.globalAlpha=.35;O(X,z.x,z.y,34*z.z*(1.2-u),13*z.z*(1.2-u),P.ink);X.globalAlpha=1;D(S.crate,z.x,z.y-14*z.z-u*u*330,{z:z.z,r:u*.4})}else if(z.k=='pit'){const a=Math.min(1,z.l*1.5),w=z.s?26:62;X.globalAlpha=a*.85;O(X,z.x,z.y+2,w,w*.42,P.wd);O(X,z.x,z.y+4,w*.86,w*.32,P.ink);X.globalAlpha=1}else if(z.k=='tb'){const n=Math.ceil(z.l);X.globalAlpha=.12+.08*Math.sin(z.l*18);O(X,z.x,z.y,215,172,P.red2);X.globalAlpha=1;D(S.bomb,z.x,z.y-14,{z:1.9+.12*Math.sin(z.l*20)});txt(String(n),z.x,z.y-62,P.go,34)}else if(z.k=='fz'){X.globalAlpha=Math.min(1,z.l*2);C.ring(z.x,z.y,135,P.go,3);for(let i=0;i<8;i++){const a=i*.785+z.l;D(S.fu,z.x+Math.cos(a)*135,z.y+Math.sin(a)*112,{r:a+1.57})}X.globalAlpha=1}else if(z.k=='snp'){X.globalAlpha=.8;C.line([[z.x,z.y],[z.e.x,z.e.y-z.e.r*.4]],z.l<.13?P.wh:P.red2,z.l<.13?6:1);X.globalAlpha=1;if(z.l>.12){C.ring(z.e.x,z.e.y-z.e.r*.4,10+z.l*50,P.red2,2)}}else if(z.k=='kit'){const u=1-z.l/.3,x=z.x+(z.x2-z.x)*u,y=z.y+(z.y2-z.y)*u-Math.sin(u*3.14)*24-8,f=z.x2<z.x?-1:1;D(S.catr[0],x,y,{zx:.2*f,zy:.21})}else return 0;return 1};
E.marks=()=>{if(!I()||A().pt!='氷室律')return;const t=p?p.t:0;for(const e of all>0?es():mk){const y=e.y-e.r*.5,R_=e.r+7+Math.sin(t*6)*2;C.ring(e.x,y,R_,P.vi3,2);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])C.line([[e.x+a*(R_-5),y+b*(R_-5)],[e.x+a*(R_+5),y+b*(R_+5)]],P.wh,2)}};
E.y=()=>p?p.y:null;
E.draw=(js,N)=>{if(!p)return;const w=I().w,mv=p.vx>25,hop=mv?Math.abs(Math.sin(p.t*11))*3:0,br=mv?0:Math.sin(p.t*2.6)*.6;X.globalAlpha=.42;O(X,p.x,p.y,15,5,P.ink);X.globalAlpha=1;X.save();X.translate(Math.round(p.x+(p.h>0?p.f*4:0)),Math.round(p.y-hop+br));if(p.da)X.rotate(p.f*.45);if(p.f<0)X.scale(-1,1);X.drawImage(js,C.cellW(w)*N,7*N,N,N,-41,-74,N,N);X.restore()};
E.bub=()=>{if(!p||!bub||bub.l<=0)return;const t=cnv(bub.t).replace(/^[「“"]|[」”"]\s*$/g,''),L=wrpT(t,11);const w=wrpW(L)+14,h=L.length*17+8,cm=H.cam,x=cl(p.x,cm[0]+w/2+6,cm[0]+C.W-w/2-6),y=Math.max(cm[1]+66,p.y-82-h);X.globalAlpha=Math.min(1,bub.l*3);R(x-w/2-2,y-2,w+4,h+4,P.ink);R(x-w/2,y,w,h,P.cr);R(cl(p.x,x-w/2+6,x+w/2-12),y+h,6,4,P.cr);X.font='13px "Pix","PingFang TC","Microsoft JhengHei",sans-serif';X.textAlign='center';X.textBaseline='middle';X.fillStyle=P.ink;L.forEach((s,i)=>X.fillText(s,Math.round(x),Math.round(y+13+i*17)));X.globalAlpha=1};
E.btn=(js,N,x,y,t)=>{if(!I())return;const cd=I().cd*(hearts(A().pt)>2?.8:1),v=1-(A().pc||0)/cd,on=v>=1;O(X,x,y,23,23,P.ink);O(X,x,y,21,21,on?P.te:P.n3);X.save();X.beginPath();X.arc(x,y,20,0,7);X.clip();X.globalAlpha=on?1:.55;X.drawImage(js,C.cellW(I().w)*N+13,7*N,56,50,x-28,y-23,56,50);X.globalAlpha=1;if(!on){X.globalAlpha=.6;R(x-21,y-21,42,42*(1-v),P.n0);X.globalAlpha=1}X.restore();if(on)C.ring(x,y,22+Math.sin(t*7),P.go,2);txt(C.pc?'R':'夥伴',x,y+23,on?P.go:P.cr2,11)};
// ---- 選人、營火、結算 ----
const face=(n,z)=>C.face(PAL[n].w,z);
E.pickBtn=()=>{const n=C.G.pt,h=n&&PAL[n];const b=BP2.on(),ok=beeOn(C.G);return`${ok?`<p class="d">誰要出門？</p><div class="pkw"><button data-pl="@j" class="${b?'q':'on'}">${C.face(11,.42)}<b>季諾</b></button><button data-pl="@b" class="${b?'on':'q'}">${H.ic('bp_pen',54)}<b>${BEA}</b></button></div>`:''}<div class="pkb${h?' on':''}"><div class="pkf">${b?H.ic('bp_pen',66):C.face(11,.5)}<i>＋</i>${h?face(n,.5):'<u>？</u>'}</div><p><b>${h?'跟'+n+'一起去':'目前只有'+BP2.nm()+'一個人出門'}</b><br><small>${h?PAL[n].at:'要不要帶夥伴？兩個人比較好打'}</small></p><div class="${h?'two':''}"><button data-pl="?">${h?'換人':'找夥伴一起去'}</button>${h?'<button class="q" data-pl="">這次不帶</button>':''}</div></div>`};
E.alone=r=>`<h2>一個人出門？</h2><div class="pkf">${BP2.on()?H.ic('bp_pen',80):C.face(11,.62)}<i>＋</i><u>？</u></div><p>目前只有${BP2.nm()}一個人。要不要帶夥伴？</p><button class="pkg" data-pl="?">找夥伴一起去</button><button class="q" data-r="${r}" data-go="1">這次自己去</button><button class="q" data-r="${r}" data-go="2"><small>自己去，以後都不用問</small></button>`;
E.list=()=>`<h2>找誰一起去</h2><p>兩個人一起打，食材也會變硬一點。<br>好感越高、一起去越多趟，他就越強。</p>${PN.map(n=>{const i=PAL[n],h=hearts(n);return`<button class="sk${C.G.pt==n?' ra':''}" data-pl="${n}">${face(n,.5)}<span><b>${n}</b>　${'♥'.repeat(h)}${tr(n)?`　<small>${tr(n)} 趟</small>`:''}<br><small>${i.at}<br><span class="gk">${i.sn}</span>：${i.sd}<br>${i.ps}</small></span></button>`}).join('')}<button class="q" data-pl="">一個人去</button>`;
E.camp=()=>{const n=A().pt,i=I(),d=pick(i.cp.filter((_,k)=>k!==A().lc)),b=H.bagN();A().lc=i.cp.indexOf(d);H.card(`<h2>營火</h2><div class="g">${C.face(11,.5)}${face(n,.5)}<p>血 <b>${Math.round(A().hp)}/${A().mhp}</b></p></div><div class="skv">${d.map(([w,t])=>w?`<p style="margin:6px 0"><b>${w}</b>　${t}</p>`:`<p class="d" style="border:0;margin:6px 0">${t}</p>`).join('')}</div><button data-cp="0">${b?'烤一樣食材，分著吃（回一半的血）':'煮開水喝（回兩成的血）'}</button><button data-cp="1">跟${n}練配合（挑一招夥伴招式）</button><button data-cp="2">再坐一會兒（${n}的好感 +2）</button>`)};
E.campDo=v=>{const a=A(),n=a.pt;if(v==1){const k=Object.keys(SK).filter(k=>SK[k][6]==n&&(a.sk[k]||0)<SK[k][2]&&H.can(k));if(k.length){H.card(`<h2>練哪一招</h2>${k.map(k=>`<button class="sk${SK[k][5]?' ra':''}" data-s="${k}">${H.ic(SK[k][3])}<span><b>${SK[k][0]}</b>${H.rk(k)?'　第 '+H.rk(k)+' 級 → 第 '+(H.rk(k)+1)+' 級':'　新的'}<br><small>${SK[k][1]}</small>${skD(k,H.rk(k))}</span></button>`).join('')}`);return}a.mhp+=10;H.mend(10);return H.card(`<p>能練的都練完了。你們坐著，把剩下的茶喝完。<br>血量上限多 10。</p><button data-a="ok">繼續走</button>`)}
 if(v==2){C.G.aff[n]=(C.G.aff[n]||0)+2;H.mend(a.mhp*.1);C.save();return H.card(`<div class="g">${face(n,.6)}<p>火快滅了，兩個人都沒有要站起來的意思。<br><b>${n}</b>的好感 +2</p></div><button data-a="ok">繼續走</button>`)}
 const ks=Object.keys(a.bag).filter(k=>a.bag[k]>0);if(ks.length){const k=pick(ks);a.bag[k]--;H.mend(a.mhp*.5);return H.card(`<p>${H.ic(ING[k].b,60)}<br>烤了一份<b>${ING[k].n}</b>，季諾把比較大的那半推了過去。</p><button data-a="ok">繼續走</button>`)}H.mend(a.mhp*.2);H.card('<p>一人一杯熱水。外面很冷，杯子很暖。</p><button data-a="ok">繼續走</button>')};
E.end=(lost,a)=>{const n=a.pt,i=PAL[n];if(!i)return'';const g=C.G,o=g.pal=g.pal||{},m=o[n]=o[n]||{n:0,b:0},ok=a.k>2,bs=(a.ml||[]).length;let v=0;if(ok){m.n++;v=1+(bs?2:0);m.b+=bs;g.aff[n]=(g.aff[n]||0)+v}return`<div class="g" style="margin:8px 0">${face(n,.5)}<p>${lost?i.ls:i.en}<br><small>${n=='氷室律'?'他看穿的破綻，多打了':n+'打出'} ${Math.round(a.pd_||0).toLocaleString()} 點傷害${v?`　好感 +${v}`:''}</small></p></div>`};
return E}
