/*! (c) @LazyBee084 | 季諾的廚房 | 請勿轉載或盜用 */
// 採買用小圖：會跑的食材、場景物件、房間地圖
const eyes=(x,a,b,d,z=1,mad=1)=>{for(const s of[-1,1]){O(x,a+s*d,b,3.4*z,4.4*z,P.ink);B(x,a+s*d-2*z,b-3*z,2*z,2*z,P.wh);if(mad)L(x,`M${a+s*(d+5*z)} ${b-8*z}L${a+s*(d-3*z)} ${b-5*z}`,P.ink,2.4*z)}};
const feet=(x,a,b,d,c=P.ink)=>{for(const s of[-1,1])O(x,a+s*d,b,5,3.4,c)};
const MON={
carrot(x){F(x,'M30 20Q18 14 16 4 26 6 30 14 31 4 36 1 38 8 35 15 42 6 50 8 46 18 34 21z',P.gr);feet(x,32,59,7,P.or2);const b='M16 24Q32 14 48 24 48 42 38 56 32 62 26 56 16 42 16 24z';F(x,b,P.or);clip(x,b,()=>{F(x,'M40 14H54V64H30Q42 40 40 14z',P.or2);F(x,'M20 26Q26 20 32 21 24 26 23 36z',P.or3)});L(x,'M20 48h6M38 44h6',P.or2,2);eyes(x,32,34,7);L(x,'M28 43q4-3 8 0',P.ink,2)},
leek(x){F(x,'M32 30Q14 20 10 4 24 8 31 20 30 6 36 1 40 10 37 22 44 8 56 8 50 24 38 32z',P.gr);F(x,'M34 30Q42 14 54 10 48 24 38 32z',P.gr2);feet(x,32,59,6,P.cr2);F(x,'M23 28H42Q45 46 41 58 32 62 24 58 20 46 23 28z',P.cr);F(x,'M23 28H42V34Q32 38 22 34z','#5f8f5b');F(x,'M37 34H42Q44 48 41 58 38 60 35 60z',P.cr2);eyes(x,31,44,6);L(x,'M28 53h7',P.ink,2)},
onion(x){F(x,'M29 14Q30 4 25 1 33 3 34 9 37 3 42 3 36 10 37 15z',P.go2);feet(x,32,59,8,P.vi2);const b='M32 11Q56 18 57 38 56 58 32 60 8 58 7 38 8 18 32 11z';F(x,b,P.vi);clip(x,b,()=>{F(x,'M40 6Q68 24 54 62H30Q52 46 40 6z',P.vi2);F(x,'M22 18Q12 28 14 42 18 28 27 18z',P.vi3)});eyes(x,32,38,9);L(x,'M27 49q5-4 10 0',P.ink,2);O(x,18,46,3,2,P.pk);O(x,46,46,3,2,P.pk);F(x,'M44 42q4 6 0 8-4-2 0-8z',P.bl3)},
herb(x){for(const[a,b,r]of[[14,34,-.9],[50,34,.9],[12,48,-1.4],[52,48,1.4]]){O(x,a,b,6,12,P.gr,r);O(x,a+1,b+1,2.5,8,P.gr2,r)}feet(x,32,59,7,P.gr2);O(x,32,48,12,11,P.gr);for(let i=0;i<6;i++)O(x,32+Math.cos(i*1.05)*12,26+Math.sin(i*1.05)*12,8,8,i%2?P.cr:P.wh);O(x,32,26,12,11,P.go);eyes(x,32,26,5,.85);L(x,'M29 33q3 2 6 0',P.ink,2)},
berry(x){F(x,'M32 22Q20 20 18 10 29 10 33 17 38 8 48 11 44 21 32 22z',P.gr);feet(x,32,57,6,P.n4);O(x,32,39,18,17,P.red2);F(x,'M46 28Q54 44 40 54 32 58 24 54 42 50 46 28z',P.red);O(x,24,31,4,3,P.pk);for(const[a,b]of[[20,46],[32,50],[43,34]])B(x,a,b,2,3,P.go);eyes(x,32,38,6,.9);L(x,'M29 46h6',P.ink,2)},
rice(x){feet(x,32,58,6,P.wd3);F(x,'M32 18Q44 22 47 40 46 56 32 57 18 56 17 40 20 22 32 18z',P.cr);F(x,'M40 23Q50 36 45 50 38 58 30 57 42 46 40 23z',P.cr2);F(x,'M20 44H44V57H20z',P.n1);eyes(x,32,35,6,.9);O(x,23,40,2.5,1.6,P.pk);O(x,41,40,2.5,1.6,P.pk)},
fish(x){F(x,'M46 34Q56 22 62 20 58 34 62 50 54 46 46 38z',P.bl2);F(x,'M24 16Q34 6 44 14L40 22H26zM28 50Q34 62 42 56L38 46z',P.vi);const b='M4 36Q12 16 32 16 46 18 54 35 44 52 30 53 10 52 4 36z';F(x,b,P.bl);clip(x,b,()=>{F(x,'M0 42Q28 50 60 36V60H0z',P.bl3);F(x,'M0 10H60V24Q30 14 0 30z',P.bl2);L(x,'M34 28q-4 4 0 8M44 28q-4 4 0 8M38 38q-4 4 0 6',P.go,2)});O(x,17,33,6,6,P.cr);O(x,15,34,3,4,P.ink);L(x,'M10 24L22 27',P.ink,2.6);F(x,'M5 40l8 0-2 4-3-2z',P.wh)},
crab(x){for(const s of[0,1]){x.save();if(s){x.translate(64,0);x.scale(-1,1)}L(x,'M14 44Q6 42 6 32',P.red,5);F(x,'M10 32Q0 28 2 16 6 8 14 10 10 14 13 18 17 12 20 18 20 30 10 32z',P.red);L(x,'M16 52L8 60M22 55L18 62',P.red,4);x.restore()}F(x,'M12 44Q10 26 24 22L27 16 31 21 35 16 39 22Q54 26 52 44 48 56 32 57 16 56 12 44z',P.st);F(x,'M12 46Q32 54 52 44 48 56 32 57 16 56 12 46z',P.st2);F(x,'M18 36Q20 28 28 26 22 32 21 40z',P.st3);for(const[a,b]of[[19,50],[32,53],[45,50]])O(x,a,b,2,2,P.st3);eyes(x,32,39,8,.95);L(x,'M28 47h8',P.ink,2)},
slime(x){const b='M32 12Q36 22 46 28 58 38 55 52 50 59 32 59 14 59 9 52 6 38 18 28 28 22 32 12z';F(x,b,P.te);clip(x,b,()=>{F(x,'M4 46Q32 58 60 44V62H4z','#4d9f98');F(x,'M19 34Q25 27 30 27 23 33 22 42z',P.wh)});eyes(x,32,42,8,.95);O(x,32,51,3.4,2.4,P.ink)},
shroom(x){feet(x,32,59,6,P.cr2);F(x,'M21 34H43Q46 50 42 58 32 61 22 58 18 50 21 34z',P.cr);F(x,'M37 34H43Q46 50 42 58 38 60 35 60z',P.cr2);const b='M5 36Q6 10 32 8 58 10 59 36 46 42 32 41 18 42 5 36z';F(x,b,P.bl2);clip(x,b,()=>{F(x,'M0 34Q32 44 64 32V46H0z','#33507a');for(const[a,c,r]of[[20,22,5],[38,17,4],[48,29,5],[31,30,3]]){O(x,a,c,r,r,P.te);O(x,a-1,c-1,r*.45,r*.45,P.wh)}});eyes(x,32,47,5,.85)},
chili(x){F(x,'M30 16Q34 10 30 2L36 2Q40 10 38 16 44 18 44 24H22Q22 18 30 16z',P.gr);feet(x,30,59,6,P.n4);const b='M20 24Q32 18 46 24 50 40 38 52 28 62 14 60 24 52 21 42 18 32 20 24z';F(x,b,P.red);clip(x,b,()=>{F(x,'M40 18H54V60H22Q44 46 40 18z',P.n4);F(x,'M24 27Q28 23 32 24 26 30 27 38z',P.red2)});eyes(x,33,34,6.5,.95);L(x,'M28 44l3-3 3 3 3-3 3 3',P.ink,2)},
meat(x){F(x,'M48 40Q62 36 60 22 56 26 50 28z',P.red);feet(x,30,58,10,P.n4);const b='M8 40Q6 22 22 18 40 12 50 26 56 40 48 52 34 60 18 56 8 50 8 40z';F(x,b,P.red);clip(x,b,()=>{F(x,'M12 48Q32 60 50 42V64H8z',P.cr2);L(x,'M36 18Q44 28 42 44',P.pk,3)});for(const a of[20,30,40])F(x,`M${a} ${18-(a==30)*3}l4-9 5 9z`,P.or);eyes(x,24,34,7);F(x,'M14 44H32L29 48 26 45 23 48 20 45 17 48z',P.wh)},
egg(x){const b='M32 5Q52 18 54 38 52 59 32 60 12 59 10 38 12 18 32 5z';F(x,b,P.cr);clip(x,b,()=>{F(x,'M8 44Q32 60 56 38V64H8z',P.cr2);F(x,'M20 24Q26 12 31 11 26 20 24 30z',P.wh);for(const[a,c,r]of[[42,20,5],[17,50,5],[47,48,4],[32,54,3]])O(x,a,c,r,r*.8,P.go2);L(x,'M8 28L18 24 24 30 34 23 42 29 56 24',P.go2,2)});eyes(x,32,39,8);L(x,'M27 48l3 2 2-2 3 2 3-2',P.ink,2)},
nut(x){feet(x,32,59,8,P.st2);const b='M32 10Q55 12 56 36 54 58 32 59 10 58 8 36 10 12 32 10z';F(x,b,P.st);clip(x,b,()=>{F(x,'M6 42Q36 58 60 32V64H6z',P.st2);F(x,'M16 28Q20 17 29 15 23 22 21 33z',P.st3);L(x,'M32 10V24M20 14Q17 22 20 28M44 14Q47 22 44 28M14 50Q22 44 28 52M38 52Q44 44 52 48',P.st2,2.4)});eyes(x,32,37,9);L(x,'M27 47h10',P.ink,2.4)},
dough(x){const b='M8 50Q2 30 20 24 32 12 46 24 62 32 56 50 48 60 32 60 14 60 8 50z';F(x,b,P.cr);clip(x,b,()=>{F(x,'M4 50Q34 62 60 42V64H4z',P.cr2);F(x,'M16 34Q22 27 30 26 21 32 19 40z',P.wh);for(const[a,c]of[[46,34],[14,46],[36,26]]){B(x,a-2,c,5,1.6,P.go);B(x,a,c-2,1.6,5,P.go)}});eyes(x,32,41,9);O(x,32,50,4,3,P.ink)}};
const MS={};// 小怪、金框精英、白閃、頭目
function art3(){
 const crown=(x)=>F(x,'M18 16L15 2 25 9 32-1 39 9 49 2 46 16z',P.go);
 for(const k in MON){MS[k]=spr(68,68,x=>{x.translate(2,3);MON[k](x)});MS[k+'E']=spr(96,96,x=>{x.scale(1.42,1.42);x.translate(2,3);MON[k](x)})}
 for(const k of['onion','crab','egg'])MS[k+'B']=spr(170,184,x=>{x.scale(2.5,2.5);x.translate(2,9);MON[k](x);x.translate(0,k=='egg'?-7:k=='crab'?6:-2);crown(x)});
 for(const k in MS){const s=MS[k];for(const[n,c]of[['w','#ffffff'],['g',P.go]]){const q=mkc(s.width,s.height),x=q.getContext('2d');x.drawImage(s,0,0);x.globalCompositeOperation='source-in';x.fillStyle=c;x.fillRect(0,0,s.width,s.height);s[n]=q}}
 S.kn=spr(30,14,x=>{F(x,'M9 3H21Q27 5 28 10H9z',P.st3);B(x,9,3,14,2,P.wh);B(x,2,5,7,4,P.wd3)},1);
 S.pan=spr(38,30,x=>{B(x,23,12,13,5,P.wd3);O(x,14,15,11,11,P.st);O(x,14,15,8,8,P.st2);O(x,11,11,3,2,P.st3)});
 S.heart=spr(24,22,x=>F(x,'M12 19Q2 12 3 7 5 2 9 4L12 7 15 4Q19 2 21 7 22 12 12 19z',P.red2));
 S.chest=spr(64,52,x=>{F(x,'M6 24Q6 8 18 8H46Q58 8 58 24V46H6z',P.wd);F(x,'M6 26H58V46H6z',P.wd2);B(x,6,22,52,5,P.go);B(x,14,8,5,38,P.go2);B(x,45,8,5,38,P.go2);B(x,27,20,10,12,P.go);B(x,31,24,2,5,P.ink)});
 S.spring=spr(96,72,x=>{O(x,48,46,42,20,P.st);O(x,48,43,36,15,P.bl2);O(x,48,42,30,11,P.bl);O(x,40,39,12,4,P.bl3);F(x,'M48 6Q56 20 54 28 48 36 42 28 40 20 48 6z',P.bl3);for(const[a,b]of[[12,54],[80,56],[30,62],[64,62]])O(x,a,b,6,4,P.st2)});
 S.stall=spr(110,96,x=>{B(x,12,34,6,54,P.wd2);B(x,92,34,6,54,P.wd2);B(x,10,56,90,32,P.wd);B(x,10,56,90,5,P.wd3);for(let i=0;i<6;i++)F(x,`M${7+i*16} 12H${23+i*16}V32Q${15+i*16} 42 ${7+i*16} 32z`,i%2?P.cr:P.red);O(x,28,54,7,6,P.vi);O(x,46,54,7,6,P.or);O(x,64,53,7,7,P.cr);O(x,82,54,7,6,P.te)});
 S.pot=spr(70,64,x=>{F(x,'M8 24H62Q62 56 35 58 8 56 8 24z',P.st2);F(x,'M46 24H62Q62 54 40 58 52 44 46 24z',P.n1);O(x,35,24,28,8,P.st);O(x,35,25,23,5,P.te);eyes(x,34,40,9,1,0);L(x,'M28 48q6 4 12 0',P.cr,2)});
 S.rock=[['#56645f','#74857c','#3b4a47'],['#3f5470','#5c7694','#2c3b54'],['#54353a','#74484a','#38222a']].map(([a,b,c],r)=>spr(60,52,x=>{const p='M6 40Q4 18 20 10 38 4 50 16 58 30 54 42 30 52 6 40z';F(x,p,a);clip(x,p,()=>{F(x,'M0 36Q34 48 60 24V56H0z',c);F(x,'M14 22Q22 12 34 11 24 18 20 30z',b);if(r==2)L(x,'M20 44L28 32 38 36 46 22',P.or,2.4)});if(r==0){O(x,14,12,7,5,P.gr);O(x,24,8,6,4,P.gr2)}if(r==1){O(x,44,12,4,4,P.pk);O(x,51,18,3,3,P.pk)}}));
 const sg=f=>spr(44,40,x=>{F(x,'M4 4H40V32L22 38 4 32z',P.wd2);F(x,'M6 6H38V9H6z',P.wd3);f(x)});
 S.d_elite=sg(x=>{F(x,'M10 14L16 20 22 11 28 20 34 14 32 28H12z',P.go);B(x,20,22,4,4,P.red)});
 S.d_chest=sg(x=>{B(x,11,14,22,14,P.wd3);B(x,11,19,22,3,P.go);B(x,20,17,4,7,P.go)});
 S.d_shop=sg(x=>{O(x,22,21,9,9,P.go2);O(x,21,20,8,8,P.go);B(x,20,16,3,8,P.go2)});
 S.d_spring=sg(x=>F(x,'M22 30Q10 22 12 16 14 11 19 13L22 17 25 13Q30 11 32 16 34 22 22 30z',P.red2));
 S.d_event=sg(x=>{L(x,'M17 16Q17 11 22 11 28 11 27 17 26 20 22 21V24',P.cr,4);O(x,22,30,2.4,2.4,P.cr)});
 S.d_boss=sg(x=>{O(x,22,18,10,9,P.cr);B(x,16,24,12,6,P.cr);O(x,18,19,3,3.4,P.n4);O(x,26,19,3,3.4,P.n4);L(x,'M19 27v4M22 27v4M25 27v4',P.ink,1.6)});
 S.d_home=sg(x=>{F(x,'M9 20L22 10 35 20H31V30H13V20z',P.go);B(x,20,22,5,8,P.n4)});
 S.d_next=sg(x=>F(x,'M12 16H22V11L33 20 22 29V24H12z',P.te));
 S.d_fight=sg(()=>{});
}
// 房間地圖：r 區域、a 寬、h 高
const TH=[{f:['#2a3a38','#2f4440','#263431'],w:P.gr2,wl:P.gr,wd:'#22392f',sp:[P.cr,P.vi3,P.pk],lt:'#46644f'},{f:['#26364f','#2d4160','#213048'],w:P.bl2,wl:P.bl,wd:'#2a3a5a',sp:[P.bl3,P.pk,P.cr],lt:'#3f6a80'},{f:['#3f242c','#4a2b32','#361f27'],w:'#5c3038',wl:'#844046',wd:'#331a22',sp:[P.or,P.go,P.red2],lt:'#7d3a34'}];
function room(r,W,H,sd){const c=mkc(W,H),x=c.getContext('2d'),t=TH[r],q=(a,b,w,h,k)=>B(x,a|0,b|0,w|0,h|0,k),z=r==0?26:r==1?34:30,hh=(a,b)=>hs(a+sd*7,b+sd);
 for(let j=0;j<H/z;j++)for(let i=-1;i<W/z;i++){const o=r==2?(j%2)*z/2:0,v=hh(i,j);q(i*z+o,j*z,z,z,t.f[v<.4?0:v<.75?1:2]);if(r==2){q(i*z+o,j*z+z-2,z,2,'#2b161e');q(i*z+o+z-2,j*z,2,z,'#2b161e');q(i*z+o,j*z,z-2,1,'#5a353b')}}
 // 光斑
 if(r==3){for(let j=70;j<H;j+=30)q(0,j,W,1,'#b9c4cf');q(34,0,2,H,'#d8929a')}for(const[a,b,R]of[[W*(.25+hh(1,2)*.2),H*(.3+hh(2,2)*.2),100],[W*(.6+hh(3,2)*.2),H*(.65+hh(4,2)*.2),110]])for(let y=-R;y<R;y++)for(let i=-R;i<R;i++){const d=Math.hypot(i,y*1.3)/R;if(d<1&&dith((1-d)*.6,(a+i)|0,(b+y)|0))q(a+i,b+y,1,1,t.lt)}
 for(let i=0;i<W*H/2600;i++){const a=hh(i,11)*W,b=66+hh(i,12)*(H-80),k=t.sp[i%3];if(r==0){if(i%3)L(x,`M${a} ${b}q-2-6-5-8M${a} ${b}q0-6 1-10M${a} ${b}q3-5 6-6`,i%2?P.gr:P.gr2,2);else{for(let p=0;p<5;p++)O(x,a+Math.cos(p*1.26)*4,b+Math.sin(p*1.26)*4,2.6,2.6,k);O(x,a,b,2,2,P.go)}}else if(r==1){if(i%3==0){O(x,a,b,16,7,'#3a5878');O(x,a-3,b-1,9,3,P.bl2)}else if(i%3==1){O(x,a,b,5,4,P.ink);O(x,a,b,4,3,k);L(x,`M${a} ${b-3}v6`,P.go2,1)}else for(let p=0;p<4;p++)q(a+p*4,b+hh(p,i)*8,2,1,P.bl)}else if(i%3==0){let p=`M${a} ${b}`,u=a,v=b;for(let n=0;n<4;n++){u+=hh(n,i)*18-3;v+=hh(i,n)*16-8;p+=`L${u} ${v}`}L(x,p,P.or2,4);L(x,p,P.or3,1.6)}else q(a,b,3,2,i%2?'#2b161e':'#6d4244')}
 // 牆
 const wall=(a,b,w,h)=>{q(a,b,w,h,t.wd);if(r==2){for(let j=0;j*12<h;j++)for(let i=-1;i*24<w;i++){const u=Math.max(a,a+i*24+(j%2)*12),v=Math.min(a+w,a+i*24+(j%2)*12+22);if(v>u)q(u,b+j*12,v-u,Math.min(10,h-j*12),hh(i,j)>.7?t.wl:t.w)}}else for(let i=0;i<w*h/60;i++){const u=a+hh(i,a+21)*w,v=b+hh(i,b+22)*h,s=5+hh(i,23)*6;x.save();x.beginPath();x.rect(a,b,w,h);x.clip();O(x,u,v+2,s,s*.8,t.wd);O(x,u,v,s,s*.75,hh(i,24)>.6?t.wl:t.w);if(i%17==0)O(x,u,v-2,2.4,2.4,t.sp[i%3]);x.restore()}};
 wall(0,0,W,52);q(0,52,W,3,P.ink);for(let k=0;k<6;k++)for(let a=0;a<W;a++)if((a+k)%2&&k<5)q(a,55+k,1,1,P.ink);
 wall(0,55,9,H);wall(W-9,55,9,H);wall(0,H-10,W,10);q(9,55,2,H-65,P.ink);q(W-11,55,2,H-65,P.ink);q(9,H-12,W-18,2,P.ink);return c}
// 裝備圖示和黑豹
function art4(){const q=(n,f)=>S[n]=spr(44,44,f);
q('w_knife',x=>{x.translate(22,22);x.rotate(.7);F(x,'M-7 6V-14Q-6-20 7-19V6z',P.st3);B(x,-7,-14,4,20,P.wh);B(x,-4,6,8,14,P.wd3);O(x,0,11,1.5,1.5,P.go)});
q('w_pan',x=>{L(x,'M26 26L39 39',P.wd3,6);O(x,18,18,14,14,P.st);O(x,18,18,10,10,P.st2);O(x,14,14,4,3,P.st3)});
q('w_pin',x=>{L(x,'M6 38L38 6',P.wd2,5);L(x,'M13 31L31 13',P.wd3,13);L(x,'M13 27L27 13',P.cr2,3)});
q('w_ladle',x=>{L(x,'M20 26L38 6',P.st3,4);O(x,15,30,11,9,P.st);O(x,15,28,9,6,P.or);O(x,13,27,4,2,P.or3)});
q('w_fork',x=>{L(x,'M6 38L26 18',P.wd3,4);L(x,'M26 18L34 10M22 14L30 5M30 22L39 14',P.st3,3);L(x,'M21 15Q24 22 30 22',P.st3,4)});
q('w_pepper',x=>{F(x,'M12 16H32L30 40H14z',P.st);B(x,11,8,22,9,P.wd2);B(x,14,20,4,16,P.st3);for(const[a,b]of[[16,11],[22,11],[28,11]])O(x,a,b,1.6,1.6,P.ink);O(x,23,28,4,4,P.ink)});
q('e_a',x=>{L(x,'M14 8Q22 2 30 8',P.cr2,3);F(x,'M14 8H30V18Q38 20 37 40H7Q6 20 14 18z',P.red);F(x,'M30 18Q38 20 37 40H28z',P.n4);B(x,8,20,28,3,P.go);B(x,16,28,12,7,P.n4)});
q('e_s',x=>{F(x,'M8 8H22V24Q36 24 38 34V38H8z',P.st2);F(x,'M8 34H38V39H8z',P.wd3);B(x,9,9,5,20,P.st);L(x,'M18 14h6M18 20h7',P.go,2)});
q('e_c0',x=>{L(x,'M22 10V4',P.go,4);O(x,22,25,15,15,P.go);O(x,22,25,11,11,P.cr);L(x,'M22 25V17M22 25L28 28',P.ink,2)});
q('e_c1',x=>{O(x,14,14,9,9,P.go);O(x,14,14,4,4,P.n1);L(x,'M20 20L38 38M32 32L37 27M27 27L32 22',P.go,4)});
q('e_c2',x=>{x.translate(22,22);x.rotate(.15);B(x,-12,-17,24,34,P.cr2);B(x,-9,-14,18,28,P.vi2);O(x,0,-2,7,7,P.go);O(x,3,-4,6,6,P.vi2);B(x,-5,8,10,2,P.go)});
q('e_c3',x=>{O(x,22,27,13,13,P.go);O(x,22,27,8,8,P.n1);F(x,'M15 12L22 4 29 12 22 19z',P.red2);F(x,'M18 11L22 6 23 12z',P.pk)});
q('e_c4',x=>{L(x,'M27 27L38 38',P.wd2,6);O(x,18,18,14,14,P.go2);O(x,18,18,11,11,P.bl3);L(x,'M12 12L19 17 16 21 24 26',P.bl2,2)});
S.pinr=spr(56,26,x=>{B(x,2,10,52,6,P.wd2);F(x,'M11 4H45V22H11z',P.wd3);B(x,12,6,32,4,P.cr2);B(x,12,18,32,3,P.wd)});
S.soup=spr(24,24,x=>{O(x,12,12,9,8,P.or);O(x,9,9,4,3,P.or3)});S.pep=spr(10,10,x=>O(x,5,5,3,3,P.cr2),1);
S.gem=spr(16,16,x=>{F(x,'M8 1L13 8 8 15 3 8z',P.te);F(x,'M8 1L8 9 3 8z',P.wh)},1);
S.gbox=spr(34,30,x=>{B(x,3,9,28,18,P.vi);B(x,3,9,28,5,P.vi3);B(x,14,7,6,20,P.go);F(x,'M17 9Q6 6 9 2 15 2 17 8 19 2 25 2 28 6 17 9z',P.go)});
// 影子（黑豹），兩格跑步
S.cat=[0,1].map(i=>spr(190,96,x=>{const b=i?'M24 50Q50 34 96 38 118 36 132 26 138 14 146 20L154 16 160 26Q176 32 176 42 170 52 156 52 148 60 138 62 132 76 116 88L106 86Q116 74 112 64 86 66 66 62 60 78 44 90L34 86Q46 74 42 62 28 60 24 50z':'M20 44Q48 30 94 36 118 34 134 26 140 14 148 20L156 16 162 26Q178 32 178 42 172 52 158 52 148 60 144 60 162 70 176 70L174 78Q146 80 126 62 90 66 58 60 40 72 14 74L12 66Q28 62 30 56 20 54 20 44z';L(x,i?'M28 50Q8 48 8 26 10 16 18 18':'M26 44Q8 38 4 22 4 12 12 12',P.n1,8);F(x,b,P.n1);clip(x,b,()=>{F(x,'M20 40Q80 26 140 34 100 44 40 50z',P.n3);F(x,'M140 20L160 24 150 32z',P.n3)});F(x,'M158 32L170 33 164 39z',P.red2);F(x,'M168 46l4 5 1-6z',P.wh)}));
S.catr=S.cat.map(s=>{const c=mkc(s.width,s.height),x=c.getContext('2d');x.drawImage(s,0,0);x.globalCompositeOperation='source-in';x.fillStyle=P.vi3;x.fillRect(0,0,s.width,s.height);return c})}
