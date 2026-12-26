/*! (c) @LazyBee084 | 季諾的廚房 | 請勿轉載或盜用 */
// 告示板：失物、跑腿、每天的小事，還有一件奇怪的事
// 失物：it 圖、at 掉在哪、w 主人、cl 線索（問錯人的時候聽到的）
const LOST={
umb:{n:'一把傘',it:'umb',at:['town',1176,906],t:'【失物】一把傘。黑色的，握柄有牙印。掉在路標旁邊。撿到請還給主人。',w:'裘德',
 cl:['握柄上有牙印。……咬的人，一定很緊張。','昨天晚上，有人撐著它從屋頂上跳下來。沒有成功。','傘裡面有糖果紙。你聞聞看，草莓的。','那個人跑很快。傘比較慢，就被留下來了。'],
 ok:'「我的傘！！你在哪裡找到的！我跳樓的時候……不是，我散步的時候掉的！」他把傘抱得很緊。「這是我唯一一把，沒有破洞的東西。」',co:60,af:4},
rib:{n:'紅髮帶',it:'rib',at:['town',404,536],t:'【失物】紅色髮帶一條。舊的。洗得很乾淨。應該是被風吹走的。',w:'白檀',
 cl:['縫補過三次。針腳很密，不是店裡買的手藝。','有皂角的味道。現在還有誰用皂角洗東西啊。','這種綁法……是很老的樣式了。','丟的人一定很急。這種東西，捨不得丟的。'],
 ok:'「呀！奴找了兩天！」他接過去，先用袖子擦了擦，才肯綁上。「……這是出門那天，娘給綁的。髒了可以洗，丟了就沒了。」他對你深深鞠了一個躬。',co:50,af:5},
pen:{n:'一支鋼筆',it:'pen_',at:['town',700,1236],t:'【失物】鋼筆。筆尖快磨平了。寫很多字的人的。碼頭附近。',w:'巴拉萊卡',
 cl:['筆尖都磨平了。……這個人，話很多呢。只是不用嘴巴講。','刻了一行字，不是這裡的文字。看起來很冷的那種。','握的地方凹下去了。手很大。','碼頭那邊，有人比手畫腳比了一個早上。你沒看到嗎？'],
 ok:'（他盯著鋼筆，看了很久。然後翻開本子，寫得很用力。）（紙條：「一整天，不能說話。謝謝。」）（下面又補了一行：「原來平常，我說很多。」）',co:70,af:5},
key:{n:'一串鑰匙',it:'keyr',at:['town',880,560],t:'【失物】鑰匙一大串。有小熊吊飾。這個人現在一定進不了門。',w:'達米安',
 cl:['小熊吊飾穿著白袍。……這還用問嗎？','有一把上面寫「糖果櫃」。寫得比「大門」還大。','有布丁味的消毒水。或者，消毒水味的布丁。','剛才有人蹲在地下室門口，跟門說對不起。'],
 ok:'「我的鑰匙！！我在門口坐了三個小時！病人幫我開的窗戶，我是爬進去的！」他把小熊吊飾貼在臉上。「小熊，你有沒有想爸爸。」',co:60,af:4}};
// 不是主人的人怎麼回答
const NOTM={林玄青:'「不是我的。要不您先寄放我這兒？……不是，我沒想賣。」',伊芙琳:'「不是我的。我不掉東西。」',尼可萊:'「不是我的，我的東西都比較亮。」',達米安:'「不是我的！但是可以借我照 X 光嗎！」',伊萊亞斯:'「不是我的呢。我可以為它的主人祈禱，希望快點找到。」',塞拉斯:'「……不是。」',裘德:'「不是我！我沒偷！……喔，你是問是不是我的喔。不是啦。」',泰瑞莎:'「不是我的喔。可是，它好像很想回家。」',柳七:'「這個嘛……唉，不是。我這人最老實了。」',氷室律:'「不是我的。但是，我大概知道是什麼樣的人。」',巴拉萊卡:'（他搖搖頭，把東西輕輕推回你手裡。）',白檀:'「不是奴的。撿到東西要還人，您真好。」',韓以俊:'「不是我的。要我幫你一起問嗎？」',唐一禾:'「不是我的！可是如果是你撿的，我可以說是我的嗎？……開玩笑的啦。」'};
// 跑腿：從 a 拿東西送給 b
const SEND={
flw1:{t:'【跑腿】花要送到教堂。今天店裡走不開。——韓以俊',a:'韓以俊',b:'泰瑞莎',it:'一束白色小花',go:'「麻煩你了！拿這邊，對。……跟她說，不用擺在祭壇上，擺在她自己桌上就好。」',ok:'「給我的？……不是給主的，是給我的？」她把花抱在懷裡，很久沒有說話。「那，我要找一個漂亮的杯子。」',co:60},
pud1:{t:'【跑腿】布丁 ×1，送到診所。剛好多做的！真的！——唐一禾',a:'唐一禾',b:'達米安',it:'一個很晃的布丁',go:'「不要跑喔！它會散掉！……然後那個，他如果問，就說是店裡送的！」',ok:'「布丁！！它還在晃！！」他先量了布丁的脈搏，宣布它很健康，然後吃掉了。',co:50},
let1:{t:'【跑腿】一封信。不急。……不要打開。——塞',a:'塞拉斯',b:'伊萊亞斯',it:'一封沒有寫名字的信',go:'「……給他。」他想了很久。「不用等他回。」',ok:'他拆開來，裡面只有一片很漂亮的葉子。「他說，秋天到了。」伊萊亞斯把葉子夾進聖經，剛好夾在笑出來的那一頁。',co:60},
tea1:{t:'【跑腿】茶葉一包，送給那位伊小姐。錢照算，人情也照算。——玄青堂',a:'林玄青',b:'伊芙琳',it:'一包包得很醜的茶葉',go:'「您就說是我珍藏的！……包裝是貓坐的，不怪我。」',ok:'她聞了一下。「便宜貨。」又聞了一下。「……保存得很好。」她收進了櫃子最裡面。',co:60},
rec1:{t:'【跑腿】超讚唱片，送給頭兒。他說不要。那就是要。——尼可萊',a:'尼可萊',b:'巴拉萊卡',it:'一張手風琴唱片',go:'「跟他說是買一送一！不然他會還我錢！他每次都還我錢！」',ok:'（他翻過來看背面，手指停在其中一首歌的名字上。）（紙條：「這首，船上放過。」）（他把唱片收進大衣內側，靠左邊。）',co:70}};
// 奇怪的事：一步一步
const MYS=[
{h:'碼頭邊，好像有東西一直在撞木樁。',at:['town',690,1240],n:'撿瓶子',it:'btl',t:'瓶子裡有一張紙',b:'<p>紙很舊，字很新。</p><p class="mq">廚房有四扇門。<br>你只看得到三扇。<br>不要緊，我以前也是。</p><p>季諾把紙翻過來。背面有一圈咖啡漬，跟他桌上那個杯子，一樣大。</p>',s:'……三扇。我數過了。三扇。'},
{h:'後院那口井，晚上有洗碗的聲音。',at:['town',128,478],n:'聽井裡的聲音',t:'井底有人在洗碗',b:'<p>嘩啦。嘩啦。有人在底下哼歌，音不太準。</p><p>繩子動了一下。拉上來，是一個洗得很乾淨的碗。碗底用醬油寫著：</p><p class="mq">今天客人很多。<br>你的圍裙也是紅色的嗎？</p>',s:'……是。……我為什麼要回答。'},
{h:'墓園裡，名字磨掉的那一塊，今天有字了。',at:['town',1120,246],n:'看墓碑上的新字',t:'名字磨掉的那一塊',b:'<p>有人剛描過。粉還是白的。</p><p class="mq">這裡沒有人。<br>他只是下班了。</p><p>貓飯底下壓著一把鑰匙。塞拉斯在很遠的地方看著，沒有過來。他把帽子拿下來了。</p>',s:'下班。……原來這裡，可以下班。'},
{h:'鑰匙很大，生鏽了。上面刻著一座燈塔。',at:['town',456,1242],n:'用鑰匙開門',t:'燈塔裡面',b:'<p>兩百階。沒有灰塵。</p><p>最上面有一張小桌子，兩副碗筷。湯還是熱的。</p><p>旁邊有一本簽到簿，每一頁都只有一個名字。最後一行，是今天的日期。</p><p class="mq">季諾</p><p>是他的字。連「諾」最後一筆會往上翹，都一樣。</p>',s:'我沒有來過。……這湯，是我的味道。'},
{h:'從燈塔看出去，海上有一座地圖沒有的島。',sea:1,t:'今天休息',b:'<p>島上只有一間店。跟你的店，一模一樣。</p><p>門口掛著牌子：「今天休息」。</p><p>窗戶裡有人。紅圍裙。他在擦杯子，擦得很慢。他抬起頭，看見你，好像鬆了一口氣。</p><p>影子比你先揮手。</p><p class="mq">他說了一句話。隔著玻璃，聽不到。<br>看嘴型，是「湯在爐子上」。</p>',s:'……我知道。我聞到了。'},
{h:'告示板最底下，好像多了一張紙。是給你的。',at:['town',890,908],n:'看那張紙',t:'給今天的季諾',b:'<p class="mq">謝謝你來換班。<br>第四扇門，不用急著找。<br>等你想下班的時候，它自己會開。<br><br>在那之前，記得吃飯。</p><p>沒有署名。摺得很整齊，跟你每次摺合約的方法，一樣。</p><p>影子把紙叼走了，放進抽屜。抽屜裡，已經有很多張。</p>',s:'……今天，還不想下班。',end:1}];
const DAYW={林玄青:'「煮麵缺這個，就差這一口！」',伊芙琳:'「新鮮的。你挑的話，應該可以。」',尼可萊:'「我要自己下廚！不要笑！」',達米安:'「醫療用途！……是我要吃。」',伊萊亞斯:'「想煮給孩子們。可以麻煩你嗎？」',塞拉斯:'「……貓要的。」',裘德:'「我現在不方便進店裡，你懂的。」',泰瑞莎:'「廚房空空的呢。跟我的肚子一樣。」',柳七:'「我給您個好價錢！……比市價低一點點。」',氷室律:'「我照食譜買，結果走到另一個城市了。」',巴拉萊卡:'（紙條：「湯。缺一樣。」）',白檀:'「奴想學您那道菜，手笨，得多練幾回。」',韓以俊:'「想包飯捲，材料不夠了。」',唐一禾:'「我想練習！練好了第一個給你吃！」'};
function artQ(){S.keyr=spr(50,54,x=>{ring_(x,18,14,10,P.st3);for(const[a,r]of[[14,.3],[22,-.1],[28,-.5]]){x.save();x.translate(a,24);x.rotate(r);B(x,-2,0,4,22,P.go);B(x,2,13,5,3,P.go);B(x,2,18,5,3,P.go);x.restore()}O(x,38,16,7,7,P.wd3);O(x,33,10,3,3,P.wd3);O(x,43,10,3,3,P.wd3);B(x,35,15,2,2,P.ink);B(x,40,15,2,2,P.ink);B(x,33,23,11,8,P.wh)})}
const ring_=(x,a,b,r,c)=>{x.strokeStyle=c;x.lineWidth=4;x.beginPath();x.arc(a,b,r,0,7);x.stroke()};
// t：小鎮給的工具
function makeTQ(t){const G=()=>t.G,q=()=>{const g=t.st();return g.q=g.q||{l:{},s:{},my:-1,d:null}};
const Rn=(n,a)=>{const g=G();g.aff[n]=(g.aff[n]||0)+a},pay=(c,n,a)=>{G().coin+=c;Rn(n,a);t.coin();t.ding();t.save()};
const day=()=>{const o=q(),k=G().day+'.'+(G().hr||0);if(!o.d||o.d.k!=k){const w=t.shuf(Object.keys(DAYW)).slice(0,2),ks=t.shuf(Object.keys(ING).filter(k=>!ING[k].bos&&!/^q_/.test(k)));o.d={k,L:w.map((n,i)=>({n,i:ks[i],c:2+(Math.random()*2|0),p:0}))}}return o.d.L};
const lost=()=>Object.keys(LOST).filter(k=>q().l[k]==2);
return{
q,day,get my(){return q().my},
mapHint(){const o=q(),L=[];if(o.my>=0&&o.my<MYS.length)L.push('<b>奇怪的事</b>　'+MYS[o.my].h);for(const k in LOST){if(o.l[k]==1)L.push('<b>找'+LOST[k].n+'</b>　'+LOST[k].t.split('】')[1].split('。').slice(-3,-1).join('。')+'。');if(o.l[k]==2)L.push('<b>'+LOST[k].n+'</b>　是誰的？到處問問看')}for(const k in SEND){if(o.s[k]==1)L.push('<b>跑腿</b>　去找'+SEND[k].a+'拿東西');if(o.s[k]==2)L.push('<b>跑腿</b>　'+SEND[k].it+'，送給'+SEND[k].b)}for(const d of day())if(d.on&&!d.p)L.push(`<b>${d.n}要的</b>　${ING[d.i].n} ${Math.min(d.c,G().inv[d.i]||0)}/${d.c}`);return L},
// ---- 告示板 ----
board(){const o=q(),row=(h,b)=>`<div class="nt">${h}${b}</div>`,bt=(a,k,l,x='')=>`<button data-tw="q" data-a="${a}" data-k="${k}" ${x}>${l}</button>`;let H='';
 const nl=Object.keys(LOST).filter(k=>(o.l[k]||0)<3).slice(0,2),ns=Object.keys(SEND).filter(k=>(o.s[k]||0)<3).slice(0,2);
 H+=day().map((d,i)=>row(`<b>${d.n}</b>想要 ${t.ic(S[ING[d.i].b],22)}${ING[d.i].n} ×${d.c}<br><small>${DAYW[d.n]}　報酬 ${d.c*24+20} 金幣、好感 +2</small>`,d.p?'<p class="d">送到了</p>':d.on?`<p class="d">接了。拿去給${d.n}（有 ${G().inv[d.i]||0}/${d.c}）</p>`:bt('d',i,'我接'))).join('');
 H+=nl.map(k=>row(LOST[k].t,!o.l[k]?bt('l',k,'幫忙找'):`<p class="d">${o.l[k]==1?'找找看……':'撿到了。去問問是誰的'}</p>`)).join('');
 H+=ns.map(k=>row(SEND[k].t,!o.s[k]?bt('s',k,'我去'):`<p class="d">${o.s[k]==1?'去找'+SEND[k].a:'送給'+SEND[k].b}</p>`)).join('');
 H+=row('<b>懸賞　裘德</b><br>五<s>十</s>萬。活的。<br><small>旁邊有人用原子筆，加了一對兔耳朵。</small>','')+row(t.pick(['【找貓】七隻。看到請摸一下。不用通知我。——塞','【慢島咖啡】今天的拉花是兔子。明天也是。','【野花】向日葵到貨。卡片免費代寫。<small>（不要。——客人留）</small>','【玄青堂】本週不宜搬家、不宜吵架，宜吃麵。','【徵人】診所缺人手！會拿針的都可以！有布丁！']),'');
 if(o.my<0)o.my=0;t.card(`<h2>告示板</h2>${H}<p><small>${o.my<1?'角落貼著一張奶黃色的傳單，上面那隻在吐舌頭。旁邊有一張沒有寫完的紙：「碼頭邊，好像有東西一直在撞……」':'角落還有一張奶黃色的傳單：「看到請發給 8 個人」。上面那隻，在吐舌頭。'}</small></p><button data-tw="q" data-a="f">撕下那張奶黃色的傳單</button><button data-tw="x">走了</button>`);t.save()},
take(a,k){const o=q();if(a=='f'){MUS.fx.squish(0,0);t.say('……拿了一張。它還在看我。');return t.card(`<img src="${flyer()}" alt="奶蛋的傳單：看到請發給 8 個人" style="width:min(100%,280px);image-rendering:pixelated;display:block;margin:0 auto 12px"><button data-tw="x">摺好，收進口袋</button>`)}if(a=='l')o.l[k]=1;if(a=='s')o.s[k]=1;if(a=='d')day()[+k].on=1;MUS.fx.tone(700,.06,.07);t.save();t.respawn();this.board()},
// ---- 地上的東西 ----
spots(sc){const o=q(),L=[];for(const k in LOST)if(o.l[k]==1&&LOST[k].at[0]==sc)L.push({x:LOST[k].at[1],y:LOST[k].at[2],n:'撿起來',r:46,pic:LOST[k].it,f:()=>{o.l[k]=2;t.ding();t.save();t.respawn();t.card(`<h2>撿到了</h2>${t.ic(S[LOST[k].it],96)}<p><b>${LOST[k].n}</b></p><p>不知道是誰的。去問問看吧。</p><button data-tw="x">「有人掉東西嗎？」</button>`)}});
 const m=MYS[o.my];if(m&&m.at&&m.at[0]==sc)L.push({x:m.at[1],y:m.at[2],n:m.n,r:50,pic:m.it,my:1,f:()=>this.myst()});return L},
myst(cb){const o=q(),m=MYS[o.my];if(!m)return;o.my++;let e='';if(m.end){const g=G();g.coin+=500;g.tp=(g.tp||0)+5;const it=t.gear.add(t.gear.roll(14,4));e=`<p class="e">金幣 500、領悟點 5，還有「${it.n}」</p>`}t.save();for(const[i,n]of[[0,196],[1,233],[2,293],[3,277]])MUS.fx.tone(n,.6,.07,'sine',i*.32);t.say(m.s);t.respawn();t.card(`<h2>${m.t}</h2>${m.it?t.ic(S[m.it],80):''}<div class="my">${m.b}</div>${e}${MYS[o.my]?`<p><small>${MYS[o.my].h}</small></p>`:''}<button ${cb||'data-tw="x"'}>……</button>`)},
// ---- 跟人說話時多出來的選項 ----
btn(n){const o=q(),L=[];for(const k of lost())L.push(`<button data-tw="ask" data-n="${n}" data-k="${k}">「${LOST[k].n}，是你的嗎？」</button>`);for(const k in SEND){if(o.s[k]==1&&SEND[k].a==n)L.push(`<button data-tw="sa" data-k="${k}">「我來拿要送的東西。」</button>`);if(o.s[k]==2&&SEND[k].b==n)L.push(`<button data-tw="sb" data-k="${k}">把${SEND[k].it}交給${n}</button>`)}day().forEach((d,i)=>{if(d.n==n&&d.on&&!d.p){const h=G().inv[d.i]||0;L.push(`<button data-tw="dg" data-k="${i}" ${h<d.c?'disabled':''}>交出${ING[d.i].n} ×${d.c}${h<d.c?`（只有 ${h}）`:''}</button>`)}});return L.join('')},
click(a,d){const o=q(),f=(n,h,e)=>t.card(`<div class="g">${t.face(WHO.findIndex(w=>w.n==n),.62)}<p><b>${n}</b><br>${h}</p></div>${e?`<p class="e">${e}</p>`:''}<button data-tw="x">${e?'不客氣':'我再問問'}</button>`);
 if(a=='q')return this.take(d.a,d.k);
 if(a=='ask'){const L=LOST[d.k];if(L.w==d.n){o.l[d.k]=3;pay(L.co,d.n,L.af);return f(d.n,L.ok,`${d.n}的好感 +${L.af}，${L.co} 金幣`)}const i=Object.keys(NOTM).indexOf(d.n);return f(d.n,NOTM[d.n]+'<br><small>'+L.cl[i%4]+'</small>')}
 if(a=='sa'){const s=SEND[d.k];o.s[d.k]=2;t.save();return t.card(`<div class="g">${t.face(WHO.findIndex(w=>w.n==s.a),.62)}<p><b>${s.a}</b><br>${s.go}</p></div><p class="e">拿到了：${s.it}</p><button data-tw="x">「送給${s.b}。知道了。」</button>`)}
 if(a=='sb'){const s=SEND[d.k];o.s[d.k]=3;Rn(s.a,2);pay(s.co,s.b,3);return f(s.b,s.ok,`${s.b}的好感 +3，${s.a}的好感 +2，${s.co} 金幣`)}
 if(a=='dg'){const x=day()[+d.k];if((G().inv[x.i]||0)<x.c)return;G().inv[x.i]-=x.c;x.p=1;const c=x.c*24+20;pay(c,x.n,2);return f(x.n,t.thx[x.n],`${x.n}的好感 +2，${c} 金幣`)}}}}
