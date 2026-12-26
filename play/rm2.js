/*! (c) @LazyBee084 | 季諾的廚房 | 請勿轉載或盜用 */
// 賭坊跟銀行裡面：可以走進去的房間
const RZ={csr:[640,620],bkr:[460,480]};
function roomArt(){const reg=(k,w,h,blk,f)=>{const s=spr(w,h,f);TWA[k]=Object.assign([0,0,s.width,s.height],{im:s});if(blk)TWB[k]=blk};
const gd='#ffe2a0',bulbs=(x,x0,y0,w,h,s=9)=>{for(let i=0;i<=w/s;i++)for(const y of[y0,y0+h])O(x,x0+i*s,y,2,2,i%2?P.go:gd);for(let i=1;i<h/s;i++)for(const a of[x0,x0+w])O(x,a,y0+i*s,2,2,i%2?P.go:gd)};
const im=(x,s,a,b,z)=>{const q=z/Math.max(s.width,s.height);x.imageSmoothingEnabled=false;x.drawImage(s,a-s.width*q/2,b-s.height*q/2,s.width*q,s.height*q)};
const I=k=>k=='egg_'||k=='pudf'||k=='star'?S[k]:MS[k];
// 拉霸機
reg('zsl',54,96,[25,16],x=>{B(x,3,14,42,78,P.red2);B(x,3,14,6,78,'#ff8a80');B(x,39,14,6,78,'#8e2440');F(x,'M3 16Q24-6 45 16z',P.go);F(x,'M8 15Q24 0 40 15z',P.n1);im(x,S.egg_,24,10,12);B(x,8,24,32,24,P.n1);for(let i=0;i<3;i++){B(x,9+i*10.5,26,9.5,20,P.cr);im(x,I(['egg_','star','berry'][i]),13.8+i*10.5,36,9)}B(x,6,52,36,8,P.go2);for(let i=0;i<3;i++)O(x,13+i*11,56,2.6,2.6,[P.te,P.wh,P.red2][i]);B(x,10,66,28,16,P.n1);B(x,12,76,24,4,P.go);for(let i=0;i<5;i++)O(x,15+i*4.5,75-i%2*2,2.4,1.8,gd);B(x,1,88,46,6,P.n4);L(x,'M46 52V34',P.st3,3);O(x,47,32,4,4,P.red2)});
// 連連掉
reg('zcs',104,124,[48,18],x=>{B(x,4,10,94,108,P.vi2);B(x,4,10,94,5,P.vi3);B(x,4,10,5,108,'#a57ac0');F(x,'M10 12L20 0H82L92 12z',P.go);txtOn(x,'連連掉',51,8,P.n1,11);B(x,12,20,78,64,P.ink);for(let a=0;a<6;a++)for(let b=0;b<5;b++){B(x,14+a*12.5,22+b*12.2,11.5,11.2,(a+b)%2?'#33213f':'#2a1b38');im(x,I(['egg_','pudf','star','berry','carrot','slime','garlic','onion'][(a*3+b*5)%8]),19.7+a*12.5,27.6+b*12.2,10)}bulbs(x,9,18,84,68);B(x,12,92,78,10,P.go2);for(let i=0;i<6;i++)O(x,20+i*12,97,3,3,[P.red2,P.te,P.go][i%3]);B(x,2,114,98,8,P.n4)});
// 大轉盤
reg('zwh',128,152,[40,14],x=>{F(x,'M50 146L58 90H70L78 146z',P.wd);F(x,'M26 150L38 140H90L102 150z',P.wd2);O(x,64,62,59,59,P.ink);O(x,64,62,56,56,P.red);const c=[P.st3,'#3f8f86',P.red2,'#8a5a9c',P.st3,'#c9803a'];for(let i=0;i<18;i++){const a=i*.349,b=a+.349;x.beginPath();x.moveTo(64,62);x.arc(64,62,48,a,b);x.closePath();x.fillStyle=i==0?gd:c[i%6];x.fill()}for(let i=0;i<20;i++)O(x,64+Math.cos(i*.314)*52,62+Math.sin(i*.314)*52,2,2,i%2?P.go:gd);O(x,64,62,16,16,P.ink);O(x,64,62,14,14,P.n1);im(x,S.egg_,64,62,20);F(x,'M56 0H72L64 16z',P.go)});
// 刮刮樂攤
reg('zsc',100,104,[46,24],x=>{B(x,6,26,4,50,P.wd3);B(x,88,26,4,50,P.wd3);for(let i=0;i<8;i++)F(x,`M${2+i*12} 8h12v18q-6 8-12 0z`,i%2?P.cr:P.te);B(x,2,4,96,6,P.ink);for(let i=0;i<4;i++){B(x,14+i*19,38,15,22,P.ink);B(x,15+i*19,39,13,20,[P.red2,P.go,P.vi,P.te][i]);B(x,17+i*19,46,9,9,P.st3);B(x,17+i*19,41,9,3,P.wh)}B(x,2,64,94,36,P.wd2);B(x,2,64,94,7,P.wd3);B(x,8,76,82,20,P.wd);txtOn(x,'刮刮樂',49,86,P.go,13)});
// 骰子桌、撲克桌
const tb=(k,f)=>reg(k,156,70,[74,34],x=>{F(x,'M4 22Q78-8 150 22V34Q78 8 4 34z',P.wd3);F(x,'M4 24Q78-4 150 24V44Q78 74 4 44z',P.ink);F(x,'M7 26Q78 0 147 26V38Q78 64 7 38z',P.wd);F(x,'M13 27Q78 6 141 27V34Q78 56 13 34z','#267058');L(x,'M22 30Q78 12 132 30',P.go,1.5);B(x,24,50,10,18,P.wd2);B(x,122,50,10,18,P.wd2);f(x)});
tb('zdc',x=>{for(const[a,b]of[[60,30],[76,27],[92,31]]){B(x,a-6,b-6,12,12,P.ink);B(x,a-5,b-5,10,10,P.wh);O(x,a,b,1.8,1.8,P.red2)}F(x,'M108 18h16l3 18h-22z',P.wd2);B(x,107,18,18,4,P.go);for(let i=0;i<4;i++)O(x,36,38-i*3,6,3,i%2?P.red2:P.cr)});
tb('zbj',x=>{for(const[a,r]of[[52,-.2],[66,-.05],[90,.1],[104,.22]]){x.save();x.translate(a,32);x.rotate(r);B(x,-6,-9,13,18,P.ink);B(x,-5,-8,11,16,a==104?P.red:P.wh);if(a!=104)F(x,'M0-3l3 3-3 4-3-4z',a==66?P.ink:P.red2);x.restore()}for(let i=0;i<5;i++)O(x,126,40-i*3,6,3,i%2?P.bl2:P.cr)});
// 賽跑投注台
reg('zrc',136,62,[62,28],x=>{B(x,3,14,128,44,P.wd2);B(x,3,14,128,7,P.wd3);B(x,9,27,116,26,P.wd);txtOn(x,'下注',67,40,P.go,14);B(x,16,2,26,13,P.n1);B(x,18,4,22,9,P.te);for(let i=0;i<5;i++)B(x,54+i*3,8+i%2*2,16,7,i%2?P.cr:P.wh);im(x,S.egg_,108,6,14)});
// 跳傘機
reg('zpl',118,120,[50,20],x=>{B(x,8,24,96,88,P.bl2);B(x,8,24,96,6,P.bl3);B(x,8,24,6,88,P.bl3);B(x,16,36,80,44,P.ink);B(x,18,38,76,40,'#7fb8d8');O(x,34,50,9,5,P.wh);O(x,78,46,8,4,P.wh);F(x,'M34 64Q52 54 74 58 78 62 72 66 52 72 34 64z',P.cr);F(x,'M36 64l-6-10h7l5 7z',P.red2);im(x,S.egg_,62,55,14);F(x,'M4 26Q56-22 108 26z',P.red2);F(x,'M26 26Q56-16 86 26z',P.cr);F(x,'M46 26Q56-12 66 26z',P.red2);B(x,16,88,80,16,P.n1);O(x,34,96,6,6,P.go);O(x,56,96,6,6,P.red2);txtOn(x,'跳傘',79,96,P.cr,11);B(x,4,108,104,8,P.n4)});
// 夾娃娃機
reg('zcl',84,122,[38,18],x=>{B(x,4,6,72,110,P.pk);B(x,4,6,72,12,P.red2);txtOn(x,'夾娃娃',40,12,P.wh,11);B(x,9,22,62,56,P.ink);B(x,11,24,58,52,'#cfe8f2');['rice','berry','slime','garlic','egg','carrot'].forEach((k,i)=>im(x,MS[k]||MS.berry,18+i%5*11,68-(i>3?8:0),14));L(x,'M40 24V38M32 48L36 38H44L48 48',P.st,2);x.globalAlpha=.4;F(x,'M16 74L34 24H42L24 74z',P.wh);x.globalAlpha=1;B(x,9,84,62,12,P.wd3);O(x,22,88,4,4,P.red2);O(x,56,90,5,3,P.go);B(x,28,100,24,12,P.n1);B(x,2,112,76,8,P.n4)});
// 公仔櫃
reg('zcb',132,104,[62,16],x=>{B(x,3,3,124,96,P.wd2);B(x,3,3,124,5,P.wd3);B(x,9,11,112,78,P.n1);for(let r=0;r<2;r++){B(x,9,46+r*39,112,4,P.wd3);for(let i=0;i<5;i++)if((i+r*2)%4!=3)im(x,MS[['rice','slime','berry','egg','onion','carrot','garlic','fish','crab','nut'][i+r*5]]||MS.rice,22+i*22,34+r*39,22);else txtOn(x,'？',22+i*22,34+r*39,P.n4,16)}x.globalAlpha=.16;F(x,'M20 88L56 11H72L36 88z',P.wh);x.globalAlpha=1;B(x,3,94,124,6,P.wd)});
// 吧台椅
reg('zst',26,34,[9,8],x=>{O(x,12,8,10,5,P.red2);O(x,12,6,9,4,'#ff8a80');B(x,10,11,4,16,P.st3);O(x,12,29,8,3,P.st)});
reg('zrp',74,40,[33,5],x=>{for(const a of[6,64]){B(x,a-2,8,4,26,P.go);O(x,a,6,4,4,gd);O(x,a,34,6,3,P.go2)}L(x,'M8 13Q35 32 62 13',P.red2,4)});
// 銀行
reg('kct',232,112,[112,34],x=>{B(x,3,60,224,48,'#cdb795');B(x,3,60,224,7,P.cr);B(x,3,100,224,8,P.wd2);for(let i=0;i<4;i++){B(x,14+i*54,74,40,22,'#b59c78');B(x,18+i*54,78,32,14,'#c9b28c')}B(x,3,4,224,6,P.go2);B(x,3,4,224,2,gd);for(const a of[3,76,149,222])B(x,a,4,5,58,P.go);for(let i=0;i<34;i++)if(i<11||i>21)B(x,10+i*6.4,10,1.6,50,P.go2);B(x,84,10,60,50,'#2a203455');txtOn(x,'尼可萊銀行',114,68,P.wd2,12);B(x,168,50,22,12,P.n1);O(x,30,54,7,5,P.go);O(x,30,50,7,5,gd)});
reg('kvt',132,128,[60,20],x=>{B(x,3,3,124,120,P.st);B(x,3,3,124,5,P.st3);O(x,65,62,52,52,P.ink);O(x,65,62,49,49,P.st3);O(x,65,62,41,41,P.st);for(let i=0;i<12;i++)O(x,65+Math.cos(i*.5236)*45,62+Math.sin(i*.5236)*45,3,3,P.n4);O(x,65,62,17,17,P.ink);O(x,65,62,14,14,P.go);O(x,65,62,6,6,P.go2);for(let i=0;i<4;i++){const a=i*1.571+.785;L(x,`M65 62L${65+Math.cos(a)*30} ${62+Math.sin(a)*30}`,P.go,5);O(x,65+Math.cos(a)*30,62+Math.sin(a)*30,4.5,4.5,gd)}});
const coin=(x,a,b)=>{O(x,a,b,7,4.4,P.ink);O(x,a,b,5.8,3.4,P.go);O(x,a-1,b-1,3,1.4,gd)};
[[8,3],[24,5],[60,8],[120,12]].forEach(([n,h],i)=>reg('kg'+i,108,74,[i?38:16,14],x=>{for(let k=0;k<n;k++){const r=Math.floor(k/n*h),w=(h-r)*4+6;coin(x,52+(hs(k,3)-.5)*w*2,66-r*4.6-hs(k,5)*3)}if(i>1){F(x,'M18 70q-6-20 8-24l-4-6h14l-4 6q14 4 8 24z',P.wd3);txtOn(x,'$',29,60,P.go,12)}if(i>2)im(x,S.egg_,54,10,18)}));
reg('kex',74,108,[33,16],x=>{B(x,3,8,64,96,P.te);B(x,3,8,64,6,'#c8fff2');B(x,3,8,5,96,'#c8fff2');B(x,11,20,48,28,P.ink);B(x,13,22,44,24,P.n1);txtOn(x,'換錢',35,34,P.te,14);B(x,11,54,48,12,P.st3);for(let i=0;i<4;i++)B(x,15+i*11,57,7,6,i%2?P.red2:P.cr);B(x,18,74,34,16,P.n1);O(x,30,84,6,4,P.go);O(x,42,85,6,4,P.te);B(x,1,100,68,6,P.n4)});
reg('kln',122,72,[56,30],x=>{B(x,3,22,114,46,P.wd);B(x,3,22,114,7,P.wd3);for(let i=0;i<2;i++){B(x,10+i*56,36,48,26,P.wd2);O(x,34+i*56,49,3,3,P.go)}B(x,14,10,30,14,P.wh);for(let i=0;i<3;i++)B(x,17,13+i*3,20,1,P.st);B(x,66,2,3,20,P.cr);F(x,'M56 14Q68-6 80 14z',P.gr);O(x,98,17,8,6,P.red);txtOn(x,'借',98,17,P.wh,10)});
{const c=mkc(76,112),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(S.c_gac,0,0,76,112);TWA.gac_=Object.assign([0,0,76,112],{im:c});TWB.gac_=[34,16]}
// 房間
const wall=(w,h,f)=>{const c=mkc(w,h),x=c.getContext('2d');f(x);return c};
const ca=wall(640,620,x=>{B(x,0,0,640,156,'#4a1628');for(let r=0;r<8;r++)for(let i=0;i<33;i++){const a=i*20+(r%2)*10,b=r*20+6;F(x,`M${a} ${b-6}l5 6-5 6-5-6z`,'#5e1f34');B(x,a-1,b-1,2,2,P.go2)}B(x,0,0,640,9,P.n1);B(x,0,9,640,3,P.go);B(x,0,112,640,44,'#33101f');for(let i=0;i<16;i++){B(x,6+i*40,118,28,30,'#451728');B(x,6+i*40,118,28,2,'#6e2a44')}B(x,0,110,640,4,P.go);B(x,0,152,640,6,P.go2);
B(x,0,158,640,462,'#6a1f30');for(let r=0;r<16;r++)for(let i=0;i<22;i++){const a=i*30+(r%2)*15,b=164+r*30;O(x,a,b+8,9,7,'#7a2a3c');O(x,a,b+8,5,4,'#6a1f30');B(x,a+14,b+22,2,2,P.go2)}B(x,276,158,88,462,'#a83246');B(x,280,158,3,462,P.go);B(x,357,158,3,462,P.go);for(let i=0;i<11;i++)F(x,`M320 ${180+i*42}l9 12-9 12-9-12z`,'#c4485a');B(x,0,158,640,10,'#00000044');
// 賽道窗
B(x,452,24,172,82,P.ink);B(x,455,27,166,76,P.go);B(x,459,31,158,68,'#7fb8d8');B(x,459,62,158,37,'#c08552');for(let i=0;i<4;i++)B(x,459,68+i*8,158,1,P.cr);for(let i=0;i<14;i++)O(x,466+i*11.4,58,4,5,[P.red2,P.go,P.bl2,P.vi][i%4]);['berry','rice','garlic','slime'].forEach((k,i)=>im(x,MS[k]||MS.berry,480+i*31,70+i*7,15));txtOn(x,'今日賽跑',538,40,P.n1,13);
// 招牌
B(x,214,18,212,56,P.ink);B(x,217,21,206,50,P.n1);bulbs(x,221,25,198,42,11);txtOn(x,'七　星',320,46,P.red2,28);txtOn(x,'七　星',319,45,gd,28);
// 賠率板
B(x,24,30,86,68,P.wd2);B(x,28,34,78,60,'#22332c');txtOn(x,'賠率',67,44,P.go,13);['大小 2','豹子 34','拉霸 200'].forEach((t,i)=>txtOn(x,t,67,58+i*13,P.cr,11));
for(const a of[150,186,448]){O(x,a,40,12,15,P.ink);O(x,a,40,10,13,P.red2);O(x,a-3,37,4,9,P.or3);B(x,a-6,25,12,3,P.go);B(x,a-6,52,12,3,P.go);B(x,a-1,55,2,9,P.go)}});
const bk=wall(460,480,x=>{B(x,0,0,460,156,'#d9cdb4');for(let i=0;i<24;i++)B(x,i*20,0,1,110,'#c9bb9e');B(x,0,0,460,8,P.bl2);B(x,0,8,460,3,P.go);B(x,0,112,460,44,'#5c7fa8');for(let i=0;i<12;i++){B(x,5+i*39,118,30,30,'#4b6a94');B(x,5+i*39,118,30,2,'#7fa3c4')}B(x,0,110,460,4,P.go);B(x,0,152,460,6,P.wd2);
B(x,0,158,460,322,'#c8cdda');for(let r=0;r<11;r++)for(let i=0;i<16;i++)if((r+i)%2)B(x,i*30,158+r*30,30,30,'#aeb6c9');for(let i=0;i<26;i++)B(x,hs(i,1)*450,164+hs(i,2)*300,9,1,'#dfe4ee');B(x,196,300,68,180,'#4b6a94');B(x,200,300,3,180,P.go);B(x,257,300,3,180,P.go);B(x,0,158,460,9,'#00000033');
B(x,34,24,70,66,P.go2);B(x,38,28,62,58,'#7fa3c4');im(x,S.egg_,69,60,36);txtOn(x,'老闆的貴賓',69,97,P.wd2,10);O(x,410,54,28,28,P.ink);O(x,410,54,25,25,P.cr);L(x,'M410 54V36M410 54L422 60',P.ink,3);O(x,410,54,3,3,P.red2);
B(x,176,16,108,30,P.ink);B(x,178,18,104,26,P.bl2);txtOn(x,'存這裡最安全',230,31,gd,14);B(x,318,30,46,56,P.wd2);B(x,321,33,40,50,P.wh);txtOn(x,'零用錢',341,42,P.red2,10);L(x,'M326 76L334 66 342 70 356 50',P.gr,3)});
return{csr:ca,bkr:bk}}
function txtOn(x,t,a,b,c,s){x.save();x.font=`bold ${s}px "Pix","PingFang TC","Microsoft JhengHei",sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillStyle=c;x.fillText(t,a,b);x.restore()}
Object.assign(TWN,{csr:'七星賭坊',bkr:'克勞澤銀行'});
Object.assign(TWP,{csr:[['zwh',76,262],['zsc',186,236],['zdc',320,292],['zrc',538,216],['zsl',56,396],['zsl',114,396],['zsl',172,396],['zcs',240,396],['zst',56,416],['zst',172,416],['zbj',500,372],['zpl',74,560],['zcl',160,560],['gac_',228,556],['zcb',548,500],['sof',470,586],['pln',614,220],['pln',22,600],['pln',614,604],['zrp',420,250],['mat',320,614]],
bkr:[['kct',250,262],['kvt',74,232],['kex',412,238],['kln',88,400],['sof',382,412],['pln',22,440],['pln',438,452],['zrp',160,316],['zrp',300,316],['chr',88,430],['mat',230,474]]});
const pushW=(n,...e)=>TWS[n]&&TWS[n].push(...e);
pushW('柳七',['csr',320,248,0,['「東家請！骰子熱的，剛從我袖子……從櫃子裡拿的！」','「豹子三十六把才一次。您非要押，奴也攔不住。」']]);
pushW('氷室律',['csr',500,328,0,['「坐。你今天的手，比昨天暖。」','「我不看牌。我看拿牌的人。」']]);
pushW('尼可萊',['bkr',270,206,0,['「歡迎光臨克勞澤銀行！我是行長！也是警衛！」','「金庫密碼是我的生日！……我是不是不該說。」']]);
const RMUST={csr:['柳七','氷室律'],bkr:['尼可萊']};
// 裡面的客人：小傢伙也來玩
const RCR={csr:[['eg1',114,420,['「再一把。再一把我就回家。」它昨天也這樣說。','「剛剛三個都是蛋！……兩個半！」']],['eg2',424,300,['「勇者不賭。……勇者只是看看。」','「我押我自己贏。這不算賭吧？」']],['quack',452,262,['「呱。」牠押了那台冰箱。','「呱呱呱！」冰箱停下來看風景了。']]],bkr:[['mochi',330,356,['「我來存冬天。」','「號碼牌是一號。只有一號。」牠等得很開心。']]]};
// 走進去可以玩的
function roomThings(at,G,C,o){const go=k=>()=>C.leave(()=>C.mini('cs_'+k)),kid=()=>{try{return!!G.chat.me.minor}catch{return false}},{say,sit,pick}=o,M=(x,y,n,k,r=46)=>at(x,y,n,kid()&&!['gac','claw','cab'].includes(k)?['柳七把手擋在前面：「這台還在睡。您玩那邊的扭蛋。」']:go(k),r),b=((G.yd||{}).bnk||{}).s||0;
return{csr:()=>[M(76,274,'轉大轉盤','whl',50),M(186,248,'買刮刮樂','scr',46),M(320,308,'比大小','dice',64),M(538,232,'押賽跑','race',62),M(114,412,'玩拉霸','slot',70),M(240,410,'玩連連掉','casc',44),M(500,388,'廿一點','bj',64),M(74,572,'玩跳傘','para',50),M(160,572,'夾娃娃','claw',40),M(228,568,'扭蛋','gac',36),M(548,512,'看公仔櫃','cab',58),at(67,178,'看賠率',go('info'),40),at(470,600,'坐一下',()=>sit(470,590),44),
...RCR.csr.map(([k,x,y,t])=>at(x,y+6,'搭話',t,24))],
bkr:()=>[at(250,276,'櫃台',go('bank'),96),at(412,250,'換家具幣',go('bx'),42),at(88,416,'借錢',go('bank'),54),at(74,246,'看金庫',()=>say(b<1?'裡面有一隻蜘蛛。牠把這裡當家了。':b<500?`${b} 金幣。疊得很整齊。……他一個一個疊的。`:b<5000?`${b} 金幣。奶蛋想滾進去。`:pick([`${b} 金幣。門有點關不起來。`,'尼可萊說他每天晚上都來跟它們說晚安。'])),58),at(382,428,'坐一下',()=>sit(382,416),40),at(69,178,'看照片',['「老闆的貴賓」。是奶蛋。它一毛都沒存過。'],34),at(342,178,'看表格',['「零用錢」。線一路往下，最後畫了一個笑臉。'],30),
...RCR.bkr.map(([k,x,y,t])=>at(x,y+6,'搭話',t,24))]}}
// 燈一閃一閃、客人晃來晃去
let rmS=0;function roomDraw(X,sc,T,push,shd,U){beeDraw(X,sc,T,push,shd,U);for(const[k,x,y]of RCR[sc]||[])push([y,()=>{const s=wlS(k,T),z=40/Math.max(s.width,s.height),b=Math.abs(Math.sin(T*3+x))*3;shd(x,y,12);X.drawImage(s,Math.round(x-s.width*z/2),Math.round(y-s.height*z-b),s.width*z,s.height*z)}]);
if(sc!='csr')return;push([9e3,()=>{X.save();X.globalCompositeOperation='lighter';for(const[a,b,w,h,c]of[[56,345,30,18,0],[114,345,30,18,1],[172,345,30,18,2],[237,326,74,56,3],[70,498,72,36,4],[156,496,50,44,5]]){X.globalAlpha=.1+.16*Math.abs(Math.sin(T*(3+c)+c*2));X.fillStyle=['#ff6a6a','#ffc94a','#7fe0c8','#c79ad0','#8fc4f0','#ff9ac0'][(c+(T*1.5|0))%6];X.fillRect(a-w/2,b-h/2,w,h)}for(let i=0;i<19;i++)if((i+(T*6|0))%3==0){X.globalAlpha=.7;X.fillStyle='#ffe2a0';X.fillRect(219+i*11,23,4,4);X.fillRect(219+i*11,65,4,4)}X.restore()}]);
// 屁股吐司在拉霸：很小聲，走近才聽得到，隔很久一次
if(T-rmS>9||T<rmS){rmS=T+Math.random()*7;const d=U?Math.hypot(U.x-114,U.y-420):999,v=.007*Math.max(0,1-d/210);if(v>.001)[659,784].forEach((q,i)=>MUS.fx.tone(q,.07,v,'sine',i*.09))}}
