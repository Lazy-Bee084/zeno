/*! (c) @LazyBee084 | 季諾的廚房 | 請勿轉載或盜用 */
// 第三批：新食材、新王的食材、五種新煮法的菜
Object.assign(ING,{
potato:{n:'石頭馬鈴薯',g:'peel',b:'b20',c:'go'},
garlic:{n:'吸血鬼大蒜',g:'smash',s2:'garlic2',b:'b21',c:'cr'},
milk:{n:'雲朵奶',g:'whip',b:'b22',c:'wh'},
q_onion:{n:'水晶洋蔥',g:'mince',s2:'q_half',b:'b23',c:'bl3',bos:'onion'},
q_carrot:{n:'騎士蘿蔔',g:'beat',b:'b24',c:'red2',bos:'carrot'},
q_crab:{n:'將軍鉗肉',g:'crack',s2:'q_crabin',b:'b25',c:'go',bos:'crab'},
q_fish:{n:'月魚大腹',g:'slice',b:'b26',c:'pk',bos:'fish'},
q_egg:{n:'龍蛋',g:'crack',s2:'q_eggin',b:'b27',c:'or',bos:'egg'},
q_meat:{n:'火王霜降肉',g:'slice',b:'b28',c:'pk',bos:'meat'},
q_ink:{n:'靈感墨水',g:'whip',b:'b29',c:'vi',bos:'pencil'}});
Object.assign(ET,{potato:{hp:44,sp:62,r:17,ai:'roll',arm:.8},garlic:{hp:24,sp:62,r:14,ai:'sine'},milk:{hp:30,sp:28,r:16,ai:'ring',n:6}});
REG[0].ms.push('potato');REG[1].ms.push('milk');REG[2].ms.push('garlic');REG[3].ms.push('potato','milk','garlic');
const MN=['快炒','湯品','砂鍋飯煲','烘焙','油炸','蒸籠','煎餅','手捲','特調'],
MT=['翻鍋','撈沫','壓鍋蓋','','瀝油','三層一起好','抹平麵糊','捲緊','搖杯'],
MH=['火候','火候','火候','烘烤','炸的時間','蒸的時間','餅皮顏色','鋪料','比例'];
[['酥炸石頭薯條','potato garlic','salt pepper',4,60],
['夢莓可麗餅','milk egg berry','',6,65],
['星塵小籠包','dough meat leek','',5,80],
['月光海鮮捲','rice fish herb','',7,80],
['雲朵夢莓奶昔','milk berry','',8,60],
['唐揚火蜥蜴','meat garlic egg','soy pepper salt',4,95],
['蔥花煎餅','dough leek egg','',6,75],
['清蒸月光魚','fish leek garlic','',5,95],
['火舌烤肉捲','meat chili dough','',7,95,1],
['星夜珍珠奶茶','milk slime nut','',8,85],
['奶黃流沙包','dough egg milk','',5,105],
['黃金炸蟹塊','crab egg dough','salt spice pepper',4,115],
['月見草氣泡飲','herb slime berry','',8,100],
['水晶洋蔥圈','q_onion egg dough','salt spice',4,170,0,'onion'],
['騎士蛋糕捲','q_carrot milk egg','',7,170,0,'carrot'],
['蟹黃大籠包','q_crab dough leek','',5,200,0,'crab'],
['月魚大腹捲','q_fish rice herb','',7,200,0,'fish'],
['舒芙蕾龍蛋餅','q_egg milk berry','',6,220,0,'egg'],
['火王炸肉排','q_meat egg garlic','soy pepper salt',4,220,0,'meat'],
['特調「交稿日」','q_ink milk nut','',8,260,0,'pencil']
].forEach(([n,i,s,m,pay,hot,bk])=>DISH.push({n,ing:i.split(' '),sea:s?s.split(' '):[],m,pay,hot,...(bk?{bk}:{})}));
// 開放順序：新舊交錯，三道開始就混著來
const BI=(()=>{const a=[...DISH.keys()].filter(i=>DISH[i].bs==null&&!DISH[i].fav&&!DISH[i].bk),o=a.filter(i=>i<21),n=a.filter(i=>i>=21),r=o.splice(0,2);while(o.length||n.length){if(n.length)r.push(n.shift());if(o.length)r.push(o.shift())}return r})();
const BNAME=k=>REG.flatMap(r=>r.bs).find(b=>b.k==k).n;
Object.assign(TALK,{
fry:['油在唱歌。別靠太近。','炸兩面。做人也是，兩面都要顧。','金黃色就撈。別貪心。','炸的東西，涼了就不好吃了。所以我站在這裡等。','我襯衫沾到油了。……這件很貴。'],
steam:['蒸氣很暖。站在這裡剛好。','最下面那層熟得最快。換一換。','別一直掀蓋子。它會不好意思。','白煙裡面看不清楚臉。挺好。','我以前覺得包子是買來的，不是做來的。'],
crepe:['圓不圓不重要。……好吧，重要。','翻面靠手腕。我說第三次了。','麵糊薄一點。做人不要。','第一片都是失敗的。那片我吃。'],
roll:['捲緊一點。鬆掉的東西會散。','手穩一點。你在發抖。','料不要貪多，會爆開。……我知道你想貪多。','像包禮物一樣。我沒包過禮物。'],
drink:['我比較習慣倒酒。不過差不多。','搖。別把杯子甩出去。','慢慢倒。急什麼，又沒人跟你搶。','這杯如果加一點威士忌……算了，上班。']});
Object.assign(TALK.ing,{potato:['馬鈴薯。撞到牆會痛的是牆。','皮削薄一點。那是它的外套。'],garlic:['有獠牙的大蒜。……誰想出來的。','吃了它，今天別找我講話。站遠一點可以。'],milk:['雲擠出來的。別問我怎麼擠。','打到能倒著拿，才算好。'],q_onion:['她變成水晶了。切了還是會哭。'],q_carrot:['騎士的。給他一點敬意，切整齊。'],q_crab:['將軍的鉗子。現在歸我了。'],q_fish:['最肥的那一塊。慢慢切。'],q_egg:['龍的。沒孵。……我確認過了。'],q_meat:['油花很漂亮。別煎過頭，我會生氣。'],q_ink:['她的墨水。難怪她最近寫不出來。']});
// 小怪
MON.potato=x=>{feet(x,32,59,9,P.wd2);const b='M10 40Q8 20 26 14 44 8 54 24 60 44 48 54 32 62 16 54 10 48 10 40z';F(x,b,P.go2);clip(x,b,()=>{F(x,'M8 46Q34 58 58 36V64H8z',P.wd);F(x,'M18 28Q24 18 34 17 24 24 21 34z',P.go)});for(const[a,c]of[[18,44],[46,22],[48,44],[30,52]])O(x,a,c,2.4,1.8,P.wd2);eyes(x,32,34,8);F(x,'M24 46H40L37 50 34 47 31 50 28 47z',P.ink)};
MON.garlic=x=>{F(x,'M8 40Q0 26 4 20 12 26 18 34zM56 40Q64 26 60 20 52 26 46 34z',P.n4);F(x,'M28 16Q30 6 27 1 33 2 36 6 35 12 37 16z',P.gr);feet(x,32,59,7,P.n4);const b='M32 13Q52 26 52 44 48 58 32 58 16 58 12 44 12 26 32 13z';F(x,b,P.cr);clip(x,b,()=>{L(x,'M32 12Q20 36 26 60M32 12Q44 36 38 60',P.cr2,3);F(x,'M44 20Q58 40 44 60H56V20z',P.cr2)});eyes(x,32,38,8);F(x,'M27 47H37L35 53 33 48 31 48 29 53z',P.red)};
MON.milk=x=>{for(const[a,c,r]of[[18,38,14],[46,38,14],[32,28,17],[32,44,15]])O(x,a,c,r,r*.9,P.wh);for(const[a,c]of[[16,46],[32,53],[48,46]])O(x,a,c,9,5,P.bl3);eyes(x,32,34,9,1.05,0);L(x,'M28 43q4 4 8 0',P.ink,2);O(x,18,41,3.4,2,P.pk);O(x,46,41,3.4,2,P.pk);for(let i=0;i<3;i++)F(x,`M${20+i*11} 56q4 5 0 8-4-3 0-8z`,P.cr)};
const recol=(s,m)=>{const c=mkc(s.width,s.height),x=c.getContext('2d');x.drawImage(s,0,0);const im=x.getImageData(0,0,c.width,c.height),d=im.data,M={};for(const k in m)M[rgb(P[k]).join()]=rgb(P[m[k]]);for(let i=0;i<d.length;i+=4){const q=d[i+3]&&M[d[i]+','+d[i+1]+','+d[i+2]];if(q){d[i]=q[0];d[i+1]=q[1];d[i+2]=q[2]}}x.putImageData(im,0,0);return c};
const twk=(s,ps)=>{const x=s.getContext('2d');for(const[a,b,r]of ps){F(x,`M${a} ${b-r}L${a+r*.28} ${b-r*.28} ${a+r} ${b} ${a+r*.28} ${b+r*.28} ${a} ${b+r} ${a-r*.28} ${b+r*.28} ${a-r} ${b} ${a-r*.28} ${b-r*.28}z`,P.wh)}return s};
function art6(){
const pot='M20 70Q14 34 52 22 92 8 142 22 186 36 184 74 170 112 110 116 40 118 20 70z';
S.potato=spr(204,130,x=>{F(x,pot,P.go2);clip(x,pot,()=>{F(x,'M10 84Q100 120 190 72V130H10z',P.wd);F(x,'M44 42Q74 24 108 24 72 36 54 58z',P.go);for(const[a,c,r]of[[60,74,6],[118,46,5],[150,72,7],[96,92,5],[84,48,4],[134,98,5],[36,66,4]]){O(x,a,c,r,r*.6,P.wd2);O(x,a-1,c-1,r*.5,r*.3,P.wd)}})});
S.potato2=spr(204,130,x=>{F(x,pot,P.cr);clip(x,pot,()=>{F(x,'M10 84Q100 120 190 72V130H10z',P.go);F(x,'M44 42Q74 24 108 24 72 36 54 58z',P.wh);L(x,'M60 60q20-10 44-8M110 84q22-2 38-14',P.go,2)})});
S.garlic=spr(128,128,x=>{F(x,'M56 34Q62 14 56 2L70 4Q74 20 74 34z',P.gr2);const b='M64 20Q74 34 98 46 120 66 112 96 96 118 64 118 32 118 16 96 8 66 30 46 54 34 64 20z';F(x,b,P.cr);clip(x,b,()=>{F(x,'M84 30Q128 70 90 124H128V30z',P.cr2);L(x,'M64 18Q38 60 48 120M64 18Q90 60 80 120',P.cr2,4);F(x,'M28 60Q34 48 44 42 34 60 34 80z',P.wh);L(x,'M22 90q4 14 14 22M104 88q-2 14-12 24',P.vi3,3)});for(let i=0;i<5;i++)L(x,`M${50+i*7} 117l${(i-2)*2} 7`,P.cr2,3)});
S.garlic2=spr(120,76,x=>{for(const[a,b,r]of[[30,44,-.5],[62,34,.2],[90,48,.7],[58,58,1.4]]){O(x,a,b,17,11,P.cr,r);O(x,a+2,b+3,11,5,P.cr2,r);O(x,a-4,b-4,5,3,P.wh,r)}});
S.clove=spr(76,86,x=>{const b='M40 4Q70 34 66 64 54 82 34 80 10 76 10 54 14 26 40 4z';F(x,b,P.cr);clip(x,b,()=>{F(x,'M52 14Q74 60 40 84H76V14z',P.cr2);F(x,'M20 50Q24 30 38 18 30 36 28 58z',P.wh)});L(x,'M22 76q12 6 28 2',P.vi3,4)});
S.clove2=spr(110,60,x=>{for(const[a,b,r,s]of[[26,34,.2,17],[54,24,-.4,16],[82,36,.5,17],[50,44,.1,14],[14,48,.3,8],[98,50,-.3,8]]){O(x,a,b,s,s*.55,P.cr,r);O(x,a+2,b+3,s*.6,s*.26,P.cr2,r)}});
S.milk=spr(150,130,x=>{for(const[a,b,r]of[[40,66,30],[108,64,32],[74,44,38],[74,86,34]])O(x,a,b,r,r*.86,P.wh);for(const[a,b,r]of[[38,82,20],[74,100,26],[112,80,20]])O(x,a,b,r,r*.5,P.bl3);O(x,60,64,4,6,P.ink);O(x,88,64,4,6,P.ink);O(x,50,74,6,3,P.pk);O(x,98,74,6,3,P.pk);L(x,'M70 74q4 4 8 0',P.ink,3)});
S.gin=spr(22,18,x=>{F(x,'M3 8Q4 2 11 3 19 3 19 9 19 15 11 15 3 15 3 8z',P.wd3);F(x,'M5 8Q6 4 11 5 17 5 17 9 17 13 11 13 5 13 5 8z','#f5c95c');L(x,'M8 8h6M9 11h4',P.go2,1)});S.gar_=spr(18,16,x=>{F(x,'M3 11Q3 4 9 3 15 4 15 11 12 14 6 14z',P.cr);F(x,'M9 4Q14 6 14 11L10 13z',P.cr2)});S.scl=spr(20,14,x=>{B(x,3,4,7,7,P.wh);B(x,10,4,7,7,P.gr);O(x,16,7.5,2,3.5,P.gr2);B(x,4,5,5,1.5,P.cr)});S.b20=spr(24,20,x=>{F(x,'M4 6L18 3 21 14 7 17z',P.go);F(x,'M4 6L18 3 19 7 5 10z',P.cr)});
S.b21=spr(20,18,x=>{F(x,'M10 3Q17 8 15 14 9 17 4 13 4 7 10 3z',P.cr);F(x,'M10 3Q17 8 15 14H11z',P.cr2)});
S.b22=spr(26,20,x=>{O(x,9,11,6,5,P.wh);O(x,17,11,6,5,P.wh);O(x,13,8,6,5,P.wh);O(x,13,14,7,3,P.bl3)});
const A=(k,s,m,p)=>S[k]=twk(recol(s,m),p);
A('q_onion',S.onion,{vi:'bl',vi2:'bl2',vi3:'bl3',go2:'te'},[[40,58,12],[84,84,9],[78,46,6]]);A('q_half',S.half,{vi:'bl2',vi3:'bl3',cr:'wh'},[[30,40,7],[88,48,6]]);
A('q_carrot',S.carrot,{or:'red2',or2:'red',or3:'go',gr:'go',gr2:'go2'},[[60,34,9],[150,40,8]]);
A('q_crab',S.crab,{st:'go',st2:'go2',st3:'cr',red:'n4'},[[80,60,9],[146,70,7]]);A('q_crabin',S.crabin,{red2:'or',red:'or2',pk:'go'},[[90,70,9],[134,90,7]]);
A('q_fish',S.meat,{red:'pk',red2:'wh',n4:'red2',pk:'wh',or:'bl',cr:'bl3'},[[90,40,9],[160,66,7]]);
A('q_egg',S.egg,{cr:'red2',cr2:'red',go2:'go',wh:'pk'},[[92,46,9]]);A('q_eggin',S.eggin,{go:'or',cr2:'red2'},[[120,80,9]]);
A('q_meat',S.meat,{red:'red2',red2:'pk',pk:'wh',n4:'red',or:'go'},[[70,60,8],[170,40,8]]);
S.q_ink=spr(150,130,x=>{F(x,'M30 60Q28 44 50 42H100Q122 44 120 60V108Q118 120 104 120H46Q32 120 30 108z',P.bl3);F(x,'M36 74H114V106Q112 114 102 114H48Q38 114 36 106z',P.vi2);F(x,'M36 74H114V84H36z',P.vi);B(x,54,28,42,16,P.go);B(x,54,28,42,5,P.cr);F(x,'M44 54H52V100H44z',P.wh);for(const[a,b]of[[64,94],[86,100],[98,90]])O(x,a,b,3,3,P.vi3);F(x,'M92 26Q104 4 134 2 122 18 104 28z',P.cr);L(x,'M90 32L126 8',P.cr2,2)});
A('b23',S.b2,{vi3:'bl3',cr:'wh'},[]);A('b24',S.b0,{or:'red2',or3:'go',or2:'red'},[]);A('b25',S.b3,{red2:'go',cr:'wh'},[]);A('b26',S.b6,{n4:'red2',red2:'pk',cr:'wh'},[]);A('b27',S.b10,{go:'or'},[]);A('b28',S.b6,{n4:'red',red2:'pk',cr:'wh'},[]);
S.b29=spr(20,18,x=>{F(x,'M10 2Q17 10 15 14 10 18 5 14 3 10 10 2z',P.vi2);B(x,7,8,2,4,P.vi3)});
S.whip=spr(40,150,x=>{L(x,'M20 6V64',P.wd2,10);L(x,'M18 8V60',P.wd3,4);B(x,13,62,14,8,P.go);for(const d of[-14,-7,0,7,14])L(x,`M20 70Q${20+d*1.3} 104 ${20+d*.4} 140`,P.st3,3);L(x,'M12 140Q20 146 28 140',P.wh,3)});
S.peeler=spr(56,90,x=>{L(x,'M28 44V84',P.red,12);L(x,'M25 48V80',P.red2,4);L(x,'M28 46L10 28V12M28 46L46 28V12',P.st,5);B(x,8,8,40,8,P.st3);B(x,12,10,32,2,P.wh)});
// 炸物外衣：生、淡金、金黃、焦、炭
S.fr=[['#f0e2c4','#cdb795'],['#e9c58a',P.go],[P.go,P.go2],[P.go2,P.wd2],[P.n2,P.ink]].map(([a,b])=>spr(48,40,x=>{for(const[u,v,r]of[[16,18,10],[30,17,11],[24,25,12],[36,24,8],[11,24,7]])O(x,u,v,r,r*.8,b);for(const[u,v,r]of[[16,16,8],[29,15,9],[23,22,9]])O(x,u,v,r,r*.75,a);for(const[u,v]of[[12,14],[27,10],[34,20],[20,26]])B(x,u,v,3,2,b)}));
S.tier=spr(210,62,x=>{B(x,6,10,198,46,P.wd3);B(x,6,10,198,7,P.go);B(x,6,46,198,10,P.wd);for(let i=0;i<12;i++)B(x,16+i*16,18,3,28,P.wd);B(x,2,24,206,7,P.go2)});
S.tlid=spr(214,50,x=>{F(x,'M6 46Q20 14 107 10 194 14 208 46z',P.wd3);F(x,'M150 12Q198 20 208 46H172Q170 26 150 12z',P.wd);L(x,'M34 44Q50 20 104 14M70 44Q80 24 107 14M144 44Q134 24 107 14M180 44Q164 22 110 14',P.go,3);O(x,107,9,14,6,P.go2)});
S.bun=spr(56,42,x=>{F(x,'M6 30Q6 8 28 6 50 8 50 30 46 38 28 38 10 38 6 30z',P.cr);F(x,'M34 7Q50 12 50 30 46 38 32 38 46 26 34 7z',P.cr2);L(x,'M28 8Q20 14 16 22M28 8V22M28 8Q36 14 40 22',P.cr2,2.4);O(x,28,9,4,2.6,P.go)});
S.mat=spr(230,190,x=>{B(x,4,4,222,182,P.wd3);for(let i=0;i<15;i++){B(x,4,6+i*12,222,2,P.wd);B(x,4,8+i*12,222,2,P.go)}for(const a of[50,115,180])B(x,a,4,3,182,P.wd2)});
S.fr0=S.fr[2]}
