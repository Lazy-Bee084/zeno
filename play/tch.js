/*! (c) @LazyBee084 | 季諾的廚房 | 請勿轉載或盜用 */
// 街上的東西都摸得到：燈、樹、草叢、竹子、花、木桶、箱子、貨櫃、桌子、海
const TCN={lmp:['',30,8],tr1:['搖樹',27,8],tr2:['搖樹',27,8],tr3:['搖樹',26,8],tr4:['搖樹',27,8],pin:['搖樹',26,8],bsh:['翻草叢',32,8],bam:['敲竹子',34,8],fb1:['聞花',36,8],fb2:['聞花',36,8],fb3:['聞花',36,8],brl:['敲木桶',28,8],crt:['敲箱子',34,8],cn1:['敲貨櫃',78,8],cn2:['敲貨櫃',78,8],cn3:['敲貨櫃',78,8],tbl:['坐一下',34,8],bol:['踩上去',22,6],sca:['',0,0],pln:['摸葉子',26,8],chr:['坐一下',22,6],zst:['坐一下',22,6],spk:['拍音響',30,8],wfn:['靠一下',30,8],ifn:['摸欄杆',26,8],sgn:['轉路牌',22,8],sgu:['轉路牌',22,8],sgw:['轉路牌',22,8],sgf:['轉路牌',22,8]};
function makeTouch(h){const{R,rnd,pick,say,save}=h,{X}=h,{fx}=MUS;let B_=[],stn=null,T=0;
const S_=()=>h.S_(),G=()=>h.G(),key=s=>s.x+','+s.y;
const lo=()=>{const q=S_(),d=h.dark()?1:0;if(!q.lo||q.lk!==d){q.lo={};q.lk=d}return q.lo},lit=s=>{const v=lo()[key(s)];return v==null?h.dark()>0:!!v};
const top=s=>s.y-s.m[3]*.68,sh=(s,a=1)=>{s.wg=a;s.wt=0};
function drop(s,ks,p=.3){if(!h.once('t'+key(s)))return 0;if(Math.random()>p)return 0;const g=G();if(Math.random()<.4){const n=3+(Math.random()*8|0);g.coin+=n;h.float('+'+n+' 金幣',s.x,s.y-54);fx.coin()}else{const k=pick(ks.filter(k=>ING[k]));if(!k)return 0;g.inv[k]=(g.inv[k]||0)+1;h.float('撿到'+ING[k].n,s.x,s.y-54,P.gr);fx.tone(1180,.08,.06,'sine')}save();return 1}
const bird=(x,y,n=1)=>{for(let i=0;i<n;i++)B_.push({x:x+rnd(-12,12),y:y+rnd(-8,8),vx:rnd(60,120)*(Math.random()<.5?-1:1),vy:rnd(-90,-50),t:0,c:pick([P.bl2,P.ink,P.or,P.cr])});for(let i=0;i<4;i++)fx.tone(1900+Math.random()*900,.05,.05,'sine',i*.07)};
const LV={tr1:[P.gr,P.gr2],tr2:[P.pk,P.cr],tr3:[P.gr,P.gr2],tr4:[P.or,P.go],pin:[P.gr2,'#2b5a44']};
const A={
lmp(s){const on=!lit(s);lo()[key(s)]=on?1:0;save();fx.tone(on?880:440,.05,.08,'square');fx.tok();if(on)h.puff(s.x,s.y-78,6,[P.go,P.wh]);const all=h.st().filter(q=>q.n=='lmp'),n=all.filter(lit).length;if(!n&&h.dark()>1)return say('全關了。……星星多了好幾倍。原來一直都在。');if(n==all.length&&!on==0&&all.length>3&&!h.dark())return say('白天把燈全部打開。……電費是誰在付。');say(on?pick(['亮了。','有飛蛾來了。來得真快。','這盞比較黃。我喜歡這盞。']):pick(['暗了。眼睛休息一下。','關掉也好。省電。','……有人在暗的地方打哈欠。是我。']))},
tr(s){sh(s,1.2);fx.noise(.35,2600,.28);h.leaf(s.x,top(s),16,LV[s.n]);if(Math.random()<.35){bird(s.x,top(s),1+(Math.random()*3|0));return say(pick(['對不起。吵到牠們了。','牠們罵人的聲音，聽起來像在唱歌。']))}if(drop(s,s.n=='tr2'?['berry','herb']:s.n=='tr4'?['nut','berry']:['nut','herb','berry'],.5))return say(pick(['樹給的。說謝謝。','掉到頭上了。……不痛。']));if(s.n=='tr2')return say(pick(['花瓣掉進領子裡了。','整個人都是粉紅色的。……不要笑。']));if(s.n=='tr4')return say('葉子踩起來會響。再搖一次。');say(pick(['只有葉子。','樹：「……」','牠抖了一下。好像也嚇到了。']))},
pin(s){sh(s,.8);fx.noise(.3,1800,.25);h.leaf(s.x,top(s),10,LV.pin);if(Math.random()<.25){bird(s.x,top(s)-20,1);return say('一隻烏鴉。牠記住我的臉了。')}say(drop(s,['nut','shroom'],.5)?'掉了一顆。差點打到鞋子。':pick(['針葉。刺刺的。','裡面比外面冷。','樹後面好像有人。……沒有。']))},
bsh(s){sh(s,1.3);fx.noise(.25,3200,.28);h.leaf(s.x,s.y-26,10,LV.tr1);if(Math.random()<.3){s.ey=2.2;fx.squish(.06,2);return say(pick(['有眼睛。……兩隻眼睛看著我。','裡面有人。算了，讓他躲。']))}say(drop(s,['berry','herb','shroom'],.6)?'有東西。放進圍裙口袋。':pick(['空的。手被刮到了。','一隻拖鞋。左腳的。','有人在這裡午睡過。還是溫的。']))},
bam(s){sh(s,.6);const n=[392,440,523,587,659,784][Math.abs(s.x*7+s.y)%6];fx.tone(n,.35,.16,'triangle');fx.tone(n*2,.12,.05,'sine');fx.tok();s.bn=(s.bn||0)+1;say(s.bn>5?'林玄青從窗戶探頭：「誰在敲我的竹子？……敲得還行。」':pick(['每一根的聲音都不一樣。','空心的。……跟我早上一樣。','再敲一根，就是一首歌了。']))},
fb(s){sh(s,.7);h.leaf(s.x,s.y-22,8,[P.wh,P.pk,P.go]);fx.tone(784,.12,.05,'sine');fx.tone(988,.14,.05,'sine',.09);if(Math.random()<.3){B_.push({x:s.x,y:s.y-24,bee:1,t:0,x0:s.x,y0:s.y-28});return say('有蜜蜂。……你先。你在工作。')}say(pick(['……哈啾。','香的。巴拉萊卡一定來澆過。','有一朵歪歪的。它好像在看我。']))},
brl(s){sh(s,.9);fx.tone(120,.22,.2,'triangle');fx.noise(.08,300,.3);s.kb=(s.kb||0)+1;if(s.kb%4==0){setTimeout(()=>{fx.tone(140,.16,.2,'triangle');sh(s,1.4)},420);return say('……裡面敲回來了。')}say(drop(s,['rice','potato','onion'],.4)?'蓋子彈開了。裡面是吃的。':pick(['咚。滿的。','「請勿敲打」。我看到得太晚。']))},
crt(s){sh(s,.8);fx.tone(160,.1,.14,'square');fx.noise(.1,500,.3);say(drop(s,['nut','potato','garlic'],.4)?'縫裡掉出來的。算我的。':pick(['釘得很死。','裡面有東西滾了一圈。','聽起來像盤子。……先走。']))},
cn(s){sh(s,.5);fx.tone(98,.7,.2,'sawtooth');fx.tone(147,.6,.08,'sine');fx.noise(.12,700,.3);s.kb=(s.kb||0)+1;if(s.kb%3==0){setTimeout(()=>{for(let i=0;i<3;i++)fx.tone(98,.12,.18,'sawtooth',i*.16);sh(s,.8)},500);return say('有人敲回來。三下。……我們走。')}say(pick(['鐵的。手很麻。','上面寫「布丁」。這麼大一箱。']))},
tbl(s){h.sit(s.x-26,s.y+2,'r')},chr(s){h.sit(s.x,s.y-6)},zst(s){h.sit(s.x,s.y-4,'up')},
bol(s){fx.tok();h.hop();say(pick(['高了三十公分。看得到對岸。','這個角度，好像電影。……風太大了。']))},
pln(s){sh(s,.8);fx.noise(.12,3000,.15);say(pick(['假的。……不對，是真的。','葉子上有灰塵。擦掉。','長新芽了。很小一個。']))},
spk(s){sh(s,1.4);for(let i=0;i<4;i++)fx.tone(70,.14,.26,'sine',i*.2);say('低音打在肚子上。')},
wfn(s){sh(s,.5);fx.noise(.1,600,.2);say(pick(['嘎吱。它說它撐得住。','從這裡看菜園剛剛好。']))},
ifn(s){sh(s,.4);for(let i=0;i<5;i++)fx.tone(1200+i*60,.08,.05,'triangle',i*.06);say(pick(['手指劃過去，叮叮叮叮。','冰的。']))},
sg(s){sh(s,1.6);fx.noise(.2,900,.25);say(pick(['轉了一圈，又指回原本的地方。','不要亂轉。……我只轉一下。']))}};
const kd=n=>/^tr/.test(n)?'tr':/^fb/.test(n)?'fb':/^cn\d/.test(n)?'cn':/^sg/.test(n)?'sg':n;
function skip(x){const n=2+(Math.random()*6|0);stn={x,y:1236,n,i:0,t:0,x1:x,y1:1236};fx.noise(.1,1500,.2)}
return{lit,
items(obj){const L_=[];for(const s of h.st()){const q=TCN[s.n];if(!q||!q[1]||s.y>1262)continue;const y=s.y+q[2];if(obj.some(o=>o.n&&Math.hypot(o.x-s.x,o.y-y)<26))continue;L_.push({x:s.x,y,r:q[1],pr:60,get n(){return s.n=='lmp'?lit(s)?'關燈':'開燈':q[0]},f:()=>(A[kd(s.n)])(s),tch:s})}if(h.sc()=='town')for(const x of[-430,-120,160,340])L_.push({x,y:1226,r:44,pr:60,n:'丟石頭',f:()=>skip(x)});return L_},
// 走過去會碰到
walk(U,dt){for(const s of h.st()){if(s.wg>0){s.wt=(s.wt||0)+dt;s.wg-=dt*1.3}if(s.ey>0)s.ey-=dt;if(U.m<.1||!/^(bsh|fb|bam)/.test(s.n))continue;const d=Math.abs(U.x-s.x)<s.m[2]*.5&&Math.abs(U.y-s.y-4)<16;if(d&&!s.nr_){s.nr_=1;if(!(s.wg>.2))s.wg=.45,s.wt=0;fx.noise(.09,3000,.07)}else if(!d)s.nr_=0}},
sway:s=>s.wg>0?Math.sin((s.wt||0)*26)*Math.min(1,s.wg)*.085:0,
over(s){if(s.n=='lmp'&&!lit(s)){X.globalAlpha=.72;R(s.x-9,s.y-90,18,25,'#2a2440');X.globalAlpha=1}if(s.ey>0){const b=s.ey%.9<.1?1:4;for(const a of[-7,3]){R(s.x+a,s.y-24,5,b,P.go);if(b>1)R(s.x+a+2,s.y-23,2,3,P.ink)}}},
glow(s,g,cy){if(lit(s)){const r=96*(1+Math.sin(T*2+s.x)*.02);X.drawImage(g,s.x-r|0,s.y-80-r|0,r*2|0,r*2|0)}},
draw(dt){T+=dt;B_=B_.filter(b=>(b.t+=dt)<(b.bee?5:3));for(const b of B_){if(b.bee){const x=b.x0+Math.sin(b.t*3)*26+(b.t>4?(b.t-4)*120:0),y=b.y0+Math.sin(b.t*5)*9-(b.t>4?(b.t-4)*90:0);R(x-3,y-2,7,5,P.go);R(x-1,y-2,2,5,P.ink);R(x+2,y-2,1,5,P.ink);R(x-1,y-5-(T*30%2|0),4,3,P.wh)}else{b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy-=30*dt;const w=Math.sin(b.t*26)*5,f=Math.sign(b.vx);R(b.x-3|0,b.y-2|0,7,4,b.c);R(b.x+f*4|0,b.y-3|0,3,3,b.c);R(b.x+f*7|0,b.y-2|0,2,1,P.go);line_(b.x,b.y,w,b.c)}}
if(stn&&stn.done){if((stn.done-=dt)<=0)stn=null}else if(stn){const s=stn;s.t+=dt*2.6;const H=Math.max(10,34-s.i*5),dy=s.i==0?46:17;const u=Math.min(1,s.t),x=s.x1,y=s.y1+dy*u-Math.sin(u*3.14)*H;R(x-3|0,y-2|0,6,4,P.st3);if(s.t>=1){s.t=0;s.i++;s.y1+=dy;h.puff(x,s.y1,s.i>s.n?14:6,[P.bl3,P.wh]);fx.tone(s.i>s.n?180:620+s.i*70,.08,.09,'sine');(s.rg=s.rg||[]).push([x,s.y1,0]);if(s.i>s.n){const n=s.n,q=S_();const nb=n>(q.sk||0);if(nb){q.sk=n;save()}h.float(n+' 跳！',x,1220,n>5?P.go:P.cr);say(nb&&n>2?`${n} 跳。新紀錄。`:n>5?pick(['……有人看到嗎。','小時候練的。']):pick(['咚。沉了。','石頭不夠扁。是石頭的問題。']));stn={rg:s.rg,done:1.2}}}}}};
function line_(x,y,w,c){R(x-1|0,Math.min(y,y-w)|0,4,Math.abs(w)+1|0,c)}}
