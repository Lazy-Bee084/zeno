/*! (c) @LazyBee084 | 季諾的廚房 | 請勿轉載或盜用 */
// 像素小圖：畫好形狀後吸到固定色盤，再自動描黑邊
const P={ink:'#0f111a',n0:'#140f1a',n1:'#1f1526',n2:'#2f1b33',n3:'#4a2140',n4:'#6e2a44',red:'#a83246',red2:'#d4505a',cr:'#f0e2c4',cr2:'#cdb795',go:'#d9a85c',go2:'#a8713a',or:'#e07b39',or2:'#b8532c',or3:'#f5a45c',gr:'#5f8f5b',gr2:'#39604a',bl:'#7fa3c4',bl2:'#4b6a94',bl3:'#cfe3ee',wd:'#9a5f3e',wd2:'#6f3f30',wd3:'#c08552',st:'#6d7084',st2:'#3f4154',st3:'#a9adc0',wh:'#ffffff',vi:'#8a5a9c',vi2:'#5d3a74',vi3:'#c79ad0',pk:'#f3b6b0',te:'#6fd6c2'};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mkc=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
function spr(w,h,fn,ol=2,keys){const c=mkc(w,h),x=c.getContext('2d',{willReadFrequently:true});x.lineCap=x.lineJoin='round';fn(x);
 const im=x.getImageData(0,0,w,h),d=im.data,pal=(keys||Object.keys(P)).map(k=>rgb(P[k])),a=new Uint8Array(w*h),memo={};
 for(let i=0;i<w*h;i++){const o=i*4;if(d[o+3]<128){d[o+3]=0;continue}a[i]=1;const k=(d[o]>>2)<<12|(d[o+1]>>2)<<6|d[o+2]>>2;let b=memo[k];if(!b){let m=1e9;for(const q of pal){const e=(q[0]-d[o])**2+(q[1]-d[o+1])**2+(q[2]-d[o+2])**2;if(e<m){m=e;b=q}}memo[k]=b}d[o]=b[0];d[o+1]=b[1];d[o+2]=b[2];d[o+3]=255}
 const K=rgb(P.ink);if(ol)for(let y=0;y<h;y++)for(let i=0;i<w;i++){if(a[y*w+i])continue;let hit=0;for(let v=-ol;v<=ol&&!hit;v++)for(let u=-ol;u<=ol;u++)if(u*u+v*v<=ol*ol+.5){const X=i+u,Y=y+v;if(X>=0&&Y>=0&&X<w&&Y<h&&a[Y*w+X]){hit=1;break}}if(hit){const o=(y*w+i)*4;d[o]=K[0];d[o+1]=K[1];d[o+2]=K[2];d[o+3]=255}}
 x.putImageData(im,0,0);return c}
const F=(x,p,c)=>{x.fillStyle=c;x.fill(new Path2D(p))},L=(x,p,c,w=2)=>{x.strokeStyle=c;x.lineWidth=w;x.stroke(new Path2D(p))},O=(x,a,b,r,s,c,t=0)=>{x.fillStyle=c;x.beginPath();x.ellipse(a,b,r,s,t,0,7);x.fill()},B=(x,a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};
const clip=(x,p,f)=>{x.save();x.clip(new Path2D(p));f();x.restore()};
const S={};
function art(){
S.carrot=spr(250,80,x=>{F(x,'M196 34Q214 6 240 8 224 22 212 36 236 26 246 36 226 40 212 44 232 50 236 66 212 62 198 48z',P.gr);F(x,'M200 40Q220 34 246 36 226 42 212 44 232 50 236 66 214 56 200 46z',P.gr2);const b='M4 42Q60 14 170 16 206 18 206 42 206 66 170 68 60 70 4 42z';F(x,b,P.or);clip(x,b,()=>{F(x,'M0 48Q80 62 206 48V80H0z',P.or2);F(x,'M40 34Q110 20 180 24 110 26 60 36z',P.or3);L(x,'M70 24q-5 8 0 14M104 60q6-6 3-13M138 19q-5 7-1 13M168 64q5-7 1-14M44 48q4-5 1-9',P.or2,3)})});
S.fish=spr(262,104,x=>{F(x,'M214 52Q236 20 256 12 246 50 256 92 236 84 214 52z',P.bl2);F(x,'M224 50Q240 30 250 24 242 50 250 80 238 70 224 50z',P.vi);F(x,'M96 18Q130-4 168 10L160 26 100 26zM110 84Q130 104 154 98L150 80z',P.vi);const b='M8 54Q30 14 110 14 180 16 224 52 180 90 110 92 34 92 8 54z';F(x,b,P.bl);clip(x,b,()=>{F(x,'M0 60Q90 84 230 54V110H0z',P.bl3);F(x,'M0 0H230V34Q110 8 0 44z',P.bl2);for(let i=0;i<5;i++)for(let j=0;j<3;j++){const a=92+i*24+(j%2)*12,q=36+j*15;L(x,`M${a} ${q-6}q-8 6 0 12`,P.go,3)}L(x,'M66 24Q82 52 64 82',P.bl2,4)});O(x,38,46,9,9,P.cr);O(x,36,46,5,6,P.ink);B(x,33,42,3,3,P.wh);L(x,'M10 60q12 6 20 0',P.bl2,3)});
S.fishin=spr(24,92,x=>{F(x,'M4 6Q18 40 6 88H18Q26 40 16 6z',P.pk);L(x,'M12 14v64',P.cr,3)},0);
S.onion=spr(128,128,x=>{F(x,'M58 26Q60 8 52 2 64 6 66 14 70 4 80 4 70 14 72 28z',P.go2);const b='M64 22Q108 30 114 72 112 114 64 120 16 114 14 72 20 30 64 22z';F(x,b,P.vi);clip(x,b,()=>{F(x,'M74 10Q130 40 112 124H60Q104 100 74 10z',P.vi2);F(x,'M50 30Q26 50 30 84 36 52 56 32z',P.vi3);L(x,'M62 24Q46 70 62 120M70 24Q92 70 72 120',P.vi2,3)});L(x,'M56 118l-4 6M64 119v7M72 118l4 6',P.cr2,3)});
S.half=spr(120,76,x=>{const b='M6 70A54 60 0 0 1 114 70z';F(x,b,P.vi);for(const[r,c]of[[48,P.cr],[38,P.vi3],[31,P.cr],[22,P.vi3],[15,P.cr]])F(x,`M${60-r} 70A${r} ${r*1.1} 0 0 1 ${60+r} 70z`,c)});
const claw=(x,f)=>{x.save();if(f){x.translate(220,0);x.scale(-1,1)}L(x,'M56 96Q30 104 28 80',P.red,12);F(x,'M30 82Q4 74 6 44 12 26 30 24 22 36 28 46 34 34 46 34 52 58 40 80z',P.red);F(x,'M30 82Q14 74 12 50 20 70 40 78z',P.n4);L(x,'M54 112L34 130M66 120L54 142',P.red,7);x.restore()};
const shell='M40 92Q36 42 78 30L84 18 94 28 110 26 126 28 136 18 142 30Q184 42 180 92 168 128 110 130 52 128 40 92z';
S.crab=spr(220,150,x=>{claw(x);claw(x,1);F(x,shell,P.st);clip(x,shell,()=>{F(x,'M20 100Q110 134 200 96V150H20z',P.st2);F(x,'M56 74Q64 46 96 40 72 54 66 82z',P.st3);for(const[a,b]of[[70,96],[96,108],[124,108],[150,96],[110,52]]){O(x,a,b,5,5,P.st2);O(x,a-1,b-1,3,3,P.st3)}L(x,'M110 32V66M66 88Q110 70 154 88',P.st2,3)});O(x,92,80,8,9,P.cr);O(x,128,80,8,9,P.cr);O(x,93,82,4,5,P.ink);O(x,127,82,4,5,P.ink);L(x,'M102 98q8 5 16 0',P.ink,3)});
S.crabin=spr(220,150,x=>{claw(x);claw(x,1);const b='M50 94Q48 56 86 46 110 40 134 46 172 56 170 94 158 122 110 124 62 122 50 94z';F(x,b,P.red2);clip(x,b,()=>{F(x,'M40 100Q110 130 180 98V140H40z',P.red);O(x,110,82,40,26,P.cr);O(x,110,84,26,16,P.or3);L(x,'M110 58V110M76 74L144 96M144 74L76 96',P.pk,3)})});
S.chip=spr(34,30,x=>{F(x,'M4 14L16 3 30 10 27 24 10 27z',P.st);F(x,'M8 15L16 6 24 10z',P.st3)});
S.knife=spr(44,190,x=>{F(x,'M12 120V34Q12 8 34 4V120z',P.st3);F(x,'M12 120V34Q12 14 24 8 18 20 18 40V120z',P.wh);B(x,30,20,4,100,P.st);B(x,12,118,22,8,P.go);F(x,'M14 126H32L34 180Q24 190 13 180z',P.wd2);B(x,16,128,5,50,P.wd);O(x,24,142,2,2,P.go);O(x,24,164,2,2,P.go)});
// 炒鍋裡的小塊
S.b0=spr(26,26,x=>{O(x,13,13,9,9,P.or);O(x,12,11,5,5,P.or3);O(x,13,13,2,2,P.or2)});
S.b1=spr(32,26,x=>{F(x,'M5 16Q8 5 26 6 28 16 24 20 12 23 5 16z',P.bl3);F(x,'M7 13Q12 6 26 6 26 10 12 13z',P.pk);L(x,'M10 18q8 1 14-3',P.bl,2)});
S.b2=spr(18,16,x=>{F(x,'M4 11Q8 4 14 6 13 11 8 12z',P.vi3);B(x,7,8,3,2,P.cr)},1);
S.b3=spr(28,24,x=>{F(x,'M5 12Q10 3 23 7 24 18 14 20 6 19 5 12z',P.red2);F(x,'M9 13Q12 7 20 9 20 15 14 16z',P.cr)});
const bot=(c,d,cap,fn)=>spr(40,62,x=>{F(x,'M8 28Q9 20 15 17H25Q31 20 32 28V56H8z',c);F(x,'M25 18Q31 20 32 28V56H26z',d);B(x,13,8,14,10,cap);fn&&fn(x)});
S.salt=bot(P.bl3,P.bl,P.st,x=>{B(x,12,34,16,13,P.cr);B(x,15,39,10,3,P.bl2);O(x,17,5,1.5,1.5,P.st2);O(x,23,5,1.5,1.5,P.st2)});
S.soy=bot(P.n4,P.n3,P.red,x=>{B(x,12,34,16,13,P.cr);B(x,15,37,10,3,P.red);B(x,18,42,4,3,P.red)});
S.moon=bot(P.vi2,P.n2,P.go,x=>{O(x,20,41,8,8,P.go);O(x,24,38,7,7,P.vi2);B(x,12,29,2,2,P.cr)});
S.flame=[0,1,2].map(i=>spr(30,40,x=>{F(x,['M15 2Q26 14 25 26 23 37 15 38 5 37 5 26 6 20 10 18 11 10 15 2z','M18 3Q24 16 26 27 23 37 15 38 5 37 4 27 5 18 11 13 14 9 18 3z','M12 3Q18 12 23 17 27 27 23 34 19 38 14 38 5 36 5 26 7 14 12 3z'][i],P.red);F(x,'M15 12Q22 22 20 30 18 36 15 36 9 35 9 28 11 20 15 12z',P.or);F(x,'M15 22Q19 28 18 32 15 36 12 33 12 28 15 22z',P.cr)},0));
S.star=spr(34,34,x=>F(x,'M17 3l4 10 11 1-8 7 3 10-10-6-10 6 3-10-8-7 11-1z',P.go));
S.star0=spr(34,34,x=>F(x,'M17 3l4 10 11 1-8 7 3 10-10-6-10 6 3-10-8-7 11-1z',P.n3));
S.plate=spr(230,130,x=>{O(x,115,82,108,42,P.st3);O(x,115,78,108,42,P.cr);O(x,115,79,84,30,P.cr2);O(x,115,77,80,28,P.wh)});
// 站牌圖示
const ic=(f)=>spr(44,44,x=>{F(x,'M4 4H40V34L22 42 4 34z',P.n4);F(x,'M7 7H37V11H7z',P.red);f(x)});
S.i0=ic(x=>{F(x,'M9 21Q16 14 27 19L34 14V30L27 25Q16 30 9 21z',P.bl3);B(x,13,20,2,2,P.ink)});
S.i1=ic(x=>{F(x,'M9 24Q9 16 14 14H28V24z',P.bl3);B(x,27,16,9,5,P.wd3)});
S.i2=ic(x=>{F(x,'M8 19H29Q28 30 18 30 9 30 8 19z',P.st3);B(x,28,19,9,3,P.wd3)});
S.i3=ic(x=>{F(x,'M10 28Q10 15 22 15 34 15 34 28z',P.go);B(x,8,28,28,3,P.cr);B(x,20,12,4,4,P.go)});
S.arrow=spr(30,26,x=>F(x,'M4 4H26L15 22z',P.go));
}
// 廚房背景
const hs=(a,b)=>{let n=Math.imul(a*374761393+b*668265263^0x5bf03635,1274126177);n^=n>>>13;return((n>>>0)%1000)/1000};
const BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],dith=(v,x,y)=>v*16>BY[(y&3)*4+(x&3)];
const RW=1100,ST=[86,240,396,556];
function kitchen(H,GY){const c=mkc(RW,H),x=c.getContext('2d');const R=(a,b,w,h,q)=>B(x,a|0,b|0,w|0,h|0,q);
 const box=(a,b,w,h,q,l,d)=>{R(a-2,b-2,w+4,h+4,P.ink);R(a,b,w,h,q);R(a,b,w,2,l);R(a,b+h-3,w,3,d);R(a+w-2,b,2,h,d)};
 // 磚牆
 R(0,0,RW,GY,P.n2);for(let y=0,j=0;y<GY;y+=14,j++)for(let a=-(j%2)*15;a<RW;a+=30){const v=hs(a+99,j);R(a+1,y+1,28,12,v>.8?'#7d3a50':v<.15?'#4f2643':'#5c2d49');R(a+1,y+12,29,2,P.n2);R(a+28,y,2,14,P.n2);if(v>.5)R(a+3,y+2,8+v*10,1,'#7d3a50')}
 dcWall(x,GY);
 for(let y=0;y<60;y++)for(let a=0;a<RW;a++)if(dith((60-y)/60,a,y))R(a,y,1,1,P.n0);
 const lamp=(cx,cy,r,q)=>{for(let y=-r;y<=r;y++)for(let a=-r;a<=r;a++){const d=Math.hypot(a,y)/r;if(d<1&&cy+y<GY-4&&dith((1-d)*.42,cx+a,cy+y))R(cx+a,cy+y,1,1,q)}};
 lamp(ST[2],GY-20,130,P.red);lamp(318,GY-150,90,'#9a4a58');lamp(ST[3],GY-90,100,'#9a4a58');
 // 大圓窗與紅月
 const win=(cx,cy,r)=>{for(let y=-r-7;y<=r+7;y++)for(let a=-r-7;a<=r+7;a++){const d=Math.hypot(a,y);if(d<=r+7)R(cx+a,cy+y,1,1,d>r+5?P.ink:d>r+1?(a+y<0?P.wd3:P.wd):d>r-1?P.ink:P.n0)}
  for(let y=-r+2;y<r-1;y++)for(let a=-r+2;a<r-1;a++){if(Math.hypot(a,y)>=r-1)continue;const m=Math.hypot(a+6,y+8)/(r*.56);let q=dith((y+r)/(2*r)*.7,a+99,y+99)?P.n3:P.n1;if(m<1){const v=.6-(a+6)/r*.7-(y+8)/r*.7;q=v>.9?P.cr:v>.45?(dith((v-.45)/.45,a+99,y+99)?P.cr:'#e0a08a'):dith((v+.1)/.55,a+99,y+99)?'#e0a08a':P.red}const t=r*.42+Math.abs(((a+200)%16)-8)*1.8+hs((a+200)>>4,3)*8;if(y>t)q=P.n0;R(cx+a,cy+y,1,1,q)}
  R(cx-2,cy-r,4,r*2,P.ink);R(cx-r,cy-2,r*2,4,P.ink);R(cx-1,cy-r,2,r*2,P.wd);R(cx-r,cy-1,r*2,2,P.wd)};
 win(318,GY-160,54);
 // 橫樑
 box(-4,16,RW+8,12,P.wd2,P.wd,P.n1);for(const a of[8,158,470,622])box(a,28,11,GY-28,P.wd2,P.wd,P.n1);
 // 櫃台底
 const T=GY-60;const drawer=(a,w)=>{for(let k=a;k<a+w-10;k+=46){const v=Math.min(44,a+w-k-4);box(k+2,T+18,v-2,38,P.wd2,P.wd,P.n1);box(k+9,T+25,v-16,24,P.n4,P.wd2,P.n2);R(k+v/2-2,T+35,6,3,P.go)}};
 const counter=(a,w)=>{R(a-2,T-2,w+4,64,P.ink);R(a,T+12,w,48,P.n2);drawer(a,w);R(a,T,w,12,P.wd);R(a,T,w,3,P.wd3);R(a,T+10,w,2,P.wd2);for(let i=0;i<w/16;i++)R(a+hs(i,a)*w,T+5+hs(i,7)*3,8,1,P.wd2)};
 counter(172,154);
 // 0 食材櫃
 {const a=30,w=118,h=150,t=GY-h;box(a,t,w,h,P.wd2,P.wd3,P.n1);for(let j=0;j<3;j++){R(a+8,t+10+j*46,w-16,38,P.ink);R(a+10,t+12+j*46,w-20,34,j==2?P.bl2:P.n1);if(j==2)for(let i=0;i<60;i++)R(a+10+hs(i,1)*(w-22),t+126+hs(i,2)*16,3,2,i%2?P.bl3:P.bl);R(a+6,t+46+j*46,w-12,5,P.wd);R(a+6,t+46+j*46,w-12,1,P.wd3)}
 x.imageSmoothingEnabled=false;x.drawImage(S.onion,a+14,t+16,30,30);x.drawImage(S.onion,a+36,t+18,28,28);x.drawImage(S.onion,a+76,t+16,30,30);x.save();x.translate(a+30,t+84);x.rotate(-1.2);x.drawImage(S.carrot,-26,-10,56,18);x.restore();x.save();x.translate(a+48,t+84);x.rotate(-1.4);x.drawImage(S.carrot,-26,-10,56,18);x.restore();x.drawImage(S.crab,a+62,t+58,48,33);x.drawImage(S.fish,a+14,t+106,62,25);x.drawImage(S.fish,a+42,t+116,62,25)}
 // 1 砧板
 box(206,T-6,72,8,P.wd3,P.cr2,P.wd);x.save();x.translate(262,T-4);x.rotate(-1.2);x.drawImage(S.knife,-6,-50,14,56);x.restore();x.drawImage(S.salt,184,T-32,22,34);x.drawImage(S.soy,296,T-34,22,34);
 // 架子
 for(const[a,w,y]of[[180,70,GY-128]]){box(a,y,w,6,P.wd,P.wd3,P.wd2);R(a+8,y+6,4,10,P.ink);R(a+w-12,y+6,4,10,P.ink)}
 [['#4d7f86',P.te],[P.vi2,P.vi3],[P.go2,P.go]].forEach(([q,l],i)=>{const a=184+i*21,y=GY-128;box(a+2,y-24,14,22,q,l,P.n2);R(a+5,y-28,8,4,P.wd);R(a+4,y-19,2,12,l)});
 // 2 爐灶
 {const a=ST[2]-52;box(a,GY-70,104,70,P.st2,P.st3,P.n1);for(let j=0;j<4;j++)for(let i=-1;i<5;i++){const u=Math.max(a+2,a+i*24+(j%2)*12),v=Math.min(a+100,a+i*24+(j%2)*12+21);if(v>u)R(u,GY-54+j*13,v-u,11,hs(i,j)>.5?P.st:'#565a6e')}R(a-4,GY-72,112,8,P.st2);R(a-4,GY-72,112,2,P.st3);F(x,`M${a+22} ${GY}V${GY-28}Q${a+52} ${GY-58} ${a+82} ${GY-28}V${GY}z`,P.ink);
 box(a+4,60,96,22,P.st2,P.st,P.n1);F(x,`M${a+4} 82L${a-10} ${112}H${a+114}L${a+100} 82z`,P.st2);R(a-10,110,124,6,P.go2);R(a-10,110,124,2,P.go);box(a+30,28,44,32,P.st2,P.st,P.n1);
 F(x,`M${a+20} ${GY-88}H${a+84}Q${a+80} ${GY-70} ${a+52} ${GY-70} 24 ${GY-70} ${a+20} ${GY-88}z`.replace(' 24 ',` ${a+24} `),P.ink);R(a+22,GY-88,60,3,P.st);R(a+84,GY-87,26,5,P.wd)}
 // 掛鍋
 for(const[a,r,q]of[[492,13,P.go2],[520,10,P.st]])if(r){R(a,28,2,60,P.ink);O(x,a+1,96+r,r+2,r+2,P.ink);O(x,a+1,96+r,r,r,q);O(x,a-2,93+r,r-5,r-5,q==P.st?P.st3:P.go)}
 for(let i=0;i<3;i++){const a=182+i*20;R(a+3,28,2,22,P.cr2);for(let k=0;k<16;k++){const w=7-Math.abs(k-8)*.8;R(a+4-w,50+k*1.6,w*2,2,k%3?[P.gr,P.vi,P.gr][i]:[P.gr2,P.vi2,P.gr2][i])}}
 // 3 出餐口
 {const a=ST[3]-58,t=GY-150;box(a,t,116,150,P.wd2,P.wd3,P.n1);R(a+10,t+26,96,58,P.ink);for(let y=0;y<54;y++)for(let i=0;i<92;i++)R(a+12+i,t+28+y,1,1,dith(y/70,i,y)?P.n4:P.n1);O(x,a+34,t+66,13,16,P.n0);O(x,a+34,t+48,9,10,P.n0);O(x,a+80,t+68,15,15,P.n0);F(x,`M${a+68} ${t+56}l4-18 8 10 8-10 4 18z`,P.n0);R(a+31,t+47,3,2,P.go);R(a+37,t+47,3,2,P.go);R(a+75,t+55,3,2,P.red2);R(a+83,t+55,3,2,P.red2);
 box(a-6,t+84,128,9,P.wd,P.wd3,P.wd2);for(let k=0;k<8;k++){const q=k%2?P.cr:P.red;R(a-6+k*16,t+4,16,18,q);O(x,a+2+k*16,t+22,8,6,q)}R(a-6,t+2,128,2,P.ink);O(x,a+96,t+80,8,8,P.ink);O(x,a+96,t+80,6,6,P.go);R(a+88,t+81,17,4,P.go2);R(a+95,t+70,3,4,P.go);R(a+16,t+104,84,34,P.n4);R(a+20,t+108,76,26,P.n2);R(a+36,t+114,44,2,P.go);R(a+42,t+120,32,2,P.cr2);R(a+36,t+126,44,2,P.go)}
 // 右半邊：客人坐的地方、書櫃、大門
 {for(const a of[800,980])box(a,28,11,GY-28,P.wd2,P.wd,P.n1);lamp(752,GY-120,90,'#9a4a58');lamp(940,GY-120,90,'#9a4a58');
 {const a=650,t=GY-140;box(a,t,52,140,P.wd2,P.wd3,P.n1);for(let j=0;j<4;j++){R(a+5,t+8+j*33,42,26,P.n0);let b=a+6;for(let i=0;i<7&&b<a+44;i++){const w=4+(hs(i,j+3)*4|0),h=16+(hs(i,j+7)*8|0);R(b,t+34+j*33-h,w,h,[P.red,P.go2,P.gr2,P.vi2,P.bl2,P.cr2][(hs(i,j+11)*6)|0]);R(b,t+37+j*33-h,w,2,P.go);b+=w+1}}box(a+8,t-14,36,12,P.go2,P.go,P.wd2)}
 for(const a of[742,900]){const t=GY-176;box(a,t,62,74,P.wd2,P.wd3,P.n1);R(a+5,t+5,52,64,P.n0);for(let y=0;y<62;y++)R(a+6,t+6+y,50,1,y<34?'#1d2448':'#2c3560');for(let i=0;i<24;i++)R(a+7+hs(i,a)*47,t+7+hs(i,a+1)*56,2,2,P.wh);F(x,`M${a+6} ${t+68}q12-12 24-4 12-8 26 2v2z`,P.wh);R(a+29,t+5,4,64,P.wd);R(a+5,t+34,52,4,P.wd);R(a-4,t+72,70,6,P.wd3)}
 for(const a of[752,846,940]){R(a,28,2,26,P.ink);if(DECO.lmp)continue;F(x,`M${a-11} 68L${a-6} 54H${a+8}L${a+13} 68z`,P.ink);F(x,`M${a-9} 66L${a-5} 55H${a+7}L${a+11} 66z`,P.red);R(a-6,66,14,3,P.go)}
 {const a=1034,t=GY-158;box(a-42,t,84,158,P.wd2,P.wd3,P.n1);R(a-35,t+8,70,150,P.ink);R(a-33,t+10,66,148,P.wd);for(let i=1;i<4;i++)R(a-33+i*16.5,t+10,1,148,P.wd2);R(a-22,t+22,44,50,P.ink);R(a-20,t+24,40,46,'#1d2448');for(let i=0;i<12;i++)R(a-19+hs(i,5)*36,t+25+hs(i,6)*42,2,2,P.wh);R(a-1,t+24,2,46,P.wd2);R(a-20,t+46,40,2,P.wd2);O(x,a+24,t+92,5,5,P.ink);O(x,a+24,t+92,4,4,P.go);box(a-20,t+82,34,18,P.cr,P.wh,P.cr2);R(a-14,t+88,22,2,P.red);R(a-14,t+93,16,2,P.red);R(a-50,GY-2,100,5,P.n4)}}
 // 地板
 R(0,GY,RW,H-GY,P.n1);R(0,GY-2,RW,2,P.ink);R(0,GY,RW,2,P.n4);for(let j=0,y=GY+2;y<H;j++){const h=9+j*5,w=34+j*8;for(let i=-20;i<21;i++)for(let k=0;k<h&&y+k<H;k++){const s=(y+k-GY)/(H-GY),a=RW/2+i*w*(1+k/h*8/w)+((j%2)*0);if((i+j)%2)R(a,y+k,w*(1+k/h*8/w)-1,1,dith(.75-s*.5,i*3+j,y+k)?P.n3:P.n2)}y+=h}
 dcFloor(x,H,GY);dcPut(x,H,GY);
 return c}

// ---- 順暢：圖片只交給顯示晶片一次、網址只算一次 ----
let LOWQ=0;const U_=s=>s._u||(s._u=s.src&&s.src.startsWith('data:')?s.src:s.toDataURL());
async function freezeArt(){const done=new Map(),F_=c=>{if(!c||!c.getContext)return c;if(done.has(c))return done.get(c);const i=new Image();done.set(c,i);const u=c.toDataURL();i._u=u;i.src=u;for(const k of Object.keys(c))i[k]=F_(c[k]);return i};
for(const o of[S,MS])for(const k in o){const v=o[k];o[k]=Array.isArray(v)?v.map(F_):F_(v)}await Promise.all([...done.values()].map(i=>i.decode().catch(()=>{})))}
