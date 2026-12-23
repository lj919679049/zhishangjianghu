(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Qu={home:[["lamp","点灯","纸灯笼","她在灯上画了一轮月亮。吹熄了，里头还有一轮。","重糊的灯","灯纸糊了三层。揭到最里头，那轮歪月亮还是我画的。","bell"],["blind","卷帘","窗边竹帘","我够不着帘绳。第二天，绳上多了一截她的发带。","半截发带","我抬手去摸帘绳，扑了个空。低头一看，它还垂在我小时候够得着的地方。","page"],["case","开匣","针线匣","我磨破一边袖口，她就两边都绣上云。别人问起来，便是新花样。","一匣丝线","白线见底了，靛青的还剩半团。我穿过的几件衣裳，恰好都是这个颜色。","pick"],["book","翻书","习字帖","写到第三行，我把「剑」字的立刀写歪了。她顺手添了两笔，画成一尾鱼。","书页上的鱼","鱼尾旁边又多了一条小鱼。墨色浅些，不知她是哪年添的。","page"]],inn:[["bell","摇铃","檐铃","铃响一声，上茶。两声，上菜。我连摇了八声，师父赶紧捂住了我的手。","旧檐铃","我摇了两声，伙计抬头，问我找谁。原来这店里的规矩也换了。","bell"],["sign","翻牌","木牌背面","牌背上歪歪扭扭刻了个「早」字。那年我比她先到，便刻下来作证。","旧刻痕","「早」字下面添了一行小字。「早了半炷香，也值得刻？」","page"],["seat","拉凳","靠窗的凳子","我坐上去，双脚悬在半空。她把自己的脚伸过来，给我垫着。","空凳","凳子还是那么高。两只脚稳稳踩着地，我却总觉得底下空了一块。","ui"],["beads","拨珠","老算盘","掌柜拨了三遍珠子，算不清我俩谁吃得多。她笑了半天，买了两份。","缺了颗珠子","掌柜说旧算盘算不清了。我拨了拨，倒还记得两碗面、一碟桃脯是多少钱。","pick"]]},Pa=Math.PI*2,Nl=n=>()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,Vf=n=>(1-Math.cos(Math.PI*Math.min(1,Math.max(0,n))))/2,ie="#301e19",_a="#d89a4b";function fc(n){n.lineJoin=n.lineCap="round";function t(f,u,h,d=1.8){const g=typeof f=="string"?new Path2D(f):f;return u&&(n.fillStyle=u,n.fill(g)),h&&(n.strokeStyle=h,n.lineWidth=d,n.stroke(g)),g}function e(f,u,h,d,g,_,m=1.5,p=0){const M=new Path2D;return M.ellipse(f,u,h,d,p,0,Pa),t(M,g,_,m)}function i(f,u,h,d,g,_,m=1.5){n.fillStyle=g,n.fillRect(f,u,h,d),_&&(n.strokeStyle=_,n.lineWidth=m,n.strokeRect(f,u,h,d))}function s(f,u,h,d,...g){const _=n.createLinearGradient(f,u,h,d);return g.forEach((m,p)=>_.addColorStop(p/(g.length-1),m)),_}function r(f,u,h,d,g){n.save(),n.translate(f,u),n.scale(h,d);const _=n.createRadialGradient(0,0,0,0,0,1);_.addColorStop(0,g),_.addColorStop(1,g.slice(0,7)+"00"),i(-1,-1,2,2,_),n.restore()}function a(f,u,h,d,g=0){n.save(),n.translate(f,u),n.rotate(g),n.scale(h,h),d(),n.restore()}function o(f,u,h,d,g,_="Kaiti SC"){n.textAlign="center",n.textBaseline="middle",n.fillStyle=g,n.font=`${d}px "${_}","STKaiti","Songti SC",serif`,n.fillText(f,u,h)}function c(f,u,h,d,g=!1){const _=s(f,u,g?f+h:f,g?u:u+d,"#271516","#6c3a22","#46241c","#2f1815");i(f,u,h,d,_,ie,2),g?(i(f+3,u,1.4,d,"#efad688c"),i(f+h*.26,u,h*.05,d,"#8146239a")):(i(f,u+1,h,1.6,"#f0ba727d"),i(f,u+d*.31,h,1,"#f0cf805a"))}return{g:n,line:t,oval:e,box:i,wash:s,mist:r,at:a,label:o,wood:c,gold:(f,u)=>s(f,0,u,0,"#764324","#d79141","#f7d88c","#b06b2f","#6f3c1d")}}function Rs({oval:n},t,e,i,s){for(let r=0;r<5;r++){const a=Pa*r/5;n(t+Math.cos(a)*i,e+Math.sin(a)*i,i,i*.75,s,null,0,a)}n(t,e,i*.42,i*.42,"#ffd284")}function Io(n,t,e,i,s){const{line:r,oval:a,at:o,wash:c}=n;o(t,e,i,()=>{r("M1-78Q-4-149-57-179L-91-228M-42-162L-42-207L-27-233M-65-190L-118-182M2-112L51-190L102-198M46-184L50-223",null,"#3a2218",4),r("M-74-202L-103-213M-42-206L-60-231M77-194L87-213M22-142L75-157M-20-138L-74-149",null,"#342416",2);for(const[f,u]of[[-87,-223],[-65,-185],[-109,-184],[44,-215],[-36,-212],[96,-199],[76,-193],[54,-153],[-59,-149]])s?a(f,u,6,2.5,"#d5c7ab",null,1,-.3):(Rs(n,f,u,5,"#b33124"),Rs(n,f+9,u+8,4,"#faab74"));const l=c(-45,0,46,0,"#213434","#8ba693","#adc3a3","#516b61","#1e3735","#142d2f");r("M-18-115H18Q6-77 33-54Q67-23 23 1H-23Q-65-21-34-56Q-5-77-18-115Z",l,ie,2),a(0,-115,20,5,"#2d2922","#dcb475",2),r("M-16-84Q0-78 16-84M-22-76Q0-68 22-76M-31-5Q0-1 31-5M-34-10Q0-6 34-10",null,"#b08c4d",2.5),r("M-10-107Q-4-73-26-56M-34-44Q-40-30-32-24",null,"#fff7bead",3)})}function Uo(n,t,e,i,s,r,a){const{g:o,box:c,oval:l,mist:f,line:u,at:h,wash:d,gold:g}=n;h(t,e,i,()=>{u("M0-900V-69",null,"#422919",3.2);const _=Math.sin(a*2.1)*.5+.5;r&&(o.globalAlpha=r*(.8+_*.17),f(0,4,222,227,"#ffad339e"),o.globalAlpha=1);const M=u(s?"M-29-62C-74-44-75 47-28 65H28C74 47 75-44 29-62Z":"M-32-65H32L53-24L43 58L27 69H-25L-43 58L-53-24Z",d(-53,0,53,0,...s?["#651e14","#d43c1e","#f37631","#9e2116","#621a10"]:["#664e30","#b5a178","#caad81","#806349","#4b392b"]),ie,3);o.save(),o.clip(M),r&&(o.globalAlpha=r,f(-6,9,68,99,s?"#ffdf6dff":"#ffac3aff"),f(-4,11,38+_*3,63,"#fff9b4e8"),o.globalAlpha=1);for(let x=-2;x<=2;x++)s?u(`M${x*13} -63Q${x*35} 0 ${x*13} 64`,null,"#78231397",1.7):u(`M${x*16} -65L${x*26} -24 ${x*22} 58 ${x*13} 69`,null,"#4e271d",3);if(s)u("M-43-49Q0-39 43-49M-43 51Q0 40 43 51",null,"#f8ae4e",2),n.label("酒",0,1,53,"#7b2419");else{u("M-52-24H52M-45 56H45",null,"#522d1c",4),u("M-19 37Q-5-6 17-8M-4 8L-9-11",null,"#8d462e",1.6);for(const[x,v]of[[-10,-8],[13,-9],[6,0],[-8,19]])Rs(n,x,v,3,"#bd3e1c")}o.restore();for(const x of[-74,61])c(-34,x,68,12,"#381c13",ie),c(-35,x+4,70,4,g(-35,35));u("M0 70V103",null,"#532018",2),l(0,88,9,11,"#bc3720",ie);for(let x=-7;x<=7;x+=2)u(`M0 99Q${x} 120 ${x+Math.sin(a*1.7)*5} 158`,null,x%3?"#a9341e":"#e87329",2.4);u("M-5 102H5",null,_a,4)},Math.sin(a*.72)*.023)}function Ur(n,t,e,i,s,r,a,o){const{g:c,box:l,wood:f,at:u,oval:h,mist:d,wash:g}=n,_=137;l(t,e,i,s*_,"#211518",ie,5);for(let m=0;m<s;m++){const p=e+(m+1)*_;if(l(t,p-_,i,_,g(t,p-_,t,p,"#1f1316","#62341f","#341815")),o)for(let M=0;M<3;M++){const x=t+(M+.5)*i/3,v=i/3*(.96+.11*r());d(x,p-11,60,12,"#140b09"),a["item-wine"]?c.drawImage(a["item-wine"].image,x-v/2,p-v,v,v):h(x,p-v/2,v*.36,v*.42,"#7b3425")}else for(let M=0;M<2;M++){const x=t+i*(M?.735:.27);if((m+M)%3===0)Io(n,x,p-4,.51,!0);else if((m+M)%3===1)for(let v=0;v<6;v++)u(x+(r()-.5)*8,p-15*v-12,1,()=>{const E=i*.39;l(-E/2,-8,E,15,["#693f26","#294542","#393336"][v%3],ie),l(-E/2+5,-5,E-11,8,g(-E/2,0,E/2,0,"#84613c","#d4bd88","#957445")),l(-E/2+12,-7,5,12,"#453623")},(r()-.5)*.051);else for(let v=0;v<6;v++)u(x-44+18*v,p-8,1,()=>{const E=65+r()*52;l(0,-E,14,E,g(0,0,14,0,"#634727","#dbc38e","#b49361")),l(1,-E+3,12,13,"#58523c"),l(1,-22,12,14,"#555038")},v<2?-.13:.05)}f(t-4,p-10,i+8,19)}f(t-17,e,22,s*_+7,!0),f(t+i-6,e,22,s*_+7,!0),f(t-23,e-13,i+46,24)}function Yu(n,t,e,i,s,r){const{g:a,box:o,wood:c,oval:l,mist:f,wash:u,line:h,at:d}=n,g=Nl(76),{L:_,T:m,B:p,slim:M}=t,{wx:x,wy:v,radius:E}=t,T=s?"#686561":"#bf8858";o(-_,-m,_*2,m+p,u(-_,-m,_,p,"#3a251c",T,s?"#9d9887":"#ebc994",T,"#42291e"));for(let P=0;P<340;P++){const V=(g()-.5)*_*2,B=g()*m-m;l(V,B,g()*51,g()*24,g()>.55?"#311b1610":"#ffefc211")}c(-_,-m,2*_,Math.max(m-383,45));for(let P=-_;P<_;P+=160)o(P,-m,6,Math.max(m-383,39),"#241819"),h(`M${P+6} ${-m}v${Math.max(m-383,39)}`,null,"#eeae4c45");for(const P of[-1,1]){const V=P*(M?346:580);c(V-22,-m,46,m+p,!0),c(V-37,-32,72,23),o(V-18,-104,36,17,"#b77938",ie)}if(i)Ur(n,M?173:239,M?-343:-330,M?298:334,3,g,e,!0),Ur(n,-820,-340,319,3,g,e,!0);else{Ur(n,M?238:348,-293,M?196:225,3,g,e,!1),Ur(n,M?-463:-771,-230,M?190:218,3,g,e,!1);const P=M?-277:-395;o(P-70,-m,140,m+25,u(P-65,0,P+65,0,"#193333","#315350","#4d7261","#2b4d43","#132a28"));for(let V=0;V<7;V++){const B=P-48+16*V;h(`M${B} ${-m}Q${B-12} -90 ${P+10*V-34} 7`,null,"#a0c0a830",6)}o(P-71,-45,143,12,"#ae7944",ie)}const w=new Path2D;i?w.rect(x-E,v-E*.72,E*2,E*1.44):w.arc(x,v,E,0,Pa),h(w,"#e5cc99","#2e1711",45),h(w,null,"#764026",31),h(w,null,"#d19755",24),h(w,null,"#42241c",20),a.save(),a.clip(w);const C=s?i?["#435569","#d58966","#f3cb8f"]:["#738c98","#d9e2db","#e4dfcd"]:["#dcc083","#ffebc1","#f8e2b3"];o(x-E,v-E,E*2,E*2,u(x,v-E,x,v+77,...C)),f(x+49,v-57,182,143,"#fff5c6c9"),l(x+45,v-60,36,36,s?"#fff8de":"#f9834da1");function y(P,V,B,J,et,j){e[P]?.image&&(a.globalAlpha=j,a.drawImage(e[P].image,V,B,J,et),a.globalAlpha=1)}const S=x-E;if(y(s?"peaks":"hills",S-70,v-70,E*2.34,E*1.46,.55),i?(y("town",S-86,v-130,E*1.98,E*1.2,.73),y("bridge",x-91,v-64,E*1.44,E*.84,.92),s?y("plum",S-185,v-217,369,250,.97):y("maple",S-163,v-211,329,241,.94)):(y(s?"bare":"peach",S-94,v-155,E*1.73,E*1.44,.94),y(s?"pine":"bamboo",x-47,v-102,E*1.47,E*1.12,.92),y("hall",x+19,v-20,227,157,.86)),s&&o(S,v-E,E*2,E*2,i?"#88666532":"#7d94a421"),i){for(let V=-1;V<=1;V+=2)c(x+E*.62*V-8,v-E,16,E*2,!0);const P=E/8;for(let V=-8;V<=7;V++){const B=x+V*P,J=v-E*.73;h(`M${B} ${J}v47h${P}v-47M${B+P*.24} ${J}v35h${P*.52}v-35`,null,"#48251b",5)}c(S,v+E*.52,E*2,28)}else for(const P of[-1,1]){const V=x+P*E*.71;c(V-6,v-E,12,E*2,!0);for(let B=-4;B<5;B++)h(`M${V} ${v+B*36}h${P*80}`,null,"#562d20",6)}if(a.restore(),f(x,v+70,410,310,s?"#d2f3f333":"#ffe6a658"),i)c(x-E-41,-m,54,m+p,!0),c(x+E-12,-m,54,m+p,!0),c(x-E-43,v+E*.62,E*2+89,51),Uo(n,M?109:114,M?-276:-214,M?.66:.82,!0,1,0),Uo(n,M?-116:-281,M?-312:-238,.48,!0,.82,0);else{const P=M?242:288;o(P-46,-m,92,m-34,"#615139","#3e291b",2),o(P-37,-296,74,225,"#e8d4a6"),y("peaks",P-35,-194,71,79,.83),[..."听雨"].forEach((V,B)=>n.label(V,P+12,-264+B*35,27,"#473c2a")),o(P-22,-218,11,15,"#9a321e"),c(P-53,-45,106,13)}const R=i?-29:0;c(-_,R-7,_*2,36),o(-_,R+25,2*_,p,u(0,R,0,p,"#3a231a","#895637","#5a3320","#211919"));for(let P=-_*2;P<_*2;P+=106)h(`M${P} ${R+25}L${P*1.6} ${p}`,null,"#2a1b16a1",2);if(i){c(-_,20,2*_,22);for(let P=-5;P<6;P++)c(P*115,26,13,141,!0)}else Io(n,M?-295:-465,48,M?.77:1.11,s);const D=i?38:21,I=M?245:196,F=i?M?-96:-160:-_;h(`M${F+65} ${D}H${_}V${I}H${F-52}Z`,u(0,D,0,I,"#7b4126",s?"#996043":"#bd7741","#7f4425"),"#321812",3);const U=new Path2D(`M${F+65} ${D}H${_}V${I}H${F-52}Z`);a.save(),a.clip(U),f(x-25,D,692,266,s?"#c6e4ed65":"#ffd688ad");for(let P=0;P<460;P++){const V=g()*_*2-_,B=D+g()*(I-D);h(`M${V} ${B}q${43*g()} ${(g()-.5)*5} ${149*g()} ${(g()-.5)*4}`,null,g()>.48?"#31120e2c":"#ffe59c4a",g()*1.5)}for(let P=0;P<4;P++){const V=x+(P-1.5)*145;h(`M${V} ${D}h19l-180 ${I-D}h-41Z`,"#37150938")}for(let P=1;P<4;P++)c(F-60,D+P*(I-D)/4,_*2+100,2);a.restore(),o(F-52,I,_*2+55,p,i?"#46231b":"#4b2a22"),c(F-54,I,_*2+55,32);for(let P=F-50;P<_;P+=221)o(P+11,I+37,196,80,"#351b18","#ac733c",2),o(P+17,I+44,184,67,"#5a3020","#814b30",2),l(P+109,I+62,14,14,"#ab713b",ie),l(P+109,I+78,11,11,null,_a,4);if(i){const P=M?257:461,V=M?72:58;f(P,V+14,143,21,"#1c0d08d6"),y("item-wine",P-86,V-138,172,172,1),y("item-wine",P-165,V-106,127,127,.84),M||Io(n,-564,35,1.15,s)}else d(M?281:458,49,1,()=>{for(let V=-2;V<=2;V++)d(0,0,1,()=>{o(-4,-185,8,179,_a,ie,1),o(-5,-177,10,28,"#332720"),h("M-5-185L-7-198Q-4-211 5-219Q1-205 7-199L5-185Z","#382820")},V*.187);o(-36,-84,72,91,u(-38,0,37,0,"#563118","#cd9c5e","#78482a","#412517"),ie);for(const V of[-73,-65,-4,1])o(-37,V,74,4,"#4a2c1c")});if(e["item-tea"]&&!s)f(i?13:-13,89,92,15,"#341707b8"),y("item-tea",i?-51:-75,-16,128,128,1);else{const P=i?22:-20;f(P,82,66,14,"#341707b8"),h(`M${P-41} 42q0 43 41 43t41-43Z`,"#7d9a82",ie,2),l(P,42,41,10,"#435646","#f0daa0",3)}for(let P=0;P<19;P++){const V=(g()-.5)*1040,B=D+g()*(I-D);i&&V<F+23||l(V,B,g()*6+2,g()*3+1,s?"#b48853":"#d75d37",null,1,g()*2.4)}}function Zu(n,t,e,i,s,r,a,o){const{g:c,line:l,oval:f,box:u,wash:h,at:d,mist:g,label:_,gold:m,wood:p}=n,{slim:M,wx:x,wy:v,radius:E}=t,T=Nl(65);for(let w=0;w<52;w++){const C=T(),y=T(),S=((C+s*.024)%1-.5)*E*1.68,R=((y+s*(i?.13:.073))%1-.5)*E*1.38;f(x+S,v+R,i?2:4,i?2:2.2,i?"#fff9e9ed":"#d850388f",null,1,s*1.4+C*10)}if(e){const[w,C,y,S]=a,[R,D]=r[0];d(R,D,M?.75:1,()=>{l("M0-700V-59",null,"#482419",4),f(0,-58,13,14,"#af7637",ie,3),l("M-61 35Q-38 20-39-17Q-35-53 0-52Q36-52 38-21Q43 22 61 35Z",m(-61,61),ie,3),l("M-39-12H39M-43 12H43M-44 18H44",null,"#4f3926",3),f(0,34,61,10,"#38261b","#cb9550",3),l("M0 30V94",null,"#8a250f",4),f(0,52,10,12,_a,ie),u(-12,81,25,75,"#922d17",ie,2),[..."平安"].forEach((I,F)=>_(I,0,105+24*F,19,"#ffda8a"))},Math.sin(s*1.65)*.057+Math.sin(w*Pa*2)*.47*(1-w)),d(...r[1],M?.85:1,()=>{l("M-32-800V-69M32-800V-69",null,ie,5),c.scale(Math.max(.04,Math.abs(Math.cos(C*Math.PI))),1),u(-52,-93,104,193,h(-50,0,51,0,"#5a1d12","#96341d","#732519","#411911"),ie,4),u(-44,-83,88,176,"#4b2419","#d39346",2),u(-39,-78,78,166,"#652718","#c98a4e");const I=C<.5?i?"新酿":"老酒":i?"半炷香":"早";[...I].forEach((F,U)=>_(F,0,7+(U-(I.length-1)/2)*49,45,"#f6cf83"));for(let F of[-1,1])f(0,F*75+5,5,5,"#efc669")},-.04+.11*Math.sin(C*Math.PI)),d(...r[2],M?.79:1,()=>{c.translate(-57*y,41*y),g(-13,111,163,26,"#1a100ced");for(const I of[-1,1])p(I*93-11,-19,22,130,!0),p(I*74-9,-35,18,106,!0),p(I*85-13,-156,22,135,!0);for(let I=-2;I<=2;I++)p(I*27-5,-149,10,93,!0);l("M-113-164Q0-191 113-164L108-140Q0-162-108-140Z","#804022",ie,5),l("M-108-161Q0-184 107-161",null,"#edb668",2),p(-99,-74,198,18),p(-100,54,200,12),l("M-87-54H89L120-3H-120Z","#b46837",ie,4),p(-120,-9,240,26),i?l("M-65-30L54-19M-52-31L-46-20",null,"#5e2e17",2):(l("M-66-41H69L91-8H-89Z","#648576","#263a34",3),l("M-54-36H61L75-14H-61Z",null,"#f2c578",2),Rs(n,0,-24,6,"#f1ce79"))},-.038),d(...r[3],M?.75:1,()=>{g(-9,48,171,33,"#1c0d08ce"),u(-136,-58,272,134,"#48251b",ie,5),u(-128,-50,256,111,"#986334","#c29258",2);for(let I=-5;I<=5;I++){const F=I*22;l(`M${F} -49V61`,null,"#d4a166",3);const U=Vf(S*1.75-(I+5)*.072);for(let P=0;P<7;P++){if(i&&P===3&&I===-2)continue;const V=P<2?-42+11*P+(I%2?0:8)*U:10+(P-2)*11-(P-2<=Math.abs(I%4)?11*U:0);f(F,V,10.4,6,h(F,V-6,F,V+6,"#c49354",I===0?"#aa2512":"#593019","#2d160d"),ie,1.2)}}p(-132,-18,264,12);for(let I of[-1,1])for(let F of[-1,1])f(I*127,F*57+7,4,4,"#f5bf63",ie)},.059)}else{const[w,C,y,S]=a,[R,D]=r[0];Uo(n,R,D,M?.77:1.04,!1,w,s);const I=v-E-6+(1-C)*E*.69,F=E*.8;u(x-F,v-E-11,F*2,I-v+E+11,"#75462186");for(let U=v-E-10;U<I;U+=6)u(x-F,U,2*F,5,h(x-F,0,x+F,0,"#724124","#b78548","#ccaa74","#854d25"));p(x-F-8,I,F*2+16,16);for(const U of[-1,1]){const P=x+U*F*.71;if(l(`M${P} ${v-E-11}V${I+12}`,null,"#402515",2.6),U>0){const V=I+61+Math.sin(s*2)*4;l(`M${P} ${I+12}V${V}`,null,"#a4301c",3),f(P,V,7,9,"#b5351a",ie);for(let B=-6;B<=6;B+=2)l(`M${P} ${V+8}l${B} 31`,null,"#bc3a1a",3)}}d(...r[2],M?.89:1,()=>{g(-16,70,174,28,"#200f0adc"),c.save(),c.translate(0,-29),c.scale(1,.18+.82*y),u(-111,-91,222,98,"#73361d",ie,4),u(-103,-84,206,81,"#914224","#e6b568",2),u(-98,-78,196,70,"#782e1b","#c68c48",1.5);for(let U=-3;U<=3;U++)Rs(n,U*21,Math.cos(U)*11-41,6,"#ecbd72");c.restore(),l("M-112-30H110L134 7H-122Z","#4c2118","#aa5f33",3),y>.08&&d(0,0,y,()=>{for(let U=-2;U<=2;U++){const P=U*35;u(P-16,-25,29,34,["#a89060","#bd4323","#e6c792","#56868a","#244450"][U+2],ie),f(P-2,-24,14,6,"#edc78b",ie),f(P-2,-24,5,3,"#3f2116");for(let V=0;V<6;V++)l(`M${P-14} ${V*4-20}l25 3`,null,"#f6eac338")}for(const U of[0,1,2])l(`M-48 2L${-55+U*14} ${-53-U*3}`,null,"#c2c9b8",2);l("M-42-51q24-34 36-1T31 4",null,"#c9381d",2.4)}),u(-123,6,257,60,h(0,6,0,68,"#a94e27","#5a2419","#8c3a20"),ie,3),u(-124,5,259,7,"#c28041",ie),u(-124,54,259,9,"#502317",ie);for(const U of[-112,111])u(U,8,10,54,m(U,U+11),ie);u(-10,4,29,32,m(-10,17),ie),f(4,18,6,7,"#341912");for(const U of[-1,1])Rs(n,5+U*57,34,7,"#d0924d");y<1&&(c.save(),c.translate(0,-29),c.scale(1,1-y),l("M-112-2H110L135 38H-124Z","#ab532a",ie,3),l("M-98 5H101L113 29H-105Z",null,"#dfae68",1.8),c.restore())}),d(...r[3],M?.76:1,()=>{g(3,61,182,24,"#2d140cce");for(let U=2;U>=0;U--)d(0,12*U,1,()=>{u(-98,29,202,13,"#dcc48f",ie,2),l("M-80-50H94L104 30H-99Z","#194141","#301e19",3),u(30,-44,43,63,"#f1dcac","#9a8044"),[..."习字"].forEach((P,V)=>_(P,52,-27+V*24,22,ie));for(let P=0;P<4;P++)l(`M${-83-4*P} ${-39+P*18}l17 1`,null,"#eee1ae",2)},U*.058);if(S>.01){c.save(),c.scale(S,1);for(let U of[-1,1]){c.save(),c.scale(U,1),l("M0-59Q49-82 129-60L151 36Q78 13 0 39Z",h(0,0,145,0,"#bd9663","#f4dfa9","#efdaac","#d0a86e"),ie,2);for(let P=0;P<5;P++)l(`M${P*22+17} -59l6 78`,null,"#985c434f");c.restore()}for(let U=0;U<6;U++)_("剑",-27-U%3*36,-40+Math.floor(U/3)*35,25,"#49372a");l("M22-17Q57-58 96-17Q59 20 22-17ZM96-17L117-35V3Z",null,"#5f4331",3),f(42,-18,3,4,"#4f3525"),i&&(l("M83 11Q99-6 117 11Q99 25 83 11ZM117 11L128 2V17Z",null,"#886745",2.1),f(90,10,2,2,"#886745")),c.restore()}},-.078)}}function Ku({mount:n,room:t,chapter:e=0,sound:i,onClose:s,seen:r=[],onFind:a,art:o={}}){const c=t==="inn",l=e>=4,f=Qu[t].map(([j,ct,vt,tt,gt,X,Y])=>({id:t+"-"+(l?"late":"past")+"-"+j,verb:ct,title:l?gt:vt,text:l?X:tt,fx:Y})),u=new Set(r),h=[0,0,0,0],d=[0,0,0,0],g=document.createElement("div");g.className="rm-room"+(l?" rm-late":""),g.setAttribute("role","dialog"),g.setAttribute("aria-modal","true"),g.innerHTML=`
    <canvas class="rm-view" aria-hidden="true"></canvas>
    <div class="rm-grain"></div>
    <div class="rm-title"><span>${l?"经年":"旧时"}</span>${c?"扬州酒肆":"山中小屋"}</div>
    <button type="button" class="rm-back"><svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M23 14H4M13 5 4 14l9 9"/></svg>回到${c?"长街":"庭院"}</button>
    ${f.map(j=>`<button class="rm-spot" type="button" data-id="${j.id}" aria-label="${j.verb}"><i></i><span>${j.verb}</span></button>`).join("")}
    <div class="rm-note" aria-live="polite"><div><b></b><span></span></div><p></p></div>`,n.append(g);const _=g.querySelector(".rm-view"),m=_.getContext("2d"),p=document.createElement("canvas"),M=[...g.querySelectorAll(".rm-spot")],x=g.querySelector(".rm-note"),v=document.createElement("canvas");v.width=v.height=192;const E=v.getContext("2d"),T=Nl(472);for(let j=0;j<24500;j++)E.fillStyle=T()<.5?"#fffde1":"#341916",E.fillRect(T()*192,T()*192,1.2,1.2);g.querySelector(".rm-grain").style.backgroundImage="url("+v.toDataURL()+")";let w,C,y,S=performance.now(),R=0,D=!1;function I(){const j=g.clientWidth,ct=g.clientHeight;if(!j||!ct)return;const vt=Math.min(2,window.devicePixelRatio||1,2300/j);_.width=p.width=Math.round(j*vt),_.height=p.height=Math.round(ct*vt);const tt=j/ct<.96,gt=Math.min(j/(tt?755:1270),ct/(tt?1080:780)),X=j/2,Y=ct*(tt?.55:.53),_t=c?tt?-62:-109:tt?0:-42,Ft=c?tt?-208:-157:tt?-222:-155,At=c?tt?237:304:tt?195:178;w={L:X/gt+4,T:Y/gt+4,B:(ct-Y)/gt+4,unit:gt,ox:X,oy:Y,d:vt,w:j,h:ct,slim:tt,wx:_t,wy:Ft,radius:At},C=c?tt?[[-274,-232],[249,-221],[-179,101],[158,114]]:[[-446,-143],[367,-182],[-298,88],[200,93]]:tt?[[-266,-214],[110,-221],[-153,112],[151,131]]:[[-425,-146],[64,-160],[-243,91],[191,101]];const Ot=p.getContext("2d");Ot.setTransform(vt*gt,0,0,vt*gt,vt*X,vt*Y),Yu(fc(Ot),w,o,c,l),M.forEach((ue,N)=>{const[Jt,Rt]=C[N];ue.style.left=X+Jt*gt+"px",ue.style.top=Y+Rt*gt+"px",ue.style.width=Math.max(68,(N<2?128:211)*gt)+"px",ue.style.height=Math.max(63,(N===2&&c?180:123)*gt)+"px"})}function F(j){const ct=f[j];x.querySelector("b").textContent=ct?.title||"室中旧事",x.querySelector("span").textContent=f.filter(vt=>u.has(vt.id)).length+" / 4",x.querySelector("p").textContent=ct?.text||"轻点微光处，看看屋里的旧物。",M.forEach((vt,tt)=>{vt.classList.toggle("rm-seen",u.has(f[tt].id)),vt.setAttribute("aria-pressed",String(tt===j))})}M.forEach((j,ct)=>j.onclick=()=>{const vt=f[ct];d[ct]=1-d[ct],i?.play(vt.fx),u.has(vt.id)||(u.add(vt.id),a?.(vt.id,vt.title,vt.text)),F(ct)});function U(j){if(D)return;const ct=Math.min(.08,(j-S)/1e3);if(S=j,R+=ct,w){const{d:vt,unit:tt,ox:gt,oy:X}=w;m.setTransform(1,0,0,1,0,0),m.drawImage(p,0,0),m.setTransform(vt*tt,0,0,vt*tt,vt*gt,vt*X);for(let Y=0;Y<4;Y++)h[Y]+=Math.sign(d[Y]-h[Y])*Math.min(ct*1.49,Math.abs(d[Y]-h[Y]));Zu(fc(m),w,c,l,R,C,h.map(Vf))}y=requestAnimationFrame(U)}const P=new ResizeObserver(I);function V(j){if(j.key==="Escape")j.preventDefault(),j.stopImmediatePropagation(),et();else if(j.key==="Tab"){const ct=g.querySelector(".rm-back"),vt=M[3];j.shiftKey&&document.activeElement===ct&&(j.preventDefault(),vt.focus()),!j.shiftKey&&document.activeElement===vt&&(j.preventDefault(),ct.focus())}}const B=document.activeElement;function J(){D||(D=!0,cancelAnimationFrame(y),P.disconnect(),window.removeEventListener("keydown",V,!0),g.remove(),B?.focus?.({preventScroll:!0}))}function et(){D||(i?.play("page"),J(),s?.())}return g.addEventListener("keydown",j=>j.stopPropagation()),g.addEventListener("click",j=>j.stopPropagation()),g.querySelector(".rm-back").onclick=et,g.tabIndex=-1,g.focus({preventScroll:!0}),window.addEventListener("keydown",V,!0),P.observe(g),I(),F(-1),U(S),J}const as=[[-.65,"春风亭","inn",7,45,17,18],[8,"虹桥","bridge",14,76,49,15],[15,"东市","street",23,54,82,21],[24.35,"临江酒肆","wineshop",31,29,79,40,!0],[35.3,"桃溪居","house",41,58,48,44,!0],[40,"旧桃树","peach",49,34,16,40],[46,"落雁竹林","bamboo",54,78,19,63],[60,"折柳渡","boat",64,49,51,65],[69,"驿站","tavern",74,29,83,59],[75,"试剑坪","gate",82,70,76,86],[80.2,"马厩","horse",93,44,36,85]],uc=n=>'<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true"><path d="'+n+'"/></svg>';function hc(n,t){const e=document.createElement("canvas"),i=n[t]?.image;if(e.width=464,e.height=310,i){const s=Math.min(e.width/i.width,e.height/i.height),r=e.getContext("2d");r.imageSmoothingQuality="high",r.drawImage(i,(e.width-i.width*s)/2,e.height-i.height*s,i.width*s,i.height*s)}return e.setAttribute("aria-hidden","true"),e}function Ju(n,t,e,i,s,r){const a=Math.min(2,window.devicePixelRatio||1);n.width=e*a,n.height=i*a;const o=n.getContext("2d");o.scale(a,a);let c=2609;const l=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296;function f(_,m,p,M,x){const v=t[_]?.image;v&&(o.globalAlpha=x,o.drawImage(v,e*(m-M/2),i*p-M*e*v.height/v.width,M*e,M*e*v.height/v.width))}function u(_,m,p,M,x=[]){o.globalAlpha=M,o.lineWidth=p,o.strokeStyle=m,o.lineJoin=o.lineCap="round",o.setLineDash(x),o.stroke(_)}o.globalAlpha=.56,o.fillStyle="#ce5334",o.beginPath(),o.arc(e*(r?.31:.126),i*.105,Math.min(e*.043,i*.088),0,Math.PI*2),o.fill();for(let _=0;_<(r?5:9);_++)f(_%2?"peaks":"hills",_/(r?4:8),.1+l()*.22,(r?.54:.24)+l()*.16,.09+l()*.19);f("city",.017,.97,r?.49:.28,.18),f("peaks",.938,1.08,r?.65:.42,.21),f("maple",.99,.966,r?.28:.145,.34),f("pine",.014,.945,r?.22:.13,.47),f("hills",.47,1.11,.28,.15);const h=new Path2D;for(const[_,m]of[[1,-1],[7,1]]){const[p,M]=s[_],x=r?e*.16:e*.083,v=r?i*.32:i*.61;h.moveTo(p-x*m,M-v),h.bezierCurveTo(p+x*m,M-v*.6,p-x*m,M-v*.26,p,M),h.bezierCurveTo(p+x*m,M+v*.4,p-x*m,M+v*.54,p+m*x*.5,M+v)}const d=Math.min(e*.077,i*.1);for(let _=0;_<12;_++)u(h,"#528c88",d*(1.32-_*.067),.023);for(let _=0;_<52;_++)o.save(),o.translate((l()-.5)*d,(l()-.5)*d),u(h,_%2?"#568580":"#fffbe6",.3+l(),.26,[l()*11+3,l()*13+9]),o.restore();const g=new Path2D;for(const[_,m]of s)g.lineTo(_,m);u(g,"#97662e",9,.13),u(g,"#fff0c9",6,.93),u(g,"#94562e",1.9,.78,[1.4,5]),o.setLineDash([]);for(let _=0;_<1700;_++)o.globalAlpha=l()*.17,o.fillStyle=_%2?"#8a6841":"#fffee5",o.fillRect(l()*e,l()*i,.5+l()**3*12,.5+l());o.globalAlpha=1}function ju({id:n,title:t,description:e}){const i=t+e;return/糖|山楂/.test(i)?"item-candy":/马|缰/.test(i)?"horse":/竹/.test(i)?"bamboo":/剑|丝线/.test(i)?"item-tassel":/桃|花枝/.test(i)?"peach":/船|渡/.test(i)?"boat":/衣|绣/.test(i)?"item-coat":/茶/.test(i)?"item-tea":/桥|鲤/.test(i)?"bridge":String(n).startsWith("home-")?"house":String(n).startsWith("inn-")?"wineshop":"street"}function th({art:n={},x:t=0,chapter:e=0,goal:i,label:s,notes:r=[],onGo:a,onClose:o}){const c=document.createElement("dialog");c.className="at-scroll",c.setAttribute("aria-label","江湖全图与见闻小记"),c.innerHTML=`
    <div class="at-roller"></div>
    <section class="at-paper" tabindex="-1" autofocus>
      <div class="at-head">
        <div class="at-brand"><span>江<br>湖</span><small></small></div>
        <div class="at-tabs">
          <button class="at-tab" aria-pressed="true">江湖全图</button>
          <button class="at-tab" aria-pressed="false">见闻小记<small></small></button>
        </div>
        <button class="at-close" aria-label="关闭舆图">${uc("M5 5l14 14M19 5L5 19")}</button>
      </div>
      <section class="at-map" aria-label="沿途地点">
        <canvas class="at-scenery" aria-hidden="true"></canvas>
        <span class="at-me" role="img" aria-label="你在这里"></span>
        <button class="at-star"></button>
      </section>
      <section class="at-notes" hidden>
        <div class="at-list" aria-label="小记目录"></div>
        <article class="at-leaf" aria-live="polite"></article>
      </section>
      <footer class="at-foot">
        <span class="at-here"><i class="at-me"></i>所在</span>
        <span class="at-tip">点选地名，即可动身前往</span>
        <button class="at-go"><i></i><span></span>${uc("M3 12h18m-6-6 6 6-6 6")}</button>
      </footer>
    </section>
    <div class="at-roller"></div>`;const l=y=>c.querySelector(y),f=l(".at-map"),u=l(".at-notes"),h=l(".at-list"),d=l(".at-leaf"),g=[...c.querySelectorAll(".at-tab")],_=l(".at-map .at-me"),m=l(".at-star"),p=Number.isFinite(i),M=s||"下一站";l(".at-brand small").textContent=["第一折","第二折","第三折","第四折","第五折","第六折","尾声"][e]||"",l(".at-tab small").textContent=r.length,l(".at-go span").textContent="主线 · "+M,m.title="前往主线 · "+M,m.setAttribute("aria-label",m.title),l(".at-go").hidden=m.hidden=!p;let x=!1;const v=(y,S=!1)=>{x||(x=!0,w.disconnect(),c.open&&c.close(),c.remove(),Number.isFinite(y)?S?a?.(y,!0):a?.(y):o?.())},E=as.map(([y,S,R,,,,,D])=>{const I=document.createElement("button");return I.className="at-place",I.innerHTML="<i></i><span>"+S+"</span>"+(D?"<small>可入内</small>":""),I.prepend(hc(n,R)),I.setAttribute("aria-label","前往"+S+(D?"，可入内":"")),I.onclick=()=>v(y),f.append(I),I});function T(){const y=f.clientWidth,S=f.clientHeight;if(!y||!S)return;const R=y<S*1.05,D=R?5:3;f.classList.toggle("at-vertical",R);const I=R?Math.min(y*.296,S*.187):Math.min(y*.124,S*.346);f.style.setProperty("--at-size",I+"px");const F=(B,[J,et])=>{B.style.left=J+"px",B.style.top=et+"px"},U=as.map((B,J)=>{const et=[y*B[D]/100,S*B[D+1]/100];return F(E[J],et),et});function P(B){const J=as.findIndex(j=>j[0]>=B);if(J<0)return U.at(-1);if(J===0)return U[0];const et=(B-as[J-1][0])/(as[J][0]-as[J-1][0]);return U[J].map((j,ct)=>U[J-1][ct]*(1-et)+j*et)}const V=P(t);if(F(_,V),p){const B=P(i);F(m,B),m.classList.toggle("at-near",Math.hypot(V[0]-B[0],V[1]-B[1])<30)}Ju(l(".at-scenery"),n,y,S,U,R)}const w=new ResizeObserver(T);function C(y){const S=r[y],R=S?ju(S):"hills",D=document.createElement("h3"),I=document.createElement("p");D.textContent=S?.title||"小记尚空",I.textContent=S?.description||"沿街听一段闲谈，进屋翻一件旧物。路上遇见的故事，都会记在这里。",d.replaceChildren(hc(n,R),D,I),d.scrollTop=0;for(const[F,U]of[...h.children].entries())U.setAttribute("aria-pressed",String(F===y))}r.length||u.classList.add("at-empty"),r.forEach(({id:y,title:S},R)=>{const D=document.createElement("button");D.textContent=S,D.dataset.note=y,D.onclick=()=>C(R),h.append(D)}),C(0),g.forEach((y,S)=>{y.onclick=()=>{g.forEach((R,D)=>R.setAttribute("aria-pressed",String(S===D))),f.hidden=S===1,u.hidden=S===0,l(".at-foot").hidden=S===1}}),l(".at-close").onclick=()=>v(),m.onclick=l(".at-go").onclick=()=>v(i,!0),c.oncancel=y=>{y.preventDefault(),v()},c.onclose=()=>v(),c.onkeydown=y=>{y.stopPropagation(),y.key==="Escape"&&(y.preventDefault(),v())},c.onclick=y=>{y.stopPropagation(),y.target===c&&v()},document.body.append(c),c.showModal(),w.observe(f)}const No=[[-.68,14.08,39.44],[44.35,48.57,52.54],[55.96,58.31,62.3],[68.29,74.14,79.43],[26.48,24.35,21.88],[34.85,40.13,46.61],[60]];function Gf(n){for(const[t,e,i]of[[-5.7,"扬州城门","market"],[4,"春风亭","river"],[12.46,"虹桥","river"],[20.81,"扬州东市","market"],[28.34,"临江酒肆","inn"],[37.91,"桃溪居","home"],[42.4,"桃花旧庭","home"],[51.1,"落雁竹林","grove"],[56,"山门","yard"],[65.92,"折柳渡","river"],[71.6,"驿站","market"],[78,"试剑坪","yard"],[100,"马厩","yard"]])if(n<t)return{name:e,sound:i}}const va=[[-7.1,"看城榜","榜上的人","卖字先生只收一文钱，便替我把名字写上了榜。等到真有人识得我的名字，榜上早贴了别的告示。","一张旧榜","我在城榜前站了一会儿。那卖字先生的儿子把笔递过来，问我可还要写那两个字。"],[1.52,"听茶声","半盏茶","她把第一盏茶倒进我的杯里，又悄悄倒回去一半。小孩子的手，一盏烫茶端不稳。","茶钱","摊主说，有人搁了几枚铜钱在这儿，说是替一个端不稳茶的小孩付的。"],[8,"倚栏观鱼","一尾红鲤","桥下的鲤鱼只认她那把油纸伞。她把伞交给我，果然，一群红影子都跟着我走。","桥下","我在桥上撑了半天伞。水里只有我的倒影。"],[15.04,"买糖葫芦","多一颗","卖糖人认得她。她每回来，总要挑一串最长的，再讨一颗，自己尝尝酸不酸。","不裹糖的山楂","我说，来两串。他照旧在最长的那串上多添了一颗。我捏着竹签，不知该把那一颗留给谁。"],[19.58,"听街谈","说书人","说书先生讲到一柄飞剑破开江水，我听得挪不动脚。散了场，她说，明儿先学怎么把剑收回鞘里。","书里的剑客","今日说的，竟是我的故事。听客问，这剑是谁教的？先生抚尺一敲，便换了下一场。"],[24.35,"进酒肆","inn"],[35.3,"进住所","home"],[31.06,"叩门环","叩三声","两长一短，是我和师父约好的暗号。只要这样敲，她便知道是谁。","锈门环","两长一短。隔着门，听见积雪从屋檐上滑下来。"],[40.13,"看树下","桃枝","她在树干上划了一道，量我长得有多高。后来我偷偷踮了一次脚。她也没戳破。","树上的刻痕","旧刻痕还在。比我当年踮起脚画的那一道又高了一寸，刻着「明年」两个字。"],[46.72,"折竹叶","竹叶哨","一片竹叶，半天也没吹响。她说没事，山里静得很，再小的声音她也听得见。","隔山回音","竹叶哨倒是吹得响了。等了一会儿，只有对山回了我一声。"],[53.2,"试剑三式","剑上霜","收腕，横剑，剑尖朝下。山风吹了三遍，袖子还是空的。","旧招式","收剑时才察觉，我连拇指抵住剑格的习惯，都同她一模一样。"],[60,"问船期","摆渡钱","船家说，她给了来回两程的钱。从这头到那头，哪怕今日不回，明日也还算数。","末班船","船家换了新蓑衣，开口问我，这一趟要不要等个人。"],[69.02,"添马草","青苜蓿","她总把最嫩的那捆留到最后。她说，好马也会认家。","一把马草","掌柜把马草递来，我下意识伸出两只手，一只手接草，一只手替她拎缰绳。"],[75,"与同门切磋","点到即止","师父说，比快容易。停在离衣袖一寸的地方，才最难。","剑尖一寸","我收住三剑。来人怔了怔，说这三招，多年前也有人陪他练过。"],[80.29,"替马拂尘","马鬃上的花","马鬃里落了一朵小花。她叫我猜，这一路走来它可知道，自己也曾穿过花衣裳。","旧马","它走得慢了。我把手搁在它颈边，陪它走过最后一小段。"]],Wf=Math.PI*2,Fl=n=>Math.min(1,Math.max(0,n)),Ri=n=>(1-Math.cos(Math.PI*Fl(n)))/2;function Rr(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}function Ol(n,t,e=1){const i=document.createElement("canvas");i.width=Math.round(n*e),i.height=Math.round(t*e);const s=i.getContext("2d");return s.scale(e,e),s.lineCap=s.lineJoin="round",s}function Bt(n,t,e,i,s=1){const r=typeof t=="string"?new Path2D(t):t;e&&(n.fillStyle=e,n.fill(r)),i&&(n.strokeStyle=i,n.lineWidth=s,n.stroke(r))}function Ee(n,t,e,i,s,r,a,o=1,c=0){const l=new Path2D;l.ellipse(t,e,i,s,c,0,Wf),Bt(n,l,r,a,o)}function nn(n,t,e,i,s,...r){const a=n.createLinearGradient(t,e,i,s);return r.forEach((o,c)=>a.addColorStop(c/(r.length-1),o)),a}function yn(n,t,e,i,s,r){n.save(),n.translate(t,e),n.scale(i,s);const a=n.createRadialGradient(0,0,0,0,0,1);a.addColorStop(0,r),a.addColorStop(1,r.slice(0,7)+"00"),n.fillStyle=a,n.fillRect(-1,-1,2,2),n.restore()}function xa(n,t,e,i,s,r=0){for(let a=0;a<5;a++){const o=a*Wf/5+r;Ee(n,t+i*Math.cos(o),e+i*Math.sin(o),i*.98,i*.67,s,null,1,o+.14)}Ee(n,t,e,i*.52,i*.54,"#e89c47")}function Fo(n,t,e,i,s,r,a){const o=t+i*Math.cos(s),c=e+i*Math.sin(s),l=t+(o-t)*.62+(a()-.5)*i*.29,f=e+(c-e)*.35,u=r<2?"#5a3a2a":"#3e291e";Bt(n,`M${t} ${e}L${l} ${f} ${o} ${c}`,null,u,r*r*.59+.82),r>1&&a()>.21&&Bt(n,`M${t} ${e-r}L${l} ${f-r} ${o} ${c-r*.55}`,null,"#fff1d8c7",r*.9),r>0?(Fo(n,o,c,i*(.7+a()*.14),s+(a()-.49)*.97,r-1,a),Fo(n,l,f,i*(.58+a()*.21),s+1.24*(a()>.45?1:-1),r-1,a)):(a()>.14&&xa(n,o,c,1.5+a()*3.2,a()<.38?"#cf5934":"#922814",a()),a()>.69&&xa(n,l,f,3.4,"#be3725",a()))}function js(n,t,e,i,s){n.save(),n.translate(t,e),n.scale(i,i),Bt(n,"M-87 4H92V125H-87Z",s),Bt(n,"M-141-12Q-77 3-48-53Q-36-49 0-53Q45-48 53-54Q78-4 134-13L118 2Q0 26-125 0Z",s),Bt(n,"M-139-14Q-76-3-47-55Q-12-49 52-56Q78-4 134-14Q88 6 46-41Q16-38-44-40Q-76-1-139-14Z","#ffeed681"),Bt(n,"M-137-6Q-69 7 0 3T130-7M-54-57L-56-65M56-57L61-64",null,s,4);for(let r=-68;r<76;r+=20)n.fillStyle="#ffd99c75",n.fillRect(r,23,9,24);n.restore()}function eh(n,t,e,i){n.save(),n.translate(t,e),n.scale(i,i),Bt(n,"M0-450V-68M0 62V131",null,"#391b10",3),yn(n,0,4,168,180,"#ffaf4fb3");const s=nn(n,-47,0,47,0,"#7b2313","#e0541c","#ff9944","#c13a17","#77180c");Bt(n,"M-28-60C-62-44-62 37-26 62H26C62 37 62-44 28-60Z",s,"#70311c",2);for(let r=-2;r<=2;r++)Bt(n,`M${r*12} -58Q${r*30} -6 ${r*12} 59`,null,"#7220108a",1.5);Bt(n,"M-38-48Q0-36 38-48M-38 48Q0 35 38 48",null,"#f9b552",3);for(const r of[-68,57])n.fillStyle="#311c13",n.fillRect(-27,r,54,11),n.fillStyle="#c48336",n.fillRect(-29,r+5,58,3);Ee(n,0,82,8,9,"#ab2812");for(let r=-8;r<9;r+=2)Bt(n,`M0 89Q${r} 116 ${r+1} 148`,null,"#982316",2);n.restore()}function nh(n,t,e,i,s){const r=Ol(n,t,e),a=Rr(501),o=Math.min(n/1170,t/710);r.fillStyle=nn(r,0,0,0,i,"#ae8a6b","#f1c88f","#ffdda3","#f7ddbd","#c5ad8d"),r.fillRect(0,0,n,t),yn(r,n*.39,i*.52,n*.56,i*.84,"#fff8dfed"),yn(r,n*.67,i*.6,170*o,174*o,"#ffed98ea"),Ee(r,n*.67,i*.6,47*o,47*o,"#fff4be");for(let m=0;m<4;m++){r.beginPath(),r.moveTo(-1,i);for(let p=0;p<=n+4;p+=4){const M=(.67+m*.079)*i+(Math.sin(p*.014+m*8)*17+Math.cos(p*.033+m)*6+a()*6)*o;r.lineTo(p,M)}r.lineTo(n+4,i),r.fillStyle=["#9c79672e","#b0856861","#8b72605e","#77746260"][m],r.fill()}const c=Math.min(1,n/760);for(let m=0;m<11;m++)js(r,n*(m/9-.055),i-20*c-a()*51*c,(.52+a()*.35)*c,"#72574a70");js(r,n*.79,i-68*c,.86*c,"#564134b2"),js(r,n*.79,i-115*c,.61*c,"#564134b2"),js(r,n*.79,i-151*c,.38*c,"#564134b2"),Bt(r,`M${n*.79} ${i-169*c}v${-40*c}`,null,"#564134b2",2*c),js(r,n*.11,i-34*c,1.19*c,"#684437ba"),r.fillStyle=nn(r,0,i*.52,0,i,"#fff2c700","#ffe5bd9e"),r.fillRect(0,i*.52,n,i*.5);const l=Math.min(n*.85,t*1.56),f=(n-l)/2,u=n<t;Fo(r,n-f+(u?19:10),i*(u?.718:.62),Math.min(n*.12,t*.22),-2.5,5,a),eh(r,f+l*.09,i*(u?.278:.354),Math.max(.44,o*.93));const h=nn(r,0,0,0,i,"#291b15","#754125","#361e14");r.fillStyle=h,r.fillRect(0,0,f,i),r.fillRect(n-f,0,f,i);for(const m of[-1,1]){r.save(),m===1&&(r.translate(n,0),r.scale(-1,1)),r.translate(f,0);const p=Math.max(14,Math.min(42,f*.57)),M=p*.25;r.fillStyle="#2b160d",r.fillRect(-p*.38,0,.74*p,i),r.fillStyle="#be7140",r.fillRect(p*.19,0,.087*p,i);for(let x=-p;x>-f-p;x-=p*1.63){r.fillStyle=nn(r,x,0,x+p,0,"#6d341a","#bd692e","#8a411b"),r.fillRect(x,0,p,i);for(let v=0;v<i;v+=p*2.7)r.fillStyle="#30180e",r.fillRect(x,v,p,M),r.strokeStyle="#391d0f",r.lineWidth=M*.6,r.strokeRect(x+p*.25,v+p*.6,p*.5,p*1.54)}r.restore()}const d=Math.max(11,23*o);r.fillStyle=h,r.fillRect(0,0,n,d*1.55),r.fillRect(0,i-d*2,n,d*2),r.fillStyle="#b57744",r.fillRect(0,i-d*2,n,3),r.fillRect(0,d*1.5,n,2);const g=l*.064,_=d*1.55;for(let m=f;m<n-f-g*.6;m+=g)Bt(r,`M${m} ${_}v${_}h${g}v${-_}M${m+g*.2} ${_}v${_*.61}h${g*.6}v${-_*.61}`,null,"#4e2a16",Math.max(3,o*7));yn(r,n*.46,i*.48,l*.38,i*.58,"#fff6cd61"),r.fillStyle=nn(r,0,i,0,t,"#935336","#bc7843","#8f4924","#5c301f","#2c1a15"),r.fillRect(0,i,n,t-i),yn(r,n*.45,i,n*.51,s*323,"#ffd080dd");for(let m=0;m<740;m++){const p=i+a()*(t-i),M=a()*n,x=(.014+a()**3*.29)*n,v=(a()-.5)*9;Bt(r,`M${M} ${p}q${x*.5} ${v} ${x} ${v*.19}`,null,a()<.4?"#ffcc871f":"#401f151a",a()*1.7)}for(let m=1;m<=4;m++){const p=i+(t-i)*(m*.166+m*m*.014);Bt(r,`M-10 ${p}Q${n*.34} ${p-4} ${n+10} ${p+3}`,null,"#3219138a",m+1),Bt(r,`M-10 ${p+3}Q${n*.34} ${p} ${n+10} ${p+6}`,null,"#ffce732e",1.7)}for(const m of[.24,.67,.735,.97,1.13]){const p=m*n;Bt(r,`M${p} ${i}h${n*.029}l${-n*.31} ${t-i}h${-n*.066}Z`,"#33140c38")}yn(r,n*.5,t*1.1,n*.63,t*.32,"#281810f9");for(let m=0;m<4;m++){const p=n*(m<2?.13:.83)+(a()-.5)*s*124,M=i+s*(167+a()*94);Ee(r,p,M,13*s,6*s,"#44241765"),Ee(r,p,M-2,10*s,5*s,"#95261c",null,1,a()-.4),Ee(r,p-3,M-3,4*s,2*s,"#f17d4f")}return r.canvas}function ih(){const n=Ol(430,381,2),t=Rr(66);n.translate(236,224);const e="#211f18",i=nn(n,-63,0,62,0,"#91542f","#ffd99a","#c48b46","#935b22","#60391d"),s=nn(n,-112,0,110,0,"#463d2a","#6c8e78","#385750","#172f30","#161f1c"),r=nn(n,-45,0,42,0,"#f4d591","#88a186","#477465","#28463d","#132824"),a=nn(n,-170,-77,-191,52,"#fbe4ae","#79947a","#293f38","#152823");Bt(n,"M34-117C153-194 219-49 131 21Q111 36 99 60L72 23C139 0 175-130 44-93Z",s,e,3),Bt(n,"M45-111C147-182 211-42 127 16",null,"#c3b681",3),Bt(n,"M58-94C139-132 170-39 98 10",null,"#ffe3a793",3),Bt(n,"M-51 42C-205 37-117-48-221-53L-219-69C-118-80-161 9-57-7Z",a,e,3),Bt(n,"M-214-64C-130-73-168 10-60-1",null,"#eecf87",3),Bt(n,"M-210-58C-134-63-179 18-63 11",null,"#ffc063a6",1.4),Bt(n,"M-220-69L-219-53M-213-69L-212-53",null,"#a57334",3.5),Bt(n,"M-65 102L-63 131Q0 147 63 131L65 102Z",s,e,3),Bt(n,"M-62 124Q0 141 62 124",null,i,4);const o=new Path2D("M-42-148Q-22-88-65-55C-134-4-133 99-57 121Q0 137 60 120C130 93 139-5 65-55Q25-85 41-148Z");Bt(n,o,s,e,3.5),n.save(),n.clip(o),n.fillStyle=r,n.fillRect(-60,-152,120,86),n.fillStyle=nn(n,0,-86,0,-51,"#334f44","#47594c00"),n.fillRect(-62,-86,124,36),yn(n,-70,-19,111,108,"#a5c6a7bf"),yn(n,2,113,118,76,"#cb783846");for(let c=0;c<470;c++){const l=t()*240-120,f=t()*251-130;Ee(n,l,f,t()*1.2,t()*2.4,t()<.4?"#ffebb32b":"#11211727")}Bt(n,"M-31-137Q-18-94-50-61Q-71-47-89-18Q-52-48-31-72Q-17-92-20-135Z","#fff8d160"),Bt(n,"M-110 41Q-104-12-73-32M-104 48Q-100 88-71 104",null,"#fff1bbba",3.5),Bt(n,"M-58-76Q0-48 56-76M-72-71Q0-39 73-71M-88 99Q0 132 91 98M-87 106Q0 139 87 106",null,i,2.5),Bt(n,"M100 51Q32 50 16 18L-9-4Q-43-9-74-32L-17-8L-27-39L-8-9Q20 3 54 32Q76 11 67-18L75-4L69 21L84 11L66 35Z","#d7a755"),Bt(n,"M89 58Q43 54 12 34Q-19 13-46 28L-77 56L-46 33L-9 21M37 29Q24 14 32-22M-47 27L-70 10",null,i,2.5);for(const[c,l,f]of[[-49,21,9],[-75,14,4],[-72,45,5],[-36,-20,5],[-12,-5,7],[26,-6,5],[69,9,7],[78,20,4],[-31,38,5],[27,55,8],[55,52,3],[-2,80,4]])xa(n,c,l,f,t()>.31?"#f3d6a2":"#e89453",t());return Bt(n,"M-86 74Q-61 58-41 63T7 58M-77 78Q-54 65-26 72",null,"#bf914e",2),n.restore(),Bt(n,"M-44-145H44V-129Q0-118-44-129Z",i,e,2.4),Bt(n,"M-50-145L-48-158Q-33-162-18-169L-8-181H10L19-168Q34-160 49-158L50-145Q0-134-50-145Z",r,e,3),Bt(n,"M-49-152Q0-143 48-152M-22-168Q0-164 21-168",null,i,3),Ee(n,0,-185,13,12,i,e,2),Ee(n,-5,-190,4,3,"#fff1bc"),Bt(n,"M-37-116Q-6-104 37-116M-37-110Q4-95 39-110",null,"#7b1c0d",5),Bt(n,"M-35-114Q0-104 35-114",null,"#ee7340",2.4),Ee(n,22,-109,11,9,"#a93517","#6b210d",2),n.canvas}function dc(n,t=!1){const e=Rr(19);Bt(n,"M-57 72L-54 99Q0 116 54 99L57 72Z",nn(n,-55,0,54,0,"#dbb075","#9d6b3d","#673f22","#382015"),"#3d2418",2);const i=new Path2D("M-122 0Q-102 96 0 99Q101 96 122 0Q0 48-122 0Z"),s=nn(n,-107,8,95,83,"#ffdb94","#f5d49c","#dbb979","#87633f","#4a3222");Bt(n,i,s,"#462a18",3),n.save(),n.clip(i);const r=nn(n,-90,0,97,0,"#496464","#263f45","#202d27");Bt(n,"M-130 6Q0 64 130 6M-130 13Q0 69 130 13M-99 67Q0 109 99 67M-88 78Q0 113 88 78",null,r,3),Bt(n,"M-85 61Q-54 40-9 61Q11 69 44 54L81 43M-59 53L-36 73L-15 81M6 65L-4 80",null,r,2);for(let o=-3;o<=3;o++){const c=o*24,l=62-o*o*1.5+e()*6;xa(n,c,l,e()*3+3.5,r,e()*2),Ee(n,c+9,l+5,7,1.9,r,null,1,-e()*.97)}Bt(n,"M-109 12Q-96 57-69 70",null,"#ffedac96",6),n.restore();const a=nn(n,-42,-25,5,32,"#7a5639","#a87d53","#ebc488","#ffe7ac");Ee(n,0,0,122,26,a,"#59442b",3),Ee(n,0,0,117,23,null,"#ffe5a6",4),Ee(n,0,0,113,21,null,"#6e5335",1.6),t&&(Ee(n,0,9,88,11,"#9f6038"),Ee(n,-15,9,58,6,"#e6a74a"))}function sh(n,t){if(t<=0)return;const e=Ri(t/.7);n.save(),n.translate(-90,146),n.save(),n.translate(-43,111),n.scale(Ri((t-.3)/1.22),Ri((t-.3)/.78)),Bt(n,"M53-10C89 7 26 25-26 21S-105 34-111 13C-117-8-77-7-68-6Q-33-11 53-10Z","#652906ad","#f4aa4c8a",1.6),Bt(n,"M-63 15Q-31 5 4 14M-104 8Q-95 3-83 6M-61 20L-36 18",null,"#ffdb7f",2),n.restore(),n.save();const i=new Path2D;if(i.rect(-122,-32,250,e*151),n.clip(i),Bt(n,"M-87 13Q-82 20-77 27Q-72 36-73 46C-73 58-61 69-63 81T-66 111H-53Q-58 97-55 84C-51 67-66 60-60 44Q-61 22-47 21Z","#b5610ba8","#843a09a1",2),Bt(n,"M-78 20Q-66 33-69 43C-71 66-53 64-60 83L-61 103M-53 22Q-60 29-60 39M-30 22Q-34 44-25 63",null,"#ffd572",3),Bt(n,"M-69 20Q-58 31-66 52M-30 40L-28 58",null,"#fff6c9",1.7),n.restore(),t>.39&&t<1.61){const s=(t-.39)*2.5%1;Ee(n,-25,64+s*s*46,2.3,5,"#ffc251"),Ee(n,-25,111,3+s*24,3+s*2,null,`rgba(255,225,150,${(1-s)*.85})`,1.5)}n.restore()}function rh(n,t,e,i,s){const r=Fl((t-.91)/7.77);if(!r||t<0)return;const a=146+14*(1-r),o=40+r*73,c=6+r*15;Ee(n,-90,a,o,c,nn(n,-90,a-c,-90,a+c,"#a65310","#db8421","#ebad46","#f9dc8a"));const l=Math.sin(t*7)*1.8;if(Ee(n,-127,a,19*r,2,"#ffedab"),Ee(n,-140,a-7,8*r,1,"#fff8d7"),t<11.5)for(const f of[0,.5]){const u=(t*2.6+f)%1;Ee(n,-92+l,a,o*u,c*u*.72,null,`rgba(255,254,218,${(1-u)*.88*(1-Ri((t-9.48)/1.3))})`,1.9)}if(e>0){const f=-91+l,u=`M${i} ${s}Q${f-12} ${s+12} ${f} ${a-2}`;Bt(n,u,null,"#aa591fa1",7*e),Bt(n,u,null,"#ffdc79",4.5*e),Bt(n,u,null,"#fff8d7",1.9*e);for(let h=0;h<6;h++){const d=(t*3.1+h*.265)%1;Ee(n,f+d*(12+h*2)*(h%2?-1:1),a-(d-d*d)*(32+6*h),1.9*e,2.3*e,"#fff6bd")}}t>9.55&&t<9.94&&Ee(n,i-7,s+(t-9.55)**2*(a-s)*6.5,2.5,5,"#ffed98")}const Ha=[[.52,`闻砚的剑，
真快啊。`],[2.57,`快？难在剑尖
停的那三分。`],[4.98,`我还见过一个人，
这么收剑。`],[7.38,"谁？"],[8.45,"沈照溪。"]];function ah(n){const t=document.createElement("div");t.className="tv-scene",t.innerHTML=`<canvas class="tv-view" aria-hidden="true"></canvas>
    <div class="tv-grain"></div>
    <div class="tv-voices" aria-live="polite"></div>`,t.innerHTML+=`<div class="tv-ctrl">
      <button class="tv-action" type="button">斟酒</button>
      <div class="tv-hint">${matchMedia("(pointer:coarse)").matches?"把酒壶拖向碗，或轻点斟酒":"拖动酒壶，或按空格斟酒"}</div>
    </div>`,n.append(t);const e=t.querySelector("canvas"),i=e.getContext("2d"),s=t.querySelector(".tv-voices"),r=Ol(168,168),a=Rr(113),o=Array.from({length:156},()=>({x:a(),y:a(),s:a(),v:.7+a()}));for(let p=0;p<18280;p++)r.fillStyle=a()>.47?"#47250e":"#fff4ca",r.fillRect(a()*168,a()*168,1,1);t.querySelector(".tv-grain").style.backgroundImage="url("+r.canvas.toDataURL()+")";const c=ih();let l,f,u,h,d,g;function _(){l=t.clientWidth,f=t.clientHeight,!(!l||!f)&&(u=Math.min(2,window.devicePixelRatio||1,2400/l),e.width=Math.round(l*u),e.height=Math.round(f*u),i.setTransform(u,0,0,u,0,0),d=Math.min(l/888,f/799),h=f*.53,g=nh(l,f,u,h,d))}_();function m(p,M,x){if(!g||!l||!f)return;i.clearRect(0,0,l,f),i.drawImage(g,0,0,l,f);const v=Math.min(l*.82,f*1.53);for(const I of o){const F=l/2+((I.x+x*.027*I.v)%1-.5)*v+Math.sin(I.v*x)*4,U=(I.y+x*.087*I.v)%1;U<.12||U>.9||Ee(i,F,h*U,.6+I.s*1.98,.6+I.s*2.23,"#fff9ecdf")}i.save(),i.translate(l*.5,h),i.scale(d,d),yn(i,-338,154,132,25,"#260e0aec"),i.save(),i.translate(-308,73),i.scale(.71,.71),dc(i,!0),i.restore(),yn(i,-142,246,199,33,"#260e0ace"),yn(i,-86,245,101,16,"#1d0b07ff"),i.save(),i.translate(-90,146),dc(i),i.restore();const E=Math.max(0,p-8.45),T=E>0?Math.sin(E*35)*Math.exp(-E*2.35):0,w=-.91*M-.05*T,C=234-129*M+5*T,y=102-217*M-Math.sin(M*Math.PI)*37,S=C-218*Math.cos(w)+64*Math.sin(w),R=y-218*Math.sin(w)-64*Math.cos(w),D=Ri((p-.91)/.17)*(1-Ri((p-9.23)/.36));rh(i,p,D,S,R),sh(i,p-8.64),i.globalAlpha=1-M*.84,yn(i,212,235,190+M*63,31,"#2a0c09dd"),yn(i,233,238,110,16,"#260e0aff"),i.globalAlpha=1,i.translate(C,y),i.rotate(w),i.drawImage(c,-236,-224,430,381),i.translate(22,-108),i.rotate(-w+Math.sin(x*3.9)*.036+.21*Math.sin(M*Math.PI)),Bt(i,"M0 0Q-6 20 1 45",null,"#ad2914",3),Ee(i,1,43,6,8,"#b6321a","#6d2213",2);for(let I=-7;I<=7;I+=2)Bt(i,`M1 49Q${I} 73 ${I*1.6-3} ${98+I*.5}`,null,I%3?"#8d1c0d":"#dd5231",3);return Bt(i,"M-5 52H6M-5 55H6",null,"#f3b450",2),i.restore(),D}return{root:t,canvas:e,chatter:s,draw:m,resize:_,get unit(){return d}}}function oh({mount:n,sound:t,onDone:e}){const i=ah(n),{root:s,canvas:r,chatter:a}=i,o=s.querySelector(".tv-ctrl"),c=s.querySelector(".tv-action"),l=new AbortController,f={signal:l.signal},u=new ResizeObserver(i.resize);u.observe(s);const h=Rr(950);let d,g="ready",_=0,m=0,p=0,M=0,x=performance.now(),v=0,E=0,T,w=!1;function C(){if(!t.enabled||!t.ctx||!t.tone||document.hidden)return;const F=t.ctx.currentTime;t.tone(F,896,894,.55,.048),t.tone(F,1536,1534,.32,.043),t.tone(F,132,60,.13,.082),t.rustle?.(F,.09,.09,2500,700)}function y(F){if(!F||!t.enabled||!t.ctx||!t.tone||document.hidden)return;const U=t.ctx.currentTime;if(U<E)return;E=U+.046+h()*.052;const P=310+_*21+h()*480;t.tone(U,P,P*(1.26+h()*.38),.082+h()*.053,(.014+h()*.017)*F),t.rustle?.(U,.19,.085*F,2100+h()*1450,850,1.9),h()<.13&&t.tone(U,P*.33,P*.52,.135,.034*F)}function S(){if(g==="ready")M=p,g="pour",_=0,C();else if(g==="wait")g="return",_=0;else return;o.hidden=!0,s.classList.add("tv-busy"),T=null}function R(F){const U=document.createElement("div");U.className="tv-whisper tv-line-"+F,U.textContent="「"+Ha[F][1]+"」",a.append(U),F===4&&s.classList.add("tv-hush")}function D(F){if(l.signal.aborted)return;const U=Math.min(.1,Math.max(0,(F-x)/1e3));if(x=F,document.hidden){d=requestAnimationFrame(D);return}_+=U,m+=U*(g==="pour"&&_>8.45?.22:1);let P=0,V=0;if(g==="ready")P=p;else if(g==="pour")P=M+(1-M)*Ri(_/.94),V=_,v<Ha.length&&_>=Ha[v][0]&&R(v++),_>10.55&&(g="wait",_=0,c.textContent="搁下酒壶",o.querySelector(".tv-hint").textContent="",o.hidden=!1,s.classList.remove("tv-busy"));else if(V=10.55+_,P=1,g==="return"&&(P=1-Ri(_/.87),_>.85&&!w&&(w=!0,C()),_>1.03&&s.classList.add("tv-exit"),_>1.62)){I(),e?.();return}y(i.draw(V,P,m)),d=requestAnimationFrame(D)}function I(){l.abort(),cancelAnimationFrame(d),u.disconnect(),s.remove()}return c.addEventListener("click",S,f),s.addEventListener("click",F=>F.stopPropagation(),f),r.addEventListener("pointerdown",F=>{F.button||T||!["ready","wait"].includes(g)||(r.setPointerCapture(F.pointerId),T={id:F.pointerId,x:F.clientX,y:F.clientY})},f),r.addEventListener("pointermove",F=>{T?.id!==F.pointerId||g!=="ready"||(p=Fl((T.x-F.clientX+(T.y-F.clientY)*.7)/(i.unit*171))*.87)},f),r.addEventListener("pointerup",F=>{if(T?.id!==F.pointerId)return;const U=F.clientX-T.x,P=F.clientY-T.y;(g==="wait"||p>.12||Math.hypot(U,P)<20)&&S(),T=null,p=0},f),r.addEventListener("lostpointercapture",()=>{T=null,p=0},f),document.addEventListener("visibilitychange",()=>{s.classList.toggle("tv-paused",document.hidden)},f),window.addEventListener("keydown",F=>{!["Space","Enter","NumpadEnter"].includes(F.code)||F.altKey||F.metaKey||F.ctrlKey||(F.preventDefault(),F.stopImmediatePropagation(),F.repeat||S())},{...f,capture:!0}),d=requestAnimationFrame(D),I}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Bl="180",lh=0,pc=1,ch=2,Xf=1,qf=2,oi=3,Pi=0,mn=1,sn=2,Ci=0,Cs=1,mc=2,gc=3,_c=4,fh=5,$i=100,uh=101,hh=102,dh=103,ph=104,mh=200,gh=201,_h=202,vh=203,Oo=204,Bo=205,xh=206,Mh=207,Sh=208,yh=209,bh=210,Eh=211,Th=212,Ah=213,wh=214,zo=0,ko=1,Ho=2,Ns=3,Vo=4,Go=5,Wo=6,Xo=7,zl=0,Rh=1,Ch=2,Li=0,Lh=1,Ph=2,Dh=3,Ih=4,Uh=5,Nh=6,Fh=7,$f=300,Fs=301,Os=302,qo=303,$o=304,Da=306,Ma=1e3,Yi=1001,Qo=1002,Vn=1003,Oh=1004,Nr=1005,Qn=1006,Va=1007,Zi=1008,Jn=1009,Qf=1010,Yf=1011,_r=1012,kl=1013,ts=1014,fi=1015,Cr=1016,Hl=1017,Vl=1018,vr=1020,Zf=35902,Kf=35899,Jf=1021,jf=1022,Hn=1023,xr=1026,Mr=1027,tu=1028,Gl=1029,eu=1030,Wl=1031,Xl=1033,oa=33776,la=33777,ca=33778,fa=33779,Yo=35840,Zo=35841,Ko=35842,Jo=35843,jo=36196,tl=37492,el=37496,nl=37808,il=37809,sl=37810,rl=37811,al=37812,ol=37813,ll=37814,cl=37815,fl=37816,ul=37817,hl=37818,dl=37819,pl=37820,ml=37821,gl=36492,_l=36494,vl=36495,xl=36283,Ml=36284,Sl=36285,yl=36286,Bh=3200,zh=3201,ql=0,kh=1,bi="",dn="srgb",Bs="srgb-linear",Sa="linear",Me="srgb",os=7680,vc=519,Hh=512,Vh=513,Gh=514,nu=515,Wh=516,Xh=517,qh=518,$h=519,xc=35044,Qh=35048,Mc="300 es",Yn=2e3,ya=2001;class Xs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ga=Math.PI/180,bl=180/Math.PI;function qs(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]).toLowerCase()}function se(n,t,e){return Math.max(t,Math.min(e,n))}function Yh(n,t){return(n%t+t)%t}function Wa(n,t,e){return(1-e)*n+e*t}function tr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function hn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class yt{constructor(t=0,e=0){yt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Lr{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],f=i[s+2],u=i[s+3];const h=r[a+0],d=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=f,t[e+3]=u;return}if(o===1){t[e+0]=h,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==h||l!==d||f!==g){let m=1-o;const p=c*h+l*d+f*g+u*_,M=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const E=Math.sqrt(x),T=Math.atan2(E,p*M);m=Math.sin(m*T)/E,o=Math.sin(o*T)/E}const v=o*M;if(c=c*m+h*v,l=l*m+d*v,f=f*m+g*v,u=u*m+_*v,m===1-o){const E=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=E,l*=E,f*=E,u*=E}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],c=i[s+1],l=i[s+2],f=i[s+3],u=r[a],h=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+f*u+c*d-l*h,t[e+1]=c*g+f*h+l*u-o*d,t[e+2]=l*g+f*d+o*h-c*u,t[e+3]=f*g-o*u-c*h-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),f=o(s/2),u=o(r/2),h=c(i/2),d=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=h*f*u+l*d*g,this._y=l*d*u-h*f*g,this._z=l*f*g+h*d*u,this._w=l*f*u-h*d*g;break;case"YXZ":this._x=h*f*u+l*d*g,this._y=l*d*u-h*f*g,this._z=l*f*g-h*d*u,this._w=l*f*u+h*d*g;break;case"ZXY":this._x=h*f*u-l*d*g,this._y=l*d*u+h*f*g,this._z=l*f*g+h*d*u,this._w=l*f*u-h*d*g;break;case"ZYX":this._x=h*f*u-l*d*g,this._y=l*d*u+h*f*g,this._z=l*f*g-h*d*u,this._w=l*f*u+h*d*g;break;case"YZX":this._x=h*f*u+l*d*g,this._y=l*d*u+h*f*g,this._z=l*f*g-h*d*u,this._w=l*f*u-h*d*g;break;case"XZY":this._x=h*f*u-l*d*g,this._y=l*d*u-h*f*g,this._z=l*f*g+h*d*u,this._w=l*f*u+h*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],f=e[6],u=e[10],h=i+o+u;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(i>o&&i>u){const d=2*Math.sqrt(1+i-o-u);this._w=(f-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){const d=2*Math.sqrt(1+o-i-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+f)/d}else{const d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,f=e._w;return this._x=i*f+a*o+s*l-r*c,this._y=s*f+a*c+r*o-i*l,this._z=r*f+a*l+i*c-s*o,this._w=a*f-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),f=Math.atan2(l,o),u=Math.sin((1-e)*f)/l,h=Math.sin(e*f)/l;return this._w=a*u+this._w*h,this._x=i*u+this._x*h,this._y=s*u+this._y*h,this._z=r*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(t=0,e=0,i=0){k.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),f=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+c*l+a*u-o*f,this.y=i+c*f+o*l-r*u,this.z=s+c*u+r*f-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Xa.copy(this).projectOnVector(t),this.sub(Xa)}reflect(t){return this.sub(Xa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xa=new k,Sc=new Lr;class te{constructor(t,e,i,s,r,a,o,c,l){te.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){const f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=c,f[6]=i,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],f=i[4],u=i[7],h=i[2],d=i[5],g=i[8],_=s[0],m=s[3],p=s[6],M=s[1],x=s[4],v=s[7],E=s[2],T=s[5],w=s[8];return r[0]=a*_+o*M+c*E,r[3]=a*m+o*x+c*T,r[6]=a*p+o*v+c*w,r[1]=l*_+f*M+u*E,r[4]=l*m+f*x+u*T,r[7]=l*p+f*v+u*w,r[2]=h*_+d*M+g*E,r[5]=h*m+d*x+g*T,r[8]=h*p+d*v+g*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8];return e*a*f-e*o*l-i*r*f+i*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8],u=f*a-o*l,h=o*c-f*r,d=l*r-a*c,g=e*u+i*h+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*l-f*i)*_,t[2]=(o*i-s*a)*_,t[3]=h*_,t[4]=(f*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(i*c-l*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(qa.makeScale(t,e)),this}rotate(t){return this.premultiply(qa.makeRotation(-t)),this}translate(t,e){return this.premultiply(qa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const qa=new te;function iu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ba(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Zh(){const n=ba("canvas");return n.style.display="block",n}const yc={};function Sr(n){n in yc||(yc[n]=!0,console.warn(n))}function Kh(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const bc=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ec=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jh(){const n={enabled:!0,workingColorSpace:Bs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Me&&(s.r=di(s.r),s.g=di(s.g),s.b=di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Me&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?Sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Sr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Sr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Bs]:{primaries:t,whitePoint:i,transfer:Sa,toXYZ:bc,fromXYZ:Ec,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:t,whitePoint:i,transfer:Me,toXYZ:bc,fromXYZ:Ec,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),n}const de=Jh();function di(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ls(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ls;class jh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ls===void 0&&(ls=ba("canvas")),ls.width=t.width,ls.height=t.height;const s=ls.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ls}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ba("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=di(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(di(e[i]/255)*255):e[i]=di(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let td=0;class $l{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=qs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push($a(s[a].image)):r.push($a(s[a]))}else r=$a(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function $a(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ed=0;const Qa=new k;class cn extends Xs{constructor(t=cn.DEFAULT_IMAGE,e=cn.DEFAULT_MAPPING,i=Yi,s=Yi,r=Qn,a=Zi,o=Hn,c=Jn,l=cn.DEFAULT_ANISOTROPY,f=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=qs(),this.name="",this.source=new $l(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Qa).x}get height(){return this.source.getSize(Qa).y}get depth(){return this.source.getSize(Qa).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$f)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ma:t.x=t.x-Math.floor(t.x);break;case Yi:t.x=t.x<0?0:1;break;case Qo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ma:t.y=t.y-Math.floor(t.y);break;case Yi:t.y=t.y<0?0:1;break;case Qo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=$f;cn.DEFAULT_ANISOTROPY=1;class ke{constructor(t=0,e=0,i=0,s=1){ke.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],f=c[4],u=c[8],h=c[1],d=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(f-h)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,v=(d+1)/2,E=(p+1)/2,T=(f+h)/4,w=(u+_)/4,C=(g+m)/4;return x>v&&x>E?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=T/i,r=w/i):v>E?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=T/s,r=C/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=w/r,s=C/r),this.set(i,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(h-f)*(h-f));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-_)/M,this.z=(h-f)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class nd extends Xs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new cn(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Qn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new $l(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class es extends nd{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class su extends cn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class id extends cn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pr{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Fn):Fn.fromBufferAttribute(r,a),Fn.applyMatrix4(t.matrixWorld),this.expandByPoint(Fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fr.copy(i.boundingBox)),Fr.applyMatrix4(t.matrixWorld),this.union(Fr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fn),Fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(er),Or.subVectors(this.max,er),cs.subVectors(t.a,er),fs.subVectors(t.b,er),us.subVectors(t.c,er),_i.subVectors(fs,cs),vi.subVectors(us,fs),Ni.subVectors(cs,us);let e=[0,-_i.z,_i.y,0,-vi.z,vi.y,0,-Ni.z,Ni.y,_i.z,0,-_i.x,vi.z,0,-vi.x,Ni.z,0,-Ni.x,-_i.y,_i.x,0,-vi.y,vi.x,0,-Ni.y,Ni.x,0];return!Ya(e,cs,fs,us,Or)||(e=[1,0,0,0,1,0,0,0,1],!Ya(e,cs,fs,us,Or))?!1:(Br.crossVectors(_i,vi),e=[Br.x,Br.y,Br.z],Ya(e,cs,fs,us,Or))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ni=[new k,new k,new k,new k,new k,new k,new k,new k],Fn=new k,Fr=new Pr,cs=new k,fs=new k,us=new k,_i=new k,vi=new k,Ni=new k,er=new k,Or=new k,Br=new k,Fi=new k;function Ya(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Fi.fromArray(n,r);const o=s.x*Math.abs(Fi.x)+s.y*Math.abs(Fi.y)+s.z*Math.abs(Fi.z),c=t.dot(Fi),l=e.dot(Fi),f=i.dot(Fi);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}const sd=new Pr,nr=new k,Za=new k;class Ia{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):sd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;nr.subVectors(t,this.center);const e=nr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(nr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Za.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(nr.copy(t.center).add(Za)),this.expandByPoint(nr.copy(t.center).sub(Za))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ii=new k,Ka=new k,zr=new k,xi=new k,Ja=new k,kr=new k,ja=new k;class rd{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ii.copy(this.origin).addScaledVector(this.direction,e),ii.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ka.copy(t).add(e).multiplyScalar(.5),zr.copy(e).sub(t).normalize(),xi.copy(this.origin).sub(Ka);const r=t.distanceTo(e)*.5,a=-this.direction.dot(zr),o=xi.dot(this.direction),c=-xi.dot(zr),l=xi.lengthSq(),f=Math.abs(1-a*a);let u,h,d,g;if(f>0)if(u=a*c-o,h=a*o-c,g=r*f,u>=0)if(h>=-g)if(h<=g){const _=1/f;u*=_,h*=_,d=u*(u+a*h+2*o)+h*(a*u+h+2*c)+l}else h=r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*c)+l;else h=-r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*c)+l;else h<=-g?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+h*(h+2*c)+l):h<=g?(u=0,h=Math.min(Math.max(-r,-c),r),d=h*(h+2*c)+l):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+h*(h+2*c)+l);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ka).addScaledVector(zr,h),d}intersectSphere(t,e){ii.subVectors(t.center,this.origin);const i=ii.dot(this.direction),s=ii.dot(ii)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c;const l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(i=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(i=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),f>=0?(r=(t.min.y-h.y)*f,a=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,a=(t.min.y-h.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-h.z)*u,c=(t.max.z-h.z)*u):(o=(t.max.z-h.z)*u,c=(t.min.z-h.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ii)!==null}intersectTriangle(t,e,i,s,r){Ja.subVectors(e,t),kr.subVectors(i,t),ja.crossVectors(Ja,kr);let a=this.direction.dot(ja),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;xi.subVectors(this.origin,t);const c=o*this.direction.dot(kr.crossVectors(xi,kr));if(c<0)return null;const l=o*this.direction.dot(Ja.cross(xi));if(l<0||c+l>a)return null;const f=-o*xi.dot(ja);return f<0?null:this.at(f/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Le{constructor(t,e,i,s,r,a,o,c,l,f,u,h,d,g,_,m){Le.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,f,u,h,d,g,_,m)}set(t,e,i,s,r,a,o,c,l,f,u,h,d,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=f,p[10]=u,p[14]=h,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Le().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/hs.setFromMatrixColumn(t,0).length(),r=1/hs.setFromMatrixColumn(t,1).length(),a=1/hs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const h=a*f,d=a*u,g=o*f,_=o*u;e[0]=c*f,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=h-_*l,e[9]=-o*c,e[2]=_-h*l,e[6]=g+d*l,e[10]=a*c}else if(t.order==="YXZ"){const h=c*f,d=c*u,g=l*f,_=l*u;e[0]=h+_*o,e[4]=g*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*f,e[9]=-o,e[2]=d*o-g,e[6]=_+h*o,e[10]=a*c}else if(t.order==="ZXY"){const h=c*f,d=c*u,g=l*f,_=l*u;e[0]=h-_*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*f,e[9]=_-h*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const h=a*f,d=a*u,g=o*f,_=o*u;e[0]=c*f,e[4]=g*l-d,e[8]=h*l+_,e[1]=c*u,e[5]=_*l+h,e[9]=d*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const h=a*c,d=a*l,g=o*c,_=o*l;e[0]=c*f,e[4]=_-h*u,e[8]=g*u+d,e[1]=u,e[5]=a*f,e[9]=-o*f,e[2]=-l*f,e[6]=d*u+g,e[10]=h-_*u}else if(t.order==="XZY"){const h=a*c,d=a*l,g=o*c,_=o*l;e[0]=c*f,e[4]=-u,e[8]=l*f,e[1]=h*u+_,e[5]=a*f,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*f,e[10]=_*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ad,t,od)}lookAt(t,e,i){const s=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Mi.crossVectors(i,xn),Mi.lengthSq()===0&&(Math.abs(i.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Mi.crossVectors(i,xn)),Mi.normalize(),Hr.crossVectors(xn,Mi),s[0]=Mi.x,s[4]=Hr.x,s[8]=xn.x,s[1]=Mi.y,s[5]=Hr.y,s[9]=xn.y,s[2]=Mi.z,s[6]=Hr.z,s[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],f=i[1],u=i[5],h=i[9],d=i[13],g=i[2],_=i[6],m=i[10],p=i[14],M=i[3],x=i[7],v=i[11],E=i[15],T=s[0],w=s[4],C=s[8],y=s[12],S=s[1],R=s[5],D=s[9],I=s[13],F=s[2],U=s[6],P=s[10],V=s[14],B=s[3],J=s[7],et=s[11],j=s[15];return r[0]=a*T+o*S+c*F+l*B,r[4]=a*w+o*R+c*U+l*J,r[8]=a*C+o*D+c*P+l*et,r[12]=a*y+o*I+c*V+l*j,r[1]=f*T+u*S+h*F+d*B,r[5]=f*w+u*R+h*U+d*J,r[9]=f*C+u*D+h*P+d*et,r[13]=f*y+u*I+h*V+d*j,r[2]=g*T+_*S+m*F+p*B,r[6]=g*w+_*R+m*U+p*J,r[10]=g*C+_*D+m*P+p*et,r[14]=g*y+_*I+m*V+p*j,r[3]=M*T+x*S+v*F+E*B,r[7]=M*w+x*R+v*U+E*J,r[11]=M*C+x*D+v*P+E*et,r[15]=M*y+x*I+v*V+E*j,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],f=t[2],u=t[6],h=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*o*h+i*l*h+s*o*d-i*c*d)+_*(+e*c*d-e*l*h+r*a*h-s*a*d+s*l*f-r*c*f)+m*(+e*l*u-e*o*d-r*a*u+i*a*d+r*o*f-i*l*f)+p*(-s*o*f-e*c*u+e*o*h+s*a*u-i*a*h+i*c*f)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8],u=t[9],h=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],M=u*m*l-_*h*l+_*c*d-o*m*d-u*c*p+o*h*p,x=g*h*l-f*m*l-g*c*d+a*m*d+f*c*p-a*h*p,v=f*_*l-g*u*l+g*o*d-a*_*d-f*o*p+a*u*p,E=g*u*c-f*_*c-g*o*h+a*_*h+f*o*m-a*u*m,T=e*M+i*x+s*v+r*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/T;return t[0]=M*w,t[1]=(_*h*r-u*m*r-_*s*d+i*m*d+u*s*p-i*h*p)*w,t[2]=(o*m*r-_*c*r+_*s*l-i*m*l-o*s*p+i*c*p)*w,t[3]=(u*c*r-o*h*r-u*s*l+i*h*l+o*s*d-i*c*d)*w,t[4]=x*w,t[5]=(f*m*r-g*h*r+g*s*d-e*m*d-f*s*p+e*h*p)*w,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*p-e*c*p)*w,t[7]=(a*h*r-f*c*r+f*s*l-e*h*l-a*s*d+e*c*d)*w,t[8]=v*w,t[9]=(g*u*r-f*_*r-g*i*d+e*_*d+f*i*p-e*u*p)*w,t[10]=(a*_*r-g*o*r+g*i*l-e*_*l-a*i*p+e*o*p)*w,t[11]=(f*o*r-a*u*r-f*i*l+e*u*l+a*i*d-e*o*d)*w,t[12]=E*w,t[13]=(f*_*s-g*u*s+g*i*h-e*_*h-f*i*m+e*u*m)*w,t[14]=(g*o*s-a*_*s-g*i*c+e*_*c+a*i*m-e*o*m)*w,t[15]=(a*u*s-f*o*s+f*i*c-e*u*c-a*i*h+e*o*h)*w,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,f=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,f*o+i,f*c-s*a,0,l*c-s*o,f*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,f=a+a,u=o+o,h=r*l,d=r*f,g=r*u,_=a*f,m=a*u,p=o*u,M=c*l,x=c*f,v=c*u,E=i.x,T=i.y,w=i.z;return s[0]=(1-(_+p))*E,s[1]=(d+v)*E,s[2]=(g-x)*E,s[3]=0,s[4]=(d-v)*T,s[5]=(1-(h+p))*T,s[6]=(m+M)*T,s[7]=0,s[8]=(g+x)*w,s[9]=(m-M)*w,s[10]=(1-(h+_))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=hs.set(s[0],s[1],s[2]).length();const a=hs.set(s[4],s[5],s[6]).length(),o=hs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],On.copy(this);const l=1/r,f=1/a,u=1/o;return On.elements[0]*=l,On.elements[1]*=l,On.elements[2]*=l,On.elements[4]*=f,On.elements[5]*=f,On.elements[6]*=f,On.elements[8]*=u,On.elements[9]*=u,On.elements[10]*=u,e.setFromRotationMatrix(On),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Yn,c=!1){const l=this.elements,f=2*r/(e-t),u=2*r/(i-s),h=(e+t)/(e-t),d=(i+s)/(i-s);let g,_;if(c)g=r/(a-r),_=a*r/(a-r);else if(o===Yn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ya)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Yn,c=!1){const l=this.elements,f=2/(e-t),u=2/(i-s),h=-(e+t)/(e-t),d=-(i+s)/(i-s);let g,_;if(c)g=1/(a-r),_=a/(a-r);else if(o===Yn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===ya)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const hs=new k,On=new Le,ad=new k(0,0,0),od=new k(1,1,1),Mi=new k,Hr=new k,xn=new k,Tc=new Le,Ac=new Lr;class Un{constructor(t=0,e=0,i=0,s=Un.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],f=s[9],u=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Tc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ac.setFromEuler(this),this.setFromQuaternion(Ac,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Un.DEFAULT_ORDER="XYZ";class ru{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ld=0;const wc=new k,ds=new Lr,si=new Le,Vr=new k,ir=new k,cd=new k,fd=new Lr,Rc=new k(1,0,0),Cc=new k(0,1,0),Lc=new k(0,0,1),Pc={type:"added"},ud={type:"removed"},ps={type:"childadded",child:null},to={type:"childremoved",child:null};class Ke extends Xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ke.DEFAULT_UP.clone();const t=new k,e=new Un,i=new Lr,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Le},normalMatrix:{value:new te}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=Ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ru,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.multiply(ds),this}rotateOnWorldAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.premultiply(ds),this}rotateX(t){return this.rotateOnAxis(Rc,t)}rotateY(t){return this.rotateOnAxis(Cc,t)}rotateZ(t){return this.rotateOnAxis(Lc,t)}translateOnAxis(t,e){return wc.copy(t).applyQuaternion(this.quaternion),this.position.add(wc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rc,t)}translateY(t){return this.translateOnAxis(Cc,t)}translateZ(t){return this.translateOnAxis(Lc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Vr.copy(t):Vr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(ir,Vr,this.up):si.lookAt(Vr,ir,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),ds.setFromRotationMatrix(si),this.quaternion.premultiply(ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pc),ps.child=t,this.dispatchEvent(ps),ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ud),to.child=t,this.dispatchEvent(to),to.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pc),ps.child=t,this.dispatchEvent(ps),ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,t,cd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,fd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),f=a(t.images),u=a(t.shapes),h=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const c=[];for(const l in o){const f=o[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Ke.DEFAULT_UP=new k(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Bn=new k,ri=new k,eo=new k,ai=new k,ms=new k,gs=new k,Dc=new k,no=new k,io=new k,so=new k,ro=new ke,ao=new ke,oo=new ke;class kn{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Bn.subVectors(t,e),s.cross(Bn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Bn.subVectors(s,e),ri.subVectors(i,e),eo.subVectors(t,e);const a=Bn.dot(Bn),o=Bn.dot(ri),c=Bn.dot(eo),l=ri.dot(ri),f=ri.dot(eo),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const h=1/u,d=(l*c-o*f)*h,g=(a*f-o*c)*h;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ai.x),c.addScaledVector(a,ai.y),c.addScaledVector(o,ai.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return ro.setScalar(0),ao.setScalar(0),oo.setScalar(0),ro.fromBufferAttribute(t,e),ao.fromBufferAttribute(t,i),oo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ro,r.x),a.addScaledVector(ao,r.y),a.addScaledVector(oo,r.z),a}static isFrontFacing(t,e,i,s){return Bn.subVectors(i,e),ri.subVectors(t,e),Bn.cross(ri).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Bn.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return kn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return kn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return kn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return kn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return kn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;ms.subVectors(s,i),gs.subVectors(r,i),no.subVectors(t,i);const c=ms.dot(no),l=gs.dot(no);if(c<=0&&l<=0)return e.copy(i);io.subVectors(t,s);const f=ms.dot(io),u=gs.dot(io);if(f>=0&&u<=f)return e.copy(s);const h=c*u-f*l;if(h<=0&&c>=0&&f<=0)return a=c/(c-f),e.copy(i).addScaledVector(ms,a);so.subVectors(t,r);const d=ms.dot(so),g=gs.dot(so);if(g>=0&&d<=g)return e.copy(r);const _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(i).addScaledVector(gs,o);const m=f*g-d*u;if(m<=0&&u-f>=0&&d-g>=0)return Dc.subVectors(r,s),o=(u-f)/(u-f+(d-g)),e.copy(s).addScaledVector(Dc,o);const p=1/(m+_+h);return a=_*p,o=h*p,e.copy(i).addScaledVector(ms,a).addScaledVector(gs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const au={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},Gr={h:0,s:0,l:0};function lo(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class re{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=i,de.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=de.workingColorSpace){if(t=Yh(t,1),e=se(e,0,1),i=se(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=lo(a,r,t+1/3),this.g=lo(a,r,t),this.b=lo(a,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=dn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){const i=au[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=di(t.r),this.g=di(t.g),this.b=di(t.b),this}copyLinearToSRGB(t){return this.r=Ls(t.r),this.g=Ls(t.g),this.b=Ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return de.workingToColorSpace(tn.copy(this),t),Math.round(se(tn.r*255,0,255))*65536+Math.round(se(tn.g*255,0,255))*256+Math.round(se(tn.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(tn.copy(this),e);const i=tn.r,s=tn.g,r=tn.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let c,l;const f=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=f<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=dn){de.workingToColorSpace(tn.copy(this),t);const e=tn.r,i=tn.g,s=tn.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Si),this.setHSL(Si.h+t,Si.s+e,Si.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Si),t.getHSL(Gr);const i=Wa(Si.h,Gr.h,e),s=Wa(Si.s,Gr.s,e),r=Wa(Si.l,Gr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const tn=new re;re.NAMES=au;let hd=0;class $s extends Xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=qs(),this.name="",this.type="Material",this.blending=Cs,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oo,this.blendDst=Bo,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(i.blending=this.blending),this.side!==Pi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Oo&&(i.blendSrc=this.blendSrc),this.blendDst!==Bo&&(i.blendDst=this.blendDst),this.blendEquation!==$i&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ns&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(i.stencilFail=this.stencilFail),this.stencilZFail!==os&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ts extends $s{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ve=new k,Wr=new yt;let dd=0;class Gn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=xc,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Wr.fromBufferAttribute(this,e),Wr.applyMatrix3(t),this.setXY(e,Wr.x,Wr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=tr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=hn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=tr(e,this.array)),e}setX(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=tr(e,this.array)),e}setY(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=tr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=tr(e,this.array)),e}setW(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),i=hn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),i=hn(i,this.array),s=hn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),i=hn(i,this.array),s=hn(s,this.array),r=hn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xc&&(t.usage=this.usage),t}}class ou extends Gn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class lu extends Gn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Te extends Gn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let pd=0;const Rn=new Le,co=new Ke,_s=new k,Mn=new Pr,sr=new Pr,Ze=new k;class fn extends Xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(iu(t)?lu:ou)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new te().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,e,i){return Rn.makeTranslation(t,e,i),this.applyMatrix4(Rn),this}scale(t,e,i){return Rn.makeScale(t,e,i),this.applyMatrix4(Rn),this}lookAt(t){return co.lookAt(t),co.updateMatrix(),this.applyMatrix4(co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Te(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ia);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const i=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];sr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ze.addVectors(Mn.min,sr.min),Mn.expandByPoint(Ze),Ze.addVectors(Mn.max,sr.max),Mn.expandByPoint(Ze)):(Mn.expandByPoint(sr.min),Mn.expandByPoint(sr.max))}Mn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ze.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ze));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)Ze.fromBufferAttribute(o,l),c&&(_s.fromBufferAttribute(t,l),Ze.add(_s)),s=Math.max(s,i.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<i.count;C++)o[C]=new k,c[C]=new k;const l=new k,f=new k,u=new k,h=new yt,d=new yt,g=new yt,_=new k,m=new k;function p(C,y,S){l.fromBufferAttribute(i,C),f.fromBufferAttribute(i,y),u.fromBufferAttribute(i,S),h.fromBufferAttribute(r,C),d.fromBufferAttribute(r,y),g.fromBufferAttribute(r,S),f.sub(l),u.sub(l),d.sub(h),g.sub(h);const R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(_.copy(f).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(R),m.copy(u).multiplyScalar(d.x).addScaledVector(f,-g.x).multiplyScalar(R),o[C].add(_),o[y].add(_),o[S].add(_),c[C].add(m),c[y].add(m),c[S].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,y=M.length;C<y;++C){const S=M[C],R=S.start,D=S.count;for(let I=R,F=R+D;I<F;I+=3)p(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const x=new k,v=new k,E=new k,T=new k;function w(C){E.fromBufferAttribute(s,C),T.copy(E);const y=o[C];x.copy(y),x.sub(E.multiplyScalar(E.dot(y))).normalize(),v.crossVectors(T,y);const R=v.dot(c[C])<0?-1:1;a.setXYZW(C,x.x,x.y,x.z,R)}for(let C=0,y=M.length;C<y;++C){const S=M[C],R=S.start,D=S.count;for(let I=R,F=R+D;I<F;I+=3)w(t.getX(I+0)),w(t.getX(I+1)),w(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Gn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);const s=new k,r=new k,a=new k,o=new k,c=new k,l=new k,f=new k,u=new k;if(t)for(let h=0,d=t.count;h<d;h+=3){const g=t.getX(h+0),_=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),o.add(f),c.add(f),l.add(f),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(o,c){const l=o.array,f=o.itemSize,u=o.normalized,h=new l.constructor(c.length*f);let d=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?d=c[_]*o.data.stride+o.offset:d=c[_]*f;for(let p=0;p<f;p++)h[g++]=l[d++]}return new Gn(h,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new fn,i=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,i);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let f=0,u=l.length;f<u;f++){const h=l[f],d=t(h,i);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let u=0,h=l.length;u<h;u++){const d=l[u];f.push(d.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const l in s){const f=s[l];this.setAttribute(l,f.clone(e))}const r=t.morphAttributes;for(const l in r){const f=[],u=r[l];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,f=a.length;l<f;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ic=new Le,Oi=new rd,Xr=new Ia,Uc=new k,qr=new k,$r=new k,Qr=new k,fo=new k,Yr=new k,Nc=new k,Zr=new k;class qe extends Ke{constructor(t=new fn,e=new Ts){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Yr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const f=o[c],u=r[c];f!==0&&(fo.fromBufferAttribute(u,t),a?Yr.addScaledVector(fo,f):Yr.addScaledVector(fo.sub(e),f))}e.add(Yr)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xr.copy(i.boundingSphere),Xr.applyMatrix4(r),Oi.copy(t.ray).recast(t.near),!(Xr.containsPoint(Oi.origin)===!1&&(Oi.intersectSphere(Xr,Uc)===null||Oi.origin.distanceToSquared(Uc)>(t.far-t.near)**2))&&(Ic.copy(r).invert(),Oi.copy(t.ray).applyMatrix4(Ic),!(i.boundingBox!==null&&Oi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Oi)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){const m=h[g],p=a[m.materialIndex],M=Math.max(m.start,d.start),x=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=M,E=x;v<E;v+=3){const T=o.getX(v),w=o.getX(v+1),C=o.getX(v+2);s=Kr(this,p,t,i,l,f,u,T,w,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const M=o.getX(m),x=o.getX(m+1),v=o.getX(m+2);s=Kr(this,a,t,i,l,f,u,M,x,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){const m=h[g],p=a[m.materialIndex],M=Math.max(m.start,d.start),x=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=M,E=x;v<E;v+=3){const T=v,w=v+1,C=v+2;s=Kr(this,p,t,i,l,f,u,T,w,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const M=m,x=m+1,v=m+2;s=Kr(this,a,t,i,l,f,u,M,x,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function md(n,t,e,i,s,r,a,o){let c;if(t.side===mn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===Pi,o),c===null)return null;Zr.copy(o),Zr.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Zr);return l<e.near||l>e.far?null:{distance:l,point:Zr.clone(),object:n}}function Kr(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,qr),n.getVertexPosition(c,$r),n.getVertexPosition(l,Qr);const f=md(n,t,e,i,qr,$r,Qr,Nc);if(f){const u=new k;kn.getBarycoord(Nc,qr,$r,Qr,u),s&&(f.uv=kn.getInterpolatedAttribute(s,o,c,l,u,new yt)),r&&(f.uv1=kn.getInterpolatedAttribute(r,o,c,l,u,new yt)),a&&(f.normal=kn.getInterpolatedAttribute(a,o,c,l,u,new k),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const h={a:o,b:c,c:l,normal:new k,materialIndex:0};kn.getNormal(qr,$r,Qr,h.normal),f.face=h,f.barycoord=u}return f}class Qs extends fn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],f=[],u=[];let h=0,d=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(f,3)),this.setAttribute("uv",new Te(u,2));function g(_,m,p,M,x,v,E,T,w,C,y){const S=v/w,R=E/C,D=v/2,I=E/2,F=T/2,U=w+1,P=C+1;let V=0,B=0;const J=new k;for(let et=0;et<P;et++){const j=et*R-I;for(let ct=0;ct<U;ct++){const vt=ct*S-D;J[_]=vt*M,J[m]=j*x,J[p]=F,l.push(J.x,J.y,J.z),J[_]=0,J[m]=0,J[p]=T>0?1:-1,f.push(J.x,J.y,J.z),u.push(ct/w),u.push(1-et/C),V+=1}}for(let et=0;et<C;et++)for(let j=0;j<w;j++){const ct=h+j+U*et,vt=h+j+U*(et+1),tt=h+(j+1)+U*(et+1),gt=h+(j+1)+U*et;c.push(ct,vt,gt),c.push(vt,tt,gt),B+=6}o.addGroup(d,B,y),d+=B,h+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function zs(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function on(n){const t={};for(let e=0;e<n.length;e++){const i=zs(n[e]);for(const s in i)t[s]=i[s]}return t}function gd(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function cu(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}const _d={clone:zs,merge:on};var vd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pi extends $s{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vd,this.fragmentShader=xd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=gd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class fu extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const yi=new k,Fc=new yt,Oc=new yt;class Pn extends fu{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=bl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ga*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return bl*2*Math.atan(Math.tan(Ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yi.x,yi.y).multiplyScalar(-t/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(yi.x,yi.y).multiplyScalar(-t/yi.z)}getViewSize(t,e){return this.getViewBounds(t,Fc,Oc),e.subVectors(Oc,Fc)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ga*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const vs=-90,xs=1;class Md extends Ke{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Pn(vs,xs,t,e);s.layers=this.layers,this.add(s);const r=new Pn(vs,xs,t,e);r.layers=this.layers,this.add(r);const a=new Pn(vs,xs,t,e);a.layers=this.layers,this.add(a);const o=new Pn(vs,xs,t,e);o.layers=this.layers,this.add(o);const c=new Pn(vs,xs,t,e);c.layers=this.layers,this.add(c);const l=new Pn(vs,xs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===Yn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ya)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,f]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,f),t.setRenderTarget(u,h,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class uu extends cn{constructor(t=[],e=Fs,i,s,r,a,o,c,l,f){super(t,e,i,s,r,a,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Sd extends es{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new uu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Qs(5,5,5),r=new pi({name:"CubemapFromEquirect",uniforms:zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mn,blending:Ci});r.uniforms.tEquirect.value=e;const a=new qe(s,r),o=e.minFilter;return e.minFilter===Zi&&(e.minFilter=Qn),new Md(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}class ln extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const yd={type:"move"};class uo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&h>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ln;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Ql{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new re(t),this.near=e,this.far=i}clone(){return new Ql(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class bd extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const ho=new k,Ed=new k,Td=new te;class Vi{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=ho.subVectors(i,e).cross(Ed.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(ho),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Td.getNormalMatrix(t),s=this.coplanarPoint(ho).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Bi=new Ia,Ad=new yt(.5,.5),Jr=new k;class Yl{constructor(t=new Vi,e=new Vi,i=new Vi,s=new Vi,r=new Vi,a=new Vi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Yn,i=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],f=r[4],u=r[5],h=r[6],d=r[7],g=r[8],_=r[9],m=r[10],p=r[11],M=r[12],x=r[13],v=r[14],E=r[15];if(s[0].setComponents(l-a,d-f,p-g,E-M).normalize(),s[1].setComponents(l+a,d+f,p+g,E+M).normalize(),s[2].setComponents(l+o,d+u,p+_,E+x).normalize(),s[3].setComponents(l-o,d-u,p-_,E-x).normalize(),i)s[4].setComponents(c,h,m,v).normalize(),s[5].setComponents(l-c,d-h,p-m,E-v).normalize();else if(s[4].setComponents(l-c,d-h,p-m,E-v).normalize(),e===Yn)s[5].setComponents(l+c,d+h,p+m,E+v).normalize();else if(e===ya)s[5].setComponents(c,h,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(t){Bi.center.set(0,0,0);const e=Ad.distanceTo(t.center);return Bi.radius=.7071067811865476+e,Bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Jr.x=s.normal.x>0?t.max.x:t.min.x,Jr.y=s.normal.y>0?t.max.y:t.min.y,Jr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Jr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class hu extends cn{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class du extends cn{constructor(t,e,i=ts,s,r,a,o=Vn,c=Vn,l,f=xr,u=1){if(f!==xr&&f!==Mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:u};super(h,s,r,a,o,c,f,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $l(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class pu extends cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Zl extends fn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new k,f=new yt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,h=3;u<=e;u++,h+=3){const d=i+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),f.x=(a[h]/t+1)/2,f.y=(a[h+1]/t+1)/2,c.push(f.x,f.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Te(a,3)),this.setAttribute("normal",new Te(o,3)),this.setAttribute("uv",new Te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Kl extends fn{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const f=[],u=[],h=[],d=[];let g=0;const _=[],m=i/2;let p=0;M(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(f),this.setAttribute("position",new Te(u,3)),this.setAttribute("normal",new Te(h,3)),this.setAttribute("uv",new Te(d,2));function M(){const v=new k,E=new k;let T=0;const w=(e-t)/i;for(let C=0;C<=r;C++){const y=[],S=C/r,R=S*(e-t)+t;for(let D=0;D<=s;D++){const I=D/s,F=I*c+o,U=Math.sin(F),P=Math.cos(F);E.x=R*U,E.y=-S*i+m,E.z=R*P,u.push(E.x,E.y,E.z),v.set(U,w,P).normalize(),h.push(v.x,v.y,v.z),d.push(I,1-S),y.push(g++)}_.push(y)}for(let C=0;C<s;C++)for(let y=0;y<r;y++){const S=_[y][C],R=_[y+1][C],D=_[y+1][C+1],I=_[y][C+1];(t>0||y!==0)&&(f.push(S,R,I),T+=3),(e>0||y!==r-1)&&(f.push(R,D,I),T+=3)}l.addGroup(p,T,0),p+=T}function x(v){const E=g,T=new yt,w=new k;let C=0;const y=v===!0?t:e,S=v===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*S,0),h.push(0,S,0),d.push(.5,.5),g++;const R=g;for(let D=0;D<=s;D++){const F=D/s*c+o,U=Math.cos(F),P=Math.sin(F);w.x=y*P,w.y=m*S,w.z=y*U,u.push(w.x,w.y,w.z),h.push(0,S,0),T.x=U*.5+.5,T.y=P*.5*S+.5,d.push(T.x,T.y),g++}for(let D=0;D<s;D++){const I=E+D,F=R+D;v===!0?f.push(F,F+1,I):f.push(F+1,F,I),C+=3}l.addGroup(p,C,v===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kl(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Jl extends Kl{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Jl(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ua extends fn{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],a=[];o(s),l(i),f(),this.setAttribute("position",new Te(r,3)),this.setAttribute("normal",new Te(r.slice(),3)),this.setAttribute("uv",new Te(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const x=new k,v=new k,E=new k;for(let T=0;T<e.length;T+=3)d(e[T+0],x),d(e[T+1],v),d(e[T+2],E),c(x,v,E,M)}function c(M,x,v,E){const T=E+1,w=[];for(let C=0;C<=T;C++){w[C]=[];const y=M.clone().lerp(v,C/T),S=x.clone().lerp(v,C/T),R=T-C;for(let D=0;D<=R;D++)D===0&&C===T?w[C][D]=y:w[C][D]=y.clone().lerp(S,D/R)}for(let C=0;C<T;C++)for(let y=0;y<2*(T-C)-1;y++){const S=Math.floor(y/2);y%2===0?(h(w[C][S+1]),h(w[C+1][S]),h(w[C][S])):(h(w[C][S+1]),h(w[C+1][S+1]),h(w[C+1][S]))}}function l(M){const x=new k;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(M),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function f(){const M=new k;for(let x=0;x<r.length;x+=3){M.x=r[x+0],M.y=r[x+1],M.z=r[x+2];const v=m(M)/2/Math.PI+.5,E=p(M)/Math.PI+.5;a.push(v,1-E)}g(),u()}function u(){for(let M=0;M<a.length;M+=6){const x=a[M+0],v=a[M+2],E=a[M+4],T=Math.max(x,v,E),w=Math.min(x,v,E);T>.9&&w<.1&&(x<.2&&(a[M+0]+=1),v<.2&&(a[M+2]+=1),E<.2&&(a[M+4]+=1))}}function h(M){r.push(M.x,M.y,M.z)}function d(M,x){const v=M*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function g(){const M=new k,x=new k,v=new k,E=new k,T=new yt,w=new yt,C=new yt;for(let y=0,S=0;y<r.length;y+=9,S+=6){M.set(r[y+0],r[y+1],r[y+2]),x.set(r[y+3],r[y+4],r[y+5]),v.set(r[y+6],r[y+7],r[y+8]),T.set(a[S+0],a[S+1]),w.set(a[S+2],a[S+3]),C.set(a[S+4],a[S+5]),E.copy(M).add(x).add(v).divideScalar(3);const R=m(E);_(T,S+0,M,R),_(w,S+2,x,R),_(C,S+4,v,R)}}function _(M,x,v,E){E<0&&M.x===1&&(a[x]=M.x-1),v.x===0&&v.z===0&&(a[x]=E/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ua(t.vertices,t.indices,t.radius,t.details)}}class jl extends Ua{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new jl(t.radius,t.detail)}}class ti{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);const f=i[s],h=i[s+1]-f,d=(a-f)/h;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new yt:new k);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new k,s=[],r=[],a=[],o=new k,c=new Le;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new k)}r[0]=new k,a[0]=new k;let l=Number.MAX_VALUE;const f=Math.abs(s[0].x),u=Math.abs(s[0].y),h=Math.abs(s[0].z);f<=l&&(l=f,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),h<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(se(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(se(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class tc extends ti{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new yt){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*f-d*u+this.aX,l=h*u+d*f+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class wd extends tc{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function ec(){let n=0,t=0,e=0,i=0;function s(r,a,o,c){n=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,f,u){let h=(a-r)/l-(o-r)/(l+f)+(o-a)/f,d=(o-a)/f-(c-a)/(f+u)+(c-o)/u;h*=f,d*=f,s(a,o,h,d)},calc:function(r){const a=r*r,o=a*r;return n+t*r+e*a+i*o}}}const jr=new k,po=new ec,mo=new ec,go=new ec;class Rd extends ti{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new k){const i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,f;this.closed||o>0?l=s[(o-1)%r]:(jr.subVectors(s[0],s[1]).add(s[0]),l=jr);const u=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(jr.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=jr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(f),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),po.initNonuniformCatmullRom(l.x,u.x,h.x,f.x,g,_,m),mo.initNonuniformCatmullRom(l.y,u.y,h.y,f.y,g,_,m),go.initNonuniformCatmullRom(l.z,u.z,h.z,f.z,g,_,m)}else this.curveType==="catmullrom"&&(po.initCatmullRom(l.x,u.x,h.x,f.x,this.tension),mo.initCatmullRom(l.y,u.y,h.y,f.y,this.tension),go.initCatmullRom(l.z,u.z,h.z,f.z,this.tension));return i.set(po.calc(c),mo.calc(c),go.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Bc(n,t,e,i,s){const r=(i-t)*.5,a=(s-e)*.5,o=n*n,c=n*o;return(2*e-2*i+r+a)*c+(-3*e+3*i-2*r-a)*o+r*n+e}function Cd(n,t){const e=1-n;return e*e*t}function Ld(n,t){return 2*(1-n)*n*t}function Pd(n,t){return n*n*t}function ur(n,t,e,i){return Cd(n,t)+Ld(n,e)+Pd(n,i)}function Dd(n,t){const e=1-n;return e*e*e*t}function Id(n,t){const e=1-n;return 3*e*e*n*t}function Ud(n,t){return 3*(1-n)*n*n*t}function Nd(n,t){return n*n*n*t}function hr(n,t,e,i,s){return Dd(n,t)+Id(n,e)+Ud(n,i)+Nd(n,s)}class mu extends ti{constructor(t=new yt,e=new yt,i=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new yt){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(hr(t,s.x,r.x,a.x,o.x),hr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Fd extends ti{constructor(t=new k,e=new k,i=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new k){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(hr(t,s.x,r.x,a.x,o.x),hr(t,s.y,r.y,a.y,o.y),hr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class gu extends ti{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Od extends ti{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _u extends ti{constructor(t=new yt,e=new yt,i=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new yt){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(ur(t,s.x,r.x,a.x),ur(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bd extends ti{constructor(t=new k,e=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new k){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(ur(t,s.x,r.x,a.x),ur(t,s.y,r.y,a.y),ur(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vu extends ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){const i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],f=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Bc(o,c.x,l.x,f.x,u.x),Bc(o,c.y,l.y,f.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new yt().fromArray(s))}return this}}var zc=Object.freeze({__proto__:null,ArcCurve:wd,CatmullRomCurve3:Rd,CubicBezierCurve:mu,CubicBezierCurve3:Fd,EllipseCurve:tc,LineCurve:gu,LineCurve3:Od,QuadraticBezierCurve:_u,QuadraticBezierCurve3:Bd,SplineCurve:vu});class zd extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zc[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const f=c[l];i&&i.equals(f)||(e.push(f),i=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new zc[s.type]().fromJSON(s))}return this}}class kc extends zd{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new gu(this.currentPoint.clone(),new yt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new _u(this.currentPoint.clone(),new yt(t,e),new yt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){const o=new mu(this.currentPoint.clone(),new yt(t,e),new yt(i,s),new yt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new vu(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,c){const l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+l,e+f,i,s,r,a,o,c),this}absellipse(t,e,i,s,r,a,o,c){const l=new tc(t,e,i,s,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class xu extends kc{constructor(t){super(t),this.uuid=qs(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new kc().fromJSON(s))}return this}}function kd(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=Mu(n,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=Xd(n,t,r,e)),n.length>80*e){o=1/0,c=1/0;let f=-1/0,u=-1/0;for(let h=e;h<s;h+=e){const d=n[h],g=n[h+1];d<o&&(o=d),g<c&&(c=g),d>f&&(f=d),g>u&&(u=g)}l=Math.max(f-o,u-c),l=l!==0?32767/l:0}return yr(r,a,e,o,c,l,0),a}function Mu(n,t,e,i,s){let r;if(s===np(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Hc(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Hc(a/i|0,n[a],n[a+1],r);return r&&ks(r,r.next)&&(Er(r),r=r.next),r}function ns(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ks(e,e.next)||Fe(e.prev,e,e.next)===0)){if(Er(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function yr(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Zd(n,i,s,r);let o=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(r?Vd(n,i,s,r):Hd(n)){t.push(c.i,n.i,l.i),Er(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=Gd(ns(n),t),yr(n,t,e,i,s,r,2)):a===2&&Wd(n,t,e,i,s,r):yr(ns(n),t,e,i,s,r,1);break}}}function Hd(n){const t=n.prev,e=n,i=n.next;if(Fe(t,e,i)>=0)return!1;const s=t.x,r=e.x,a=i.x,o=t.y,c=e.y,l=i.y,f=Math.min(s,r,a),u=Math.min(o,c,l),h=Math.max(s,r,a),d=Math.max(o,c,l);let g=i.next;for(;g!==t;){if(g.x>=f&&g.x<=h&&g.y>=u&&g.y<=d&&lr(s,o,r,c,a,l,g.x,g.y)&&Fe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Vd(n,t,e,i){const s=n.prev,r=n,a=n.next;if(Fe(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,f=s.y,u=r.y,h=a.y,d=Math.min(o,c,l),g=Math.min(f,u,h),_=Math.max(o,c,l),m=Math.max(f,u,h),p=El(d,g,t,e,i),M=El(_,m,t,e,i);let x=n.prevZ,v=n.nextZ;for(;x&&x.z>=p&&v&&v.z<=M;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&lr(o,f,c,u,l,h,x.x,x.y)&&Fe(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&lr(o,f,c,u,l,h,v.x,v.y)&&Fe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&lr(o,f,c,u,l,h,x.x,x.y)&&Fe(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=M;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&lr(o,f,c,u,l,h,v.x,v.y)&&Fe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Gd(n,t){let e=n;do{const i=e.prev,s=e.next.next;!ks(i,s)&&yu(i,e,e.next,s)&&br(i,s)&&br(s,i)&&(t.push(i.i,e.i,s.i),Er(e),Er(e.next),e=n=s),e=e.next}while(e!==n);return ns(e)}function Wd(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&jd(a,o)){let c=bu(a,o);a=ns(a,a.next),c=ns(c,c.next),yr(a,t,e,i,s,r,0),yr(c,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Xd(n,t,e,i){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*i,c=r<a-1?t[r+1]*i:n.length,l=Mu(n,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Jd(l))}s.sort(qd);for(let r=0;r<s.length;r++)e=$d(s[r],e);return e}function qd(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function $d(n,t){const e=Qd(n,t);if(!e)return t;const i=bu(e,n);return ns(i,i.next),ns(e,e.next)}function Qd(n,t){let e=t;const i=n.x,s=n.y;let r=-1/0,a;if(ks(n,e))return e;do{if(ks(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,c=a.x,l=a.y;let f=1/0;e=a;do{if(i>=e.x&&e.x>=c&&i!==e.x&&Su(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){const u=Math.abs(s-e.y)/(i-e.x);br(e,n)&&(u<f||u===f&&(e.x>a.x||e.x===a.x&&Yd(a,e)))&&(a=e,f=u)}e=e.next}while(e!==o);return a}function Yd(n,t){return Fe(n.prev,n,t.prev)<0&&Fe(t.next,n,n.next)<0}function Zd(n,t,e,i){let s=n;do s.z===0&&(s.z=El(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Kd(s)}function Kd(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function El(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Jd(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Su(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function lr(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&Su(n,t,e,i,s,r,a,o)}function jd(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!tp(n,t)&&(br(n,t)&&br(t,n)&&ep(n,t)&&(Fe(n.prev,n,t.prev)||Fe(n,t.prev,t))||ks(n,t)&&Fe(n.prev,n,n.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ks(n,t){return n.x===t.x&&n.y===t.y}function yu(n,t,e,i){const s=ea(Fe(n,t,e)),r=ea(Fe(n,t,i)),a=ea(Fe(e,i,n)),o=ea(Fe(e,i,t));return!!(s!==r&&a!==o||s===0&&ta(n,e,t)||r===0&&ta(n,i,t)||a===0&&ta(e,n,i)||o===0&&ta(e,t,i))}function ta(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ea(n){return n>0?1:n<0?-1:0}function tp(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&yu(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function br(n,t){return Fe(n.prev,n,n.next)<0?Fe(n,t,n.next)>=0&&Fe(n,n.prev,t)>=0:Fe(n,t,n.prev)<0||Fe(n,n.next,t)<0}function ep(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function bu(n,t){const e=Tl(n.i,n.x,n.y),i=Tl(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Hc(n,t,e,i){const s=Tl(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Er(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Tl(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function np(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}class ip{static triangulate(t,e,i=2){return kd(t,e,i)}}class Ki{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return Ki.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];Vc(t),Gc(i,t);let a=t.length;e.forEach(Vc);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Gc(i,e[c]);const o=ip.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function Vc(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Gc(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Ea extends Ua{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ea(t.radius,t.detail)}}class ui extends fn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,f=c+1,u=t/o,h=e/c,d=[],g=[],_=[],m=[];for(let p=0;p<f;p++){const M=p*h-a;for(let x=0;x<l;x++){const v=x*u-r;g.push(v,-M,0),_.push(0,0,1),m.push(x/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<o;M++){const x=M+l*p,v=M+l*(p+1),E=M+1+l*(p+1),T=M+1+l*p;d.push(x,v,T),d.push(v,E,T)}this.setIndex(d),this.setAttribute("position",new Te(g,3)),this.setAttribute("normal",new Te(_,3)),this.setAttribute("uv",new Te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ui(t.width,t.height,t.widthSegments,t.heightSegments)}}class nc extends fn{constructor(t=new xu([new yt(0,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],r=[],a=[];let o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let f=0;f<t.length;f++)l(t[f]),this.addGroup(o,c,f),o+=c,c=0;this.setIndex(i),this.setAttribute("position",new Te(s,3)),this.setAttribute("normal",new Te(r,3)),this.setAttribute("uv",new Te(a,2));function l(f){const u=s.length/3,h=f.extractPoints(e);let d=h.shape;const g=h.holes;Ki.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){const M=g[m];Ki.isClockWise(M)===!0&&(g[m]=M.reverse())}const _=Ki.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){const M=g[m];d=d.concat(M)}for(let m=0,p=d.length;m<p;m++){const M=d[m];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let m=0,p=_.length;m<p;m++){const M=_[m],x=M[0]+u,v=M[1]+u,E=M[2]+u;i.push(x,v,E),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return sp(e,t)}static fromJSON(t,e){const i=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];i.push(a)}return new nc(i,t.curveSegments)}}function sp(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class rp extends $s{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ql,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ta extends $s{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ql,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ap extends $s{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class op extends $s{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Eu extends Ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class lp extends Eu{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const _o=new Le,Wc=new k,Xc=new k;class cp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yl,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Wc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wc),Xc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xc),e.updateMatrixWorld(),_o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_o,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(_o)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Tu extends fu{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class fp extends cp{constructor(){super(new Tu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class up extends Eu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new fp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class hp extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const qc=new yt;class dp{constructor(t=new yt(1/0,1/0),e=new yt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=qc.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qc).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}function $c(n,t,e,i){const s=pp(i);switch(e){case Jf:return n*t;case tu:return n*t/s.components*s.byteLength;case Gl:return n*t/s.components*s.byteLength;case eu:return n*t*2/s.components*s.byteLength;case Wl:return n*t*2/s.components*s.byteLength;case jf:return n*t*3/s.components*s.byteLength;case Hn:return n*t*4/s.components*s.byteLength;case Xl:return n*t*4/s.components*s.byteLength;case oa:case la:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ca:case fa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Zo:case Jo:return Math.max(n,16)*Math.max(t,8)/4;case Yo:case Ko:return Math.max(n,8)*Math.max(t,8)/2;case jo:case tl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case el:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case il:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case sl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case rl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case al:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ol:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ll:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case cl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case fl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ul:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case hl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case dl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case pl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ml:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case gl:case _l:case vl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case xl:case Ml:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Sl:case yl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pp(n){switch(n){case Jn:case Qf:return{byteLength:1,components:1};case _r:case Yf:case Cr:return{byteLength:2,components:1};case Hl:case Vl:return{byteLength:2,components:4};case ts:case kl:case fi:return{byteLength:4,components:1};case Zf:case Kf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bl);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Au(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function mp(n){const t=new WeakMap;function e(o,c){const l=o.array,f=o.usage,u=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,f),o.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){const f=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,f);else{u.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<u.length;d++){const g=u[h],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,u[h]=_)}u.length=h+1;for(let d=0,g=u.length;d<g;d++){const _=u[d];n.bufferSubData(l,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_p=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,vp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,bp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ep=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ap=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Cp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Lp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,zp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,kp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Hp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Vp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",$p=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Kp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,jp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,t0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,e0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,i0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,s0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,r0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,o0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,l0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,c0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,u0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,h0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,d0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,p0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,m0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,g0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,v0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,E0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,T0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,R0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,C0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,L0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,D0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,U0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,B0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,z0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,k0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,H0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,V0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,X0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,j0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,t1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,e1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,i1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,s1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,r1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,o1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,l1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,c1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,f1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,u1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,h1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,d1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,p1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const m1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,g1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,y1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,b1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,E1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,T1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,R1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,C1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,L1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,P1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,D1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,I1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,U1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,N1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,F1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,O1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,B1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,z1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,k1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,H1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,V1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,G1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,W1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,X1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,q1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Q1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ee={alphahash_fragment:gp,alphahash_pars_fragment:_p,alphamap_fragment:vp,alphamap_pars_fragment:xp,alphatest_fragment:Mp,alphatest_pars_fragment:Sp,aomap_fragment:yp,aomap_pars_fragment:bp,batching_pars_vertex:Ep,batching_vertex:Tp,begin_vertex:Ap,beginnormal_vertex:wp,bsdfs:Rp,iridescence_fragment:Cp,bumpmap_pars_fragment:Lp,clipping_planes_fragment:Pp,clipping_planes_pars_fragment:Dp,clipping_planes_pars_vertex:Ip,clipping_planes_vertex:Up,color_fragment:Np,color_pars_fragment:Fp,color_pars_vertex:Op,color_vertex:Bp,common:zp,cube_uv_reflection_fragment:kp,defaultnormal_vertex:Hp,displacementmap_pars_vertex:Vp,displacementmap_vertex:Gp,emissivemap_fragment:Wp,emissivemap_pars_fragment:Xp,colorspace_fragment:qp,colorspace_pars_fragment:$p,envmap_fragment:Qp,envmap_common_pars_fragment:Yp,envmap_pars_fragment:Zp,envmap_pars_vertex:Kp,envmap_physical_pars_fragment:l0,envmap_vertex:Jp,fog_vertex:jp,fog_pars_vertex:t0,fog_fragment:e0,fog_pars_fragment:n0,gradientmap_pars_fragment:i0,lightmap_pars_fragment:s0,lights_lambert_fragment:r0,lights_lambert_pars_fragment:a0,lights_pars_begin:o0,lights_toon_fragment:c0,lights_toon_pars_fragment:f0,lights_phong_fragment:u0,lights_phong_pars_fragment:h0,lights_physical_fragment:d0,lights_physical_pars_fragment:p0,lights_fragment_begin:m0,lights_fragment_maps:g0,lights_fragment_end:_0,logdepthbuf_fragment:v0,logdepthbuf_pars_fragment:x0,logdepthbuf_pars_vertex:M0,logdepthbuf_vertex:S0,map_fragment:y0,map_pars_fragment:b0,map_particle_fragment:E0,map_particle_pars_fragment:T0,metalnessmap_fragment:A0,metalnessmap_pars_fragment:w0,morphinstance_vertex:R0,morphcolor_vertex:C0,morphnormal_vertex:L0,morphtarget_pars_vertex:P0,morphtarget_vertex:D0,normal_fragment_begin:I0,normal_fragment_maps:U0,normal_pars_fragment:N0,normal_pars_vertex:F0,normal_vertex:O0,normalmap_pars_fragment:B0,clearcoat_normal_fragment_begin:z0,clearcoat_normal_fragment_maps:k0,clearcoat_pars_fragment:H0,iridescence_pars_fragment:V0,opaque_fragment:G0,packing:W0,premultiplied_alpha_fragment:X0,project_vertex:q0,dithering_fragment:$0,dithering_pars_fragment:Q0,roughnessmap_fragment:Y0,roughnessmap_pars_fragment:Z0,shadowmap_pars_fragment:K0,shadowmap_pars_vertex:J0,shadowmap_vertex:j0,shadowmask_pars_fragment:t1,skinbase_vertex:e1,skinning_pars_vertex:n1,skinning_vertex:i1,skinnormal_vertex:s1,specularmap_fragment:r1,specularmap_pars_fragment:a1,tonemapping_fragment:o1,tonemapping_pars_fragment:l1,transmission_fragment:c1,transmission_pars_fragment:f1,uv_pars_fragment:u1,uv_pars_vertex:h1,uv_vertex:d1,worldpos_vertex:p1,background_vert:m1,background_frag:g1,backgroundCube_vert:_1,backgroundCube_frag:v1,cube_vert:x1,cube_frag:M1,depth_vert:S1,depth_frag:y1,distanceRGBA_vert:b1,distanceRGBA_frag:E1,equirect_vert:T1,equirect_frag:A1,linedashed_vert:w1,linedashed_frag:R1,meshbasic_vert:C1,meshbasic_frag:L1,meshlambert_vert:P1,meshlambert_frag:D1,meshmatcap_vert:I1,meshmatcap_frag:U1,meshnormal_vert:N1,meshnormal_frag:F1,meshphong_vert:O1,meshphong_frag:B1,meshphysical_vert:z1,meshphysical_frag:k1,meshtoon_vert:H1,meshtoon_frag:V1,points_vert:G1,points_frag:W1,shadow_vert:X1,shadow_frag:q1,sprite_vert:$1,sprite_frag:Q1},xt={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},$n={basic:{uniforms:on([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:on([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new re(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:on([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:on([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:on([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new re(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:on([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:on([xt.points,xt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:on([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:on([xt.common,xt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:on([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:on([xt.sprite,xt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:on([xt.common,xt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:on([xt.lights,xt.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};$n.physical={uniforms:on([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};const na={r:0,b:0,g:0},zi=new Un,Y1=new Le;function Z1(n,t,e,i,s,r,a){const o=new re(0);let c=r===!0?0:1,l,f,u=null,h=0,d=null;function g(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?e:t).get(v)),v}function _(x){let v=!1;const E=g(x);E===null?p(o,c):E&&E.isColor&&(p(E,1),v=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(x,v){const E=g(v);E&&(E.isCubeTexture||E.mapping===Da)?(f===void 0&&(f=new qe(new Qs(1,1,1),new pi({name:"BackgroundCubeMaterial",uniforms:zs($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(T,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),zi.copy(v.backgroundRotation),zi.x*=-1,zi.y*=-1,zi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),f.material.uniforms.envMap.value=E,f.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Y1.makeRotationFromEuler(zi)),f.material.toneMapped=de.getTransfer(E.colorSpace)!==Me,(u!==E||h!==E.version||d!==n.toneMapping)&&(f.material.needsUpdate=!0,u=E,h=E.version,d=n.toneMapping),f.layers.enableAll(),x.unshift(f,f.geometry,f.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new qe(new ui(2,2),new pi({name:"BackgroundMaterial",uniforms:zs($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=de.getTransfer(E.colorSpace)!==Me,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||h!==E.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=E,h=E.version,d=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,v){x.getRGB(na,cu(n)),i.buffers.color.setClear(na.r,na.g,na.b,v,a)}function M(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,v=1){o.set(x),c=v,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(o,c)},render:_,addToRenderList:m,dispose:M}}function K1(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let r=s,a=!1;function o(S,R,D,I,F){let U=!1;const P=u(I,D,R);r!==P&&(r=P,l(r.object)),U=d(S,I,D,F),U&&g(S,I,D,F),F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,v(S,R,D,I),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function f(S){return n.deleteVertexArray(S)}function u(S,R,D){const I=D.wireframe===!0;let F=i[S.id];F===void 0&&(F={},i[S.id]=F);let U=F[R.id];U===void 0&&(U={},F[R.id]=U);let P=U[I];return P===void 0&&(P=h(c()),U[I]=P),P}function h(S){const R=[],D=[],I=[];for(let F=0;F<e;F++)R[F]=0,D[F]=0,I[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:I,object:S,attributes:{},index:null}}function d(S,R,D,I){const F=r.attributes,U=R.attributes;let P=0;const V=D.getAttributes();for(const B in V)if(V[B].location>=0){const et=F[B];let j=U[B];if(j===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(j=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(j=S.instanceColor)),et===void 0||et.attribute!==j||j&&et.data!==j.data)return!0;P++}return r.attributesNum!==P||r.index!==I}function g(S,R,D,I){const F={},U=R.attributes;let P=0;const V=D.getAttributes();for(const B in V)if(V[B].location>=0){let et=U[B];et===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(et=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(et=S.instanceColor));const j={};j.attribute=et,et&&et.data&&(j.data=et.data),F[B]=j,P++}r.attributes=F,r.attributesNum=P,r.index=I}function _(){const S=r.newAttributes;for(let R=0,D=S.length;R<D;R++)S[R]=0}function m(S){p(S,0)}function p(S,R){const D=r.newAttributes,I=r.enabledAttributes,F=r.attributeDivisors;D[S]=1,I[S]===0&&(n.enableVertexAttribArray(S),I[S]=1),F[S]!==R&&(n.vertexAttribDivisor(S,R),F[S]=R)}function M(){const S=r.newAttributes,R=r.enabledAttributes;for(let D=0,I=R.length;D<I;D++)R[D]!==S[D]&&(n.disableVertexAttribArray(D),R[D]=0)}function x(S,R,D,I,F,U,P){P===!0?n.vertexAttribIPointer(S,R,D,F,U):n.vertexAttribPointer(S,R,D,I,F,U)}function v(S,R,D,I){_();const F=I.attributes,U=D.getAttributes(),P=R.defaultAttributeValues;for(const V in U){const B=U[V];if(B.location>=0){let J=F[V];if(J===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(J=S.instanceColor)),J!==void 0){const et=J.normalized,j=J.itemSize,ct=t.get(J);if(ct===void 0)continue;const vt=ct.buffer,tt=ct.type,gt=ct.bytesPerElement,X=tt===n.INT||tt===n.UNSIGNED_INT||J.gpuType===kl;if(J.isInterleavedBufferAttribute){const Y=J.data,_t=Y.stride,Ft=J.offset;if(Y.isInstancedInterleavedBuffer){for(let At=0;At<B.locationSize;At++)p(B.location+At,Y.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let At=0;At<B.locationSize;At++)m(B.location+At);n.bindBuffer(n.ARRAY_BUFFER,vt);for(let At=0;At<B.locationSize;At++)x(B.location+At,j/B.locationSize,tt,et,_t*gt,(Ft+j/B.locationSize*At)*gt,X)}else{if(J.isInstancedBufferAttribute){for(let Y=0;Y<B.locationSize;Y++)p(B.location+Y,J.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Y=0;Y<B.locationSize;Y++)m(B.location+Y);n.bindBuffer(n.ARRAY_BUFFER,vt);for(let Y=0;Y<B.locationSize;Y++)x(B.location+Y,j/B.locationSize,tt,et,j*gt,j/B.locationSize*Y*gt,X)}}else if(P!==void 0){const et=P[V];if(et!==void 0)switch(et.length){case 2:n.vertexAttrib2fv(B.location,et);break;case 3:n.vertexAttrib3fv(B.location,et);break;case 4:n.vertexAttrib4fv(B.location,et);break;default:n.vertexAttrib1fv(B.location,et)}}}}M()}function E(){C();for(const S in i){const R=i[S];for(const D in R){const I=R[D];for(const F in I)f(I[F].object),delete I[F];delete R[D]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;const R=i[S.id];for(const D in R){const I=R[D];for(const F in I)f(I[F].object),delete I[F];delete R[D]}delete i[S.id]}function w(S){for(const R in i){const D=i[R];if(D[S.id]===void 0)continue;const I=D[S.id];for(const F in I)f(I[F].object),delete I[F];delete D[S.id]}}function C(){y(),a=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function J1(n,t,e){let i;function s(l){i=l}function r(l,f){n.drawArrays(i,l,f),e.update(f,i,1)}function a(l,f,u){u!==0&&(n.drawArraysInstanced(i,l,f,u),e.update(f,i,u))}function o(l,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,f,0,u);let d=0;for(let g=0;g<u;g++)d+=f[g];e.update(d,i,1)}function c(l,f,u,h){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)a(l[g],f[g],h[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,f,0,h,0,u);let g=0;for(let _=0;_<u;_++)g+=f[_]*h[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function j1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(w){return!(w!==Hn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const C=w===Cr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Jn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==fi&&!C)}function c(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const u=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:E,maxSamples:T}}function tm(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new Vi,o=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const d=u.length!==0||h||i!==0||s;return s=h,i=u.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){e=f(u,h,0)},this.setState=function(u,h,d){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?f(null):l();else{const M=r?0:i,x=M*4;let v=p.clippingState||null;c.value=v,v=f(g,h,x,d);for(let E=0;E!==x;++E)v[E]=e[E];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(u,h,d,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=d+_*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,v=d;x!==_;++x,v+=4)a.copy(u[x]).applyMatrix4(M,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function em(n){let t=new WeakMap;function e(a,o){return o===qo?a.mapping=Fs:o===$o&&(a.mapping=Os),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===qo||o===$o)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Sd(c.height);return l.fromEquirectangularTexture(n,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const As=4,Qc=[.125,.215,.35,.446,.526,.582],Qi=20,vo=new Tu,Yc=new re;let xo=null,Mo=0,So=0,yo=!1;const Gi=(1+Math.sqrt(5))/2,Ms=1/Gi,Zc=[new k(-Gi,Ms,0),new k(Gi,Ms,0),new k(-Ms,0,Gi),new k(Ms,0,Gi),new k(0,Gi,-Ms),new k(0,Gi,Ms),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],nm=new k;class Kc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:a=256,position:o=nm}=r;xo=this._renderer.getRenderTarget(),Mo=this._renderer.getActiveCubeFace(),So=this._renderer.getActiveMipmapLevel(),yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xo,Mo,So),this._renderer.xr.enabled=yo,t.scissorTest=!1,ia(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Fs||t.mapping===Os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xo=this._renderer.getRenderTarget(),Mo=this._renderer.getActiveCubeFace(),So=this._renderer.getActiveMipmapLevel(),yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Qn,minFilter:Qn,generateMipmaps:!1,type:Cr,format:Hn,colorSpace:Bs,depthBuffer:!1},s=Jc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jc(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=im(r)),this._blurMaterial=sm(r,t,e)}return s}_compileMaterial(t){const e=new qe(this._lodPlanes[0],t);this._renderer.compile(e,vo)}_sceneToCubeUV(t,e,i,s,r){const c=new Pn(90,1,e,i),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Yc),u.toneMapping=Li,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const _=new Ts({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),m=new qe(new Qs,_);let p=!1;const M=t.background;M?M.isColor&&(_.color.copy(M),t.background=null,p=!0):(_.color.copy(Yc),p=!0);for(let x=0;x<6;x++){const v=x%3;v===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+f[x],r.y,r.z)):v===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+f[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+f[x]));const E=this._cubeSize;ia(s,v*E,x>2?E:0,E,E),u.setRenderTarget(s),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=h,t.background=M}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Fs||t.mapping===Os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=tf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new qe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;ia(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,vo)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Zc[(s-r-1)%Zc.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,u=new qe(this._lodPlanes[s],l),h=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Qi-1),_=r/g,m=isFinite(r)?1+Math.floor(f*_):Qi;m>Qi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Qi}`);const p=[];let M=0;for(let w=0;w<Qi;++w){const C=w/_,y=Math.exp(-C*C/2);p.push(y),w===0?M+=y:w<m&&(M+=2*y)}for(let w=0;w<p.length;w++)p[w]=p[w]/M;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:x}=this;h.dTheta.value=g,h.mipInt.value=x-i;const v=this._sizeLods[s],E=3*v*(s>x-As?s-x+As:0),T=4*(this._cubeSize-v);ia(e,E,T,3*v,2*v),c.setRenderTarget(e),c.render(u,vo)}}function im(n){const t=[],e=[],i=[];let s=n;const r=n-As+1+Qc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>n-As?c=Qc[a-n+As-1]:a===0&&(c=0),i.push(c);const l=1/(o-2),f=-l,u=1+l,h=[f,f,u,f,u,u,f,f,u,u,f,u],d=6,g=6,_=3,m=2,p=1,M=new Float32Array(_*g*d),x=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let T=0;T<d;T++){const w=T%3*2/3-1,C=T>2?0:-1,y=[w,C,0,w+2/3,C,0,w+2/3,C+1,0,w,C,0,w+2/3,C+1,0,w,C+1,0];M.set(y,_*g*T),x.set(h,m*g*T);const S=[T,T,T,T,T,T];v.set(S,p*g*T)}const E=new fn;E.setAttribute("position",new Gn(M,_)),E.setAttribute("uv",new Gn(x,m)),E.setAttribute("faceIndex",new Gn(v,p)),t.push(E),s>As&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Jc(n,t,e){const i=new es(n,t,e);return i.texture.mapping=Da,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ia(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function sm(n,t,e){const i=new Float32Array(Qi),s=new k(0,1,0);return new pi({name:"SphericalGaussianBlur",defines:{n:Qi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function jc(){return new pi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function tf(){return new pi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function ic(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function rm(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const c=o.mapping,l=c===qo||c===$o,f=c===Fs||c===Os;if(l||f){let u=t.get(o);const h=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return e===null&&(e=new Kc(n)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return l&&d&&d.height>0||f&&d&&s(d)?(e===null&&(e=new Kc(n)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0;const l=6;for(let f=0;f<l;f++)o[f]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function am(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Sr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function om(n,t,e,i){const s={},r=new WeakMap;function a(u){const h=u.target;h.index!==null&&t.remove(h.index);for(const g in h.attributes)t.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete s[h.id];const d=r.get(h);d&&(t.remove(d),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(u,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,e.memory.geometries++),h}function c(u){const h=u.attributes;for(const d in h)t.update(h[d],n.ARRAY_BUFFER)}function l(u){const h=[],d=u.index,g=u.attributes.position;let _=0;if(d!==null){const M=d.array;_=d.version;for(let x=0,v=M.length;x<v;x+=3){const E=M[x+0],T=M[x+1],w=M[x+2];h.push(E,T,T,w,w,E)}}else if(g!==void 0){const M=g.array;_=g.version;for(let x=0,v=M.length/3-1;x<v;x+=3){const E=x+0,T=x+1,w=x+2;h.push(E,T,T,w,w,E)}}else return;const m=new(iu(h)?lu:ou)(h,1);m.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function f(u){const h=r.get(u);if(h){const d=u.index;d!==null&&h.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:f}}function lm(n,t,e){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,d){n.drawElements(i,d,r,h*a),e.update(d,i,1)}function l(h,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,h*a,g),e.update(d,i,g))}function f(h,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(h,d,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)l(h[p]/a,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,h,0,_,0,g);let p=0;for(let M=0;M<g;M++)p+=d[M]*_[M];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function cm(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function fm(n,t,e){const i=new WeakMap,s=new ke;function r(a,o,c){const l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0;let h=i.get(o);if(h===void 0||h.count!==u){let y=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",y)};h!==void 0&&h.texture.dispose();const d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let x=0;d===!0&&(x=1),g===!0&&(x=2),_===!0&&(x=3);let v=o.attributes.position.count*x,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const T=new Float32Array(v*E*4*u),w=new su(T,v,E,u);w.type=fi,w.needsUpdate=!0;const C=x*4;for(let S=0;S<u;S++){const R=m[S],D=p[S],I=M[S],F=v*E*4*S;for(let U=0;U<R.count;U++){const P=U*C;d===!0&&(s.fromBufferAttribute(R,U),T[F+P+0]=s.x,T[F+P+1]=s.y,T[F+P+2]=s.z,T[F+P+3]=0),g===!0&&(s.fromBufferAttribute(D,U),T[F+P+4]=s.x,T[F+P+5]=s.y,T[F+P+6]=s.z,T[F+P+7]=0),_===!0&&(s.fromBufferAttribute(I,U),T[F+P+8]=s.x,T[F+P+9]=s.y,T[F+P+10]=s.z,T[F+P+11]=I.itemSize===4?s.w:1)}}h={count:u,texture:w,size:new yt(v,E)},i.set(o,h),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];const g=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function um(n,t,e,i){let s=new WeakMap;function r(c){const l=i.render.frame,f=c.geometry,u=t.get(c,f);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return u}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}const wu=new cn,ef=new du(1,1),Ru=new su,Cu=new id,Lu=new uu,nf=[],sf=[],rf=new Float32Array(16),af=new Float32Array(9),of=new Float32Array(4);function Ys(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=nf[s];if(r===void 0&&(r=new Float32Array(s),nf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function $e(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Qe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Na(n,t){let e=sf[t];e===void 0&&(e=new Int32Array(t),sf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function hm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function dm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2fv(this.addr,t),Qe(e,t)}}function pm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;n.uniform3fv(this.addr,t),Qe(e,t)}}function mm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4fv(this.addr,t),Qe(e,t)}}function gm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if($e(e,i))return;of.set(i),n.uniformMatrix2fv(this.addr,!1,of),Qe(e,i)}}function _m(n,t){const e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if($e(e,i))return;af.set(i),n.uniformMatrix3fv(this.addr,!1,af),Qe(e,i)}}function vm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if($e(e,i))return;rf.set(i),n.uniformMatrix4fv(this.addr,!1,rf),Qe(e,i)}}function xm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Mm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2iv(this.addr,t),Qe(e,t)}}function Sm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;n.uniform3iv(this.addr,t),Qe(e,t)}}function ym(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4iv(this.addr,t),Qe(e,t)}}function bm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Em(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2uiv(this.addr,t),Qe(e,t)}}function Tm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;n.uniform3uiv(this.addr,t),Qe(e,t)}}function Am(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4uiv(this.addr,t),Qe(e,t)}}function wm(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ef.compareFunction=nu,r=ef):r=wu,e.setTexture2D(t||r,s)}function Rm(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Cu,s)}function Cm(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Lu,s)}function Lm(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Ru,s)}function Pm(n){switch(n){case 5126:return hm;case 35664:return dm;case 35665:return pm;case 35666:return mm;case 35674:return gm;case 35675:return _m;case 35676:return vm;case 5124:case 35670:return xm;case 35667:case 35671:return Mm;case 35668:case 35672:return Sm;case 35669:case 35673:return ym;case 5125:return bm;case 36294:return Em;case 36295:return Tm;case 36296:return Am;case 35678:case 36198:case 36298:case 36306:case 35682:return wm;case 35679:case 36299:case 36307:return Rm;case 35680:case 36300:case 36308:case 36293:return Cm;case 36289:case 36303:case 36311:case 36292:return Lm}}function Dm(n,t){n.uniform1fv(this.addr,t)}function Im(n,t){const e=Ys(t,this.size,2);n.uniform2fv(this.addr,e)}function Um(n,t){const e=Ys(t,this.size,3);n.uniform3fv(this.addr,e)}function Nm(n,t){const e=Ys(t,this.size,4);n.uniform4fv(this.addr,e)}function Fm(n,t){const e=Ys(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Om(n,t){const e=Ys(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Bm(n,t){const e=Ys(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function zm(n,t){n.uniform1iv(this.addr,t)}function km(n,t){n.uniform2iv(this.addr,t)}function Hm(n,t){n.uniform3iv(this.addr,t)}function Vm(n,t){n.uniform4iv(this.addr,t)}function Gm(n,t){n.uniform1uiv(this.addr,t)}function Wm(n,t){n.uniform2uiv(this.addr,t)}function Xm(n,t){n.uniform3uiv(this.addr,t)}function qm(n,t){n.uniform4uiv(this.addr,t)}function $m(n,t,e){const i=this.cache,s=t.length,r=Na(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||wu,r[a])}function Qm(n,t,e){const i=this.cache,s=t.length,r=Na(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Cu,r[a])}function Ym(n,t,e){const i=this.cache,s=t.length,r=Na(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Lu,r[a])}function Zm(n,t,e){const i=this.cache,s=t.length,r=Na(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ru,r[a])}function Km(n){switch(n){case 5126:return Dm;case 35664:return Im;case 35665:return Um;case 35666:return Nm;case 35674:return Fm;case 35675:return Om;case 35676:return Bm;case 5124:case 35670:return zm;case 35667:case 35671:return km;case 35668:case 35672:return Hm;case 35669:case 35673:return Vm;case 5125:return Gm;case 36294:return Wm;case 36295:return Xm;case 36296:return qm;case 35678:case 36198:case 36298:case 36306:case 35682:return $m;case 35679:case 36299:case 36307:return Qm;case 35680:case 36300:case 36308:case 36293:return Ym;case 36289:case 36303:case 36311:case 36292:return Zm}}class Jm{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Pm(e.type)}}class jm{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Km(e.type)}}class t2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const bo=/(\w+)(\])?(\[|\.)?/g;function lf(n,t){n.seq.push(t),n.map[t.id]=t}function e2(n,t,e){const i=n.name,s=i.length;for(bo.lastIndex=0;;){const r=bo.exec(i),a=bo.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){lf(e,l===void 0?new Jm(o,n,t):new jm(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new t2(o),lf(e,u)),e=u}}}class ua{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);e2(r,a,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function cf(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const n2=37297;let i2=0;function s2(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const ff=new te;function r2(n){de._getMatrix(ff,de.workingColorSpace,n);const t=`mat3( ${ff.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(n)){case Sa:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function uf(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+s2(n.getShaderSource(t),o)}else return r}function a2(n,t){const e=r2(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function o2(n,t){let e;switch(t){case Lh:e="Linear";break;case Ph:e="Reinhard";break;case Dh:e="Cineon";break;case Ih:e="ACESFilmic";break;case Nh:e="AgX";break;case Fh:e="Neutral";break;case Uh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const sa=new k;function l2(){de.getLuminanceCoefficients(sa);const n=sa.x.toFixed(4),t=sa.y.toFixed(4),e=sa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cr).join(`
`)}function f2(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function u2(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function cr(n){return n!==""}function hf(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function df(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const h2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Al(n){return n.replace(h2,p2)}const d2=new Map;function p2(n,t){let e=ee[t];if(e===void 0){const i=d2.get(t);if(i!==void 0)e=ee[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Al(e)}const m2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pf(n){return n.replace(m2,g2)}function g2(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mf(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function _2(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Xf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===qf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===oi&&(t="SHADOWMAP_TYPE_VSM"),t}function v2(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Fs:case Os:t="ENVMAP_TYPE_CUBE";break;case Da:t="ENVMAP_TYPE_CUBE_UV";break}return t}function x2(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Os:t="ENVMAP_MODE_REFRACTION";break}return t}function M2(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case zl:t="ENVMAP_BLENDING_MULTIPLY";break;case Rh:t="ENVMAP_BLENDING_MIX";break;case Ch:t="ENVMAP_BLENDING_ADD";break}return t}function S2(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function y2(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=_2(e),l=v2(e),f=x2(e),u=M2(e),h=S2(e),d=c2(e),g=f2(r),_=s.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(cr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(cr).join(`
`),p.length>0&&(p+=`
`)):(m=[mf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cr).join(`
`),p=[mf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Li?"#define TONE_MAPPING":"",e.toneMapping!==Li?ee.tonemapping_pars_fragment:"",e.toneMapping!==Li?o2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,a2("linearToOutputTexel",e.outputColorSpace),l2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(cr).join(`
`)),a=Al(a),a=hf(a,e),a=df(a,e),o=Al(o),o=hf(o,e),o=df(o,e),a=pf(a),o=pf(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Mc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=M+m+a,v=M+p+o,E=cf(s,s.VERTEX_SHADER,x),T=cf(s,s.FRAGMENT_SHADER,v);s.attachShader(_,E),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(R){if(n.debug.checkShaderErrors){const D=s.getProgramInfoLog(_)||"",I=s.getShaderInfoLog(E)||"",F=s.getShaderInfoLog(T)||"",U=D.trim(),P=I.trim(),V=F.trim();let B=!0,J=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,E,T);else{const et=uf(s,E,"vertex"),j=uf(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+et+`
`+j)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(P===""||V==="")&&(J=!1);J&&(R.diagnostics={runnable:B,programLog:U,vertexShader:{log:P,prefix:m},fragmentShader:{log:V,prefix:p}})}s.deleteShader(E),s.deleteShader(T),C=new ua(s,_),y=u2(s,_)}let C;this.getUniforms=function(){return C===void 0&&w(this),C};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,n2)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=i2++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=T,this}let b2=0;class E2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new T2(t),e.set(t,i)),i}}class T2{constructor(t){this.id=b2++,this.code=t,this.usedTimes=0}}function A2(n,t,e,i,s,r,a){const o=new ru,c=new E2,l=new Set,f=[],u=s.logarithmicDepthBuffer,h=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,S,R,D,I){const F=D.fog,U=I.geometry,P=y.isMeshStandardMaterial?D.environment:null,V=(y.isMeshStandardMaterial?e:t).get(y.envMap||P),B=V&&V.mapping===Da?V.image.height:null,J=g[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));const et=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,j=et!==void 0?et.length:0;let ct=0;U.morphAttributes.position!==void 0&&(ct=1),U.morphAttributes.normal!==void 0&&(ct=2),U.morphAttributes.color!==void 0&&(ct=3);let vt,tt,gt,X;if(J){const q=$n[J];vt=q.vertexShader,tt=q.fragmentShader}else vt=y.vertexShader,tt=y.fragmentShader,c.update(y),gt=c.getVertexShaderID(y),X=c.getFragmentShaderID(y);const Y=n.getRenderTarget(),_t=n.state.buffers.depth.getReversed(),Ft=I.isInstancedMesh===!0,At=I.isBatchedMesh===!0,Ot=!!y.map,ue=!!y.matcap,N=!!V,Jt=!!y.aoMap,Rt=!!y.lightMap,Nt=!!y.bumpMap,Ct=!!y.normalMap,Zt=!!y.displacementMap,bt=!!y.emissiveMap,Vt=!!y.metalnessMap,Ce=!!y.roughnessMap,pe=y.anisotropy>0,L=y.clearcoat>0,b=y.dispersion>0,W=y.iridescence>0,K=y.sheen>0,it=y.transmission>0,Z=pe&&!!y.anisotropyMap,Pt=L&&!!y.clearcoatMap,st=L&&!!y.clearcoatNormalMap,Et=L&&!!y.clearcoatRoughnessMap,wt=W&&!!y.iridescenceMap,rt=W&&!!y.iridescenceThicknessMap,pt=K&&!!y.sheenColorMap,Ht=K&&!!y.sheenRoughnessMap,It=!!y.specularMap,mt=!!y.specularColorMap,Xt=!!y.specularIntensityMap,z=it&&!!y.transmissionMap,lt=it&&!!y.thicknessMap,ut=!!y.gradientMap,Tt=!!y.alphaMap,ot=y.alphaTest>0,nt=!!y.alphaHash,Dt=!!y.extensions;let Qt=Li;y.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Qt=n.toneMapping);const O={shaderID:J,shaderType:y.type,shaderName:y.name,vertexShader:vt,fragmentShader:tt,defines:y.defines,customVertexShaderID:gt,customFragmentShaderID:X,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:At,batchingColor:At&&I._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&I.instanceColor!==null,instancingMorph:Ft&&I.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:Y===null?n.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Bs,alphaToCoverage:!!y.alphaToCoverage,map:Ot,matcap:ue,envMap:N,envMapMode:N&&V.mapping,envMapCubeUVHeight:B,aoMap:Jt,lightMap:Rt,bumpMap:Nt,normalMap:Ct,displacementMap:h&&Zt,emissiveMap:bt,normalMapObjectSpace:Ct&&y.normalMapType===kh,normalMapTangentSpace:Ct&&y.normalMapType===ql,metalnessMap:Vt,roughnessMap:Ce,anisotropy:pe,anisotropyMap:Z,clearcoat:L,clearcoatMap:Pt,clearcoatNormalMap:st,clearcoatRoughnessMap:Et,dispersion:b,iridescence:W,iridescenceMap:wt,iridescenceThicknessMap:rt,sheen:K,sheenColorMap:pt,sheenRoughnessMap:Ht,specularMap:It,specularColorMap:mt,specularIntensityMap:Xt,transmission:it,transmissionMap:z,thicknessMap:lt,gradientMap:ut,opaque:y.transparent===!1&&y.blending===Cs&&y.alphaToCoverage===!1,alphaMap:Tt,alphaTest:ot,alphaHash:nt,combine:y.combine,mapUv:Ot&&_(y.map.channel),aoMapUv:Jt&&_(y.aoMap.channel),lightMapUv:Rt&&_(y.lightMap.channel),bumpMapUv:Nt&&_(y.bumpMap.channel),normalMapUv:Ct&&_(y.normalMap.channel),displacementMapUv:Zt&&_(y.displacementMap.channel),emissiveMapUv:bt&&_(y.emissiveMap.channel),metalnessMapUv:Vt&&_(y.metalnessMap.channel),roughnessMapUv:Ce&&_(y.roughnessMap.channel),anisotropyMapUv:Z&&_(y.anisotropyMap.channel),clearcoatMapUv:Pt&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:st&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&_(y.sheenRoughnessMap.channel),specularMapUv:It&&_(y.specularMap.channel),specularColorMapUv:mt&&_(y.specularColorMap.channel),specularIntensityMapUv:Xt&&_(y.specularIntensityMap.channel),transmissionMapUv:z&&_(y.transmissionMap.channel),thicknessMapUv:lt&&_(y.thicknessMap.channel),alphaMapUv:Tt&&_(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Ct||pe),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!U.attributes.uv&&(Ot||Tt),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_t,skinning:I.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ct,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Qt,decodeVideoTexture:Ot&&y.map.isVideoTexture===!0&&de.getTransfer(y.map.colorSpace)===Me,decodeVideoTextureEmissive:bt&&y.emissiveMap.isVideoTexture===!0&&de.getTransfer(y.emissiveMap.colorSpace)===Me,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===sn,flipSided:y.side===mn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Dt&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&y.extensions.multiDraw===!0||At)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return O.vertexUv1s=l.has(1),O.vertexUv2s=l.has(2),O.vertexUv3s=l.has(3),l.clear(),O}function p(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const R in y.defines)S.push(R),S.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(M(S,y),x(S,y),S.push(n.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function M(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function x(y,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),y.push(o.mask)}function v(y){const S=g[y.type];let R;if(S){const D=$n[S];R=_d.clone(D.uniforms)}else R=y.uniforms;return R}function E(y,S){let R;for(let D=0,I=f.length;D<I;D++){const F=f[D];if(F.cacheKey===S){R=F,++R.usedTimes;break}}return R===void 0&&(R=new y2(n,S,y,r),f.push(R)),R}function T(y){if(--y.usedTimes===0){const S=f.indexOf(y);f[S]=f[f.length-1],f.pop(),y.destroy()}}function w(y){c.remove(y)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:E,releaseProgram:T,releaseShaderCache:w,programs:f,dispose:C}}function w2(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function R2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function gf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function _f(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,h,d,g,_,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:h,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=h,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function o(u,h,d,g,_,m){const p=a(u,h,d,g,_,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,h,d,g,_,m){const p=a(u,h,d,g,_,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,h){e.length>1&&e.sort(u||R2),i.length>1&&i.sort(h||gf),s.length>1&&s.sort(h||gf)}function f(){for(let u=t,h=n.length;u<h;u++){const d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:f,sort:l}}function C2(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new _f,n.set(i,[a])):s>=r.length?(a=new _f,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function L2(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new re};break;case"SpotLight":e={position:new k,direction:new k,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function P2(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let D2=0;function I2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function U2(n){const t=new L2,e=P2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new k);const s=new k,r=new Le,a=new Le;function o(l){let f=0,u=0,h=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,M=0,x=0,v=0,E=0,T=0,w=0;l.sort(I2);for(let y=0,S=l.length;y<S;y++){const R=l[y],D=R.color,I=R.intensity,F=R.distance,U=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)f+=D.r*I,u+=D.g*I,h+=D.b*I;else if(R.isLightProbe){for(let P=0;P<9;P++)i.probe[P].addScaledVector(R.sh.coefficients[P],I);w++}else if(R.isDirectionalLight){const P=t.get(R);if(P.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const V=R.shadow,B=e.get(R);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,i.directionalShadow[d]=B,i.directionalShadowMap[d]=U,i.directionalShadowMatrix[d]=R.shadow.matrix,M++}i.directional[d]=P,d++}else if(R.isSpotLight){const P=t.get(R);P.position.setFromMatrixPosition(R.matrixWorld),P.color.copy(D).multiplyScalar(I),P.distance=F,P.coneCos=Math.cos(R.angle),P.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),P.decay=R.decay,i.spot[_]=P;const V=R.shadow;if(R.map&&(i.spotLightMap[E]=R.map,E++,V.updateMatrices(R),R.castShadow&&T++),i.spotLightMatrix[_]=V.matrix,R.castShadow){const B=e.get(R);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,i.spotShadow[_]=B,i.spotShadowMap[_]=U,v++}_++}else if(R.isRectAreaLight){const P=t.get(R);P.color.copy(D).multiplyScalar(I),P.halfWidth.set(R.width*.5,0,0),P.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=P,m++}else if(R.isPointLight){const P=t.get(R);if(P.color.copy(R.color).multiplyScalar(R.intensity),P.distance=R.distance,P.decay=R.decay,R.castShadow){const V=R.shadow,B=e.get(R);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,B.shadowCameraNear=V.camera.near,B.shadowCameraFar=V.camera.far,i.pointShadow[g]=B,i.pointShadowMap[g]=U,i.pointShadowMatrix[g]=R.shadow.matrix,x++}i.point[g]=P,g++}else if(R.isHemisphereLight){const P=t.get(R);P.skyColor.copy(R.color).multiplyScalar(I),P.groundColor.copy(R.groundColor).multiplyScalar(I),i.hemi[p]=P,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=h;const C=i.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==M||C.numPointShadows!==x||C.numSpotShadows!==v||C.numSpotMaps!==E||C.numLightProbes!==w)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=v+E-T,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=w,C.directionalLength=d,C.pointLength=g,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=M,C.numPointShadows=x,C.numSpotShadows=v,C.numSpotMaps=E,C.numLightProbes=w,i.version=D2++)}function c(l,f){let u=0,h=0,d=0,g=0,_=0;const m=f.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){const x=l[p];if(x.isDirectionalLight){const v=i.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(x.isSpotLight){const v=i.spot[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(x.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){const v=i.point[h];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),h++}else if(x.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:i}}function vf(n){const t=new U2(n),e=[],i=[];function s(f){l.camera=f,e.length=0,i.length=0}function r(f){e.push(f)}function a(f){i.push(f)}function o(){t.setup(e)}function c(f){t.setupView(e,f)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function N2(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new vf(n),t.set(s,[o])):r>=a.length?(o=new vf(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const F2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function B2(n,t,e){let i=new Yl;const s=new yt,r=new yt,a=new ke,o=new ap({depthPacking:zh}),c=new op,l={},f=e.maxTextureSize,u={[Pi]:mn,[mn]:Pi,[sn]:sn},h=new pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:F2,fragmentShader:O2}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const g=new fn;g.setAttribute("position",new Gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new qe(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xf;let p=this.type;this.render=function(T,w,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const y=n.getRenderTarget(),S=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Ci),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const I=p!==oi&&this.type===oi,F=p===oi&&this.type!==oi;for(let U=0,P=T.length;U<P;U++){const V=T[U],B=V.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const J=B.getFrameExtents();if(s.multiply(J),r.copy(B.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/J.x),s.x=r.x*J.x,B.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/J.y),s.y=r.y*J.y,B.mapSize.y=r.y)),B.map===null||I===!0||F===!0){const j=this.type!==oi?{minFilter:Vn,magFilter:Vn}:{};B.map!==null&&B.map.dispose(),B.map=new es(s.x,s.y,j),B.map.texture.name=V.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();const et=B.getViewportCount();for(let j=0;j<et;j++){const ct=B.getViewport(j);a.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),D.viewport(a),B.updateMatrices(V,j),i=B.getFrustum(),v(w,C,B.camera,V,this.type)}B.isPointLightShadow!==!0&&this.type===oi&&M(B,C),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(y,S,R)};function M(T,w){const C=t.update(_);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new es(s.x,s.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(w,null,C,h,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(w,null,C,d,_,null)}function x(T,w,C,y){let S=null;const R=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)S=R;else if(S=C.isPointLight===!0?c:o,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const D=S.uuid,I=w.uuid;let F=l[D];F===void 0&&(F={},l[D]=F);let U=F[I];U===void 0&&(U=S.clone(),F[I]=U,w.addEventListener("dispose",E)),S=U}if(S.visible=w.visible,S.wireframe=w.wireframe,y===oi?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:u[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const D=n.properties.get(S);D.light=C}return S}function v(T,w,C,y,S){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===oi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);const I=t.update(T),F=T.material;if(Array.isArray(F)){const U=I.groups;for(let P=0,V=U.length;P<V;P++){const B=U[P],J=F[B.materialIndex];if(J&&J.visible){const et=x(T,J,y,S);T.onBeforeShadow(n,T,w,C,I,et,B),n.renderBufferDirect(C,null,I,et,T,B),T.onAfterShadow(n,T,w,C,I,et,B)}}}else if(F.visible){const U=x(T,F,y,S);T.onBeforeShadow(n,T,w,C,I,U,null),n.renderBufferDirect(C,null,I,U,T,null),T.onAfterShadow(n,T,w,C,I,U,null)}}const D=T.children;for(let I=0,F=D.length;I<F;I++)v(D[I],w,C,y,S)}function E(T){T.target.removeEventListener("dispose",E);for(const C in l){const y=l[C],S=T.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}const z2={[zo]:ko,[Ho]:Wo,[Vo]:Xo,[Ns]:Go,[ko]:zo,[Wo]:Ho,[Xo]:Vo,[Go]:Ns};function k2(n,t){function e(){let z=!1;const lt=new ke;let ut=null;const Tt=new ke(0,0,0,0);return{setMask:function(ot){ut!==ot&&!z&&(n.colorMask(ot,ot,ot,ot),ut=ot)},setLocked:function(ot){z=ot},setClear:function(ot,nt,Dt,Qt,O){O===!0&&(ot*=Qt,nt*=Qt,Dt*=Qt),lt.set(ot,nt,Dt,Qt),Tt.equals(lt)===!1&&(n.clearColor(ot,nt,Dt,Qt),Tt.copy(lt))},reset:function(){z=!1,ut=null,Tt.set(-1,0,0,0)}}}function i(){let z=!1,lt=!1,ut=null,Tt=null,ot=null;return{setReversed:function(nt){if(lt!==nt){const Dt=t.get("EXT_clip_control");nt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),lt=nt;const Qt=ot;ot=null,this.setClear(Qt)}},getReversed:function(){return lt},setTest:function(nt){nt?Y(n.DEPTH_TEST):_t(n.DEPTH_TEST)},setMask:function(nt){ut!==nt&&!z&&(n.depthMask(nt),ut=nt)},setFunc:function(nt){if(lt&&(nt=z2[nt]),Tt!==nt){switch(nt){case zo:n.depthFunc(n.NEVER);break;case ko:n.depthFunc(n.ALWAYS);break;case Ho:n.depthFunc(n.LESS);break;case Ns:n.depthFunc(n.LEQUAL);break;case Vo:n.depthFunc(n.EQUAL);break;case Go:n.depthFunc(n.GEQUAL);break;case Wo:n.depthFunc(n.GREATER);break;case Xo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Tt=nt}},setLocked:function(nt){z=nt},setClear:function(nt){ot!==nt&&(lt&&(nt=1-nt),n.clearDepth(nt),ot=nt)},reset:function(){z=!1,ut=null,Tt=null,ot=null,lt=!1}}}function s(){let z=!1,lt=null,ut=null,Tt=null,ot=null,nt=null,Dt=null,Qt=null,O=null;return{setTest:function(q){z||(q?Y(n.STENCIL_TEST):_t(n.STENCIL_TEST))},setMask:function(q){lt!==q&&!z&&(n.stencilMask(q),lt=q)},setFunc:function(q,dt,ht){(ut!==q||Tt!==dt||ot!==ht)&&(n.stencilFunc(q,dt,ht),ut=q,Tt=dt,ot=ht)},setOp:function(q,dt,ht){(nt!==q||Dt!==dt||Qt!==ht)&&(n.stencilOp(q,dt,ht),nt=q,Dt=dt,Qt=ht)},setLocked:function(q){z=q},setClear:function(q){O!==q&&(n.clearStencil(q),O=q)},reset:function(){z=!1,lt=null,ut=null,Tt=null,ot=null,nt=null,Dt=null,Qt=null,O=null}}}const r=new e,a=new i,o=new s,c=new WeakMap,l=new WeakMap;let f={},u={},h=new WeakMap,d=[],g=null,_=!1,m=null,p=null,M=null,x=null,v=null,E=null,T=null,w=new re(0,0,0),C=0,y=!1,S=null,R=null,D=null,I=null,F=null;const U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let P=!1,V=0;const B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(B)[1]),P=V>=1):B.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),P=V>=2);let J=null,et={};const j=n.getParameter(n.SCISSOR_BOX),ct=n.getParameter(n.VIEWPORT),vt=new ke().fromArray(j),tt=new ke().fromArray(ct);function gt(z,lt,ut,Tt){const ot=new Uint8Array(4),nt=n.createTexture();n.bindTexture(z,nt),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Dt=0;Dt<ut;Dt++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(lt,0,n.RGBA,1,1,Tt,0,n.RGBA,n.UNSIGNED_BYTE,ot):n.texImage2D(lt+Dt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ot);return nt}const X={};X[n.TEXTURE_2D]=gt(n.TEXTURE_2D,n.TEXTURE_2D,1),X[n.TEXTURE_CUBE_MAP]=gt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[n.TEXTURE_2D_ARRAY]=gt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),X[n.TEXTURE_3D]=gt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Y(n.DEPTH_TEST),a.setFunc(Ns),Nt(!1),Ct(pc),Y(n.CULL_FACE),Jt(Ci);function Y(z){f[z]!==!0&&(n.enable(z),f[z]=!0)}function _t(z){f[z]!==!1&&(n.disable(z),f[z]=!1)}function Ft(z,lt){return u[z]!==lt?(n.bindFramebuffer(z,lt),u[z]=lt,z===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=lt),z===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=lt),!0):!1}function At(z,lt){let ut=d,Tt=!1;if(z){ut=h.get(lt),ut===void 0&&(ut=[],h.set(lt,ut));const ot=z.textures;if(ut.length!==ot.length||ut[0]!==n.COLOR_ATTACHMENT0){for(let nt=0,Dt=ot.length;nt<Dt;nt++)ut[nt]=n.COLOR_ATTACHMENT0+nt;ut.length=ot.length,Tt=!0}}else ut[0]!==n.BACK&&(ut[0]=n.BACK,Tt=!0);Tt&&n.drawBuffers(ut)}function Ot(z){return g!==z?(n.useProgram(z),g=z,!0):!1}const ue={[$i]:n.FUNC_ADD,[uh]:n.FUNC_SUBTRACT,[hh]:n.FUNC_REVERSE_SUBTRACT};ue[dh]=n.MIN,ue[ph]=n.MAX;const N={[mh]:n.ZERO,[gh]:n.ONE,[_h]:n.SRC_COLOR,[Oo]:n.SRC_ALPHA,[bh]:n.SRC_ALPHA_SATURATE,[Sh]:n.DST_COLOR,[xh]:n.DST_ALPHA,[vh]:n.ONE_MINUS_SRC_COLOR,[Bo]:n.ONE_MINUS_SRC_ALPHA,[yh]:n.ONE_MINUS_DST_COLOR,[Mh]:n.ONE_MINUS_DST_ALPHA,[Eh]:n.CONSTANT_COLOR,[Th]:n.ONE_MINUS_CONSTANT_COLOR,[Ah]:n.CONSTANT_ALPHA,[wh]:n.ONE_MINUS_CONSTANT_ALPHA};function Jt(z,lt,ut,Tt,ot,nt,Dt,Qt,O,q){if(z===Ci){_===!0&&(_t(n.BLEND),_=!1);return}if(_===!1&&(Y(n.BLEND),_=!0),z!==fh){if(z!==m||q!==y){if((p!==$i||v!==$i)&&(n.blendEquation(n.FUNC_ADD),p=$i,v=$i),q)switch(z){case Cs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mc:n.blendFunc(n.ONE,n.ONE);break;case gc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case _c:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Cs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case gc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _c:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}M=null,x=null,E=null,T=null,w.set(0,0,0),C=0,m=z,y=q}return}ot=ot||lt,nt=nt||ut,Dt=Dt||Tt,(lt!==p||ot!==v)&&(n.blendEquationSeparate(ue[lt],ue[ot]),p=lt,v=ot),(ut!==M||Tt!==x||nt!==E||Dt!==T)&&(n.blendFuncSeparate(N[ut],N[Tt],N[nt],N[Dt]),M=ut,x=Tt,E=nt,T=Dt),(Qt.equals(w)===!1||O!==C)&&(n.blendColor(Qt.r,Qt.g,Qt.b,O),w.copy(Qt),C=O),m=z,y=!1}function Rt(z,lt){z.side===sn?_t(n.CULL_FACE):Y(n.CULL_FACE);let ut=z.side===mn;lt&&(ut=!ut),Nt(ut),z.blending===Cs&&z.transparent===!1?Jt(Ci):Jt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);const Tt=z.stencilWrite;o.setTest(Tt),Tt&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),bt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Y(n.SAMPLE_ALPHA_TO_COVERAGE):_t(n.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(z){S!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),S=z)}function Ct(z){z!==lh?(Y(n.CULL_FACE),z!==R&&(z===pc?n.cullFace(n.BACK):z===ch?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):_t(n.CULL_FACE),R=z}function Zt(z){z!==D&&(P&&n.lineWidth(z),D=z)}function bt(z,lt,ut){z?(Y(n.POLYGON_OFFSET_FILL),(I!==lt||F!==ut)&&(n.polygonOffset(lt,ut),I=lt,F=ut)):_t(n.POLYGON_OFFSET_FILL)}function Vt(z){z?Y(n.SCISSOR_TEST):_t(n.SCISSOR_TEST)}function Ce(z){z===void 0&&(z=n.TEXTURE0+U-1),J!==z&&(n.activeTexture(z),J=z)}function pe(z,lt,ut){ut===void 0&&(J===null?ut=n.TEXTURE0+U-1:ut=J);let Tt=et[ut];Tt===void 0&&(Tt={type:void 0,texture:void 0},et[ut]=Tt),(Tt.type!==z||Tt.texture!==lt)&&(J!==ut&&(n.activeTexture(ut),J=ut),n.bindTexture(z,lt||X[z]),Tt.type=z,Tt.texture=lt)}function L(){const z=et[J];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function b(){try{n.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function W(){try{n.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function K(){try{n.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function it(){try{n.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pt(){try{n.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function st(){try{n.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Et(){try{n.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function wt(){try{n.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function rt(){try{n.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pt(z){vt.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),vt.copy(z))}function Ht(z){tt.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),tt.copy(z))}function It(z,lt){let ut=l.get(lt);ut===void 0&&(ut=new WeakMap,l.set(lt,ut));let Tt=ut.get(z);Tt===void 0&&(Tt=n.getUniformBlockIndex(lt,z.name),ut.set(z,Tt))}function mt(z,lt){const Tt=l.get(lt).get(z);c.get(lt)!==Tt&&(n.uniformBlockBinding(lt,Tt,z.__bindingPointIndex),c.set(lt,Tt))}function Xt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},J=null,et={},u={},h=new WeakMap,d=[],g=null,_=!1,m=null,p=null,M=null,x=null,v=null,E=null,T=null,w=new re(0,0,0),C=0,y=!1,S=null,R=null,D=null,I=null,F=null,vt.set(0,0,n.canvas.width,n.canvas.height),tt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Y,disable:_t,bindFramebuffer:Ft,drawBuffers:At,useProgram:Ot,setBlending:Jt,setMaterial:Rt,setFlipSided:Nt,setCullFace:Ct,setLineWidth:Zt,setPolygonOffset:bt,setScissorTest:Vt,activeTexture:Ce,bindTexture:pe,unbindTexture:L,compressedTexImage2D:b,compressedTexImage3D:W,texImage2D:wt,texImage3D:rt,updateUBOMapping:It,uniformBlockBinding:mt,texStorage2D:st,texStorage3D:Et,texSubImage2D:K,texSubImage3D:it,compressedTexSubImage2D:Z,compressedTexSubImage3D:Pt,scissor:pt,viewport:Ht,reset:Xt}}function H2(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new yt,f=new WeakMap;let u;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,b){return d?new OffscreenCanvas(L,b):ba("canvas")}function _(L,b,W){let K=1;const it=pe(L);if((it.width>W||it.height>W)&&(K=W/Math.max(it.width,it.height)),K<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Z=Math.floor(K*it.width),Pt=Math.floor(K*it.height);u===void 0&&(u=g(Z,Pt));const st=b?g(Z,Pt):u;return st.width=Z,st.height=Pt,st.getContext("2d").drawImage(L,0,0,Z,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Z+"x"+Pt+")."),st}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){n.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(L,b,W,K,it=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Z=b;if(b===n.RED&&(W===n.FLOAT&&(Z=n.R32F),W===n.HALF_FLOAT&&(Z=n.R16F),W===n.UNSIGNED_BYTE&&(Z=n.R8)),b===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(Z=n.R8UI),W===n.UNSIGNED_SHORT&&(Z=n.R16UI),W===n.UNSIGNED_INT&&(Z=n.R32UI),W===n.BYTE&&(Z=n.R8I),W===n.SHORT&&(Z=n.R16I),W===n.INT&&(Z=n.R32I)),b===n.RG&&(W===n.FLOAT&&(Z=n.RG32F),W===n.HALF_FLOAT&&(Z=n.RG16F),W===n.UNSIGNED_BYTE&&(Z=n.RG8)),b===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(Z=n.RG8UI),W===n.UNSIGNED_SHORT&&(Z=n.RG16UI),W===n.UNSIGNED_INT&&(Z=n.RG32UI),W===n.BYTE&&(Z=n.RG8I),W===n.SHORT&&(Z=n.RG16I),W===n.INT&&(Z=n.RG32I)),b===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),W===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),W===n.UNSIGNED_INT&&(Z=n.RGB32UI),W===n.BYTE&&(Z=n.RGB8I),W===n.SHORT&&(Z=n.RGB16I),W===n.INT&&(Z=n.RGB32I)),b===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),W===n.UNSIGNED_INT&&(Z=n.RGBA32UI),W===n.BYTE&&(Z=n.RGBA8I),W===n.SHORT&&(Z=n.RGBA16I),W===n.INT&&(Z=n.RGBA32I)),b===n.RGB&&(W===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),b===n.RGBA){const Pt=it?Sa:de.getTransfer(K);W===n.FLOAT&&(Z=n.RGBA32F),W===n.HALF_FLOAT&&(Z=n.RGBA16F),W===n.UNSIGNED_BYTE&&(Z=Pt===Me?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(L,b){let W;return L?b===null||b===ts||b===vr?W=n.DEPTH24_STENCIL8:b===fi?W=n.DEPTH32F_STENCIL8:b===_r&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ts||b===vr?W=n.DEPTH_COMPONENT24:b===fi?W=n.DEPTH_COMPONENT32F:b===_r&&(W=n.DEPTH_COMPONENT16),W}function E(L,b){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Vn&&L.minFilter!==Qn?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function T(L){const b=L.target;b.removeEventListener("dispose",T),C(b),b.isVideoTexture&&f.delete(b)}function w(L){const b=L.target;b.removeEventListener("dispose",w),S(b)}function C(L){const b=i.get(L);if(b.__webglInit===void 0)return;const W=L.source,K=h.get(W);if(K){const it=K[b.__cacheKey];it.usedTimes--,it.usedTimes===0&&y(L),Object.keys(K).length===0&&h.delete(W)}i.remove(L)}function y(L){const b=i.get(L);n.deleteTexture(b.__webglTexture);const W=L.source,K=h.get(W);delete K[b.__cacheKey],a.memory.textures--}function S(L){const b=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let it=0;it<b.__webglFramebuffer[K].length;it++)n.deleteFramebuffer(b.__webglFramebuffer[K][it]);else n.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)n.deleteFramebuffer(b.__webglFramebuffer[K]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const W=L.textures;for(let K=0,it=W.length;K<it;K++){const Z=i.get(W[K]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),a.memory.textures--),i.remove(W[K])}i.remove(L)}let R=0;function D(){R=0}function I(){const L=R;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),R+=1,L}function F(L){const b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function U(L,b){const W=i.get(L);if(L.isVideoTexture&&Vt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&W.__version!==L.version){const K=L.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(W,L,b);return}}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+b)}function P(L,b){const W=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){X(W,L,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+b)}function V(L,b){const W=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){X(W,L,b);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+b)}function B(L,b){const W=i.get(L);if(L.version>0&&W.__version!==L.version){Y(W,L,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+b)}const J={[Ma]:n.REPEAT,[Yi]:n.CLAMP_TO_EDGE,[Qo]:n.MIRRORED_REPEAT},et={[Vn]:n.NEAREST,[Oh]:n.NEAREST_MIPMAP_NEAREST,[Nr]:n.NEAREST_MIPMAP_LINEAR,[Qn]:n.LINEAR,[Va]:n.LINEAR_MIPMAP_NEAREST,[Zi]:n.LINEAR_MIPMAP_LINEAR},j={[Hh]:n.NEVER,[$h]:n.ALWAYS,[Vh]:n.LESS,[nu]:n.LEQUAL,[Gh]:n.EQUAL,[qh]:n.GEQUAL,[Wh]:n.GREATER,[Xh]:n.NOTEQUAL};function ct(L,b){if(b.type===fi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Qn||b.magFilter===Va||b.magFilter===Nr||b.magFilter===Zi||b.minFilter===Qn||b.minFilter===Va||b.minFilter===Nr||b.minFilter===Zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,J[b.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,J[b.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,J[b.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,et[b.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,et[b.minFilter]),b.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,j[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Vn||b.minFilter!==Nr&&b.minFilter!==Zi||b.type===fi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function vt(L,b){let W=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",T));const K=b.source;let it=h.get(K);it===void 0&&(it={},h.set(K,it));const Z=F(b);if(Z!==L.__cacheKey){it[Z]===void 0&&(it[Z]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),it[Z].usedTimes++;const Pt=it[L.__cacheKey];Pt!==void 0&&(it[L.__cacheKey].usedTimes--,Pt.usedTimes===0&&y(b)),L.__cacheKey=Z,L.__webglTexture=it[Z].texture}return W}function tt(L,b,W){return Math.floor(Math.floor(L/W)/b)}function gt(L,b,W,K){const Z=L.updateRanges;if(Z.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,W,K,b.data);else{Z.sort((rt,pt)=>rt.start-pt.start);let Pt=0;for(let rt=1;rt<Z.length;rt++){const pt=Z[Pt],Ht=Z[rt],It=pt.start+pt.count,mt=tt(Ht.start,b.width,4),Xt=tt(pt.start,b.width,4);Ht.start<=It+1&&mt===Xt&&tt(Ht.start+Ht.count-1,b.width,4)===mt?pt.count=Math.max(pt.count,Ht.start+Ht.count-pt.start):(++Pt,Z[Pt]=Ht)}Z.length=Pt+1;const st=n.getParameter(n.UNPACK_ROW_LENGTH),Et=n.getParameter(n.UNPACK_SKIP_PIXELS),wt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let rt=0,pt=Z.length;rt<pt;rt++){const Ht=Z[rt],It=Math.floor(Ht.start/4),mt=Math.ceil(Ht.count/4),Xt=It%b.width,z=Math.floor(It/b.width),lt=mt,ut=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Xt),n.pixelStorei(n.UNPACK_SKIP_ROWS,z),e.texSubImage2D(n.TEXTURE_2D,0,Xt,z,lt,ut,W,K,b.data)}L.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,st),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Et),n.pixelStorei(n.UNPACK_SKIP_ROWS,wt)}}function X(L,b,W){let K=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(K=n.TEXTURE_3D);const it=vt(L,b),Z=b.source;e.bindTexture(K,L.__webglTexture,n.TEXTURE0+W);const Pt=i.get(Z);if(Z.version!==Pt.__version||it===!0){e.activeTexture(n.TEXTURE0+W);const st=de.getPrimaries(de.workingColorSpace),Et=b.colorSpace===bi?null:de.getPrimaries(b.colorSpace),wt=b.colorSpace===bi||st===Et?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let rt=_(b.image,!1,s.maxTextureSize);rt=Ce(b,rt);const pt=r.convert(b.format,b.colorSpace),Ht=r.convert(b.type);let It=x(b.internalFormat,pt,Ht,b.colorSpace,b.isVideoTexture);ct(K,b);let mt;const Xt=b.mipmaps,z=b.isVideoTexture!==!0,lt=Pt.__version===void 0||it===!0,ut=Z.dataReady,Tt=E(b,rt);if(b.isDepthTexture)It=v(b.format===Mr,b.type),lt&&(z?e.texStorage2D(n.TEXTURE_2D,1,It,rt.width,rt.height):e.texImage2D(n.TEXTURE_2D,0,It,rt.width,rt.height,0,pt,Ht,null));else if(b.isDataTexture)if(Xt.length>0){z&&lt&&e.texStorage2D(n.TEXTURE_2D,Tt,It,Xt[0].width,Xt[0].height);for(let ot=0,nt=Xt.length;ot<nt;ot++)mt=Xt[ot],z?ut&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,mt.width,mt.height,pt,Ht,mt.data):e.texImage2D(n.TEXTURE_2D,ot,It,mt.width,mt.height,0,pt,Ht,mt.data);b.generateMipmaps=!1}else z?(lt&&e.texStorage2D(n.TEXTURE_2D,Tt,It,rt.width,rt.height),ut&&gt(b,rt,pt,Ht)):e.texImage2D(n.TEXTURE_2D,0,It,rt.width,rt.height,0,pt,Ht,rt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){z&&lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,It,Xt[0].width,Xt[0].height,rt.depth);for(let ot=0,nt=Xt.length;ot<nt;ot++)if(mt=Xt[ot],b.format!==Hn)if(pt!==null)if(z){if(ut)if(b.layerUpdates.size>0){const Dt=$c(mt.width,mt.height,b.format,b.type);for(const Qt of b.layerUpdates){const O=mt.data.subarray(Qt*Dt/mt.data.BYTES_PER_ELEMENT,(Qt+1)*Dt/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,Qt,mt.width,mt.height,1,pt,O)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,mt.width,mt.height,rt.depth,pt,mt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ot,It,mt.width,mt.height,rt.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?ut&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,mt.width,mt.height,rt.depth,pt,Ht,mt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ot,It,mt.width,mt.height,rt.depth,0,pt,Ht,mt.data)}else{z&&lt&&e.texStorage2D(n.TEXTURE_2D,Tt,It,Xt[0].width,Xt[0].height);for(let ot=0,nt=Xt.length;ot<nt;ot++)mt=Xt[ot],b.format!==Hn?pt!==null?z?ut&&e.compressedTexSubImage2D(n.TEXTURE_2D,ot,0,0,mt.width,mt.height,pt,mt.data):e.compressedTexImage2D(n.TEXTURE_2D,ot,It,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?ut&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,mt.width,mt.height,pt,Ht,mt.data):e.texImage2D(n.TEXTURE_2D,ot,It,mt.width,mt.height,0,pt,Ht,mt.data)}else if(b.isDataArrayTexture)if(z){if(lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,It,rt.width,rt.height,rt.depth),ut)if(b.layerUpdates.size>0){const ot=$c(rt.width,rt.height,b.format,b.type);for(const nt of b.layerUpdates){const Dt=rt.data.subarray(nt*ot/rt.data.BYTES_PER_ELEMENT,(nt+1)*ot/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,nt,rt.width,rt.height,1,pt,Ht,Dt)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,pt,Ht,rt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,It,rt.width,rt.height,rt.depth,0,pt,Ht,rt.data);else if(b.isData3DTexture)z?(lt&&e.texStorage3D(n.TEXTURE_3D,Tt,It,rt.width,rt.height,rt.depth),ut&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,pt,Ht,rt.data)):e.texImage3D(n.TEXTURE_3D,0,It,rt.width,rt.height,rt.depth,0,pt,Ht,rt.data);else if(b.isFramebufferTexture){if(lt)if(z)e.texStorage2D(n.TEXTURE_2D,Tt,It,rt.width,rt.height);else{let ot=rt.width,nt=rt.height;for(let Dt=0;Dt<Tt;Dt++)e.texImage2D(n.TEXTURE_2D,Dt,It,ot,nt,0,pt,Ht,null),ot>>=1,nt>>=1}}else if(Xt.length>0){if(z&&lt){const ot=pe(Xt[0]);e.texStorage2D(n.TEXTURE_2D,Tt,It,ot.width,ot.height)}for(let ot=0,nt=Xt.length;ot<nt;ot++)mt=Xt[ot],z?ut&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,pt,Ht,mt):e.texImage2D(n.TEXTURE_2D,ot,It,pt,Ht,mt);b.generateMipmaps=!1}else if(z){if(lt){const ot=pe(rt);e.texStorage2D(n.TEXTURE_2D,Tt,It,ot.width,ot.height)}ut&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,pt,Ht,rt)}else e.texImage2D(n.TEXTURE_2D,0,It,pt,Ht,rt);m(b)&&p(K),Pt.__version=Z.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function Y(L,b,W){if(b.image.length!==6)return;const K=vt(L,b),it=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+W);const Z=i.get(it);if(it.version!==Z.__version||K===!0){e.activeTexture(n.TEXTURE0+W);const Pt=de.getPrimaries(de.workingColorSpace),st=b.colorSpace===bi?null:de.getPrimaries(b.colorSpace),Et=b.colorSpace===bi||Pt===st?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);const wt=b.isCompressedTexture||b.image[0].isCompressedTexture,rt=b.image[0]&&b.image[0].isDataTexture,pt=[];for(let nt=0;nt<6;nt++)!wt&&!rt?pt[nt]=_(b.image[nt],!0,s.maxCubemapSize):pt[nt]=rt?b.image[nt].image:b.image[nt],pt[nt]=Ce(b,pt[nt]);const Ht=pt[0],It=r.convert(b.format,b.colorSpace),mt=r.convert(b.type),Xt=x(b.internalFormat,It,mt,b.colorSpace),z=b.isVideoTexture!==!0,lt=Z.__version===void 0||K===!0,ut=it.dataReady;let Tt=E(b,Ht);ct(n.TEXTURE_CUBE_MAP,b);let ot;if(wt){z&&lt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,Xt,Ht.width,Ht.height);for(let nt=0;nt<6;nt++){ot=pt[nt].mipmaps;for(let Dt=0;Dt<ot.length;Dt++){const Qt=ot[Dt];b.format!==Hn?It!==null?z?ut&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt,0,0,Qt.width,Qt.height,It,Qt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt,Xt,Qt.width,Qt.height,0,Qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt,0,0,Qt.width,Qt.height,It,mt,Qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt,Xt,Qt.width,Qt.height,0,It,mt,Qt.data)}}}else{if(ot=b.mipmaps,z&&lt){ot.length>0&&Tt++;const nt=pe(pt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,Xt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(rt){z?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,pt[nt].width,pt[nt].height,It,mt,pt[nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Xt,pt[nt].width,pt[nt].height,0,It,mt,pt[nt].data);for(let Dt=0;Dt<ot.length;Dt++){const O=ot[Dt].image[nt].image;z?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt+1,0,0,O.width,O.height,It,mt,O.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt+1,Xt,O.width,O.height,0,It,mt,O.data)}}else{z?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,It,mt,pt[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Xt,It,mt,pt[nt]);for(let Dt=0;Dt<ot.length;Dt++){const Qt=ot[Dt];z?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt+1,0,0,It,mt,Qt.image[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt+1,Xt,It,mt,Qt.image[nt])}}}m(b)&&p(n.TEXTURE_CUBE_MAP),Z.__version=it.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function _t(L,b,W,K,it,Z){const Pt=r.convert(W.format,W.colorSpace),st=r.convert(W.type),Et=x(W.internalFormat,Pt,st,W.colorSpace),wt=i.get(b),rt=i.get(W);if(rt.__renderTarget=b,!wt.__hasExternalTextures){const pt=Math.max(1,b.width>>Z),Ht=Math.max(1,b.height>>Z);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,Z,Et,pt,Ht,b.depth,0,Pt,st,null):e.texImage2D(it,Z,Et,pt,Ht,0,Pt,st,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),bt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,it,rt.__webglTexture,0,Zt(b)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,it,rt.__webglTexture,Z),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ft(L,b,W){if(n.bindRenderbuffer(n.RENDERBUFFER,L),b.depthBuffer){const K=b.depthTexture,it=K&&K.isDepthTexture?K.type:null,Z=v(b.stencilBuffer,it),Pt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=Zt(b);bt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st,Z,b.width,b.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,st,Z,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Z,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pt,n.RENDERBUFFER,L)}else{const K=b.textures;for(let it=0;it<K.length;it++){const Z=K[it],Pt=r.convert(Z.format,Z.colorSpace),st=r.convert(Z.type),Et=x(Z.internalFormat,Pt,st,Z.colorSpace),wt=Zt(b);W&&bt(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,wt,Et,b.width,b.height):bt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,wt,Et,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Et,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function At(L,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(b.depthTexture);K.__renderTarget=b,(!K.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),U(b.depthTexture,0);const it=K.__webglTexture,Z=Zt(b);if(b.depthTexture.format===xr)bt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0);else if(b.depthTexture.format===Mr)bt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Ot(L){const b=i.get(L),W=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){const K=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),K){const it=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,K.removeEventListener("dispose",it)};K.addEventListener("dispose",it),b.__depthDisposeCallback=it}b.__boundDepthTexture=K}if(L.depthTexture&&!b.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");const K=L.texture.mipmaps;K&&K.length>0?At(b.__webglFramebuffer[0],L):At(b.__webglFramebuffer,L)}else if(W){b.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[K]),b.__webglDepthbuffer[K]===void 0)b.__webglDepthbuffer[K]=n.createRenderbuffer(),Ft(b.__webglDepthbuffer[K],L,!1);else{const it=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,Z)}}else{const K=L.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Ft(b.__webglDepthbuffer,L,!1);else{const it=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,Z)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ue(L,b,W){const K=i.get(L);b!==void 0&&_t(K.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Ot(L)}function N(L){const b=L.texture,W=i.get(L),K=i.get(b);L.addEventListener("dispose",w);const it=L.textures,Z=L.isWebGLCubeRenderTarget===!0,Pt=it.length>1;if(Pt||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=b.version,a.memory.textures++),Z){W.__webglFramebuffer=[];for(let st=0;st<6;st++)if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer[st]=[];for(let Et=0;Et<b.mipmaps.length;Et++)W.__webglFramebuffer[st][Et]=n.createFramebuffer()}else W.__webglFramebuffer[st]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer=[];for(let st=0;st<b.mipmaps.length;st++)W.__webglFramebuffer[st]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(Pt)for(let st=0,Et=it.length;st<Et;st++){const wt=i.get(it[st]);wt.__webglTexture===void 0&&(wt.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&bt(L)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let st=0;st<it.length;st++){const Et=it[st];W.__webglColorRenderbuffer[st]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[st]);const wt=r.convert(Et.format,Et.colorSpace),rt=r.convert(Et.type),pt=x(Et.internalFormat,wt,rt,Et.colorSpace,L.isXRRenderTarget===!0),Ht=Zt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ht,pt,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.RENDERBUFFER,W.__webglColorRenderbuffer[st])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Ft(W.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),ct(n.TEXTURE_CUBE_MAP,b);for(let st=0;st<6;st++)if(b.mipmaps&&b.mipmaps.length>0)for(let Et=0;Et<b.mipmaps.length;Et++)_t(W.__webglFramebuffer[st][Et],L,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Et);else _t(W.__webglFramebuffer[st],L,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);m(b)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let st=0,Et=it.length;st<Et;st++){const wt=it[st],rt=i.get(wt);let pt=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(pt=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,rt.__webglTexture),ct(pt,wt),_t(W.__webglFramebuffer,L,wt,n.COLOR_ATTACHMENT0+st,pt,0),m(wt)&&p(pt)}e.unbindTexture()}else{let st=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(st=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(st,K.__webglTexture),ct(st,b),b.mipmaps&&b.mipmaps.length>0)for(let Et=0;Et<b.mipmaps.length;Et++)_t(W.__webglFramebuffer[Et],L,b,n.COLOR_ATTACHMENT0,st,Et);else _t(W.__webglFramebuffer,L,b,n.COLOR_ATTACHMENT0,st,0);m(b)&&p(st),e.unbindTexture()}L.depthBuffer&&Ot(L)}function Jt(L){const b=L.textures;for(let W=0,K=b.length;W<K;W++){const it=b[W];if(m(it)){const Z=M(L),Pt=i.get(it).__webglTexture;e.bindTexture(Z,Pt),p(Z),e.unbindTexture()}}}const Rt=[],Nt=[];function Ct(L){if(L.samples>0){if(bt(L)===!1){const b=L.textures,W=L.width,K=L.height;let it=n.COLOR_BUFFER_BIT;const Z=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=i.get(L),st=b.length>1;if(st)for(let wt=0;wt<b.length;wt++)e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer);const Et=L.texture.mipmaps;Et&&Et.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let wt=0;wt<b.length;wt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),st){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[wt]);const rt=i.get(b[wt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,rt,0)}n.blitFramebuffer(0,0,W,K,0,0,W,K,it,n.NEAREST),c===!0&&(Rt.length=0,Nt.length=0,Rt.push(n.COLOR_ATTACHMENT0+wt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Rt.push(Z),Nt.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Nt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Rt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),st)for(let wt=0;wt<b.length;wt++){e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[wt]);const rt=i.get(b[wt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,rt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const b=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Zt(L){return Math.min(s.maxSamples,L.samples)}function bt(L){const b=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Vt(L){const b=a.render.frame;f.get(L)!==b&&(f.set(L,b),L.update())}function Ce(L,b){const W=L.colorSpace,K=L.format,it=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||W!==Bs&&W!==bi&&(de.getTransfer(W)===Me?(K!==Hn||it!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),b}function pe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=D,this.setTexture2D=U,this.setTexture2DArray=P,this.setTexture3D=V,this.setTextureCube=B,this.rebindTextures=ue,this.setupRenderTarget=N,this.updateRenderTargetMipmap=Jt,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=bt}function V2(n,t){function e(i,s=bi){let r;const a=de.getTransfer(s);if(i===Jn)return n.UNSIGNED_BYTE;if(i===Hl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Vl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Zf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Kf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Qf)return n.BYTE;if(i===Yf)return n.SHORT;if(i===_r)return n.UNSIGNED_SHORT;if(i===kl)return n.INT;if(i===ts)return n.UNSIGNED_INT;if(i===fi)return n.FLOAT;if(i===Cr)return n.HALF_FLOAT;if(i===Jf)return n.ALPHA;if(i===jf)return n.RGB;if(i===Hn)return n.RGBA;if(i===xr)return n.DEPTH_COMPONENT;if(i===Mr)return n.DEPTH_STENCIL;if(i===tu)return n.RED;if(i===Gl)return n.RED_INTEGER;if(i===eu)return n.RG;if(i===Wl)return n.RG_INTEGER;if(i===Xl)return n.RGBA_INTEGER;if(i===oa||i===la||i===ca||i===fa)if(a===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===la)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Yo||i===Zo||i===Ko||i===Jo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ko)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Jo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jo||i===tl||i===el)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===jo||i===tl)return a===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===el)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===nl||i===il||i===sl||i===rl||i===al||i===ol||i===ll||i===cl||i===fl||i===ul||i===hl||i===dl||i===pl||i===ml)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===nl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===il)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===al)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ol)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ll)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ul)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===dl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===pl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ml)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===gl||i===_l||i===vl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===gl)return a===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===_l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xl||i===Ml||i===Sl||i===yl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===xl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Sl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===vr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const G2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class X2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new pu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new pi({vertexShader:G2,fragmentShader:W2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qe(new ui(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class q2 extends Xs{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,f=null,u=null,h=null,d=null,g=null;const _=typeof XRWebGLBinding<"u",m=new X2,p={},M=e.getContextAttributes();let x=null,v=null;const E=[],T=[],w=new yt;let C=null;const y=new Pn;y.viewport=new ke;const S=new Pn;S.viewport=new ke;const R=[y,S],D=new hp;let I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Y=E[X];return Y===void 0&&(Y=new uo,E[X]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(X){let Y=E[X];return Y===void 0&&(Y=new uo,E[X]=Y),Y.getGripSpace()},this.getHand=function(X){let Y=E[X];return Y===void 0&&(Y=new uo,E[X]=Y),Y.getHandSpace()};function U(X){const Y=T.indexOf(X.inputSource);if(Y===-1)return;const _t=E[Y];_t!==void 0&&(_t.update(X.inputSource,X.frame,l||a),_t.dispatchEvent({type:X.type,data:X.inputSource}))}function P(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",V);for(let X=0;X<E.length;X++){const Y=T[X];Y!==null&&(T[X]=null,E[X].disconnect(Y))}I=null,F=null,m.reset();for(const X in p)delete p[X];t.setRenderTarget(x),d=null,h=null,u=null,s=null,v=null,gt.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",P),s.addEventListener("inputsourceschange",V),M.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(w),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Ft=null,At=null;M.depth&&(At=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=M.stencil?Mr:xr,Ft=M.stencil?vr:ts);const Ot={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(Ot),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),v=new es(h.textureWidth,h.textureHeight,{format:Hn,type:Jn,depthTexture:new du(h.textureWidth,h.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const _t={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new es(d.framebufferWidth,d.framebufferHeight,{format:Hn,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),gt.setContext(s),gt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(X){for(let Y=0;Y<X.removed.length;Y++){const _t=X.removed[Y],Ft=T.indexOf(_t);Ft>=0&&(T[Ft]=null,E[Ft].disconnect(_t))}for(let Y=0;Y<X.added.length;Y++){const _t=X.added[Y];let Ft=T.indexOf(_t);if(Ft===-1){for(let Ot=0;Ot<E.length;Ot++)if(Ot>=T.length){T.push(_t),Ft=Ot;break}else if(T[Ot]===null){T[Ot]=_t,Ft=Ot;break}if(Ft===-1)break}const At=E[Ft];At&&At.connect(_t)}}const B=new k,J=new k;function et(X,Y,_t){B.setFromMatrixPosition(Y.matrixWorld),J.setFromMatrixPosition(_t.matrixWorld);const Ft=B.distanceTo(J),At=Y.projectionMatrix.elements,Ot=_t.projectionMatrix.elements,ue=At[14]/(At[10]-1),N=At[14]/(At[10]+1),Jt=(At[9]+1)/At[5],Rt=(At[9]-1)/At[5],Nt=(At[8]-1)/At[0],Ct=(Ot[8]+1)/Ot[0],Zt=ue*Nt,bt=ue*Ct,Vt=Ft/(-Nt+Ct),Ce=Vt*-Nt;if(Y.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ce),X.translateZ(Vt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),At[10]===-1)X.projectionMatrix.copy(Y.projectionMatrix),X.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{const pe=ue+Vt,L=N+Vt,b=Zt-Ce,W=bt+(Ft-Ce),K=Jt*N/L*pe,it=Rt*N/L*pe;X.projectionMatrix.makePerspective(b,W,K,it,pe,L),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function j(X,Y){Y===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Y.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let Y=X.near,_t=X.far;m.texture!==null&&(m.depthNear>0&&(Y=m.depthNear),m.depthFar>0&&(_t=m.depthFar)),D.near=S.near=y.near=Y,D.far=S.far=y.far=_t,(I!==D.near||F!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),I=D.near,F=D.far),D.layers.mask=X.layers.mask|6,y.layers.mask=D.layers.mask&3,S.layers.mask=D.layers.mask&5;const Ft=X.parent,At=D.cameras;j(D,Ft);for(let Ot=0;Ot<At.length;Ot++)j(At[Ot],Ft);At.length===2?et(D,y,S):D.projectionMatrix.copy(y.projectionMatrix),ct(X,D,Ft)};function ct(X,Y,_t){_t===null?X.matrix.copy(Y.matrixWorld):(X.matrix.copy(_t.matrixWorld),X.matrix.invert(),X.matrix.multiply(Y.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Y.projectionMatrix),X.projectionMatrixInverse.copy(Y.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=bl*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(X){c=X,h!==null&&(h.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(X){return p[X]};let vt=null;function tt(X,Y){if(f=Y.getViewerPose(l||a),g=Y,f!==null){const _t=f.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Ft=!1;_t.length!==D.cameras.length&&(D.cameras.length=0,Ft=!0);for(let N=0;N<_t.length;N++){const Jt=_t[N];let Rt=null;if(d!==null)Rt=d.getViewport(Jt);else{const Ct=u.getViewSubImage(h,Jt);Rt=Ct.viewport,N===0&&(t.setRenderTargetTextures(v,Ct.colorTexture,Ct.depthStencilTexture),t.setRenderTarget(v))}let Nt=R[N];Nt===void 0&&(Nt=new Pn,Nt.layers.enable(N),Nt.viewport=new ke,R[N]=Nt),Nt.matrix.fromArray(Jt.transform.matrix),Nt.matrix.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.projectionMatrix.fromArray(Jt.projectionMatrix),Nt.projectionMatrixInverse.copy(Nt.projectionMatrix).invert(),Nt.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),N===0&&(D.matrix.copy(Nt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ft===!0&&D.cameras.push(Nt)}const At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();const N=u.getDepthInformation(_t[0]);N&&N.isValid&&N.texture&&m.init(N,s.renderState)}if(At&&At.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let N=0;N<_t.length;N++){const Jt=_t[N].camera;if(Jt){let Rt=p[Jt];Rt||(Rt=new pu,p[Jt]=Rt);const Nt=u.getCameraImage(Jt);Rt.sourceTexture=Nt}}}}for(let _t=0;_t<E.length;_t++){const Ft=T[_t],At=E[_t];Ft!==null&&At!==void 0&&At.update(Ft,Y,l||a)}vt&&vt(X,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),g=null}const gt=new Au;gt.setAnimationLoop(tt),this.setAnimationLoop=function(X){vt=X},this.dispose=function(){}}}const ki=new Un,$2=new Le;function Q2(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,cu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),f(m,p)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,M,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===mn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===mn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),x=M.envMap,v=M.envMapRotation;x&&(m.envMap.value=x,ki.copy(v),ki.x*=-1,ki.y*=-1,ki.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ki.y*=-1,ki.z*=-1),m.envMapRotation.value.setFromMatrix4($2.makeRotationFromEuler(ki)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function f(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===mn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Y2(n,t,e,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,x){const v=x.program;i.uniformBlockBinding(M,v)}function l(M,x){let v=s[M.id];v===void 0&&(g(M),v=f(M),s[M.id]=v,M.addEventListener("dispose",m));const E=x.program;i.updateUBOMapping(M,E);const T=t.render.frame;r[M.id]!==T&&(h(M),r[M.id]=T)}function f(M){const x=u();M.__bindingPointIndex=x;const v=n.createBuffer(),E=M.__size,T=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,E,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,v),v}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){const x=s[M.id],v=M.uniforms,E=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let T=0,w=v.length;T<w;T++){const C=Array.isArray(v[T])?v[T]:[v[T]];for(let y=0,S=C.length;y<S;y++){const R=C[y];if(d(R,T,y,E)===!0){const D=R.__offset,I=Array.isArray(R.value)?R.value:[R.value];let F=0;for(let U=0;U<I.length;U++){const P=I[U],V=_(P);typeof P=="number"||typeof P=="boolean"?(R.__data[0]=P,n.bufferSubData(n.UNIFORM_BUFFER,D+F,R.__data)):P.isMatrix3?(R.__data[0]=P.elements[0],R.__data[1]=P.elements[1],R.__data[2]=P.elements[2],R.__data[3]=0,R.__data[4]=P.elements[3],R.__data[5]=P.elements[4],R.__data[6]=P.elements[5],R.__data[7]=0,R.__data[8]=P.elements[6],R.__data[9]=P.elements[7],R.__data[10]=P.elements[8],R.__data[11]=0):(P.toArray(R.__data,F),F+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,x,v,E){const T=M.value,w=x+"_"+v;if(E[w]===void 0)return typeof T=="number"||typeof T=="boolean"?E[w]=T:E[w]=T.clone(),!0;{const C=E[w];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return E[w]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function g(M){const x=M.uniforms;let v=0;const E=16;for(let w=0,C=x.length;w<C;w++){const y=Array.isArray(x[w])?x[w]:[x[w]];for(let S=0,R=y.length;S<R;S++){const D=y[S],I=Array.isArray(D.value)?D.value:[D.value];for(let F=0,U=I.length;F<U;F++){const P=I[F],V=_(P),B=v%E,J=B%V.boundary,et=B+J;v+=J,et!==0&&E-et<V.storage&&(v+=E-et),D.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=V.storage}}}const T=v%E;return T>0&&(v+=E-T),M.__size=v,M.__cache={},this}function _(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function m(M){const x=M.target;x.removeEventListener("dispose",m);const v=a.indexOf(x.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const M in s)n.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}class Z2{constructor(t={}){const{canvas:e=Zh(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const M=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let E=!1;this._outputColorSpace=dn;let T=0,w=0,C=null,y=-1,S=null;const R=new ke,D=new ke;let I=null;const F=new re(0);let U=0,P=e.width,V=e.height,B=1,J=null,et=null;const j=new ke(0,0,P,V),ct=new ke(0,0,P,V);let vt=!1;const tt=new Yl;let gt=!1,X=!1;const Y=new Le,_t=new k,Ft=new ke,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ot=!1;function ue(){return C===null?B:1}let N=i;function Jt(A,G){return e.getContext(A,G)}try{const A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Bl}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",ot,!1),N===null){const G="webgl2";if(N=Jt(G,A),N===null)throw Jt(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Rt,Nt,Ct,Zt,bt,Vt,Ce,pe,L,b,W,K,it,Z,Pt,st,Et,wt,rt,pt,Ht,It,mt,Xt;function z(){Rt=new am(N),Rt.init(),It=new V2(N,Rt),Nt=new j1(N,Rt,t,It),Ct=new k2(N,Rt),Nt.reversedDepthBuffer&&h&&Ct.buffers.depth.setReversed(!0),Zt=new cm(N),bt=new w2,Vt=new H2(N,Rt,Ct,bt,Nt,It,Zt),Ce=new em(v),pe=new rm(v),L=new mp(N),mt=new K1(N,L),b=new om(N,L,Zt,mt),W=new um(N,b,L,Zt),rt=new fm(N,Nt,Vt),st=new tm(bt),K=new A2(v,Ce,pe,Rt,Nt,mt,st),it=new Q2(v,bt),Z=new C2,Pt=new N2(Rt),wt=new Z1(v,Ce,pe,Ct,W,d,c),Et=new B2(v,W,Nt),Xt=new Y2(N,Zt,Nt,Ct),pt=new J1(N,Rt,Zt),Ht=new lm(N,Rt,Zt),Zt.programs=K.programs,v.capabilities=Nt,v.extensions=Rt,v.properties=bt,v.renderLists=Z,v.shadowMap=Et,v.state=Ct,v.info=Zt}z();const lt=new q2(v,N);this.xr=lt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const A=Rt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Rt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(A){A!==void 0&&(B=A,this.setSize(P,V,!1))},this.getSize=function(A){return A.set(P,V)},this.setSize=function(A,G,$=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=A,V=G,e.width=Math.floor(A*B),e.height=Math.floor(G*B),$===!0&&(e.style.width=A+"px",e.style.height=G+"px"),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(P*B,V*B).floor()},this.setDrawingBufferSize=function(A,G,$){P=A,V=G,B=$,e.width=Math.floor(A*$),e.height=Math.floor(G*$),this.setViewport(0,0,A,G)},this.getCurrentViewport=function(A){return A.copy(R)},this.getViewport=function(A){return A.copy(j)},this.setViewport=function(A,G,$,Q){A.isVector4?j.set(A.x,A.y,A.z,A.w):j.set(A,G,$,Q),Ct.viewport(R.copy(j).multiplyScalar(B).round())},this.getScissor=function(A){return A.copy(ct)},this.setScissor=function(A,G,$,Q){A.isVector4?ct.set(A.x,A.y,A.z,A.w):ct.set(A,G,$,Q),Ct.scissor(D.copy(ct).multiplyScalar(B).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(A){Ct.setScissorTest(vt=A)},this.setOpaqueSort=function(A){J=A},this.setTransparentSort=function(A){et=A},this.getClearColor=function(A){return A.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,$=!0){let Q=0;if(A){let H=!1;if(C!==null){const at=C.texture.format;H=at===Xl||at===Wl||at===Gl}if(H){const at=C.texture.type,Mt=at===Jn||at===ts||at===_r||at===vr||at===Hl||at===Vl,Ut=wt.getClearColor(),Lt=wt.getClearAlpha(),Wt=Ut.r,$t=Ut.g,kt=Ut.b;Mt?(g[0]=Wt,g[1]=$t,g[2]=kt,g[3]=Lt,N.clearBufferuiv(N.COLOR,0,g)):(_[0]=Wt,_[1]=$t,_[2]=kt,_[3]=Lt,N.clearBufferiv(N.COLOR,0,_))}else Q|=N.COLOR_BUFFER_BIT}G&&(Q|=N.DEPTH_BUFFER_BIT),$&&(Q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),wt.dispose(),Z.dispose(),Pt.dispose(),bt.dispose(),Ce.dispose(),pe.dispose(),W.dispose(),mt.dispose(),Xt.dispose(),K.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",ht),lt.removeEventListener("sessionend",zt),St.stop()};function ut(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const A=Zt.autoReset,G=Et.enabled,$=Et.autoUpdate,Q=Et.needsUpdate,H=Et.type;z(),Zt.autoReset=A,Et.enabled=G,Et.autoUpdate=$,Et.needsUpdate=Q,Et.type=H}function ot(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function nt(A){const G=A.target;G.removeEventListener("dispose",nt),Dt(G)}function Dt(A){Qt(A),bt.remove(A)}function Qt(A){const G=bt.get(A).programs;G!==void 0&&(G.forEach(function($){K.releaseProgram($)}),A.isShaderMaterial&&K.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,$,Q,H,at){G===null&&(G=At);const Mt=H.isMesh&&H.matrixWorld.determinant()<0,Ut=gn(A,G,$,Q,H);Ct.setMaterial(Q,Mt);let Lt=$.index,Wt=1;if(Q.wireframe===!0){if(Lt=b.getWireframeAttribute($),Lt===void 0)return;Wt=2}const $t=$.drawRange,kt=$.attributes.position;let oe=$t.start*Wt,xe=($t.start+$t.count)*Wt;at!==null&&(oe=Math.max(oe,at.start*Wt),xe=Math.min(xe,(at.start+at.count)*Wt)),Lt!==null?(oe=Math.max(oe,0),xe=Math.min(xe,Lt.count)):kt!=null&&(oe=Math.max(oe,0),xe=Math.min(xe,kt.count));const Oe=xe-oe;if(Oe<0||Oe===1/0)return;mt.setup(H,Q,Ut,$,Lt);let we,be=pt;if(Lt!==null&&(we=L.get(Lt),be=Ht,be.setIndex(we)),H.isMesh)Q.wireframe===!0?(Ct.setLineWidth(Q.wireframeLinewidth*ue()),be.setMode(N.LINES)):be.setMode(N.TRIANGLES);else if(H.isLine){let Gt=Q.linewidth;Gt===void 0&&(Gt=1),Ct.setLineWidth(Gt*ue()),H.isLineSegments?be.setMode(N.LINES):H.isLineLoop?be.setMode(N.LINE_LOOP):be.setMode(N.LINE_STRIP)}else H.isPoints?be.setMode(N.POINTS):H.isSprite&&be.setMode(N.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Sr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),be.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Rt.get("WEBGL_multi_draw"))be.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Gt=H._multiDrawStarts,Ie=H._multiDrawCounts,he=H._multiDrawCount,_n=Lt?L.get(Lt).bytesPerElement:1,rs=bt.get(Q).currentProgram.getUniforms();for(let vn=0;vn<he;vn++)rs.setValue(N,"_gl_DrawID",vn),be.render(Gt[vn]/_n,Ie[vn])}else if(H.isInstancedMesh)be.renderInstances(oe,Oe,H.count);else if($.isInstancedBufferGeometry){const Gt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ie=Math.min($.instanceCount,Gt);be.renderInstances(oe,Oe,Ie)}else be.render(oe,Oe)};function O(A,G,$){A.transparent===!0&&A.side===sn&&A.forceSinglePass===!1?(A.side=mn,A.needsUpdate=!0,jt(A,G,$),A.side=Pi,A.needsUpdate=!0,jt(A,G,$),A.side=sn):jt(A,G,$)}this.compile=function(A,G,$=null){$===null&&($=A),p=Pt.get($),p.init(G),x.push(p),$.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),A!==$&&A.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();const Q=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const at=H.material;if(at)if(Array.isArray(at))for(let Mt=0;Mt<at.length;Mt++){const Ut=at[Mt];O(Ut,$,H),Q.add(Ut)}else O(at,$,H),Q.add(at)}),p=x.pop(),Q},this.compileAsync=function(A,G,$=null){const Q=this.compile(A,G,$);return new Promise(H=>{function at(){if(Q.forEach(function(Mt){bt.get(Mt).currentProgram.isReady()&&Q.delete(Mt)}),Q.size===0){H(A);return}setTimeout(at,10)}Rt.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let q=null;function dt(A){q&&q(A)}function ht(){St.stop()}function zt(){St.start()}const St=new Au;St.setAnimationLoop(dt),typeof self<"u"&&St.setContext(self),this.setAnimationLoop=function(A){q=A,lt.setAnimationLoop(A),A===null?St.stop():St.start()},lt.addEventListener("sessionstart",ht),lt.addEventListener("sessionend",zt),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(G),G=lt.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,G,C),p=Pt.get(A,x.length),p.init(G),x.push(p),Y.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),tt.setFromProjectionMatrix(Y,Yn,G.reversedDepth),X=this.localClippingEnabled,gt=st.init(this.clippingPlanes,X),m=Z.get(A,M.length),m.init(),M.push(m),lt.enabled===!0&&lt.isPresenting===!0){const at=v.xr.getDepthSensingMesh();at!==null&&ft(at,G,-1/0,v.sortObjects)}ft(A,G,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(J,et),Ot=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Ot&&wt.addToRenderList(m,A),this.info.render.frame++,gt===!0&&st.beginShadows();const $=p.state.shadowsArray;Et.render($,A,G),gt===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const Q=m.opaque,H=m.transmissive;if(p.setupLights(),G.isArrayCamera){const at=G.cameras;if(H.length>0)for(let Mt=0,Ut=at.length;Mt<Ut;Mt++){const Lt=at[Mt];ae(Q,H,A,Lt)}Ot&&wt.render(A);for(let Mt=0,Ut=at.length;Mt<Ut;Mt++){const Lt=at[Mt];Kt(m,A,Lt,Lt.viewport)}}else H.length>0&&ae(Q,H,A,G),Ot&&wt.render(A),Kt(m,A,G);C!==null&&w===0&&(Vt.updateMultisampleRenderTarget(C),Vt.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(v,A,G),mt.resetDefaultState(),y=-1,S=null,x.pop(),x.length>0?(p=x[x.length-1],gt===!0&&st.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function ft(A,G,$,Q){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||tt.intersectsSprite(A)){Q&&Ft.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Y);const Mt=W.update(A),Ut=A.material;Ut.visible&&m.push(A,Mt,Ut,$,Ft.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||tt.intersectsObject(A))){const Mt=W.update(A),Ut=A.material;if(Q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ft.copy(A.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Ft.copy(Mt.boundingSphere.center)),Ft.applyMatrix4(A.matrixWorld).applyMatrix4(Y)),Array.isArray(Ut)){const Lt=Mt.groups;for(let Wt=0,$t=Lt.length;Wt<$t;Wt++){const kt=Lt[Wt],oe=Ut[kt.materialIndex];oe&&oe.visible&&m.push(A,Mt,oe,$,Ft.z,kt)}}else Ut.visible&&m.push(A,Mt,Ut,$,Ft.z,null)}}const at=A.children;for(let Mt=0,Ut=at.length;Mt<Ut;Mt++)ft(at[Mt],G,$,Q)}function Kt(A,G,$,Q){const H=A.opaque,at=A.transmissive,Mt=A.transparent;p.setupLightsView($),gt===!0&&st.setGlobalState(v.clippingPlanes,$),Q&&Ct.viewport(R.copy(Q)),H.length>0&&fe(H,G,$),at.length>0&&fe(at,G,$),Mt.length>0&&fe(Mt,G,$),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function ae(A,G,$,Q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Q.id]===void 0&&(p.state.transmissionRenderTarget[Q.id]=new es(1,1,{generateMipmaps:!0,type:Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float")?Cr:Jn,minFilter:Zi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));const at=p.state.transmissionRenderTarget[Q.id],Mt=Q.viewport||R;at.setSize(Mt.z*v.transmissionResolutionScale,Mt.w*v.transmissionResolutionScale);const Ut=v.getRenderTarget(),Lt=v.getActiveCubeFace(),Wt=v.getActiveMipmapLevel();v.setRenderTarget(at),v.getClearColor(F),U=v.getClearAlpha(),U<1&&v.setClearColor(16777215,.5),v.clear(),Ot&&wt.render($);const $t=v.toneMapping;v.toneMapping=Li;const kt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),gt===!0&&st.setGlobalState(v.clippingPlanes,Q),fe(A,$,Q),Vt.updateMultisampleRenderTarget(at),Vt.updateRenderTargetMipmap(at),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let xe=0,Oe=G.length;xe<Oe;xe++){const we=G[xe],be=we.object,Gt=we.geometry,Ie=we.material,he=we.group;if(Ie.side===sn&&be.layers.test(Q.layers)){const _n=Ie.side;Ie.side=mn,Ie.needsUpdate=!0,Pe(be,$,Q,Gt,Ie,he),Ie.side=_n,Ie.needsUpdate=!0,oe=!0}}oe===!0&&(Vt.updateMultisampleRenderTarget(at),Vt.updateRenderTargetMipmap(at))}v.setRenderTarget(Ut,Lt,Wt),v.setClearColor(F,U),kt!==void 0&&(Q.viewport=kt),v.toneMapping=$t}function fe(A,G,$){const Q=G.isScene===!0?G.overrideMaterial:null;for(let H=0,at=A.length;H<at;H++){const Mt=A[H],Ut=Mt.object,Lt=Mt.geometry,Wt=Mt.group;let $t=Mt.material;$t.allowOverride===!0&&Q!==null&&($t=Q),Ut.layers.test($.layers)&&Pe(Ut,G,$,Lt,$t,Wt)}}function Pe(A,G,$,Q,H,at){A.onBeforeRender(v,G,$,Q,H,at),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(v,G,$,Q,A,at),H.transparent===!0&&H.side===sn&&H.forceSinglePass===!1?(H.side=mn,H.needsUpdate=!0,v.renderBufferDirect($,G,Q,H,A,at),H.side=Pi,H.needsUpdate=!0,v.renderBufferDirect($,G,Q,H,A,at),H.side=sn):v.renderBufferDirect($,G,Q,H,A,at),A.onAfterRender(v,G,$,Q,H,at)}function jt(A,G,$){G.isScene!==!0&&(G=At);const Q=bt.get(A),H=p.state.lights,at=p.state.shadowsArray,Mt=H.state.version,Ut=K.getParameters(A,H.state,at,G,$),Lt=K.getProgramCacheKey(Ut);let Wt=Q.programs;Q.environment=A.isMeshStandardMaterial?G.environment:null,Q.fog=G.fog,Q.envMap=(A.isMeshStandardMaterial?pe:Ce).get(A.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,Wt===void 0&&(A.addEventListener("dispose",nt),Wt=new Map,Q.programs=Wt);let $t=Wt.get(Lt);if($t!==void 0){if(Q.currentProgram===$t&&Q.lightsStateVersion===Mt)return Ye(A,Ut),$t}else Ut.uniforms=K.getUniforms(A),A.onBeforeCompile(Ut,v),$t=K.acquireProgram(Ut,Lt),Wt.set(Lt,$t),Q.uniforms=Ut.uniforms;const kt=Q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(kt.clippingPlanes=st.uniform),Ye(A,Ut),Q.needsLights=ei(A),Q.lightsStateVersion=Mt,Q.needsLights&&(kt.ambientLightColor.value=H.state.ambient,kt.lightProbe.value=H.state.probe,kt.directionalLights.value=H.state.directional,kt.directionalLightShadows.value=H.state.directionalShadow,kt.spotLights.value=H.state.spot,kt.spotLightShadows.value=H.state.spotShadow,kt.rectAreaLights.value=H.state.rectArea,kt.ltc_1.value=H.state.rectAreaLTC1,kt.ltc_2.value=H.state.rectAreaLTC2,kt.pointLights.value=H.state.point,kt.pointLightShadows.value=H.state.pointShadow,kt.hemisphereLights.value=H.state.hemi,kt.directionalShadowMap.value=H.state.directionalShadowMap,kt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,kt.spotShadowMap.value=H.state.spotShadowMap,kt.spotLightMatrix.value=H.state.spotLightMatrix,kt.spotLightMap.value=H.state.spotLightMap,kt.pointShadowMap.value=H.state.pointShadowMap,kt.pointShadowMatrix.value=H.state.pointShadowMatrix),Q.currentProgram=$t,Q.uniformsList=null,$t}function De(A){if(A.uniformsList===null){const G=A.currentProgram.getUniforms();A.uniformsList=ua.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function Ye(A,G){const $=bt.get(A);$.outputColorSpace=G.outputColorSpace,$.batching=G.batching,$.batchingColor=G.batchingColor,$.instancing=G.instancing,$.instancingColor=G.instancingColor,$.instancingMorph=G.instancingMorph,$.skinning=G.skinning,$.morphTargets=G.morphTargets,$.morphNormals=G.morphNormals,$.morphColors=G.morphColors,$.morphTargetsCount=G.morphTargetsCount,$.numClippingPlanes=G.numClippingPlanes,$.numIntersection=G.numClipIntersection,$.vertexAlphas=G.vertexAlphas,$.vertexTangents=G.vertexTangents,$.toneMapping=G.toneMapping}function gn(A,G,$,Q,H){G.isScene!==!0&&(G=At),Vt.resetTextureUnits();const at=G.fog,Mt=Q.isMeshStandardMaterial?G.environment:null,Ut=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Bs,Lt=(Q.isMeshStandardMaterial?pe:Ce).get(Q.envMap||Mt),Wt=Q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,$t=!!$.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),kt=!!$.morphAttributes.position,oe=!!$.morphAttributes.normal,xe=!!$.morphAttributes.color;let Oe=Li;Q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Oe=v.toneMapping);const we=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,be=we!==void 0?we.length:0,Gt=bt.get(Q),Ie=p.state.lights;if(gt===!0&&(X===!0||A!==S)){const an=A===S&&Q.id===y;st.setState(Q,A,an)}let he=!1;Q.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==Ie.state.version||Gt.outputColorSpace!==Ut||H.isBatchedMesh&&Gt.batching===!1||!H.isBatchedMesh&&Gt.batching===!0||H.isBatchedMesh&&Gt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Gt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Gt.instancing===!1||!H.isInstancedMesh&&Gt.instancing===!0||H.isSkinnedMesh&&Gt.skinning===!1||!H.isSkinnedMesh&&Gt.skinning===!0||H.isInstancedMesh&&Gt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Gt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Gt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Gt.instancingMorph===!1&&H.morphTexture!==null||Gt.envMap!==Lt||Q.fog===!0&&Gt.fog!==at||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==st.numPlanes||Gt.numIntersection!==st.numIntersection)||Gt.vertexAlphas!==Wt||Gt.vertexTangents!==$t||Gt.morphTargets!==kt||Gt.morphNormals!==oe||Gt.morphColors!==xe||Gt.toneMapping!==Oe||Gt.morphTargetsCount!==be)&&(he=!0):(he=!0,Gt.__version=Q.version);let _n=Gt.currentProgram;he===!0&&(_n=jt(Q,G,H));let rs=!1,vn=!1,Js=!1;const Ue=_n.getUniforms(),An=Gt.uniforms;if(Ct.useProgram(_n.program)&&(rs=!0,vn=!0,Js=!0),Q.id!==y&&(y=Q.id,vn=!0),rs||S!==A){Ct.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ue.setValue(N,"projectionMatrix",A.projectionMatrix),Ue.setValue(N,"viewMatrix",A.matrixWorldInverse);const un=Ue.map.cameraPosition;un!==void 0&&un.setValue(N,_t.setFromMatrixPosition(A.matrixWorld)),Nt.logarithmicDepthBuffer&&Ue.setValue(N,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Ue.setValue(N,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,vn=!0,Js=!0)}if(H.isSkinnedMesh){Ue.setOptional(N,H,"bindMatrix"),Ue.setOptional(N,H,"bindMatrixInverse");const an=H.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Ue.setValue(N,"boneTexture",an.boneTexture,Vt))}H.isBatchedMesh&&(Ue.setOptional(N,H,"batchingTexture"),Ue.setValue(N,"batchingTexture",H._matricesTexture,Vt),Ue.setOptional(N,H,"batchingIdTexture"),Ue.setValue(N,"batchingIdTexture",H._indirectTexture,Vt),Ue.setOptional(N,H,"batchingColorTexture"),H._colorsTexture!==null&&Ue.setValue(N,"batchingColorTexture",H._colorsTexture,Vt));const wn=$.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&rt.update(H,$,_n),(vn||Gt.receiveShadow!==H.receiveShadow)&&(Gt.receiveShadow=H.receiveShadow,Ue.setValue(N,"receiveShadow",H.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(An.envMap.value=Lt,An.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&G.environment!==null&&(An.envMapIntensity.value=G.environmentIntensity),vn&&(Ue.setValue(N,"toneMappingExposure",v.toneMappingExposure),Gt.needsLights&&Nn(An,Js),at&&Q.fog===!0&&it.refreshFogUniforms(An,at),it.refreshMaterialUniforms(An,Q,B,V,p.state.transmissionRenderTarget[A.id]),ua.upload(N,De(Gt),An,Vt)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(ua.upload(N,De(Gt),An,Vt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Ue.setValue(N,"center",H.center),Ue.setValue(N,"modelViewMatrix",H.modelViewMatrix),Ue.setValue(N,"normalMatrix",H.normalMatrix),Ue.setValue(N,"modelMatrix",H.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const an=Q.uniformsGroups;for(let un=0,ka=an.length;un<ka;un++){const Ui=an[un];Xt.update(Ui,_n),Xt.bind(Ui,_n)}}return _n}function Nn(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function ei(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,G,$){const Q=bt.get(A);Q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),bt.get(A.texture).__webglTexture=G,bt.get(A.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:$,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){const $=bt.get(A);$.__webglFramebuffer=G,$.__useDefaultFramebuffer=G===void 0};const Zs=N.createFramebuffer();this.setRenderTarget=function(A,G=0,$=0){C=A,T=G,w=$;let Q=!0,H=null,at=!1,Mt=!1;if(A){const Lt=bt.get(A);if(Lt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(N.FRAMEBUFFER,null),Q=!1;else if(Lt.__webglFramebuffer===void 0)Vt.setupRenderTarget(A);else if(Lt.__hasExternalTextures)Vt.rebindTextures(A,bt.get(A.texture).__webglTexture,bt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const kt=A.depthTexture;if(Lt.__boundDepthTexture!==kt){if(kt!==null&&bt.has(kt)&&(A.width!==kt.image.width||A.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(A)}}const Wt=A.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Mt=!0);const $t=bt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray($t[G])?H=$t[G][$]:H=$t[G],at=!0):A.samples>0&&Vt.useMultisampledRTT(A)===!1?H=bt.get(A).__webglMultisampledFramebuffer:Array.isArray($t)?H=$t[$]:H=$t,R.copy(A.viewport),D.copy(A.scissor),I=A.scissorTest}else R.copy(j).multiplyScalar(B).floor(),D.copy(ct).multiplyScalar(B).floor(),I=vt;if($!==0&&(H=Zs),Ct.bindFramebuffer(N.FRAMEBUFFER,H)&&Q&&Ct.drawBuffers(A,H),Ct.viewport(R),Ct.scissor(D),Ct.setScissorTest(I),at){const Lt=bt.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+G,Lt.__webglTexture,$)}else if(Mt){const Lt=G;for(let Wt=0;Wt<A.textures.length;Wt++){const $t=bt.get(A.textures[Wt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Wt,$t.__webglTexture,$,Lt)}}else if(A!==null&&$!==0){const Lt=bt.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Lt.__webglTexture,$)}y=-1},this.readRenderTargetPixels=function(A,G,$,Q,H,at,Mt,Ut=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=bt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Mt!==void 0&&(Lt=Lt[Mt]),Lt){Ct.bindFramebuffer(N.FRAMEBUFFER,Lt);try{const Wt=A.textures[Ut],$t=Wt.format,kt=Wt.type;if(!Nt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Nt.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-Q&&$>=0&&$<=A.height-H&&(A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ut),N.readPixels(G,$,Q,H,It.convert($t),It.convert(kt),at))}finally{const Wt=C!==null?bt.get(C).__webglFramebuffer:null;Ct.bindFramebuffer(N.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(A,G,$,Q,H,at,Mt,Ut=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=bt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Mt!==void 0&&(Lt=Lt[Mt]),Lt)if(G>=0&&G<=A.width-Q&&$>=0&&$<=A.height-H){Ct.bindFramebuffer(N.FRAMEBUFFER,Lt);const Wt=A.textures[Ut],$t=Wt.format,kt=Wt.type;if(!Nt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Nt.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const oe=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,oe),N.bufferData(N.PIXEL_PACK_BUFFER,at.byteLength,N.STREAM_READ),A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ut),N.readPixels(G,$,Q,H,It.convert($t),It.convert(kt),0);const xe=C!==null?bt.get(C).__webglFramebuffer:null;Ct.bindFramebuffer(N.FRAMEBUFFER,xe);const Oe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Kh(N,Oe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,oe),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,at),N.deleteBuffer(oe),N.deleteSync(Oe),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,$=0){const Q=Math.pow(2,-$),H=Math.floor(A.image.width*Q),at=Math.floor(A.image.height*Q),Mt=G!==null?G.x:0,Ut=G!==null?G.y:0;Vt.setTexture2D(A,0),N.copyTexSubImage2D(N.TEXTURE_2D,$,0,0,Mt,Ut,H,at),Ct.unbindTexture()};const Ks=N.createFramebuffer(),Ii=N.createFramebuffer();this.copyTextureToTexture=function(A,G,$=null,Q=null,H=0,at=null){at===null&&(H!==0?(Sr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),at=H,H=0):at=0);let Mt,Ut,Lt,Wt,$t,kt,oe,xe,Oe;const we=A.isCompressedTexture?A.mipmaps[at]:A.image;if($!==null)Mt=$.max.x-$.min.x,Ut=$.max.y-$.min.y,Lt=$.isBox3?$.max.z-$.min.z:1,Wt=$.min.x,$t=$.min.y,kt=$.isBox3?$.min.z:0;else{const wn=Math.pow(2,-H);Mt=Math.floor(we.width*wn),Ut=Math.floor(we.height*wn),A.isDataArrayTexture?Lt=we.depth:A.isData3DTexture?Lt=Math.floor(we.depth*wn):Lt=1,Wt=0,$t=0,kt=0}Q!==null?(oe=Q.x,xe=Q.y,Oe=Q.z):(oe=0,xe=0,Oe=0);const be=It.convert(G.format),Gt=It.convert(G.type);let Ie;G.isData3DTexture?(Vt.setTexture3D(G,0),Ie=N.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Vt.setTexture2DArray(G,0),Ie=N.TEXTURE_2D_ARRAY):(Vt.setTexture2D(G,0),Ie=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,G.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,G.unpackAlignment);const he=N.getParameter(N.UNPACK_ROW_LENGTH),_n=N.getParameter(N.UNPACK_IMAGE_HEIGHT),rs=N.getParameter(N.UNPACK_SKIP_PIXELS),vn=N.getParameter(N.UNPACK_SKIP_ROWS),Js=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,we.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,we.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Wt),N.pixelStorei(N.UNPACK_SKIP_ROWS,$t),N.pixelStorei(N.UNPACK_SKIP_IMAGES,kt);const Ue=A.isDataArrayTexture||A.isData3DTexture,An=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){const wn=bt.get(A),an=bt.get(G),un=bt.get(wn.__renderTarget),ka=bt.get(an.__renderTarget);Ct.bindFramebuffer(N.READ_FRAMEBUFFER,un.__webglFramebuffer),Ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,ka.__webglFramebuffer);for(let Ui=0;Ui<Lt;Ui++)Ue&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,bt.get(A).__webglTexture,H,kt+Ui),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,bt.get(G).__webglTexture,at,Oe+Ui)),N.blitFramebuffer(Wt,$t,Mt,Ut,oe,xe,Mt,Ut,N.DEPTH_BUFFER_BIT,N.NEAREST);Ct.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(H!==0||A.isRenderTargetTexture||bt.has(A)){const wn=bt.get(A),an=bt.get(G);Ct.bindFramebuffer(N.READ_FRAMEBUFFER,Ks),Ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ii);for(let un=0;un<Lt;un++)Ue?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,wn.__webglTexture,H,kt+un):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,wn.__webglTexture,H),An?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,an.__webglTexture,at,Oe+un):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,an.__webglTexture,at),H!==0?N.blitFramebuffer(Wt,$t,Mt,Ut,oe,xe,Mt,Ut,N.COLOR_BUFFER_BIT,N.NEAREST):An?N.copyTexSubImage3D(Ie,at,oe,xe,Oe+un,Wt,$t,Mt,Ut):N.copyTexSubImage2D(Ie,at,oe,xe,Wt,$t,Mt,Ut);Ct.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else An?A.isDataTexture||A.isData3DTexture?N.texSubImage3D(Ie,at,oe,xe,Oe,Mt,Ut,Lt,be,Gt,we.data):G.isCompressedArrayTexture?N.compressedTexSubImage3D(Ie,at,oe,xe,Oe,Mt,Ut,Lt,be,we.data):N.texSubImage3D(Ie,at,oe,xe,Oe,Mt,Ut,Lt,be,Gt,we):A.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,at,oe,xe,Mt,Ut,be,Gt,we.data):A.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,at,oe,xe,we.width,we.height,be,we.data):N.texSubImage2D(N.TEXTURE_2D,at,oe,xe,Mt,Ut,be,Gt,we);N.pixelStorei(N.UNPACK_ROW_LENGTH,he),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,_n),N.pixelStorei(N.UNPACK_SKIP_PIXELS,rs),N.pixelStorei(N.UNPACK_SKIP_ROWS,vn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Js),at===0&&G.generateMipmaps&&N.generateMipmap(Ie),Ct.unbindTexture()},this.initRenderTarget=function(A){bt.get(A).__webglFramebuffer===void 0&&Vt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Vt.setTextureCube(A,0):A.isData3DTexture?Vt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Vt.setTexture2DArray(A,0):Vt.setTexture2D(A,0),Ct.unbindTexture()},this.resetState=function(){T=0,w=0,C=null,Ct.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}}function K2(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,c=new fn;let l=0;for(let f=0;f<n.length;++f){const u=n[f];let h=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,f),l+=d}}if(e){let f=0;const u=[];for(let h=0;h<n.length;++h){const d=n[h].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+f);f+=n[h].attributes.position.count}c.setIndex(u)}for(const f in r){const u=xf(r[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,u)}for(const f in a){const u=a[f][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let h=0;h<u;++h){const d=[];for(let _=0;_<a[f].length;++_)d.push(a[f][_][h]);const g=xf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(g)}}return c}function xf(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){const f=n[l];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}const a=new t(r),o=new Gn(a,e,i);let c=0;for(let l=0;l<n.length;++l){const f=n[l];if(f.isInterleavedBufferAttribute){const u=c/e;for(let h=0,d=f.count;h<d;h++)for(let g=0;g<e;g++){const _=f.getComponent(h,g);o.setComponent(h+u,g,_)}}else a.set(f.array,c);c+=f.count*e}return s!==void 0&&(o.gpuType=s),o}const J2=""+new URL("winter-Bfmqwg3j-152b8954.webp",import.meta.url).href,j2=""+new URL("spring-BPSwlQ2E-4c287dcd.webp",import.meta.url).href,tg=""+new URL("river-DaKllDwc-b39d681e.webp",import.meta.url).href,eg=""+new URL("cast-ytwR-4Dz-efd6b4a5.webp",import.meta.url).href,ng=""+new URL("village-CMurYWep-ffc0659f.webp",import.meta.url).href,ig=""+new URL("neighbors-C4eqIZjz-51993773.webp",import.meta.url).href,sg=""+new URL("way-DxBMSgZs-2323c2bc.webp",import.meta.url).href,Ne=320,Eo=new Map,Ji=Math.PI*2;function rg(n,t){const e=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;n.lineJoin=n.lineCap="round";function i(h,d,g,_=2){return typeof h=="string"&&(h=new Path2D(h)),d&&(n.fillStyle=d,n.fill(h)),g&&(n.strokeStyle=g,n.lineWidth=_,n.stroke(h)),h}function s(h,d,g){i(h,null,d,g)}function r(h,d,g,_,m,p,M,x=0){const v=new Path2D;return v.ellipse(h,d,g,_,x,0,Ji),i(v,m,p,M)}function a(h,d){return d.forEach((g,_)=>h.addColorStop(_/(d.length-1),g)),h}const o=(h,d,g,_,...m)=>a(n.createLinearGradient(h,d,g,_),m),c=(h,d,g,..._)=>a(n.createRadialGradient(h,d,0,h,d,g),_);function l(h,d,g,_,m){n.save(),n.translate(h,d),n.rotate(g),n.scale(_,_),m(),n.restore()}function f(h,d){n.save(),n.clip(h),d(),n.restore()}return{g:n,paint:i,ink:s,oval:r,at:l,within:f,wash:o,pool:c,gold:(h,d)=>o(h,0,d,0,"#8b421c","#edb65b","#fff1ae","#c47c2d","#6e351a"),rand:e}}function ag({paint:n,ink:t,oval:e,at:i,within:s,wash:r,pool:a,rand:o}){const c=r(40,0,269,26,"#527c73","#b5ddd1","#e1ecd1","#80ada2","#385e5a","#729887"),l="#514c3b";e(159,258,99,35,"#57796b",l,3),e(159,252,136,34,c,l,3),e(158,248,127,29,r(122,222,130,275,"#476957","#89ac91","#e1efd2"),"#ffe9ad",3),e(161,251,97,19,"#19473f61"),n("M101 227L106 253Q161 279 216 250L220 230Z",c,l,3),t("M105 248Q155 270 216 245","#b49651",3);const f=n("M38 126C50 168 47 216 114 242Q158 255 202 242C261 221 266 171 281 129Z",c,"#293f3d",3.6);s(f,()=>{n("M38 126Q144 198 281 129L259 240Q176 256 80 206Z",r(100,155,116,231,"#cadab04d","#688d7940","#c5ddd000")),t("M52 153C99 188 224 190 269 154","#335c4f",4),t("M53 157C107 193 218 192 269 158","#fff3b1",2),t("M77 222Q153 257 238 221","#f1db8b",2),i(168,233,-.09,1,()=>{t("M-67 18Q-46 -3 -25 -24Q-14 -35 29 -48 M-34 -14Q-4 -21 35 -11 M-14 -32L-25 -54","#325749",2);for(const[h,d,g,_]of[[-25,-46,2.6,.8],[-16,-32,3,.9],[-19,-31,3.6,.69],[9,-42,1.4,.83],[9,-41,.62,1],[27,-47,-.22,.7],[25,-46,.38,.85],[23,-14,.5,1],[27,-14,1,.95],[15,-15,1.7,.83],[-6,-17,2.2,.72]])i(h,d,g,_,()=>n("M0 0Q8 -7 31 -2Q14 -2 7 1Z","#254f45"))});for(let h=0;h<38;h++){const d=30+o()*245,g=159+o()*84;t("M"+d+" "+g+"l7 -8 -3 -7 6 -8",o()<.48?"#31544328":"#fbffdc61",.72)}t("M62 175Q65 194 81 203M77 190L82 197","#f9ffe896",3)}),e(159.5,127,122.5,41,a(123,92,168,"#fcf3dd","#d2e4c4","#618b7d"),l,3),e(159,128,117,37,"#719281","#f9e7ae",2),e(159,128,110,33,r(92,101,89,158,"#255947","#a3c5a1","#e3ecd4"),"#456a58",2),e(159,136,99,24,a(124,141,119,"#eed871","#a4a035","#75521c"),"#a78836",1),t("M69 133Q80 149 137 151M201 150Q231 148 241 138","#fcf1b2",2);for(const[h,d,g,_]of[[133,127,.23,1],[184,139,-.32,.75],[192,125,-.5,.51]])i(h,d,g,_,()=>{n("M-20 1Q-6 -10 19 -1Q4 8 -20 1Z","#606720","#77762a",1),t("M-16 1Q-5 -1 18 -1","#dad96d",1)});const u=r(0,20,0,130,"#dce7de","#fffef1","#fffdf0","#cedccb");n("M157 129C167 108 139 102 145 76C151 55 186 52 158 19C205 50 168 61 160 80C153 98 179 104 157 129Z",u,"#758782",1.35),n("M117 119C120 102 92 92 107 73Q123 55 105 41C131 52 128 66 116 80C105 94 132 97 117 119Z",u,"#819589",1.1),n("M194 114C206 98 173 94 196 73Q215 55 197 43C228 57 213 70 204 79C188 95 212 95 194 114Z",u,"#819589",1.1)}function og({paint:n,ink:t,oval:e,at:i,within:s,wash:r,pool:a,rand:o}){i(153,161,.624,1,()=>{n("M0 -170L5 -144L4 169Q0 177 -5 171L-4 -143Z",r(-5,0,5,0,"#99501b","#ffdc7a","#eda44c"),"#6f411d",2.4),t("M-1 79L-1 164","#fff0aa",1.3);for(const[c,l,f]of[[2,89,.91],[-2,34,1.02],[3,-23,1],[-1,-78,1],[0,-131,.95]])i(c,l,o()*.33-.16,f,()=>{const u=n("M-35 -2Q-38 -21 -20 -32L-8 -33Q-2 -38 8 -36L23 -30L36 -13L34 8Q29 19 30 34Q29 44 23 37L21 26L9 33L-10 33Q-20 29 -27 24L-39 8Z",r(-30,0,38,5,"#fff0bb","#ec9335","#fac35b","#d56c24"),"#702e1a",2.1);s(u,()=>{t("M-34 1Q-34 -31 -7 -31M27 11Q25 20 26 35","#fff3c2",2.3)});const h=n("M-32 -5C-31 -25 -13 -32 1 -30C20 -32 34 -13 31 3C32 23 14 32 -4 30C-23 27 -33 12 -32 -5Z",a(-17,-11,47,"#ffaf57","#fd521c","#cf1c10","#821214"),"#933021",1.35);s(h,()=>{for(let d=0;d<42;d++)e(o()*63-32,o()*60-29,o()+.24,o()+.24,o()<.62?"#ffce7e94":"#94161284");t("M-26 6Q-22 19 -9 23M-5 25L0 25","#ff943385",2),n("M-25 -14Q-29 -5 -21 -4Q-16 -4 -16 -13Q-12 -21 -16 -21Q-22 -20 -25 -14Z","#fff6ce"),e(-17,-1,2.9,1.87,"#ffefad"),t("M21 -6Q26 0 22 7","#ff9750",1.8)})});n("M-10 117L-46 101L-37 117L-31 121L-24 135L-8 139L6 135L20 126L46 115L38 112L38 100L10 116Z",r(-36,108,27,135,"#e6ac6a","#fff5d8","#c8a05e","#fff7da"),"#8c5426",2),t("M-37 109L-4 131L33 111 M-31 119L-14 128 M4 128L20 121","#b57839",1.4),t("M-10 134L11 133M-8 138L9 136","#8b2517",3)})}function lg({g:n,paint:t,ink:e,oval:i,at:s,within:r,wash:a,gold:o,rand:c}){const l="#243c45",f="#f8e7c7",u="#9ab3b6",h=a(0,191,0,265,"#4c7386","#284653","#75919b","#344954");s(151,158,-.096,1,()=>{t("M-125 56Q-135 93 -118 107Q5 122 121 101Q135 92 128 57Z",h,l,3.6),e("M-123 93Q23 107 126 86","#acb7ae",2.7),t("M-125 24Q-137 62 -123 81C-66 93 49 89 124 78Q137 69 129 27Z",h,l,3.2),e("M-126 68Q-63 84 121 65",f,2);const g=t("M-131 23Q-129 -35 -115 -56L-53 -77L-40 -92L40 -96L53 -75L110 -59Q127 -53 128 -39L132 31Q130 51 108 61Q14 79 -112 63Q-134 59 -131 23Z",a(-118,-76,126,41,"#304d5e","#7fa4ac","#5e8593","#386272","#6b97a5"),l,3.7);r(g,()=>{for(let _=-6;_<7;_++)e("M"+29*_+" -91l164 175M"+29*_+" -91l-162 176","#112e3c4b",1.6),e("M"+(29*_+1)+" -91l164 175M"+(29*_-1)+" -91l-162 176","#e0edde68",1);e("M-116 -55Q-76 -29 -95 71M113 -51Q69 -23 92 69","#203947",4),e("M-112 -57Q-72 -31 -91 70M116 -51Q73 -23 96 73",u,1.7)}),t("M-57 -75L-45 -98Q0 -111 44 -99L58 -76L0 -8Z","#1d3947",l,3.7),e("M-47 -79Q-14 -94 48 -80","#95afb1",5),e("M-49 -75Q-12 -89 44 -76","#d7c289",2);for(const _ of[-1,1]){n.save(),n.scale(_,1);const m=_===1?41:0,p="M42 -98Q89 -88 74 -53Q48 -14 "+(-27-m)+" "+(33+m*.73)+"L"+(-48-m)+" "+(16+m*.8)+"Q43 -60 42 -98Z",M=t(p,a(0,-80,16,29,"#a89979","#fcf2dd","#e4d3ae","#faf6e3"),"#263741",3);r(M,()=>{for(let x=0;x<260;x++){const v=c()*170-88,E=c()*165-102;e("M"+v+" "+E+"l"+(4+c()*3)+" -6",x%3?"#fdf8eaa8":"#baa5896e",1.55)}}),e(_===1?"M70 -73Q55 -21 -76 63":"M70 -73Q54 -20 -25 32","#284654",8),e(_===1?"M70 -73Q53 -21 -76 63":"M70 -73Q54 -20 -25 32","#dfbd77",2.2),n.restore()}t("M-130 -35Q-126 2 -84 9Q-50 17 -6 18L19 57Q-52 77 -119 61Q-142 56 -130 -35Z",a(-82,0,-89,73,"#426677","#587d8b","#314f5f"),l,3.3),e("M-128 39Q-78 68 12 47","#acc2c3",2),t("M-37 14L-9 65L23 60L0 18Z","#d6c6a8",l,2.6),e("M-30 17L-4 62M-23 18L1 61","#947856",1.4),t("M132 -36Q134 -7 80 12L-9 26L-5 68Q65 70 116 57Q143 48 132 -36Z",a(0,13,12,74,"#5a8796","#608897","#294451"),l,3.5),e("M21 56Q96 51 119 37","#9cb9bb",2),t("M28 20L32 66L-8 71L-13 26Z","#ede3cc",l,3),e("M21 23L25 65M13 24L17 66","#977952",2);for(const[_,m]of[[53,-9],[23,13]])s(_,m,-.48,1,()=>{e("M-15 0Q-6 -9 3 0Q10 7 19 0Q10 -6 3 0Q-6 8 -15 0","#273741",6),e("M-15 0Q-6 -9 3 0Q10 7 19 0Q10 -6 3 0Q-6 8 -15 0","#edcf8f",2.3),i(2,0,4,5,"#ecc06c","#69492a",1.4)})});const d="M219 244C187 263 129 291 106 269C88 250 168 227 177 259C187 299 56 288 67 253Q72 233 104 237";e(d,"#63191a",4),e(d,"#dd3826",2.4),t("M62 254Q63 248 70 253L172 192L68 259Q63 262 62 254Z","#e3e9d8","#333c3e",1.8),e("M73 251L152 205","#fbfff3",1.3),i(68,254,3,1.4,"#65412b",null,0,-.52),s(242,240,.29,1,()=>{const g=o(-33,33);t("M-31 -33L-30 29Q0 45 31 29L30 -33Z",g,"#532e23",2.3),i(0,29,34,9,g,"#603022",2),t("M-25 -25L-26 20Q0 35 26 20L25 -26Z",a(-23,0,25,2,"#902818","#eb4532","#ac241c","#721a16"),"#691b15",2.3);for(let _=-21;_<22;_+=4)e("M-25 "+_+"q22 "+(7+c()*10)+" 50 -1","#ffbb766f",1.4);i(0,-29,34,11,"#dbab60","#663b27",2.6),i(0,-29,10,4,"#663a23","#f1d799",1.2)})}function cg({paint:n,ink:t,oval:e,at:i,within:s,wash:r,pool:a,gold:o,rand:c}){function l(u,h=10){t(u,"#531d17",h+3),t(u,"#b32217",h),t(u,"#f05a27",h*.43),t(u,"#ffb667",h*.12)}l("M149 96C126 86 121 52 93 37C61 20 26 33 40 63C58 99 114 57 141 100"),i(145,109,.25,1,()=>{const u=new Path2D;u.arc(0,0,47,0,Ji),u.moveTo(18,0),u.arc(0,0,18,0,Ji,!0),n(u,a(-27,-29,93,"#ffefc5","#9fc8a4","#4e9d89","#24605a","#509c84"),"#243d36",3.2),e(0,0,41,41,null,"#fae9a6a3",1.7),e(0,0,24,24,null,"#245d4f",2),e(0,0,22,22,null,"#fff7ce83",1.6);for(let h=0;h<9;h++)i(0,0,h*Ji/9,1,()=>{t("M-10 -31Q-3 -41 4 -35Q8 -29 2 -28C-3 -27 -4 -32 0 -32","#194735a6",2),t("M-10 -32Q-3 -42 4 -36","#faf6b4a3",1.2)});t("M-40 -16Q-35 -29 -25 -35","#fff5cc",2.8)}),l("M117 66Q119 84 134 99Q144 107 150 94M108 73Q109 92 132 102Q142 110 149 95",7),l("M160 110Q154 109 149 120Q150 139 176 153C204 161 220 135 250 155M160 111Q152 116 156 121Q167 145 179 148Q205 151 201 185",8);function f(u,h,d,g){i(u,h,d,g,()=>{const _=n("M-17 22C-26 74 -50 78 -42 139Q-7 155 33 131C8 80 22 61 17 23Z",r(-41,0,30,9,"#8b1710","#c6321a","#f4491c","#af1710","#580f16"),"#651c15",2.7);for(let p=0;p<56;p++){const M=c(),x="M"+(-17+34*M)+" 23C"+(-26+50*M)+" 74 "+(-52+58*M)+" 78 "+(-42+75*M)+" "+(137+c()*14-9*M);t(x,["#ec421dcc","#801009b8","#fee291af","#fe7831ce","#a9140e","#d93e22"][p%6],c()*1.35+.55)}s(_,()=>{t("M-7 42Q-8 77 -24 94M8 101L13 141","#ffda8252",5)}),t("M-17 39C-26 76 -63 84 -49 128M17 59C2 86 13 117 35 124","#a31c0e",1.8);const m=o(-20,20);e(0,3,17,17,a(-5,-3,22,"#f2eec0","#63b59a","#204e44"),"#233f36",2.6),e(0,-11,9,3,m,"#6a341c",1.7),n("M-13 11Q0 14 13 11L20 31Q0 37 -21 31Z",m,"#6b351c",2),t("M-16 16Q1 21 16 16M-18 25Q-1 31 18 25","#6d3919",2)})}f(239,148,-.36,.88),f(181,180,.67,1),i(181,158,.17,.87,()=>{l("M0 -13C17 -50 33 -26 14 -4C52 -3 43 27 12 13C29 41 -17 46 -9 11C-50 31 -43 -3 -11 -4C-35 -28 -14 -45 0 -13Z",7),e(0,0,14,14,o(-13,13),"#652f19",2),e(0,0,10,10,a(-3,-5,14,"#f8edb6","#77ad88","#18463f"),"#73501b",1.3)})}function fg({paint:n,ink:t,oval:e,at:i,within:s,wash:r,pool:a,gold:o,rand:c}){const l="#30231f",f=a(104,104,196,"#bd8454","#71523f","#422e2b","#221f21","#533226");e(159,280,68,17,"#583827",l,3);const u=n("M95 65L90 89C66 104 31 117 34 170Q35 236 95 285Q161 302 224 285C258 258 288 208 285 158C281 118 253 108 229 88L221 65Z",f,l,4);s(u,()=>{n("M105 80Q-7 159 100 284L45 258L12 169L24 110Z","#412e29a1"),n("M252 110Q297 163 226 273Q281 210 272 159Z","#bd8a5240"),t("M43 154Q158 186 280 152M51 223Q163 248 272 220","#120f1130",6),t("M45 155Q159 185 280 152M51 224Q163 247 272 221","#f0b76a6e",1.7),t("M70 259Q145 292 251 258M90 278Q141 295 231 276","#b5814560",3);for(let d=0;d<195;d++)e(34+c()*250,89+c()*193,c()*1.4+.35,c()+.24,c()<.62?"#ffca7563":"#1b121259");n("M54 182Q49 143 78 125L91 133Q69 144 66 179L62 170L58 185Z","#f4d9a180"),t("M63 193L64 197M260 164Q268 185 256 203","#ffdc913d",4)}),n("M160 137L231 198L163 269L89 198Z",r(99,138,197,252,"#f48b3c","#d8321c","#ab170e","#83160f"),"#3e201d",2.7),t("M159 145L223 199L163 259L99 198Z","#f9b25f",2);for(let d=0;d<5;d++)i(161,200,Ji*d/5,1,()=>{n("M0 -6C-30 -20 -12 -46 0 -36C14 -47 29 -19 0 -6Z","#e9ae51","#ffc47c",1),t("M0 -8L0 -26M0 -9L7 -20M0 -9L-7 -20","#a93213",1.3)});e(161,200,6,6,"#ffcf74");const h=r(71,0,246,20,"#7c150f","#c53018","#ff6030","#c32017","#84150f","#e64221");n("M87 52L231 49L265 107L245 104L238 118L221 110L207 129L185 118L172 134L154 122L139 129L117 116L107 125L93 107L80 114L60 107Z",h,"#591d14",3.3);for(const[d,g]of[[80,112],[96,107],[108,121],[140,128],[170,129],[188,116],[205,126],[223,111],[237,116],[259,107]])n("M"+(d*.77+38)+" 70L"+(d-11)+" "+(g-7)+"L"+d+" "+g+"Z","#5f1612a8");n("M72 42Q77 21 111 25Q155 9 222 26L242 38L236 72Q152 90 83 73Z",h,"#641a12",3.4),e(158,40,83,19,r(112,16,130,56,"#a92819","#d54621","#fa6932"),"#85281b",2.5),t("M86 41Q99 24 194 27M74 50Q157 79 239 50","#ffb356",2.2);for(const d of[71,79]){t("M79 "+d+"Q163 "+(d+24)+" 239 "+d,"#412619",11),t("M79 "+d+"Q163 "+(d+24)+" 239 "+d,"#cd9850",7);for(let g=0;g<28;g++){const _=g/28;t("M"+(80+_*160)+" "+(d+48*_*(1-_)+2)+"l4 -5","#6b4319",1.6)}}i(221,81,.2,1,()=>{const d="M0 0Q27 44 53 51M1 1Q22 41 12 66M0 0C15 -25 68 -18 43 0Q29 9 0 0C-37 -28 -61 17 -21 8Z";t(d,"#4c2618",10),t(d,"#da9c4c",6),t(d,"#ffdb89",1.5),e(0,0,11,10,o(-10,10),"#502b1e",2),t("M-5 -9L-5 8M3 -8L3 8","#8e501a",2)})}function ug({paint:n,ink:t,oval:e,at:i,within:s,wash:r,pool:a,rand:o}){const c=r(44,222,236,44,"#3c302b","#866046","#452e23","#664539"),l="#392a24";function f(_,m){t(_,l,m+2),t(_,"#906547",m),t(_,"#40291d",m*.52)}f("M115 216L143 155L134 123L147 64L144 42",7),f("M140 118L120 92L83 73M136 139L97 125L70 126",3.6),f("M154 181L211 88L246 60L267 23M218 83L209 49L191 32",6),f("M78 255L173 227L214 191L270 189L292 161",6),f("M176 223L215 229L262 203M211 194L231 154",3.3);const u=n("M33 303L22 281L66 250L75 226L101 218L126 192L139 165L171 149L184 123L205 119L239 87L274 78L293 59L285 82L265 94L243 98L221 128L200 138L186 164L159 180L148 210L114 236L89 243L82 267L57 274Z",c,l,3.4);s(u,()=>{t("M18 289L78 250L96 227L111 226L145 193L155 163L185 149L206 118L235 103","#d5a071",3),t("M31 299L54 260L71 259L85 231L118 222L144 194L153 172L185 159L197 131L215 116","#211d1c",5);for(let _=0;_<110;_++){const m=o()*252+29,p=298-.85*m+o()*44-13;t("M"+m+" "+p+"l"+(4+o()*8)+" "+(-3-o()*8),_%2?"#281c14bc":"#e9ad738c",o()*2+1)}});function h(_){n(_,r(0,0,5,0,"#eaf5f2","#fffdf4"),"#657474",1.3)}h("M31 274Q23 263 40 259Q37 248 61 248Q60 237 71 237L77 220Q80 214 98 215L115 202Q133 202 115 214L96 227Q82 226 82 240Q72 258 50 261Z"),h("M136 171Q132 154 148 155Q145 149 165 148Q169 137 178 136L182 124Q182 117 202 115Q209 102 222 104L238 91Q239 99 222 114L204 127Q190 123 184 146L167 157L144 166Z"),h("M215 191Q223 174 238 181Q248 173 253 179L268 180L284 168Q287 181 269 189L252 187Q233 184 215 191Z");function d(_,m,p,M){i(_,m,p,M,()=>{n("M-5 1Q-16 -15 -4 -25Q2 -29 8 -18Q16 -6 3 0Z",r(-6,-24,4,-2,"#ffbca8","#ec6359","#b92733"),"#752524",1.5),n("M-3 4L-11 -10L0 -4L8 -13L6 2Z","#624c2c",l,1.2),t("M-5 -19L-6 -13","#fff5c3",2)})}for(const _ of[[71,126,-1.4,.7],[85,75,-1.1,.93],[144,45,.04,.8],[194,35,-.73,.88],[265,28,.57,.5],[282,73,.65,.7],[287,168,.43,.8],[259,204,.63,.76],[216,228,1.8,.69],[98,214,-.8,.9]])d(..._);function g(_,m,p,M,x=!1){i(_,m,M,p,()=>{for(let v=0;v<5;v++)i(0,0,Ji*v/5+o()*.12,.86+o()*.2,()=>{const E=n("M1 2C-10 -2 -28 -24 -13 -32Q-8 -39 0 -34Q8 -41 15 -31C26 -18 8 -4 1 2Z",a(1,-2,40,"#ab152b","#ef4e5b",x?"#ffd1c6":"#fd8e86",x?"#fff8ed":"#ffc8ad"),"#88282a",1.65);s(E,()=>{for(let T=0;T<10;T++){const w=o()*31-16;t("M0 0Q"+w*.77+" -14 "+w+" "+(-18-o()*21),T%3?"#ffedd280":"#a21e394f",.65+o()*.63)}}),t("M-10 -32Q-6 -35 -1 -32","#fff2c7",1.6)});e(0,0,7,7,"#b1222b");for(let v=0;v<15;v++){const E=v*Ji/15,T=8+o()*10,w=Math.cos(E)*T,C=Math.sin(E)*T;t("M0 0L"+w+" "+C,"#ffe9a6",1.1),e(w,C,1.7,2,"#ffce58","#7c3d12",.66)}})}for(const _ of[[235,78,.84,1.3],[103,101,.8,-.4,!0],[147,80,.76,.5],[134,148,1.09,.2],[195,109,.82,-.3,!0],[249,165,.84,.43],[207,193,1.16,-.32,!0],[159,231,.74,.78],[82,203,.96,.5,!0]])g(..._);h("M61 187Q59 179 73 177Q80 163 94 177L102 179Q102 185 89 182L79 184Q71 182 61 187Z"),h("M210 47Q216 38 225 46Q239 38 249 51Q261 52 256 58Q244 53 231 54L224 50Q216 51 210 47Z")}function hg(n,t){n.globalCompositeOperation="source-atop";for(let l=0;l<1800;l++){n.strokeStyle=l%2?"#ffebbf37":"#2c211621";const f=t()*Ne,u=t()*Ne;n.beginPath(),n.moveTo(f,u),n.lineTo(f+t()*12-4,u+t()*6-4),n.lineWidth=.5+t()*.8,n.stroke()}n.globalCompositeOperation="source-over";const e=n.getImageData(0,0,Ne,Ne),i=e.data.slice(),s=Ne*Ne,r=new Float32Array(s),a=new Float32Array(s);for(let l=0;l<s;l++)r[l]=i[4*l+3]>90?0:10,a[l]=t()-.5;for(let l=Ne+1;l<s-Ne-1;l++)r[l]&&(r[l]=Math.min(r[l],1+r[l-1],1+r[l-Ne],1.41+r[l-Ne-1],1.41+r[l-Ne+1]));for(let l=s-Ne-2;l>Ne;l--)r[l]&&(r[l]=Math.min(r[l],1+r[l+1],1+r[l+Ne],1.41+r[l+Ne-1],1.41+r[l+Ne+1]));function o(l,f,u){const h=l/u,d=f/u,g=h%1,_=d%1,m=(h|0)+(d|0)*Ne;return(1-_)*((1-g)*a[m]+g*a[m+1])+_*((1-g)*a[m+Ne]+g*a[m+Ne+1])}const c=e.data;for(let l=0;l<s;l++){if(r[l]>7)continue;const f=l%Ne,u=l/Ne|0,h=a[l],d=o(f,u,3),g=o(f,u,13),_=4*l,m=Math.round(.68*h+.85*d)+Ne*Math.round(.67*a[l+1]+.94*o(f+53,u,3)),p=_+m*4,M=h*33+d*23+g*19,x=r[l]+h*.9+d*.65,v=i[p+3]/255,E=x<4.12?[255,244,214]:[154,112,73];c[_+3]=255*Math.min(1,Math.max(0,5.34-x));for(let T=0;T<3;T++)c[_+T]=i[p+T]*v+E[T]*(1-v)+M*(.6+.4*v)}n.putImageData(e,0,0)}const Mf={tea:ag,candy:og,coat:lg,tassel:cg,wine:fg,peach:ug};function Pu(n,t){if(!Object.hasOwn(Mf,t))throw new RangeError("Unknown memento "+t);if(!Eo.has(t)){const e=document.createElement("canvas");e.width=e.height=Ne;const i=e.getContext("2d",{willReadFrequently:!0}),s=rg(i,1121+t.charCodeAt(0));Mf[t](s),hg(i,s.rand),Eo.set(t,e)}n.drawImage(Eo.get(t),0,0)}function is(n){return()=>(n=n*1664525+1013904223>>>0)/4294967296}function Di(n,t){const e=document.createElement("canvas");return e.width=n,e.height=t,e}function Hs(n){const t=new hu(n);return t.colorSpace=dn,t.anisotropy=4,t}async function dg(){const n=await Promise.all([J2,j2,tg,eg,sg,ng,ig].map(async i=>{const s=new Image;return s.src=i,await s.decode(),s})),t={};function e(i,s,r,a,o,c,l){const f=Di(o,c),u=f.getContext("2d");l&&(u.beginPath(),l.forEach(([h,d])=>u.lineTo(h-r,d-a)),u.closePath(),u.clip()),u.drawImage(n[s],-r,-a),t[i]=Hs(f)}e("peaks",0,0,0,766,501),e("hall",0,768,10,768,491),e("plum",0,0,510,765,509),e("pine",0,769,505,767,514),e("hills",1,0,0,758,505),e("inn",1,759,0,777,505),e("peach",1,0,511,742,505),e("maple",1,743,506,793,510),e("town",2,0,0,765,507),e("boat",2,769,126,767,355),e("bridge",2,0,503,824,503,[[0,503],[382,503],[460,536],[820,536],[820,1006],[0,1006]]),e("bamboo",2,827,494,709,512),e("master",3,5,4,436,879,[[0,0],[447,0],[426,557],[447,620],[447,887],[0,887]]),e("kid",3,429,168,395,699,[[421,135],[823,135],[823,590],[767,633],[751,880],[450,880],[450,602],[425,547]]),e("teen",3,786,12,489,870,[[825,0],[1272,0],[1272,884],[775,884],[775,616],[825,575]]),e("hero",3,1276,0,498,886),e("tavern",4,0,0,750,490),e("horse",4,850,0,606,490),e("bare",4,0,511,724,499),e("gate",4,769,532,767,471),e("house",5,23,22,697,462),e("wineshop",5,822,0,687,484),e("street",5,8,580,754,428),e("city",5,782,520,738,487),e("girls",6,92,0,483,506),e("porter",6,828,16,639,493),e("vendor",6,158,515,382,509),e("cat",6,780,695,210,228),e("geese",6,997,646,508,283);for(const i of["tea","candy","coat","tassel","wine","peach"]){const s=Di(320,320);Pu(s.getContext("2d"),i),t["item-"+i]=Hs(s)}return t}function Du(n,t,e,i,s){const r=n.getImageData(0,0,t,e);for(let a=0;a<r.data.length;a+=4){const o=(s()+s()-1)*i;r.data[a]+=o,r.data[a+1]+=o,r.data[a+2]+=o}n.putImageData(r,0,0)}function pg(n,t,e,i){const s=n.width=Math.min(1920,Math.round(2048*innerWidth/innerHeight)),r=n.height=Math.round(s*innerHeight/innerWidth),a=n.getContext("2d",{willReadFrequently:!0}),o=is(33),c=e===4,l=["#e8e4d7","#e0e7d7","#e9d6b5","#f4dcb9","#385673","#d9e1e0"][e],f=a.createLinearGradient(0,0,0,r);f.addColorStop(0,l),f.addColorStop(.42,c?"#c4d4da":"#fffaf0"),f.addColorStop(.75,c?"#abbfc1":"#eee4d2"),f.addColorStop(1,c?"#889f9e":"#e5d6be"),a.fillStyle=f,a.fillRect(0,0,s,r);const u=a.createRadialGradient(s*.39,r*.26,0,s*.4,r*.33,s*.75);u.addColorStop(0,c?"#d0ddf52f":"#fffcf1c9"),u.addColorStop(.7,"#fffbeb12"),u.addColorStop(1,"#71412429"),a.fillStyle=u,a.fillRect(0,0,s,r);const h=Di(s,r),d=h.getContext("2d"),g=t[e===1||e===2?"hills":"peaks"].image;for(const[m,p,M,x]of[[-.22,.22,.49,.16],[.03,.29,.46,.11],[.56,.23,.37,.15],[.76,.087,.57,.19],[-.32,.32,.5,.32],[.72,.33,.44,.22]])d.globalAlpha=x*(c?1.6:1),d.drawImage(g,m*s,p*r,M*s,Math.max(.32*r,M*s*.52));d.globalCompositeOperation="destination-in",d.globalAlpha=1;const _=d.createLinearGradient(0,0,0,r);for(let[m,p]of[[0,1],[.31,.98],[.46,.7],[.55,0],[1,0]])_.addColorStop(m,"rgba(0,0,0,"+p+")");d.fillStyle=_,d.fillRect(0,0,s,r),a.globalCompositeOperation="multiply",a.drawImage(h,0,0),a.globalCompositeOperation="source-over";for(let m=0;m<3700;m++){const p=o()*s,M=o()*r,x=o()*Math.PI*2,v=2+Math.pow(o(),4)*26;a.strokeStyle=o()<.6?"#79664312":"#fffef863",a.lineWidth=.35+o()*1.1,a.beginPath(),a.moveTo(p,M),a.quadraticCurveTo(p+Math.cos(x)*v*.6,M+Math.sin(x)*v*.7+2,p+Math.cos(x)*v,M+Math.sin(x)*v),a.stroke()}for(let[m,p,M,x]of[[0,0,1,.1],[39,23,.81,-.4],[-39,-14,.72,-.3],[-78,-3,.66,.25],[-112,12,.5,.6],[74,54,.58,-.53],[-128,34,.4,.8]]){const v=Math.min(1,r/1e3)*(i?1.1:.85);a.save(),a.translate(s*(i?.495:.39)+m*v,r*(i?r>s?.328:.098:r>s?.202:.125)+p*v),a.scale(M*v,M*v),a.rotate(x),a.fillStyle="#282e2bd4",a.fill(new Path2D("M-17 -8Q-7 -3 0 0Q7 -11 21 -11Q8 -7 2 3L1 6L-1 4L-9 2L-4 1Q-13 0 -17 -8")),a.restore()}Du(a,s,r,11,o)}function mg(){const n=Di(384,384),t=n.getContext("2d"),e=is(45);let i=t.createLinearGradient(0,0,0,384);i.addColorStop(0,"#bf3922"),i.addColorStop(.6,"#db6240"),i.addColorStop(1,"#f6b883"),t.fillStyle=i,t.beginPath();for(let s=0;s<2e3;s++){const r=s*Math.PI/1e3,a=188+e()*2.4;t.lineTo(192+a*Math.cos(r),192+a*Math.sin(r))}t.closePath(),t.fill(),t.globalCompositeOperation="source-atop";for(let s=0;s<5300;s++)t.fillStyle="#ffeac73a",t.fillRect(e()*384,e()*384,e()*4,1);for(let s=0;s<26;s++){const r=230+e()*148;t.fillStyle="#ffeed864",t.fillRect(e()*196-70,r,e()*350,e()*4)}return Du(t,384,384,18,e),Hs(n)}function gg(n=!1){const t=Di(512,256),e=t.getContext("2d");if(n)e.fillStyle="#201305",e.filter="blur(13px)",e.fillRect(36,29,440,198),e.globalAlpha=.95,e.filter="blur(4px)",e.fillRect(40,27,432,201);else{e.scale(2,1);const i=e.createRadialGradient(128,128,2,128,128,128);i.addColorStop(0,"#20190cf2"),i.addColorStop(.32,"#39200c9c"),i.addColorStop(1,"#4d281100"),e.fillStyle=i,e.fillRect(0,0,256,256)}return Hs(t)}const{sin:mi,cos:Vs,PI:dr,abs:sc,max:Iu,min:_g}=Math,zn=(n,t=0,e=1)=>_g(e,Iu(t,n)),Sn=n=>zn(n)**2*(3-2*zn(n)),We=(n,t,e)=>n+(t-n)*e,Ei=n=>.35+.54*mi(n*.34+.34)+.34*mi(n*.17)+.16*Vs(n*.84),vg=n=>Iu(0,1-((n-8)/4.48)**2),Je=n=>n>3.52&&n<12.48?1.12*vg(n):.28*Sn((n-14)/8)+.22*mi(n*.47)*Sn((n-16)/6)+.43*Sn((n-36)/9)-.6*Sn((n-48)/6)+.85*Sn((n-59)/10)+.22*mi(n*.92)*Sn((n-67)/5),Sf=n=>2.86+.37*Vs(n*1.42)+.31*mi(n*2.16)+.13*mi(n*4.6)-.46*Vs(n*.72),ra=n=>We(5+.87*mi(n*1.07)+.4*Vs(n*2),1.63,Sn((3.56-sc(n-60))/1.69)),To=-.63;function yf(n){const i=Di(2048,960),s=i.getContext("2d",{willReadFrequently:!0}),r=is(247);s.fillStyle=n?"#d6deda":"#b9be92",s.fillRect(0,0,2048,960);for(let l=0;l<1150;l++){const f=r()*2048,u=r()*960,h=18+r()**3*185,d=s.createRadialGradient(f,u,1,f,u,h);d.addColorStop(0,(n?["#ffffffdd","#839ea86e","#b6d2cb7d"]:["#79925780","#fcda8970","#548d6f90","#f6e5bcd1","#54736b5a"])[l%(n?3:5)]),d.addColorStop(1,"#eeeace00"),s.fillStyle=d,s.fillRect(f-h,u-h,2*h,2*h)}const a=s.createLinearGradient(0,960*.3,0,960*.7);for(const[l,f]of[[0,0],[.2,.67],[.28,.92],[.5,1],[.8,.89],[1,0]])a.addColorStop(l,"rgba("+(n?"250,247,232":"239,213,172")+","+f+")");s.fillStyle=a,s.fillRect(0,0,2048,960);for(let l=0;l<4;l++){let f=-r()*150,u=960*.5+(l-2)*47;for(;f<2048;){const h=68+r()*122,d=()=>4+r()*7;s.beginPath(),s.moveTo(f+d(),u+d()),s.lineTo(f+h-d(),u+d()),s.lineTo(f+h-4,u+38+r()*6),s.lineTo(f+d(),u+43),s.closePath(),s.fillStyle=n?"#91a7a63b":r()<.25?"#876b5144":"#fff6d574",s.fill(),s.lineWidth=2,s.strokeStyle="#5f534832",s.stroke(),s.beginPath(),s.moveTo(f+7,u+41),s.lineTo(f+h-6,u+41),s.strokeStyle="#66473260",s.stroke(),f+=h}}for(let l=0;l<13800;l++){const f=r()*2048,u=r()*960;s.fillStyle=r()<.46?"#fff9db65":"#52473442",s.fillRect(f,u,1+r()**3*16,1+r()*2)}for(let l=0;l<415;l++){let f=r()*960;sc(f-960*.5)<92&&r()<.89||(s.fillStyle=n?"#ffffffb6":r()<.5?"#d458367a":"#ecad49c4",s.beginPath(),s.ellipse(2048*r(),f,2+6*r(),3.4,r()*dr,0,dr*2),s.fill())}const o=s.getImageData(0,0,2048,960);for(let l=0;l<o.data.length;l+=4){const f=(r()+r()-1)*22;for(let u=0;u<3;u++)o.data[l+u]+=f}s.putImageData(o,0,0);const c=Hs(i);return c.wrapS=Ma,c}function xg(n){const t=is(444),e=[],i=[yf(!1),yf(!0)],s=new Ta({map:i[0],side:sn}),r=new Ta({vertexColors:!0,side:sn}),a={value:0},o={value:0},c=new qe(new ui(180,54),new pi({uniforms:{t:a,ice:o},vertexShader:"varying vec2 p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec2 p;uniform float t;uniform float ice;
    float hash(vec2 v){return fract(sin(dot(mod(v,1024.),vec2(13.4,78.23)))*14813.2);}
    float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
    void main(){
      float d=noise(p*vec2(.56,2.2))+noise(p*vec2(1.6,7.)+t*.17)*.36;
      float ripple=noise(p*vec2(2.3,23.)+vec2(t*.28,t*.58)+d*.31);
      float u=smoothstep(-1.,1.,sin(p.y*.61+d*1.38)+.36*d);
      vec3 jade=mix(vec3(.18,.43,.43),vec3(.43,.69,.65),u);
      jade=mix(jade,vec3(.52,.65,.68),ice*.7);
      vec3 c=mix(jade,vec3(.99,.924,.755),smoothstep(.15,1.74,d*.65+abs(p.y)*.054));
      c+=.39*smoothstep(.71,.94,ripple)*vec3(1.,.97,.77);
      c+=(hash(floor(p*vec2(140.,120.)))-.5)*.052;
      gl_FragColor=vec4(c,1.);
    }`}));c.rotation.x=-dr/2,c.position.set(38,To,-.4),n.add(c);function l(f,u,h=!1){const d=new ln;n.add(d),e.push({parent:d,start:f,end:u});const g=[],_=[];function m(x,v,E=0,T=0,w=0,C=0,y=0,S=0,R=!1){x.index&&(x=x.toNonIndexed()),x.deleteAttribute("uv"),x.rotateX(C),x.rotateZ(S),x.rotateY(y),x.translate(E,T,w);const D=[],I=new re(v);for(let F=0;F<x.attributes.position.count;F++)D.push(I.r,I.g,I.b);x.setAttribute("color",new Te(D,3)),(R?_:g).push(x)}const p=(x,v,E,T,w,C,y,S=0)=>m(new Qs(T,w,C),y,x,v,E,0,0,S);function M(x,v,E=!1){let T=[],w=[],C=[],y=Math.ceil((u-f)*9);for(let R=0;R<=y;R++){const D=We(f,u,R/y),I=R*2;for(const[F,U,P]of x(D))T.push(D,F,U+Ei(D)),w.push(D/18,.5-U/10);R<y&&C.push(I,I+1,I+2,I+1,I+3,I+2)}const S=new fn;if(S.setAttribute("position",new Te(T,3)),S.setIndex(C),S.computeVertexNormals(),v)m(S,v,0,0,0,0,0,0,E);else{S.setAttribute("uv",new Te(w,2));const R=new qe(S,s);R.receiveShadow=!0,d.add(R)}}if(h)for(let x=0;x<38;x++){const v=3.52+8.96*(x+.5)/38,E=Je(v),T=Ei(v),w=Math.atan((Je(v+.1)-Je(v-.1))/.2);p(v,E-.085,T,.269,.18,2.8,x%2?"#c28955":"#d29f67",w);for(const C of[1,-1]){p(v,E-.236,T+C*1.22,.28,.242,.17,"#653320",w),x%4===1&&(p(v,E+.23,T+C*1.27,.129,.81,.138,"#a33a21"),p(v,E+.64,T+C*1.27,.167,.09,.17,"#f2cb7c"),m(new Ea(.106),"#ae702a",v,E+.756,T+C*1.27));for(const y of[.54,.23])p(v,E+y,T+C*1.27,.28,.076,.088,y>.3?"#973623":"#a44821",w)}if([3,6,31,34].includes(x))for(let C of[-1,1])p(v,E-.82,T+C*.93,.16,1.52,.16,"#73422b")}else{const x=v=>Sf(v)*(1-.55*Sn((4.1-sc(v-8))/.9));M(v=>[[Je(v),-ra(v)],[Je(v),x(v)]]);for(const v of[-1,1]){const E=["#fff1c4","#ae8555","#f3cea7","#7c5e35","#e0b874","#758765","#58796e","#d0b278","#709781","#446d67","#e2cb9a","#68937a","#45635b","#234949"];let T=w=>[Je(w),v<0?-ra(w):x(w)];for(const[w,C]of E.entries()){const y=w-4,S=R=>w<4?[Je(R)-.048*(w+1),v<0?-ra(R):x(R)]:[Je(R)-.27-y*.24+.024*mi(R*6)+.062*Vs(3*R+w*.81),(v<0?-ra(R):x(R))+v*(.044*y+.156*mi(R*4.4+w*.53)+.024*Vs(R*14.3+w*.77))];M(R=>[T(R),S(R)],C),T=S}}if(f===12.48||u===3.52){const v=f===12.48?f:u;p(v,-.34,Ei(v)-1.5,.12,.68,5.95,"#55836c")}if(f<60&&u>60){const v=Je(60);for(let E=0;E<15;E++)p(60.32,v-.061-E*.012,-.55-E*.208,1.74,.112,.196,E%2?"#98562d":"#b77043");for(const E of[59.55,61.09])for(const T of[-2.16,-3.48])p(E,v-.17,T,.178,1.1,.171,"#674232"),p(E,v+.34,T,.205,.083,.191,"#d0b775")}for(let v=0;v<(u-f)*3.8;v++){const E=We(f,u,t()),T=Je(E),w=Ei(E)+x(E)*(.69+.27*t()),C=.065+t()**2*.23;if(v%3===0){const y=new jl(C,0).scale(1.8,.81,1);m(y,v%2?"#8c8973":"#607268",E,T,w,0,t()*2,0,!0)}for(let y=0;y<6;y++){let S=.11+t()*C*1.3;m(new Jl(.041,S,3),["#315544","#74864a","#c6ab60","#948437"][y%4],E+t()*.3,T+S*.35,w+.04,t()*.41,0,t()*1.6-.8,!0)}}for(let v=0;v<(u-f)*.56;v++){const E=We(f,u,t()),T=Ei(E)+Sf(E)+1.15+t()*2.55;for(let w=0;w<5;w++){const C=E+(t()-.5)*1.4,y=T+(t()-.5)*1.3,S=new Zl(.08+t()*.26,9,.35,dr*1.81);if(m(S,w%2?"#58896b":"#46756a",C,To+.036+w*.008,y,-1.57,t()*6,0,!0),w===1&&v%2===0)for(let R=0;R<7;R++)m(new Ea(.11).scale(.42,1.08,.6),R%2?"#fca4a0":"#fff0d9",C,To+.18,y,.8,dr*2*R/7,0,!0)}}}for(const[x,v]of[g,_].entries())if(v.length){const E=new qe(K2(v),r);E.castShadow=!0,E.receiveShadow=!0,d.add(E),x&&(d.summer=E),v.forEach(T=>T.dispose())}}l(-23,3.52),l(3.52,12.48,!0);for(let f=0;f<6;f++)l(12.48+f*15,12.48+(f+1)*15);return(f,u,h)=>{a.value=u,o.value=h?1:0,s.map=i[h?1:0];for(const{parent:d,start:g,end:_}of e)d.visible=f>g-20&&f<_+20,d.summer&&(d.summer.visible=!h)}}const{PI:ys,abs:Uu,sin:Be,cos:fr,max:rr,min:Mg,sqrt:Sg,atan2:wl,acos:yg,exp:bg}=Math,Eg=2*ys,Hi=(n,t,e)=>We(n,t,1-bg(-e)),ws={kid:{floor:692,hip:[187,403],shin:123,thigh:136,ankle:39,sign:1},teen:{floor:859,hip:[293,432],shin:185,thigh:204,ankle:50,sign:1},hero:{floor:877,hip:[307,445],shin:190,thigh:204,ankle:50,sign:1},master:{floor:875,hip:[135,448],shin:194,thigh:205,ankle:39,sign:-1}};function Aa(n,t,e,i=0){const s=new ln;return s.ax=t,s.ay=e,s.az=i,s.position.set(t-(n.ax||0),e-(n.ay||0),i-(n.az||0)),n.add(s),s}function Tg(n,t){return Aa(n,...t)}function Nu(n,t,e){const i=t.map.image,s=[];for(let l=0;l<e.length;l+=2)s.push(new yt(e[l],e[l+1]));const r=new nc(new xu(s)),a=r.attributes.position,o=r.attributes.uv;for(let l=0;l<a.count;l++)o.setXY(l,a.getX(l)/i.width,1-a.getY(l)/i.height);r.translate(-n.ax,-n.ay,0);const c=new qe(r,t);return c.castShadow=!0,n.add(c),c}const Ao=new WeakMap;function ha(n,t=16777215){Ao.has(n)||Ao.set(n,new Map);const e=Ao.get(n);if(!e.has(t)){const i=new Ta({map:n,side:sn,alphaTest:.43,color:t,emissiveMap:n,emissive:t,emissiveIntensity:.31});i.shadowSide=sn,e.set(t,i)}return e.get(t)}function qn(n,t,e,i,s,r,a,o,c,l=1,f=1){const u=new ln;return u.ax=i,u.ay=s,u.position.set(r,a,0),u.rotation.z=wl(c-a,o-r),u.scale.set(l,f,1),n.add(u),Nu(u,t,e),u}function bf(n,t,e,i){const{thigh:s,shin:r,ankle:a,sign:o}=e,c=e===ws.kid,l=e===ws.master,f=i?16777215:12826804,u=ha(c?t.kid:t.teen,f),h=new ln,d=new ln,g=new ln;if(n.add(h),h.add(d),d.add(g),h.position.z=i?-5:-17,d.position.set(0,s,.6),g.position.set(0,r,.5),c)qn(h,u,[199,439,243,441,245,553,222,576,180,579,160,549,191,507],215,446,0,0,1,-.098,1.04,s/110),qn(d,u,[166,529,230,525,244,562,224,596,234,660,219,677,179,676,175,651,185,595,164,573],201,548,0,0,1,0,1,r/107),qn(g,u,[181,629,221,629,231,648,283,671,277,699,175,699],201,654,0,0,1,0,.94,a/39);else if(l||qn(h,u,[341,581,366,592,395,641,397,687,385,703,335,709,313,693,320,650],354,600,0,0,1,0,1.03,s/96),l||qn(d,u,[151,709,179,692,196,701,187,755,167,804,165,810,113,815,117,781,125,749],170,710,0,0,1,-.287,.97,r/102),l){const _=ha(t.master,f);qn(h,_,[58,558,142,530,193,705,160,770,70,750],105,551,0,0,1,0,1.06,1.14),qn(d,_,[88,613,180,561,162,791,97,794],123,600,0,0,1,0,.96,1.02);const m=ha(t.master,f);qn(g,m,[69,844,120,841,146,859,147,874,55,874,61,858],116,850,0,0,1,0,-1.22,a/20)}else qn(g,u,[121,795,150,795,167,806,187,827,213,834,210,863,92,863,96,837,109,815],135,808,0,0,1,-.09,1,a/50);return(_,m,p,M)=>{const x=p-_,v=zn(Math.hypot(m,x),Uu(s-r)+1,s+r-.01),E=wl(m,x)+yg(zn((s*s+v*v-r*r)/(2*s*v),-1,1)),T=wl(m-s*Be(E),x-s*fr(E));return h.position.y=_,h.scale.x=o,h.rotation.z=-o*E,d.rotation.z=E-T,g.rotation.z=T+M,{a:E,b:T}}}function Ag(n,t,e,i,s){const{hip:[r,a]}=i,o=ha(t[e],s),c=Aa(n,r,a,1),l=(E,T,w)=>{const C=Tg(E,T);return Nu(C,o,w),C},f=(E,T)=>l(c,E,T);let u,h,d,g,_,m,p,M,x;function v(E,T,w,C,y,S,R=1,D=1){const I=Aa(c,E,T,w);qn(I,o,C,y,S,0,0,1,0,R,D)}return e==="kid"&&(x=f([207,178,-2],[185,144,237,144,288,137,353,86,394,81,393,151,312,185,305,233,224,241,197,220]),u=f([192,147,3],[55,12,257,0,261,116,220,124,211,168,161,166,137,138,92,122,55,96]),M=f([143,219,-3],[128,200,162,219,103,305,65,377,0,403,4,298,74,241]),g=f([180,310,4],[131,289,242,279,271,343,288,417,275,428,218,425,212,415,194,418,161,455,105,458,62,442]),f([188,279,6],[85,121,117,104,132,127,175,123,252,143,246,188,253,273,241,286,277,378,238,393,195,403,140,392,122,315,105,290]),v(190,337,8.5,[135,321,174,313,173,388,106,395],149,348,1.4,1.57),h=f([189,187,11],[155,204,166,177,188,159,211,169,231,196,234,237,224,247,230,289,220,303,179,312,149,301]),d=l(h,[195,287,10],[172,289,211,281,211,341,216,376,205,393,189,394,174,377,184,346]),p=f([137,267,9],[80,113,106,107,133,127,152,249,160,292,123,318,97,193]),_=f([173,343,8],[159,324,212,319,193,419,201,464,198,508,154,514,158,436])),e==="teen"&&(m=f([206,76,-2],[182,0,220,24,218,148,184,245,109,381,42,228,42,179,137,142,141,27]),u=f([291,138,4],[207,6,370,4,362,119,315,126,316,162,253,150,244,120,200,86]),_=f([275,361,0],[202,388,255,347,302,358,283,470,265,591,209,643,156,653,114,713,73,751,0,677,7,590,151,447,157,426]),g=f([303,357,2],[247,302,344,309,405,492,437,653,390,624,372,618,341,604,291,724,240,742,212,710,186,687,152,703,95,701,173,553]),f([290,278,6],[239,132,271,128,318,147,339,186,374,287,351,315,369,399,311,491,236,610,211,653,136,654,86,630,169,470,201,347,204,247]),v(234,421,7.24,[168,529,218,464,230,499,215,557,192,627,114,624],190,536,.93,1),v(249,482,7.52,[190,552,247,478,217,595,190,644,127,639],194,553,1.32,1.07),v(258,562,7.72,[203,550,252,487,216,586,187,637,142,642],198,551,.83,1.61),p=f([328,356,8],[379,278,422,294,363,416,430,539,415,562,383,543,342,410,268,619,233,698,210,694,211,668,302,432,332,354]),h=f([278,194,11],[267,166,304,189,307,298,293,327,280,348,230,368,205,369,173,344,175,279,235,202]),d=l(h,[248,345,12],[226,345,238,337,265,342,273,386,274,431,286,464,271,491,236,481,229,454])),e==="hero"&&(m=f([267,68,-1],[217,0,279,0,292,153,241,315,158,439,45,430,39,192,146,145]),u=f([313,136,4],[161,9,390,0,393,107,346,105,347,162,290,166,249,126,230,77,155,100]),_=f([320,362,0],[216,266,325,297,318,432,253,695,139,874,86,857,73,772,0,801,6,465,172,319]),g=f([321,355,2],[238,274,361,306,425,564,489,734,452,756,437,796,348,808,338,854,258,860,199,847,111,824,77,800,159,603]),f([303,330,5],[269,126,300,108,362,133,408,269,391,323,398,396,364,514,301,670,270,788,163,810,110,812,239,489,207,239]),p=f([384,363,7],[430,296,461,307,414,389,432,537,405,526,380,405,336,395,365,355]),h=f([289,218,11],[244,209,274,170,304,172,338,211,341,300,369,336,381,427,338,461,235,515,99,609,47,578,138,407]),d=l(h,[316,348,12],[246,271,278,260,319,272,381,409,376,514,317,590,238,661,244,574,152,636,42,750,0,776,4,665,61,589,171,462])),e==="master"&&(m=f([193,87,-1],[203,0,258,18,277,88,244,100,274,147,414,244,380,310,284,220,340,354,296,404,223,335,194,215,153,144]),u=f([165,143,4],[75,0,310,0,248,86,220,124,174,173,142,166,142,139,85,124]),g=f([143,355,2],[80,307,239,350,362,564,436,683,429,858,289,871,134,873,78,852,0,857,1,663,25,524,37,422]),_=f([182,363,4],[136,268,210,289,268,389,381,557,436,656,435,859,372,860,300,807,230,714,174,503]),f([149,337,6],[136,175,169,139,211,146,248,240,258,337,294,411,331,534,221,499,114,515,37,460,80,356,81,210]),h=f([172,206,9],[156,157,196,151,229,239,253,327,382,484,386,565,294,488,167,431,72,356,113,257]),d=l(h,[166,350,11],[106,327,164,338,219,435,289,582,329,768,309,810,194,790,112,670,16,577,28,374]),p=l(d,[84,394,14],[23,294,74,282,130,416,172,704,160,739,133,723,85,547,67,769,22,735,66,505])),{trunk:c,head:u,arm:h,hand:d,skirt:g,tail:_,hair:m,belt:p,scarf:M,reach:x}}function Ef(n,t,e=!1){const i=ws[n.name],{sign:s,hip:[r,a],floor:o,ankle:c}=i,l=i===ws.kid,f=i===ws.master,u=i===ws.hero,h=new ln;h.scale.set(s*n.h/o,-n.h/o,n.h/o),h.position.set(0,n.h,0);const d=Aa(h,0,0),{trunk:g,head:_,arm:m,hand:p,skirt:M,tail:x,scarf:v,belt:E,hair:T,reach:w}=Ag(d,t,n.name,i,e?12510169:16777215);g.position.x=0;const C=[bf(h,t,i,!0),bf(h,t,i,!1)];n.group.clear(),n.group.add(h);let y=f?.39:.12,S=0,R=0,D=0,I=0,F=0;const U=[{},{}];let P=0,V=0,B=0,J=!1,et=0;return({time:j,dt:ct,travel:vt,speed:tt,snap:gt,jump:X=0,hit:Y=0,bow:_t=0,turn:Ft=0,speaking:At=!1,hold:Ot=!1,look:ue=0,ground:N,foot:Jt})=>{const Rt=tt/n.h;gt&&(y=f?.39:.12,S=R=P=I=D=F=0,V=Ot?1:0,J=!1);const Nt=X>.008;J&&!Nt&&(F=1,Jt?.(!0)),J=Nt,F=rr(0,F-ct*3.55);const Ct=Be(F*ys);R=Hi(R,Sn((Rt-.86)/1.45),ct*9),S=Hi(S,Sn(Rt/.55),ct*(tt>0?20:14)),V=Hi(V,Ot?1:0,ct*9),B=Hi(B,At?1:0,ct*6),I=Hi(I,S+.63*X,ct*5.6);const Zt=l?.354:f?.377:.41,bt=We(.77,1.69,R),Vt=Zt/bt,Ce=y;Nt||(y+=vt/(bt*n.h)),!Nt&&Math.floor(2*y)>Math.floor(2*Ce)&&F===0&&Jt?.(!1),y%=1;const pe=Eg*y,L=Be(pe),b=j+n.phase,W=S*(.01+.009*R);et=Be(b*2.48);const K=.044*Ct+_t*.035+Ft*.017;let it=a+o*(K+W*(.56-fr(2*pe-.1))-.003*et+.011*X),Z=0;for(let st=0;st<2;st++){const Et=(y+st*.5)%1,wt=zn((Et-Vt)/(1-Vt)),rt=Et<Vt,pt=Be(ys*wt),Ht=rt?bt*(Vt*.5-Et):-Zt*.5*fr(wt*ys)-.04*Be(wt*2*ys),It=pt*pt*(.069+(f?.042:.076)*R)*(1+.27*fr(wt*ys)),mt=o*We(We(st?-.063:.066,Ht,S),st?-.237:.173,X),Xt=rt?-.12*(1-Sn(Et*17))+.23*Sn(1-(Vt-Et)*15):(.24+.8*R)*pt*(1.15-1.75*wt),z=We(Xt*S,st?.68:-.17,X),lt=N?.(mt*n.h/o)||0,ut=o-c-o*(We(It*S,st?.142:.204,X)+lt/n.h)-rr(0,Be(z))*.092*o+Mg(0,Be(z))*.036*o,Tt=U[st];Tt.level=ut,Tt.dx=mt,Tt.tilt=z,it=rr(it,ut-Sg(rr(0,(i.thigh+i.shin-1)**2-mt*mt)))}for(let st=0;st<2;st++){const{level:Et,dx:wt,tilt:rt}=U[st],pt=C[st](it,wt,Et,rt);st===0&&(Z=pt.a)}g.position.y=it,D=Hi(D,S*fr(pe+.47)+.26*X,ct*24),P=Hi(P,.046*S+.13*R+.145*X+.32*Y+.26*_t,ct*12),g.rotation.z=s*(P+.014*et+.016*D),g.rotation.y=s*(.088*D-.17*Y),_.rotation.z=s*(.031*Be(b*1.84)+.057*S+.053*B*Be(b*6.2)+ue*.102+.081*_t-.064*X),_.rotation.y=.06*Be(b*1.9)-.095*B,T&&(T.rotation.z=s*(.044*Be(b*2.65)+I*(.157+.052*Be(pe*2-.6))+.11*X));const Pt=I*(.07*Be(pe*2-1.1)+.18)+.043*X;if(v&&(v.rotation.z=Pt*1.7+.04*Be(3*b)),w&&(w.rotation.z=(1-V)*(1.55-D*.53-R*.17-.4*X)+(.045*Be(b*2.8)+B*.1)*(1-.75*V)),m.rotation.z=s*(D*(f?.26:u?.39:.58)+.035*Be(2.2*b)-.14*X-.55*Y-.087*B),p&&(p.rotation.z=s*(-.083*S-.49*R*(f||u?.4:1)-.18*X-.27*Y+.03*Be(2*b))),M.rotation.z=s*(.023*Be(b*2.2)+.058*S-.25*rr(0,Z-.41)-.2*X)-g.rotation.z*.68,x.rotation.z=s*(Pt*.56+.021*Be(b*2.67)-.38*P),E.rotation.z=s*(.04*Be(b*2.33)+.068*S*Be(pe-.72)+.027*I+.1*Y),f||u){const st=S*(.059+.041*R+.031*Uu(L))+.069*X;M.scale.y=1-st,x.scale.y=1-st*.93,u&&(g.scale.y=1-S*.012),f&&(p.scale.y=1-.082*S,E.rotation.z+=.067*S)}}}const{PI:Rl,sin:me,cos:jn,min:rc,max:ac,atan2:hi,hypot:wo,acos:Tf}=Math,Xe=2*Rl,oc=n=>rc(1,ac(0,n)),li=(n,t,e,i,s=15)=>Array.from({length:s},(r,a)=>[n+e*jn(Xe*a/s),t+i*me(Xe*a/s)]).flat();function wg(n,t){const e=t[n.name],i=e.image.width,s=e.image.height,r=new ln;r.bx=r.by=0;const a=[],o=[],c=[],l=[];function f(d,g,_,m=0){const p=new Ke;return d.add(p),p.bx=g,p.by=_,p.x0=g-d.bx,p.y0=_-d.by,p.position.set(p.x0,p.y0,m),p}function u(d,g,_=0,m){const p=[],M=a.length/3;for(let x=0;x<g.length;x+=2){const v=g[x],E=g[x+1];p.push(new yt(v,E));const T=m?m[0]+(v-m[2])*m[4]:v,w=m?m[1]+(E-m[3])*(m[5]??m[4]):E;o.push(T/i,1-w/s),a.push(v-d.bx,E-d.by,_)}for(const x of Ki.triangulateShape(p,[]))c.push(...x.map(v=>v+M));l.push({bone:d,base:M,end:a.length/3})}function h(){const[d,g]=n.group.children,_=new fn,m=new Te(a,3).setUsage(Qh);_.setAttribute("position",m),_.setAttribute("uv",new Te(o,2)),_.setIndex(c),_.computeVertexNormals(),_.boundingSphere=new Ia(new k(0,n.h/2,0),n.w+n.h),d.geometry=_,g&&(g.geometry=_,g.position.set(n.h*.005,.002,-.041));const p=n.h/s,M=new k;return()=>{r.updateMatrixWorld(!0);for(const{bone:x,base:v,end:E}of l)for(let T=v;T<E;T++)M.fromArray(a,T*3).applyMatrix4(x.matrixWorld),m.setXYZ(T,(M.x-i/2)*p,(s-M.y)*p,M.z*p);m.needsUpdate=!0,_.computeVertexNormals()}}return{root:r,joint:f,cut:u,build:h}}function Tr(n){const t=n-Math.floor(n),e=oc((t-.54)/.46),i=me(e*Rl);return{stride:t<.54?t/.27-1:1-2*e*e*(3-2*e),lift:i*i,roll:i*jn(e*Rl)}}function Af(n,t,e,i,s,r){const a=wo(t.x0,t.y0),o=wo(e.x0,e.y0),c=i-n.bx,l=s-n.by,f=rc(a+o-.01,ac(Math.abs(a-o)+.01,wo(c,l))),u=hi(l,c)+Tf((f*f+a*a-o*o)/(2*f*a)),h=hi(l,c)-Tf((f*f+o*o-a*a)/(2*f*o));n.rotation.z=u-hi(t.y0,t.x0),t.rotation.z=h-hi(e.y0,e.x0)-n.rotation.z,e.rotation.z=r-n.rotation.z-t.rotation.z}function Rg({root:n,joint:t,cut:e}){const i=t(n,321,291,3),s=t(i,308,107,1),r=t(s,126,141,-3),a=t(s,520,112,-3);e(r,[1,154,107,152,121,140,134,140,205,201,244,260,231,322,207,403,1,410]),e(a,[442,312,470,191,499,135,513,110,526,110,632,258,631,414,449,415]),e(s,[80,112,221,97,229,139,147,152,95,158]),e(s,[349,102,445,99,590,82,587,134,496,128,378,116]);const o=t(n,310,302,1),c=t(n,344,302,-2),l=t(o,260,382,1),f=t(c,382,382,1),u=t(l,215,467,1),h=t(f,431,460,1);e(o,li(308,304,44,48),-1,[317,354,305,310,.39]),e(c,li(352,315,44,48),-1,[389,380,347,317,.39]),e(o,[240,354,266,311,297,291,348,321,340,356,318,375,296,404,270,411,223,387]),e(c,[317,363,342,322,401,328,439,382,409,408,379,418,331,388]),e(l,[207,389,230,356,280,362,298,389,283,427,229,475,194,457]),e(f,[334,383,361,358,415,365,451,439,410,467,378,421,327,409]),e(u,[135,432,182,426,213,439,231,450,237,493,125,493]),e(h,[380,484,405,455,433,434,449,424,487,456,449,493,365,493]);const d=t(i,399,182,3);return e(d,[391,193,430,184,445,270,433,308,398,296,398,239]),e(i,[210,0,466,0,458,98,347,102,390,116,441,170,433,212,407,230,394,239,399,256,404,286,399,306,425,327,382,348,344,323,334,327,324,318,300,307,257,319,248,268,282,219,202,218,208,144,195,141,195,104,253,105,242,72,212,63],4),(g,_,m)=>{const p=Tr(_),M=Tr(_+.5),x=me(_*Xe),v=jn(_*Xe*2);i.position.y=i.y0+m*(v*4-4)+me(g*2)*1.3,i.rotation.z=.009*me(g*1.57)+.026*x*m,s.rotation.z=.011*me(g*1.62)+.041*m*me(_*Xe-.63),r.rotation.z=-s.rotation.z+.019*me(g*1.89)+m*.066*me(_*Xe-1.25),a.rotation.z=-s.rotation.z+.018*me(g*1.72+1)+m*.058*me(_*Xe-1.47),d.rotation.z=.035*me(g*1.64)+.139*m*jn(_*Xe),Af(o,l,u,272+42*m+p.stride*66*m,469-35*p.lift*m,-.43+.45*p.roll*m),Af(c,f,h,377-44*m+M.stride*66*m,466-35*M.lift*m,.49+.42*M.roll*m)}}function Cg({root:n,joint:t,cut:e}){const i=t(n,177,231,-1),s=t(n,236,340,2);e(i,[0,229,175,199,181,270,102,317,30,346,0,346]),e(s,[0,0,483,0,483,424,452,450,438,462,417,471,392,483,355,506,309,506,280,460,265,440,242,486,190,506,162,506,131,487,104,462,87,482,0,506,0,353,112,279,173,222,81,225,0,225]);const r=[];for(const[a,o,c]of[[260,482,0],[260,482,0],[434,471,1],[434,471,1]]){const l=t(n,a,o,-4-r.length);e(l,li(a,o-19,17,31),0,[224,462,a,o-17,.5]),e(l,c?[411,474,440,454,478,432,482,479,417,500]:[241,478,265,476,294,465,296,502,239,503]),r.push(l)}return(a,o,c)=>{const l=me(o*Xe);s.rotation.z=.012*l*c+.008*jn(a*1.63),s.position.y=s.y0-c*(5+5*me(o*Xe*2)),i.rotation.z=.034*me(a*1.42)-c*.049*l,i.position.y=i.y0+s.position.y-s.y0,r.forEach((f,u)=>{const h=Tr(o+u%2*.5+(u>1?.18:0));f.position.x=(u<2?195:375)-h.stride*(20+30*c),f.position.y=486-h.lift*c*20,f.rotation.z=(u>1?.36:.02)-h.roll*.42*c})}}function Lg({root:n,joint:t,cut:e}){const i=[];for(const s of[0,1]){const r=s?237:0,a=t(n,r+133,180,3),o=t(a,r+100,138,1);e(a,s?[281,132,297,95,333,102,352,116,425,111,505,150,505,247,427,234,415,229,410,235,355,230,335,221,291,194]:[44,141,67,96,106,106,113,118,144,110,261,144,234,210,204,229,190,224,177,226,172,235,124,232,101,223,57,210]),e(o,s?[228,0,344,0,341,126,308,138,289,124,281,93,236,88]:[0,0,112,0,110,114,93,138,62,126,59,96,5,60]);const c=[];for(let l=0;l<2;l++){const f=t(n,r+(l?182:108),219,-3+l),u=t(f,r+(l?192:89),l?256:254,1);l?(e(f,[r+172,220,r+187,221,r+213,256,r+183,261],0),e(u,[r+143,270,r+184,251,r+208,249,r+214,283,r+146,282])):(e(f,[r+103,219,r+122,225,r+91,261,r+82,246]),e(u,[r+33,231,r+79,245,r+94,233,r+100,271,r+31,271])),c.push([f,u])}i.push({body:a,neck:o,legs:c})}return(s,r,a)=>i.forEach(({body:o,neck:c,legs:l},f)=>{const u=r+f*.26,h=me(u*Xe);o.rotation.z=.016*me(s*2.4+f)+.053*a*h,o.position.y=o.y0+a*(2*jn(u*Xe*2)-2),c.rotation.z=-.15*a*h-.21*(.5+.5*me(s*2.86+4*f))**5,l.forEach(([d,g],_)=>{const m=Tr(u+_*.5),p=(_?-21:17)+m.stride*(5+25*a),M=37-14*m.lift*a;d.rotation.z=hi(M,p)-hi(g.y0,g.x0),g.rotation.z=-d.rotation.z+(_?-.06:-.24)+.56*a*m.roll})})}function Pg({root:n,joint:t,cut:e}){const i=t(n,217,326,0);e(n,[101,319,301,312,382,441,382,509,58,509,80,402]),e(i,[0,0,159,0,151,161,133,260,125,295,104,341,73,459,0,459]),e(i,[85,242,169,68,236,94,273,102,302,163,321,174,345,162,343,242,300,274,341,351,279,379,202,361,144,389,92,391,110,335]);const s=t(i,228,104,3);e(s,[154,0,270,0,297,110,241,108,222,126,155,93]);const r=t(i,307,202,3);return e(r,[302,184,322,99,332,0,381,0,379,159,319,197]),a=>{const o=(.5+.5*jn(2.43*a))**3;i.rotation.z=.014*me(a*1.82),r.rotation.z=.08-.235*o,s.rotation.z=.026*me(a*3.4)-.073*o}}function Dg({root:n,joint:t,cut:e}){const i=t(n,389,174,2),s=t(n,99,168,-3);return e(n,[61,125,338,96,372,117,409,133,447,177,442,243,478,305,478,490,15,490,25,460,61,458,80,242,84,195]),e(s,[0,144,123,133,96,173,82,214,82,281,65,348,58,460,0,462]),e(i,[349,130,430,58,499,0,606,0,606,224,527,282,449,275,401,206,373,162]),r=>{const a=(.5+.5*me(r*.967))**4;i.rotation.z=.032*me(r*1.641)+.28*a,s.rotation.z=.028*me(r*2.94)+.216*(.5+.5*jn(r*1.92))**6}}function Ig({root:n,joint:t,cut:e}){const i=t(n,96,200),s=t(i,62,101,2),r=t(i,141,196,-2),a=[3,0,122,0,115,80,94,96,66,116,27,108,0,95];e(i,[0,90,65,91,103,98,130,116,154,157,153,216,121,228,0,228]),e(s,a),e(r,[133,81,144,44,210,43,210,221,136,219,154,165,137,114]);const o=t(n,0,0),c=t(o,105,144,3),l=t(c,60,109,3),f=t(c,141,196,-4);e(c,li(105,138,77,38),0,[94,146,105,138,.62,.72]),e(c,li(49,136,34,47),.3,[53,136,49,136,.89,.77]),e(c,li(156,133,32,37),.6,[114,171,156,133,.75,.87]),e(l,a),l.position.x-=25,l.position.y+=12,e(f,[133,81,144,44,210,43,210,221,136,219,154,165,137,114]),f.position.x+=18,f.position.y-=57;const u=[];for(let d=0;d<4;d++){const g=d<2,_=t(o,g?47:155,144,d%2?4:-2),m=t(_,_.bx+(g?9:-13),174,.25),p=t(m,_.bx,212,.3);e(_,li(_.bx,157,g?13:21,27),0,[g?61:115,g?146:167,_.bx,157,.76,.76]),e(m,li(m.bx,192,10,25),0,[57,180,m.bx,192,.77,.9]),e(p,li(p.bx-5,214,15,8),0,[55,216,p.bx-5,214,.93,.86]),u.push([_,m,p])}let h=!1;return(d,g,_,m)=>{if(h=m>(h?.025:.067),i.position.y=i.y0+(h?440:0),o.position.y=o.y0+(h?0:440),i.scale.setScalar(h?0:1),o.scale.setScalar(h?1:0),!h){s.rotation.z=.072*me(d*1.83)-.064*me(d*.74),r.rotation.z=.119*me(d*2.2);return}const p=oc(m/3),M=p*13*(.5-.5*jn(g*Xe));c.position.y=c.y0-M+2.1*me(g*2*Xe),c.rotation.z=.031*me(g*2*Xe)+.064*p*jn(g*Xe),l.rotation.z=-.46+.066*me(g*2*Xe)-c.rotation.z,f.rotation.z=.43+.18*me(g*Xe-.71)+.22*p,u.forEach(([x,v,E],T)=>{const w=Tr(g+[0,.5,.24,.74][T]),C=w.stride*(24+13*p),y=216-M-21*w.lift;x.position.y=x.y0-M+6;const S=hi(y-x.position.y,C),R=(T<2?-1:1)*(.19+.36*w.lift);x.rotation.z=S+R-hi(v.y0,v.x0),v.rotation.z=S-R*.82-hi(E.y0,E.x0)-x.rotation.z,E.rotation.z=-v.rotation.z-x.rotation.z+.29*w.roll})}}const Ug={porter:Rg,girls:Cg,geese:Lg,vendor:Pg,horse:Dg,cat:Ig},Ng={porter:.518,girls:.429,geese:.393,cat:.578};function Fg(n,t){const e=Ug[n.name];if(!e)return()=>{};const i=wg(n,t),s=e(i),r=i.build();let a=n.phase/Xe||0,o;const c=(Ng[n.name]||.58)*n.h;function l({time:f=0,dt:u=0,speed:h=0,distance:d=0}){if(o!==void 0){const _=ac(0,d-o);a+=n.name==="cat"?rc(_/c,u*3.7):_/c,a%=1}o=d;const g=oc(h/(n.h*.24));s(f+(n.phase||0),a,g,h),r()}return l({}),l}const pr=Math.PI*2,{sin:rn,cos:gi,PI:ss}=Math,bn=16772029,Se=7945507,Ge=11297074,ze=14260048,Yt=15838794,_e=9916965,He=2506050,Tn=13906465,ye=10165269,Wi=3177333,Fu=16050635,bs=2576244;function Og(){const n=document.createElement("canvas");n.width=n.height=1024;const t=n.getContext("2d");let e=472;const i=()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296;t.fillStyle="#fffdf6",t.fillRect(0,0,1024,1024);const s=(o,c)=>{t.save(),t.translate(o%4*256,Math.floor(o/4)*256),t.beginPath(),t.rect(0,0,256,256),t.clip(),c(),t.restore()};t.lineCap="round",s(1,()=>{for(let o=0;o<58;o++){const c=i()*252,l=i()*5,f=i()*9;t.strokeStyle=o%4?"#59270d44":"#fbdb9a99",t.lineWidth=i()**3*4+.6,t.beginPath();for(let u=0;u<=256;u+=5){const h=Math.exp(-(((u-75)/35)**2+((c-96)/25)**2));t.lineTo(u,c+3*rn(u/31+l)+4*rn(u/55+f)+h*(c>96?15:-15))}t.stroke()}t.beginPath(),t.ellipse(75,96,26,7,0,0,pr),t.stroke(),t.fillStyle="#571f0c52",t.fill()}),s(2,()=>{t.fillStyle="#f7f0d8",t.fillRect(0,0,256,256),t.strokeStyle="#1b4974",t.fillStyle="#234b74",t.fillRect(0,225,256,6),t.fillRect(0,237,256,12),t.fillRect(0,9,256,5),t.fillRect(0,20,256,12);for(let o=12;o<260;o+=30)t.beginPath(),t.moveTo(o,224),t.quadraticCurveTo(o-14,185,o,178),t.quadraticCurveTo(o+14,185,o,224),t.stroke(),t.fillRect(o-2,196,4,26);for(const o of[1,-1]){t.save(),t.translate(o===1?35:221,173),t.scale(o,1),t.lineWidth=2.7,t.stroke(new Path2D("M0 0Q14 -87 75 -125M31 -78Q37 -63 77 -64M13 -45Q9 -77 -17 -84"));for(const[c,l,f,u]of[[75,-125,-.2,1],[65,-118,.41,1],[65,-118,.97,.85],[77,-64,-.68,.88],[63,-66,.8,1],[54,-67,1.3,.84],[49,-68,.05,1],[28,-65,-1.66,1],[13,-45,1.87,1],[-9,-81,1.64,.76],[-11,-82,-1.19,.7]])t.save(),t.translate(c,l),t.rotate(f),t.scale(u,u),t.fill(new Path2D("M0 0Q11 -12 42 -1Q10 8 0 0Z")),t.restore();t.restore()}}),s(3,()=>{t.fillStyle="#d23827",t.fillRect(0,0,256,256),t.strokeStyle="#e9ac4a",t.lineWidth=5,t.strokeRect(13,13,230,230),t.fillStyle="#281d1a",t.translate(128,128),t.rotate(ss/4),t.textAlign="center",t.textBaseline="middle",t.font='bold 162px "STKaiti","Kaiti SC",KaiTi,"Songti SC",serif',t.fillText("酒",0,5)}),s(4,()=>{t.strokeStyle="#77491e69",t.lineWidth=2.6;for(let o=0;o<320;o+=64)for(let c=-64;c<320;c+=128)t.save(),t.translate(c+o/64%2*64,o),t.stroke(new Path2D("M-46 15L39 15C63 12 43 -14 32 0Q24 -30 6 -10Q-14 -39 -25 -7Q-49 -10 -35 6L24 6Q37 -8 19 -4")),t.restore()}),s(5,()=>{for(let o=5;o<256;o+=11)t.fillStyle="#8d531443",t.fillRect(o,0,3,256),t.fillStyle="#f7b75066",t.fillRect(o+3,0,3,256);t.fillStyle="#6f2d1480",t.fillRect(0,205,256,3),t.fillRect(0,215,256,5)});for(let o=0;o<4300;o++)t.fillStyle=o%3?"#a3642b24":"#64351f28",t.fillRect(i()*1024,i()*1024,i()**2*12+.8,.4+i());const r=t.getImageData(0,0,1024,1024);for(let o=0;o<r.data.length;o+=4){const c=(i()+i()-1.48)*21;for(let l=0;l<3;l++)r.data[o+l]+=c}t.putImageData(r,0,0);const a=new hu(n);return a.colorSpace=dn,a.anisotropy=4,a}class Ar{constructor(){this.xyz=[],this.rgb=[],this.uv=[],this.matrix=new Le,this.colors=new Map,this.point=new k}at(t,e,i,s,r,a,o,c){const l=this.matrix,f=new Le().makeRotationFromEuler(new Un(s,r,a,"YXZ"));f.scale(new k(o,o,o)),f.setPosition(t,e,i),this.matrix=l.clone().multiply(f),c(),this.matrix=l}corner(t,e,i=0,s=0,r=0){const a=this.point.set(...t).applyMatrix4(this.matrix);this.xyz.push(a.x,a.y,a.z),this.colors.has(e)||this.colors.set(e,new re(e));const o=this.colors.get(e);this.rgb.push(o.r,o.g,o.b),this.uv.push((i%4+.025+.95*s)/4,1-(Math.floor(i/4)+.975-.95*r)/4)}quad(t,e,i,s,r,a=0,o=0,c=0,l=1,f=1){this.corner(t,r,a,o,c),this.corner(e,r,a,l,c),this.corner(i,r,a,l,f),this.corner(t,r,a,o,c),this.corner(i,r,a,l,f),this.corner(s,r,a,o,f)}plate(t,e,i,s,r=bn,a=0){const o=t.map(([d,g])=>new yt(d,g)),c=new dp().setFromPoints(o),l=c.getSize(new yt),f=Ki.triangulateShape(o,[]),u=e+i*.5,h=e-i*.5;for(const d of f)for(const g of[u,h])for(const _ of g===u?d:d.slice().reverse()){const m=o[_];this.corner([m.x,m.y,g],s,a,(m.x-c.min.x)/l.x,(m.y-c.min.y)/l.y)}for(let d=0;d<t.length;d++){const g=t[d],_=t[(d+1)%t.length];this.quad([...g,h],[..._,h],[..._,u],[...g,u],r)}}board(t,e,i,s,r,a,o,c=_e,l=1){const f=t-s/2,u=t+s/2,h=e-r/2,d=e+r/2,g=Math.min(.023,s*.12,r*.15);this.plate([[f+g,h],[u-g,h],[u,h+g],[u,d-g],[u-g,d],[f+g,d],[f,d-g],[f,h+g]],i,a,o,c,l)}lathe(t,e,i,s,r,a=12,o=0,c=0,l=!0){const f=([u,h],d)=>{const g=(d/a-.5)*pr,_=h*(d%2?1-c:1);return[t+rn(g)*_,e+u,i+gi(g)*_]};for(let u=1;u<s.length;u++){const h=s[u-1],d=s[u],g=h[3]??o,_=g===2?a/4:a;for(let m=0;m<a;m++)this.quad(f(h,m),f(h,m+1),f(d,m+1),f(d,m),h[2]??r,g,m%_/_,0,(m%_+1)/_,1)}if(l){for(const u of[s[0],s.at(-1)])if(u[1]>0){const h=u===s[0]?-1:1;for(let d=0;d<a;d++)this.corner([t,e+u[0],i],u[2]??r,0,.5,.5),this.corner(f(u,d),u[2]??r,0,.25,.9),this.corner(f(u,d+h),u[2]??r,0,.95,.25)}}}rod(t,e,i,s,r=6,a=i){const o=new k(...t),c=new k(...e),l=c.clone().sub(o).normalize(),f=new k(0,0,1);Math.abs(l.z)>.96&&f.set(0,1,0),f.cross(l).normalize();const u=l.clone().cross(f),h=(d,g,_)=>d.clone().addScaledVector(f,gi(g*pr/r)*_).addScaledVector(u,rn(g*pr/r)*_).toArray();for(let d=0;d<r;d++){const g=h(o,d,i),_=h(o,d+1,i),m=h(c,d,a),p=h(c,d+1,a);this.quad(g,_,p,m,s),this.corner(t,s),this.corner(_,s),this.corner(g,s),this.corner(e,s),this.corner(m,s),this.corner(p,s)}}line(t,e,i,s=5){for(let r=1;r<t.length;r++)this.rod(t[r-1],t[r],e,i,s)}mesh(t){const e=new fn;e.setAttribute("position",new Te(this.xyz,3)),e.setAttribute("color",new Te(this.rgb,3)),e.setAttribute("uv",new Te(this.uv,2)),e.computeVertexNormals();const i=new qe(e,t);return i.castShadow=i.receiveShadow=!0,i}}function Fa(n,t,e,i,s=1){n.at(t,e,i,0,0,0,s,()=>{n.lathe(0,0,0,[[-.29,.082,ye],[-.115,.035,Tn],[-.084,.04,Yt],[-.065,.042,_e],[-.05,.027],[-.03,.044,Wi],[-.01,.035,Yt],[0,.019]],Tn,12,0,.13);for(let r=-2;r<=2;r++)n.rod([r*.012,-.108,.022],[r*.028,-.286-.016*gi(r*2),.047],.007,r%2?ye:15682858,4)})}function Bg(n,t){const e=[[-.425,.16],[-.27,.16],[-.255,1.3],[-.222,1.61],[-.16,1.79],[-.02,1.937],[.155,2.005],[.486,2.024],[.548,2.115],[.51,2.18],[.434,2.13],[.031,2.121],[-.148,2.08],[-.27,2.01],[-.35,1.89],[-.415,1.6]];n.plate(e,0,.143,Se,Ge,1),n.plate([[-.282,1.555],[-.246,1.822],[-.12,1.943],[.13,2.03],[.102,1.958],[-.02,1.839],[-.157,1.831],[-.182,1.675]],0,.071,Ge,Yt,4),n.line([[-.371,.25,.074],[-.365,1.65,.074],[-.29,1.9,.074],[-.106,2.048,.074],[.093,2.079,.074],[.481,2.082,.074]],.008,ze),n.lathe(-.346,0,0,[[0,.203,He],[.065,.203,7503991],[.096,.164,5464671],[.214,.143,9213316],[.238,.117,_e],[.272,.112,Yt],[.294,.115]],Yt,8),n.lathe(-.321,1.493,0,[[0,.123,Yt],[.024,.128,ye],[.092,.128,Yt],[.111,.125]],Yt,8),n.lathe(-.286,1.939,0,[[0,.103,Ge],[.163,.112,_e],[.177,.155,He],[.227,.103],[.26,.04]],He,8);for(const a of[.196,.252,.46])n.board(a,2.074,0,.024,.14,.17,Yt,Yt,0);const i=new Ar;i.line([[-.058,-.21,0],[0,-.037,0],[.058,-.21,0]],.012,_e),i.rod([0,.03,0],[0,-.055,0],.017,Yt),i.lathe(0,0,0,[[-.864,.105,He],[-.833,.17,Yt],[-.79,.154,_e],[-.745,.14]],He,12);const s=new Ar,r=[[-.781,.14,ye],[-.725,.236,Tn],[-.602,.298,16728856],[-.473,.312,16732700],[-.358,.29,Tn],[-.262,.232,ye],[-.214,.14]];s.lathe(0,0,0,r,ye,32,4,.041);for(let a=0;a<12;a++){const o=a*ss/6;i.line(r.map(([c,l])=>[l*rn(o),c,l*gi(o)]),.0052,11873041,4)}for(const[a,o]of[[-.725,.24],[-.692,.257],[-.293,.259],[-.26,.238]])i.lathe(0,0,0,[[a-.007,o-.004],[a+.007,o+.004]],Yt,24,0,0,!1);i.lathe(0,0,0,[[-.248,.164,Yt],[-.207,.17,He],[-.174,.19,_e],[-.16,.114]],He,12),Fa(i,0,-.859,0,1.09),t(i,.245,2.043,0,.085,1.57,s)}function Cl(n,t,e,i){const s=t*.36,r=e*.32;for(const a of[-1,1]){for(const c of[-1,1]){const l=s*a,f=r*c;n.rod([l*1.17,.012,f*1.27],[l,i-.08,f],.043,Se,6,.063),n.lathe(l*1.16,0,f*1.25,[[0,.057,He],[.028,.057,Yt],[.047,.051]],_e,8)}n.rod([s*a*1.12,.142,-r*1.19],[s*a*1.12,.142,r*1.19],.027,Ge);const o=s+.036;n.plate([[-o,i-.079],[o,i-.079],[o,i-.246],[o-.055,i-.236],[o-.073,i-.196],[o-.117,i-.2],[o-.143,i-.157],[-o+.143,i-.157],[-o+.117,i-.2],[-o+.073,i-.196],[-o+.055,i-.236],[-o,i-.246]],a*r,.063,Ge,Se,1)}n.rod([-s*1.1,.144,0],[s*1.1,.144,0],.031,Se,6),n.board(0,i-.084,0,t-.043,.065,e-.055,Se,Ge),n.board(0,i-.052,0,t,.021,e,ze,bn),n.at(0,i-.02,0,-ss/2,0,0,1,()=>{for(const a of[-1,0,1])n.board(0,a*e/3,0,t,e/3-.006,.042,a?Ge:13203007,ze,1)});for(const a of[-s,s])n.rod([a,i-.119,r],[a,i-.119,r+.063],.019,Yt)}function zg(n){Cl(n,1.235,.72,.525);for(const t of[-1,1])n.at(t*.963,0,.108,0,-t*.21,0,.85,()=>Cl(n,.57,.51,.42));n.at(0,.529,0,0,-.29,0,1,()=>{n.board(0,.008,0,.707,.015,.417,ye,_e,4),n.lathe(-.02,.02,-.073,[[0,.099,2444883],[.045,.136,Wi],[.104,.134,7643285],[.148,.09,Yt],[.161,.095,Wi],[.191,.055,_e],[.197,.03,Wi],[.22,.03],[.229,.021]],Wi),n.plate([[-.133,.067],[-.204,.102],[-.238,.17],[-.264,.178],[-.247,.195],[-.201,.184],[-.177,.149],[-.13,.132]],-.073,.048,Wi,10269845),n.line([[.087,.058,-.073],[.156,.068,-.073],[.185,.126,-.073],[.16,.18,-.073],[.078,.175,-.073]],.017,Wi);for(const t of[-.211,.206])n.lathe(t,.018,.088,[[0,.052],[.033,.06],[.095,.084,bs],[.108,.086,bn],[.108,.074],[.089,.068,9986587]],Fu,10)})}function kg(n,t){for(const i of[-1,1]){const s=.771*i;n.board(s,.064,0,.192,.129,.624,He,Se),n.board(s,.128,0,.149,.044,.498,Yt,_e),n.board(s,.695,-.068,.107,1.18,.122,Se,Ge),n.lathe(s,1.243,-.068,[[0,.09,Yt],[.039,.095,He],[.068,.117,ye],[.143,.074],[.182,.028]],ye,8),n.rod([s,.183,.219],[s,.52,-.06],.034,Ge,5),n.rod([s,.183,-.25],[s,.52,-.06],.034,Ge,5)}for(const i of[.244,.972]){n.board(0,i,-.033,1.91,.124,.172,ye,_e,4),n.board(0,i+.064,-.033,1.94,.019,.19,Yt,ze,0);for(const s of[-.767,.767])n.rod([s,i,.038],[s,i,.086],.038,Yt,8)}for(let i=-2;i<=2;i++){const s=i*.286;n.at(s,.234,.078,0,0,-i*.047,1,()=>{if(i===0||Math.abs(i)===2){const r=i?1.173:1.31;n.rod([0,-.062,0],[0,r,0],.026,i?Se:Tn),n.rod([0,r-.18,0],[0,r,0],.036,Yt),n.plate([[-.021,r],[-.079,r+.087],[0,r+.297],[.079,r+.087],[.023,r]],0,.034,10202285,bn),n.plate([[0,r],[0,r+.292],[.078,r+.087],[.018,r]],.019,.006,He,bn),n.lathe(0,r-.04,0,[[-.118,.076,ye],[-.018,.042,Tn],[.017,.05,Yt],[.044,.039]],ye,10,0,.29)}else{n.plate([[-.041,.034],[0,-.12],[.041,.034],[.062,.893],[-.062,.893]],0,.041,9218734,bn),n.plate([[0,-.11],[.043,.034],[.059,.89],[0,.89]],.023,.004,14805983,bn),n.plate([[-.151,.929],[-.118,.846],[0,.896],[.12,.846],[.151,.929],[.055,.917],[0,.967],[-.056,.917]],0,.114,Yt,_e),n.rod([0,.912,0],[0,1.226,0],.038,He);for(let r=0;r<5;r++)n.rod([0,.962+r*.052,0],[0,.977+r*.052,0],.044,ze);n.lathe(0,1.208,0,[[0,.055,Yt],[.037,.065,_e],[.068,.033]],Yt,8)}n.board(0,.731,.036,.154,.061,.092,Se,_e),n.board(0,-.023,.027,.149,.068,.103,Se,_e)})}const e=new Ar;e.line([[0,0,0],[-.078,-.066,.026],[-.096,-.144,.046]],.009,ye),Fa(e,-.097,-.139,.047,.74),t(e,-.344,1.47,.112,.155,2.54)}function Hg(n){const t=()=>{n.lathe(0,0,0,[[0,.222,bs],[.047,.235],[.093,.267,bs],[.116,.282,16777215,2],[.53,.354,15590598],[.625,.3,bs],[.648,.274],[.714,.183,bs],[.78,.187]],Fu,16);for(const i of[.558,.587])n.lathe(0,i,0,[[0,.36-(i-.53)*.56],[.009,.355-(i-.53)*.56]],bs,16,0,0,!1);n.lathe(0,0,0,[[.748,.201,ye],[.847,.218,Tn],[.89,.235],[.924,.183,ye]],Tn,16);for(let i=0;i<24;i++){const s=(r,a)=>{const o=r*pr/24,c=a?r%2?.299:.251:.196;return[c*rn(o),a?.647+.032*rn(3*o)-r%2*.059:.787,c*gi(o)]};n.quad(s(i,1),s(i+1,1),s(i+1,0),s(i,0),i%2?ye:Tn,4)}n.lathe(0,.749,0,[[0,.217,Yt],[.022,.215,_e],[.03,.213,ze],[.052,.216]],Yt,16),n.line([[.106,.779,.177],[.207,.754,.208],[.233,.662,.213],[.205,.571,.242]],.013,ze),n.line([[.11,.779,.181],[.186,.812,.202],[.241,.786,.187],[.189,.751,.185],[.123,.768,.18]],.011,Yt);function e(i,s){const r=.333+(i+s-1)*.176,a=(i-s)*.554,o=.293+(r-.116)*.172;return[o*rn(a),r,o*gi(a)]}for(let i=0;i<1;i+=.125)for(let s=0;s<1;s+=.125)n.quad(e(i,s),e(i+.125,s),e(i+.125,s+.125),e(i,s+.125),16777215,3,i,s,i+.125,s+.125)};n.at(0,0,-.227,0,.015,0,1,t),n.at(-.416,0,.249,0,-.3,0,.78,t),n.at(.397,0,.285,0,.284,0,.651,t)}function Vg(n){n.lathe(0,0,0,[[0,.19,3690063],[.068,.178,7829863],[.16,.12,Yt],[.18,.115,ye],[.238,.115]],He,8),n.at(0,.875,0,0,0,1.55,1,()=>n.board(0,0,0,1.56,.127,.137,Se,Ge)),n.lathe(-.016,1.602,0,[[0,.111,_e],[.053,.119,Yt],[.074,.15,He],[.127,.078],[.168,.026]],He,8);for(const t of[-1,1]){const e=t>0?1.004:1.42;n.at(.107*t,e,.111,0,0,t*.088,1,()=>{const i=[[-.45,.116],[.303,.116],[.303,.193],[.601,0],[.303,-.192],[.303,-.12],[-.45,-.12],[-.426,-.04],[-.473,.038]];n.plate(i.map(([s,r])=>[s*t,r]),0,.096,t>0?Ge:Se,ze,1);for(const s of[0,.092])n.line([[(.31-s)*t,.074,.051],[(.417-s)*t,0,.051],[(.31-s)*t,-.074,.051]],.018,bn,5);n.rod([-.118*t,0,.046],[-.118*t,0,.083],.039,He,8),n.rod([-.118*t,0,.083],[-.118*t,0,.091],.025,Yt,8);for(const s of[-.353,-.24])n.rod([s*t,.07,.048],[s*t,.07,.062],.014,ze);for(const s of[-1,1])n.rod([-.401*t,.088*s,.051],[.27*t,.088*s,.051],.0065,ze)})}n.lathe(0,.63,0,[[0,.098,Yt],[.021,.099,ye],[.064,.097,Yt],[.076,.099]],ye,8),n.rod([-.205,1.344,.16],[-.205,1.268,.161],.012,ye),Fa(n,-.205,1.268,.161,.71)}function wf(n,t,e,i){n.at(t,e,i,ss/2,0,0,1,()=>{n.lathe(0,0,0,[[-.052,.345,Ge],[-.052,.402,He],[.052,.402,Ge],[.052,.345,Se],[-.052,.345]],He,16,0,0,!1);for(let s=0;s<12;s++){const r=s*ss/6;n.rod([0,0,0],[.365*gi(r),0,.365*rn(r)],.024,ze,5,.019)}n.lathe(0,0,0,[[-.087,.081,Se],[.065,.097,_e],[.081,.093,Yt],[.103,.071,He],[.122,.049]],_e,10)})}function Gg(n){n.at(.831,.732,.563,1.117,-.205,.14,.871,()=>{n.lathe(0,0,0,[[0,.365,Se],[.028,.366,ze,5],[.241,.116,_e],[.26,.065]],ze,24);for(let t=0;t<16;t++){const e=t*ss/8;n.rod([.106*gi(e),.24,.106*rn(e)],[.359*gi(e),.03,.359*rn(e)],.0056,_e,4)}n.lathe(0,.046,0,[[0,.352],[.008,.343]],bn,24,0,0,!1),n.lathe(0,.196,0,[[0,.176],[.017,.153]],ye,16,0,0,!1)}),n.line([[.902,.513,.551],[.899,.411,.564],[.816,.284,.556],[.754,.292,.55],[.704,.485,.561]],.009,ye)}function Wg(n){const t=[[-.718,1.93],[-.483,2.014],[-.206,2.196],[0,2.338],[.206,2.196],[.483,2.014],[.718,1.93]],e=11,i=2.66/e;for(let s=0;s<e;s++){const r=-1.33+i*s,a=r+i,o=r+i/2,c=s%2?16772552:Tn,l=s%2?ze:ye;for(let f=0;f<t.length-1;f++){const[u,h]=t[f],[d,g]=t[f+1];for(const _ of[-1,1]){const m=o+_*i/2;n.quad([m,h,u],[o,h+.021,u],[o,g+.021,d],[m,g,d],c,4)}}for(const f of[-1,1])n.plate([[r,1.932],[o,1.956],[a,1.932],[a,1.806],[a-.048,1.757],[o,1.743],[r+.048,1.757],[r,1.806]],f*.719,.022,c,l,4),f>0&&(n.line([[r+.012,1.815,.733],[r+.055,1.774,.733],[o,1.762,.733],[a-.055,1.774,.733],[a-.012,1.815,.733]],.0065,s%2?_e:Yt,4),s%2||n.plate([[o-.027,1.849],[o,1.876],[o+.027,1.849],[o,1.82]],.734,.006,Yt,bn))}for(const s of[-1,1]){const r=1.33*s;n.line(t.map(([a,o])=>[r,o,a]),.018,bn,5),n.rod([-1.356,1.902,.682*s],[1.356,1.902,.682*s],.023,Se);for(const a of[-1,1])n.line([[s*.926,1.883,.684*a],[s*.926,1.952,.473*a],[s*.926,2.275,0]],.038,ze,6)}n.rod([-1.362,2.352,0],[1.362,2.352,0],.03,_e)}function Rf(n,t,e,i,s,r=0){n.at(t,e,i,0,0,r,s,()=>{n.rod([0,0,0],[0,.549,0],.014,16768925,4);for(let a=0;a<4;a++)n.lathe(0,.225+a*.091,0,[[-.051,.021,10555912],[-.036,.05,15147024],[.012,.059,16725280],[.039,.041,16022320],[.053,.016]],Tn,7),n.rod([-.025,.246+a*.091,.034],[-.026,.252+a*.091,.049],.011,bn,4)})}function Xg(n,t){wf(n,-.565,.403,.505),wf(n,-.565,.403,-.505),n.rod([-.565,.403,-.612],[-.565,.403,.612],.046,_e);for(const e of[-1,1]){n.rod([.815,.008,.383*e],[.732,.599,.349*e],.053,Se),n.rod([.793,.109,.372*e],[.405,.528,.371*e],.031,Ge),n.board(0,.56,.433*e,2.159,.077,.096,He,_e),n.board(0,.718,.397*e,2.033,.281,.065,Ge,ze);for(const i of[-.915,.915])n.lathe(i,0,.359*e,[[.5,.055,Se],[.629,.065,_e],[.671,.064,Ge],[1.67,.046,Yt],[1.696,.066,ye],[1.811,.066,Yt],[1.85,.069,Se],[1.973,.075]],Se,8),n.rod([i,1.494,.358*e],[i*.643,1.887,.358*e],.032,Se,5);n.board(0,1.903,.355*e,2.14,.073,.119,Se,ze),n.board(0,.851,.435*e,2.151,.085,.063,Se,_e),n.board(1.093,.601,e*.339,.523,.072,.064,Ge,Se)}n.rod([1.314,.603,-.366],[1.314,.603,.366],.037,Se,6),n.board(0,.693,0,2.039,.296,.801,Se,Ge),n.board(0,.903,0,2.217,.044,1.046,He,_e),n.at(0,.952,0,-ss/2,0,0,1,()=>{for(const e of[-1,0,1])n.board(0,e*.341,0,2.238,.336,.053,ze,Ge)}),n.board(.073,.736,.439,.812,.19,.024,ye,Yt,4);for(let e=-1;e<=1;e++){const i=.073+e*.221;n.plate([[i-.076,.736],[i,.812],[i+.076,.736],[i,.66]],.456,.017,Yt,bn),n.rod([i,.736,.465],[i,.736,.471],.032,Tn,8)}for(const e of[-1,1])n.at(e*.566,.982,.099,0,e*.18,e*-.041,e>0?.67:.718,()=>{n.lathe(0,0,0,[[0,.109,Se],[.058,.116,Yt],[.071,.12,ze,5],[.228,.146,ye],[.27,.148,Yt],[.28,.152,ze,5],[.339,.133]],ze,12);for(let i=-2;i<=2;i++)Rf(n,i*.052,.243,i%2*.055,1.08-.062*Math.abs(i),-.198*i)});n.board(0,1.006,.329,1.32,.052,.273,Se,ze);for(let e=-2;e<=2;e++)Rf(n,e*.207,1.014,.395,.744,.221*e);Gg(n),Wg(n);for(const e of[-1,1]){const i=new Ar;i.rod([0,0,0],[0,-.094,0],.009,Yt),i.lathe(0,-.123,0,[[-.046,.031,ye],[-.021,.077,Tn],[.024,.069,Yt],[.053,.027]],ye,8),Fa(i,0,-.17,0,.673),t(i,e*1.226,1.798,.631,.107,2.216)}}const Cf={lantern:Bg,tea:zg,bench:n=>Cl(n,1.75,.486,.494),rack:kg,wine:Hg,sign:Vg,stall:Xg};function qg(){const n=new rp({map:Og(),vertexColors:!0,roughness:.91,side:sn}),t=n.clone();t.emissive.setHex(16400656),t.emissiveIntensity=.26;const e=new Map,i=[];let s=0;function r(o){if(!Object.hasOwn(Cf,o))throw new RangeError("Unknown paper prop "+o);if(!e.has(o)){let u=function(h,d,g,_,m,p,M){const x=h.mesh(n);M&&x.add(M.mesh(t)),x.position.set(d,g,_),x.userData.motion={amplitude:m,rate:p},l.add(x)};const l=new ln,f=new Ar;l.name="Paper · "+o,l.castShadow=l.receiveShadow=!0,Cf[o](f,u),l.add(f.mesh(n)),e.set(o,l)}const c=e.get(o).clone();for(const l of c.children)l.userData.motion&&i.push({node:new WeakRef(l),phase:s++*2.39996,...l.userData.motion});return c}function a(o){t.emissiveIntensity=.25+.022*rn(3.176*o)+.014*rn(7.5*o);for(let c=i.length-1;c>=0;--c){const{node:l,phase:f,amplitude:u,rate:h}=i[c],d=l.deref();if(!d){i.splice(c,1);continue}const g=o*h+f;d.rotation.z=u*(rn(g)+.29*rn(1.63*g)),d.rotation.x=u*.34*rn(.873*g)}}return{make:r,update:a}}const{sin:Cn,cos:Lf,PI:ar,abs:en,min:Ss,max:Xn,exp:or}=Math;async function $g(n,t,e,i,s){const r=new bd,a=new Pn(23,1,.1,90),o=new Z2({canvas:n,alpha:!0,antialias:!0,powerPreference:"high-performance"});o.shadowMap.enabled=!0,o.shadowMap.type=qf,r.fog=new Ql(16511449,26,42);const c=await dg(),l=xg(r),f=qg(),u=new lp(16775935,15190431,1.8),h=new up(16773080,2.1);h.castShadow=!0,Object.assign(h.shadow.camera,{left:-13,right:13,top:10,bottom:-10,near:.2,far:46}),h.shadow.mapSize.set(1536,1536),h.shadow.normalBias=.019,h.shadow.bias=-22e-5,h.shadow.intensity=.66,r.add(u,h,h.target);const d=gg(),g=new ui(1,1),_=new qe(new ui(3,3),new Ts({map:mg(),fog:!1,transparent:!0,depthWrite:!1}));r.add(_);const m=Di(500,500),p=m.getContext("2d"),M=p.createRadialGradient(250,250,0,250,250,250);M.addColorStop(0,"#fffdf3"),M.addColorStop(.38,"#fdeecc"),M.addColorStop(.395,"#ffe9ac68"),M.addColorStop(.66,"#ffedb025"),M.addColorStop(1,"#ffedb000"),p.fillStyle=M,p.fillRect(0,0,500,500);const x=new qe(new ui(5.1,5.1),new Ts({map:Hs(m),fog:!1,transparent:!0,depthWrite:!1}));r.add(x);const v=[],E={},T=is(117);let w=!0,C=0,y=0,S,R,D=-3,I=1,F=!1,U=D,P=0,V="",B=0,J="title",et=-1,j=1.5,ct=0,vt=10,tt=1,gt=0,X=0,Y=0,_t=0,Ft=0,At=0,Ot=0,ue=0,N=!1,Jt=!0,Rt="inn",Nt=23.11,Ct=.24,Zt=!1,bt=!1,Vt=!1;const Ce=new Map;function pe(O,q,dt,ht,zt){const St=[O,q,dt,ht,zt].join("/");if(!Ce.has(St)){const ft=c[O],Kt=new ui(q,dt,8,2);Kt.translate(0,dt/2,0);const ae=Kt.attributes.position;for(let Ye=0;Ye<ae.count;Ye++){const gn=ae.getX(Ye);ae.setZ(Ye,-en(gn)*(zt?.047:.115))}Kt.computeVertexNormals();const fe=new Ta({map:ft,side:sn,alphaTest:.47,emissiveMap:ft,emissive:16777215,emissiveIntensity:zt?.35:.185}),Pe=new Ts({map:ft,alphaTest:.5,side:sn,color:9987382}),jt=new ln,De=new qe(Kt,fe);if(De.castShadow=!ht,De.receiveShadow=!zt&&!ht,jt.add(De),!ht){const Ye=new qe(Kt,Pe);Ye.position.set(.023,.003,-.044),jt.add(Ye)}Ce.set(St,jt)}return Ce.get(St).clone()}function L(O,q,dt,ht,zt,St=1,ft="tree",Kt="all"){const ae=ft==="far",fe=ft==="actor",Pe=ft==="prop",jt=ft==="boat",De=ft==="local",Ye=Pe?f.make(O):pe(O,ht,zt,ae,fe||De),gn=new ln;gn.add(Ye),r.add(gn);const Nn={name:O,xx:q,z:dt,w:ht,h:zt,group:Ye,hinge:gn,side:St,type:ft,when:Kt,actor:fe,far:ae,object:Pe,water:jt,walker:De,amount:0,phase:T()*6.28};if(!ae&&!jt){const ei=new qe(g,new Ts({map:d,transparent:!0,depthWrite:!1,opacity:.42}));ei.rotation.x=-ar/2,r.add(ei),Nn.base=ei,ei.scale.set(ht*(fe?1.45:1.13),fe?.58:Pe?.85:1.35,1)}return v.push(Nn),Nn}function b(O,q,dt=-1.45,ht=1,zt=0,St="all"){const ft=L(O,q,dt,ht*(O==="stall"?3:1.55),2,1,"prop",St);ft.group.scale.setScalar(ht),ft.group.rotation.y=zt}function W(O,q,dt,ht,zt=1,St=0,ft=.38,Kt="all"){const ae=c[O].image;let fe=L(O,q,dt,ht*ae.width/ae.height,ht,zt,"local",Kt);fe.span=St,fe.speed=ft,fe.pose=O==="teen"?Ef(fe,c):Fg(fe,c),fe.native=["geese","porter","cat"].includes(O)?-1:1}for(let O=-4;O<=13;O++){const q=O*8.7;L(O%3?"hills":"peaks",q,-14+T()*2,13+T()*4,3.6+T()*1.98,O%2?1:-1,"far"),O%3!==1&&L(O%2?"town":"bridge",q+2,-8.3,10,O%2?3.38:2.81,O%2?1:-1,"far")}const K=[["bamboo",-13,-1.9,5,4],["city",-9.3,-2.98,8.4,5.33],["peach",-4.83,-2,7,4.76],["inn",1.53,-3.15,7.5,4.9],["bamboo",3.68,-2.32,3.48,2.95],["peach",13.7,-2.57,6,4.35],["street",17.2,-3,9.42,5.28],["wineshop",24.42,-2.92,7.83,5.48],["bamboo",28,-2.1,3.6,3.26],["gate",30.6,-3,5.24,3.14],["house",35.35,-2.96,7.35,4.82],["peach",40,-1.66,7.88,5.44],["bamboo",44,-2.83,5.67,4.5],["bamboo",47.7,-1.46,4,3.9,-1],["pine",50,-3.1,6.22,4.82],["hall",53.7,-3.18,6.75,4.4],["maple",57.44,-2.16,6.42,4.4],["pine",64.51,-2.39,5.63,3.9],["gate",68.55,-3.2,6.44,3.78],["maple",71.89,-1.67,5.37,4.1,-1],["hall",76.28,-3.19,8,5.24],["pine",80.6,-2.42,5.8,4],["bamboo",84.1,-1.96,6.39,5.6],["city",89.46,-2.58,8.32,5.41]];for(const[O,q,dt,ht,zt,St=1]of K)if(O==="peach"||O==="maple")for(const[ft,Kt]of[["peach","spring"],["maple","autumn"],[q===40?"bare":"plum","winter"]])L(ft,q,dt,ht,zt,St,"tree",Kt);else O==="house"?(L(O,q,dt,ht,zt,St,"tree","young"),L("gate",q,dt,ht,zt,1,"tree","old")):L(O,q,dt,ht,zt,St);for(const O of[-10,-5.18,2.68,13.15,19.31,27.82,31.3,37.79,42.6,48.32,56.06,63.6,72.24,77,82]){const q=O%2>1?"bamboo":"pine";L(q,O,1.68,1.87,1.08,O%2>1?1:-1,"wing")}for(const[O,q,dt]of[[-4,-7,4.6],[8.6,-4.8,4.5],[30,-6.6,4],[45,-6.37,4.25],[60,-4.14,6.48],[71,-7,5.5],[84,-7.2,4.2]])L("boat",O,q,dt,dt*.444,1,"boat");for(const[O,q,dt]of[[-6,-1.45,1],[3.21,-1.01,1.15],[12.94,-1.3,1.1],[21.08,-1.42,1.04],[27.6,-1.6,1.1],[32.07,-1.52,.94],[38.2,-1.6,1],[52,-1.4,1],[58.3,-1.41,1.08],[63.4,-1.3,.97],[69.9,-1.86,1],[78.1,-1.16,1.08]])b("lantern",O,q,dt);b("tea",-.37,-1.62,1.2,-.26),b("bench",-3.88,-1.2,.96,-.09),b("stall",16.28,-1.36,1,.22),b("bench",19.42,-1.14,.85),b("wine",21.93,-1.43,1.07,-.18),b("tea",25.79,-1.31,.94,.11),b("sign",29.74,-1.14,1),b("bench",34.05,-1.51,.99,-.25,"young"),b("wine",40.52,-.73,.85,-.14,"old"),b("bench",45.81,-1.32),b("rack",54.74,-1.52,.99,-.21),b("bench",59.16,-1.32,1.06),b("sign",62.46,-1.34),b("wine",67.24,-1.72,.8),b("rack",72.92,-1.17,1.14,.24),b("rack",77.04,-1.54,1,-.34),b("tea",82.58,-1.4,1.16),W("girls",-5.09,-.69,1.65,1,1.26,.33,"young"),W("geese",2.6,.97,.61,1,.83,.48,"young"),W("porter",8.4,-.63,1.65,-1,4,.24,"young"),W("vendor",15.36,-1.16,1.73),W("girls",19.65,-.6,1.7,1,1.45,.31),W("cat",23.11,.95,.63,-1),W("porter",29,-.86,1.61,1,1.79,.38),W("geese",42.6,.82,.58,-1,1.24,.48,"young"),W("teen",50.84,-1.05,1.54,-1,.51,.39,"young"),W("porter",64.09,-.73,1.7,1,0,.3,"young"),W("horse",69.48,-1.01,2.06),W("teen",77.23,-.46,1.79,-1),W("horse",80.28,-1.01,2.16);for(const[O,q,dt,ht,zt,St=1]of[["peaks",.3,-10.4,15.8,7.6],["peaks",10.7,-13.7,15.33,7.53,-1],["pine",-9.23,-3.45,5.4,4.03],["plum",-4.63,-1.4,7.4,5.03],["hall",2.45,-3.62,7.7,5],["pine",5.56,-3.71,6.3,4.77,-1],["bare",12.24,-2.77,5.82,4.12,-1],["plum",-7.9,1.74,3.27,2.05,-1],["pine",3.11,1.38,2.5,1.5]])L(O,q,dt,ht,zt,St,dt<-8?"far":"tree","cover");b("lantern",-2.79,-.89,1.21,.18,"cover"),b("lantern",3.36,-1.51,1.06,-.06,"cover");for(const[O,q]of[["kid",1.39],["teen",1.96],["hero",2.22],["master",2.25],["pupil",1.35]]){const dt=O==="pupil"?"kid":O;E[O]=L(dt,0,0,q*c[dt].image.width/c[dt].image.height,q,1,"actor"),E[O].pose=Ef(E[O],c,O==="pupil")}function it(){S=E[w||C===0?"kid":C<3||Vt?"teen":"hero"],R=w||C<4||Vt?E.master:C===6||C===5&&y===2?E.pupil:null}function Z(){return w?.16:R===E.pupil?D+1.67+ue*9:C===0&&y===0?.96:C===0&&y===1&&J==="dialog"?D+.57:C===1?D-(J==="dialog"&&y===2?1.64:2.87):C===2&&y===2?57.4:D+1.73}function Pt(){pg(t,c,Zt?C===4?4:5:bt?3:1,w)}function st(O,q=!1,dt=-3,ht=0,zt=!0){C=O,w=q,y=ht,D=U=dt,Zt=q||O>3,bt=O===2||O===3,Vt=F=N=!1,At=Ft=Ot=ue=0,I=1,it(),V="";for(const St of Object.values(E))St.track=null;R&&(R.xx=Z()),h.color.set(Zt?14477567:bt?16767407:16773081),u.color.set(O===4?9545937:Zt?14740720:16776437),h.intensity=O===4?.95:2.1,_.material.color.set(Zt?16774896:16777215),_.visible=C!==4,x.visible=!_.visible,_.material.opacity=w?.95:Zt?.47:.93,r.fog.color.set(O===4?7902120:Zt?14871787:16511449),zt&&(Jt=!0),Pt()}function Et(){const O=innerWidth,q=innerHeight;tt=Ss(devicePixelRatio,1.75,2304/O),o.setPixelRatio(tt),o.setSize(O,q,!1),e.width=O*tt,e.height=q*tt,a.aspect=O/q,Pt()}function wt(O){const q=a.aspect,dt=q<.93,ht=J==="dialog"||J==="blade",zt=w?Xn(10.52,9/q):ht?Xn(6.37,6.48/q):Xn(7.87,7.14/q),St=Jt?1:1-or(-O*4.4);vt=We(vt,zt,St);let ft=D;if(w)ft=dt?-.06:-.34;else if(ht&&R&&!N&&en(R.xx-D)<5.57)ft=We(D,R.xx,.45);else if(!ht){const fe=F?(dt?.36:.62)*I:0,Pe=R&&en(R.xx-D)<5.2?(R.xx-D)*(dt?.4:.29):0;ft+=fe+Pe}if(!Jt&&!ht&&!w&&F){const fe=P*.76,Pe=We(et+fe,ft,1-or(-O*4.6))-et;et+=zn(Pe,-en(P)*1.04,en(P)*1.04)}else et=We(et,ft,St);const Kt=Je(D)+(w?dt?3.02:2.27:ht?dt?.76:.58:dt?2.34:2.06);j=We(j,Kt,St),ct=We(ct,Ei(D),St),Y=We(Y,gt,1-or(-O*2.2)),_t=We(_t,X,1-or(-O*2.2));const ae=24;Ct=We(Ct,w?.243:ht?.205:.255,St),a.position.set(et+Y*.95,j+ae*Cn(Ct)+_t*.24,ct+ae*Lf(Ct)),a.fov=2*Math.atan(vt/(2*ae))*180/ar,a.lookAt(et,j,ct),a.updateProjectionMatrix(),a.updateMatrixWorld(),h.target.position.set(et,0,0),h.position.set(et-7,13,6.9),_.position.set(et+(w?.195:.144)*Ss(26,vt*q)*1.8-Cn(et*.076)*1.8,j+vt*(w&&!dt?.132:dt?.114:.09),-20),_.scale.setScalar(dt?.84:w?1.12:1),x.position.set(et+.41*vt*q,j+vt*(dt?.22:.193),-19)}const rt=new k;function pt(O,q,dt){return rt.set(O,q,dt).project(a),{x:(rt.x*.5+.5)*innerWidth,y:(-rt.y*.5+.5)*innerHeight}}function Ht(O){if(!R)return;const q=Z()-R.xx;if(Jt||w||en(q)<.007)R.xx=Z();else{const dt=Ss(6.15,Xn(.18,en(q)*8.9));R.xx+=Math.sign(q)*Ss(en(q),dt*O)}}function It(O,q,dt,ht,zt){let St=O.track;const ft=!St||Jt||!zt;ft&&(St=O.track={x:q,face:dt,pace:0,speed:0,still:0,swivel:0,air:0});const Kt=q-St.x,ae=en(Kt),fe=ae/Xn(ht,.001),Pe=fe>(O.actor?.058:.018),jt=O===S;St.still=Pe?0:St.still+ht;const De=Pe?Math.sign(Kt):St.still>.105||ft?dt:St.face;De&&De!==St.face?(St.swivel=Pe?.119:.154,St.face=De):St.swivel=Xn(0,St.swivel-ht),St.x=q,St.speed=fe,St.pace+=ae;const Ye=jt?4*At*(1-At):0;St.air=Ye*1.85;const gn=St.swivel/.154,Nn=V,ei=J==="dialog"&&O.actor&&(jt?["闻砚","小砚","少年闻砚"].includes(Nn):["沈照溪","小满"].includes(Nn)),Zs=jt&&O.name==="kid"&&(w||C===0&&y===1&&J==="dialog"&&R&&en(q-R.xx)<1.2),Ii=w||O.actor&&J==="dialog"?O.name==="kid"?-.56:O.name==="master"&&S.name==="kid"||jt&&R===E.pupil?1:.35:0;return O.pose({time:B,dt:ht,travel:ae,speed:fe,distance:St.pace,facing:De,snap:ft,jump:Ye,turn:gn,hold:Zs,look:Ii,speaking:ei,hit:jt?Ft:0,bow:jt?Ot:0,ground:A=>Je(q+A*St.face)-Je(q),foot:jt&&!w&&J!=="title"&&!ft?(A=>s?.(en(q-8)<4.48?"wood":Zt?"snow":"stone",fe,A)):null}),St}function mt(O,q){const{group:dt,hinge:ht,actor:zt,walker:St,far:ft,water:Kt,object:ae,type:fe}=O,Pe=O===S;let jt=O.xx,De=O.side;if(zt)if(Pe)jt=D,De=I,J==="dialog"&&R&&!N&&en(R.xx-D)<3.45&&(De=R.xx>D?1:-1);else if(O===R)De=N?1:jt>D?-1:1;else{ht.visible=O.base.visible=!1,O.track=null;return}if(St){if(De*=O.native,O.span){const H=B*O.speed+O.phase;jt+=O.span*Cn(H),De=Lf(H)<0?-1:1}if(O.name==="cat"){const H=Rt==="home"?36.41:Rt==="follow"?D-I*1.16:23.11,at=H-Nt;Nt=Jt||en(at)<.01?H:Nt+zn(at*(1-or(-q*8.4)),-q*6,q*6),jt=Nt,De=jt<D?1:-1}}Kt&&(jt+=Cn(B*.31+O.phase)*.74);const Ye=en(jt-et),gn=fe==="wing",Nn=zn(vt*a.aspect*.5,4.15,15);if(!(w?zt||O.when==="cover":{spring:!Zt&&!bt,autumn:bt,winter:Zt,old:Zt,young:!Zt,all:!0}[O.when])||Ye>Nn*(ft?2.1:1.41)+O.w+2){ht.visible=!1,O.base&&(O.base.visible=!1),O.amount=0;return}const Zs=Nn*(gn?.91:1.02)+O.w*.14+(O.amount>.48?.5:0),Ks=zt||ft||Kt||St||w||en(jt-D)<Zs?1:0,Ii=O.amount;O.amount=Jt?Ks:zn(Ii+(Ks?1:-1)*q*(ae?2.5:gn?1.87:1.63)),Ii<.1&&O.amount>=.1&&!Jt&&F&&!ae&&O.w>2&&i?.();const A=Sn(O.amount);if(ht.visible=A>.002,O.base&&(O.base.visible=ht.visible),!ht.visible)return;const G=Je(jt),$=ft||Kt?O.z:Ei(jt)+O.z-(zt&&!Pe?.16:0);let Q=Kt?-.46+Cn(B*1.47+O.phase)*.055:ft?-.69:G;if(zt||St){const H=It(O,jt,De,q,Ii>0),at=H.swivel/.154;ht.position.set(jt,Q+H.air+.014,$),ht.rotation.set(-.022,zn((et-jt)*.027,-.19,.19)+H.face*.96*at,0),dt.scale.x=H.face*(O.native||1);const Mt=w&&zt?1.38:1;ht.scale.setScalar(Mt)}else{ht.position.set(jt,Q,$);const H=(1-A)*1.52-.064*Cn(A*ar)*A**3;ht.rotation.set((gn?H:-H)-(ae?0:.019),Kt?.07*Cn(B+jt):0,Kt?.012*Cn(B):0),ae||(dt.scale.x=De),ht.scale.set(ft||Kt?1:.69+.31*A,.4+.6*A,1),O.name==="peach"&&O.xx===40&&C===0&&y===2&&ht.scale.multiplyScalar(.68)}O.base&&(O.base.position.set(jt,G+.026,$+.023),O.base.material.opacity=(zt?.64:ae?.5:.34)*A*(1-.65*(O.track?.air||0)/1.85),(zt||St)&&(O.base.rotation.y=-Math.atan((Je(jt+.08)-Je(jt-.08))/.16)))}const Xt=is(67),z=Array.from({length:215},(O,q)=>({x:Xt(),y:Xt(),v:Xt(),a:Xt()*6.28,i:q})),lt=e.getContext("2d"),ut=(O,q,dt,ht,zt,St)=>{const ft=pt(q,dt,ht);if(ft.x<-100||ft.x>innerWidth+100)return;const Kt=innerHeight*zt/vt,ae=O.createRadialGradient(ft.x,ft.y,0,ft.x,ft.y,Kt);ae.addColorStop(0,"#ffefa5"),ae.addColorStop(.24,"#ffa43c99"),ae.addColorStop(1,"#ff6c0700"),O.globalAlpha=St,O.fillStyle=ae,O.fillRect(ft.x-Kt,ft.y-Kt,2*Kt,2*Kt)};function Tt(O,q,dt){if(C===4){const ht=O.createLinearGradient(0,0,0,dt);ht.addColorStop(0,"#09223986"),ht.addColorStop(.55,"#09264233"),ht.addColorStop(1,"#0c1c36a6"),O.fillStyle=ht,O.fillRect(0,0,q,dt)}if(Zt){O.save(),O.globalCompositeOperation="screen";for(const ht of v){if(!ht.hinge.visible||ht.amount<.98)continue;const zt=ht.hinge.position;if(ht.name==="lantern"){const St=ht.group.scale.x;ut(O,zt.x+.245*St,zt.y+1.55*St,zt.z+.11,1.51*St,(C===4?.8:.38)+.08*Cn(B*3+ht.phase))}else if(ht.name==="wineshop"&&C===4)for(const[St,ft]of[[-2.91,1.7],[-2.29,3.55],[-1,3.62],[.95,3.85],[2.56,3.87],[2.99,2.25],[-.11,1.25]])ut(O,zt.x+St,zt.y+ft,zt.z-.13,.98,.48)}O.restore()}}function ot(O){const q=lt,dt=innerWidth,ht=innerHeight,zt=!w&&C<2,St=bt;q.setTransform(tt,0,0,tt,0,0),q.clearRect(0,0,dt,ht),Tt(q,dt,ht);for(const ft of z){const Kt=ft.i%(zt||St?4:10)===0;if(!Kt&&(St||zt)||Kt&&Zt&&!w)continue;ft.y=(ft.y+O*(.035+ft.v*.093))%1,ft.x=(ft.x+1+O*(Kt?-.037:.013))%1;const ae=ft.x*dt+Cn(B*.98+ft.a)*ft.v*55,fe=ft.y*ht,Pe=(.34+ft.v)*zn(dt/1280,.72,1.25);if(q.globalAlpha=Ss(1,ft.y*24,(1-ft.y)*12),Kt)q.save(),q.translate(ae,fe),q.rotate(B+ft.a),q.fillStyle=St?"#ca4b1c":zt?"#e87486":ft.i%3?"#b02216":"#dc5034",q.globalAlpha*=.73+.2*Cn(ft.a+B),q.scale(Pe*(.84+Cn(B+ft.x*25)*.36),Pe),q.beginPath(),q.moveTo(-7,0),q.bezierCurveTo(-2,-5,6,-5,7,-2),q.quadraticCurveTo(10,4,-7,0),q.fill(),q.restore();else{q.fillStyle="#fffefa";const jt=Pe*(.84+1.52*ft.v)*(w?1.37:1);q.beginPath(),q.arc(ae,fe,jt,0,ar*2),q.fill(),w&&ft.i%3===0&&(q.globalAlpha*=.17,q.beginPath(),q.arc(ae,fe,jt*2.18,0,ar*2),q.fill())}}q.globalAlpha=1}addEventListener("pointermove",O=>{O.pointerType!=="touch"&&(gt=O.clientX/innerWidth*2-1,X=O.clientY/innerHeight*2-1)}),addEventListener("resize",Et),Et();function nt(O,q){J=q,B+=O,P=D-U,U=D,N&&(ue=Ss(1,ue+O*.45)),Ht(O),Ft=Xn(0,Ft-O*3.1),At=Xn(0,At-O*1.13),Ot=Xn(0,Ot-O*1.38),wt(O),l(et,B,Zt),f.update(B);for(const dt of v)mt(dt,O);o.render(r,a),ot(O),Jt=!1}function Dt(O,q){const dt=q==="沈照溪"?"master":q==="少年闻砚"?"teen":q==="闻砚"?"hero":["小砚","小满"].includes(q)?"kid":q==="同门"?"bamboo":"tavern",[ht,zt,St]={master:[10,0,321],kid:[15,0,316],hero:[91,0,322],teen:[42,0,338],tavern:[97,0,480],bamboo:[150,0,440]}[dt],ft=O.getContext("2d");ft.clearRect(0,0,320,320),ft.save(),ft.fillStyle=dt==="master"?"#edc4a7":"#b5cccb",ft.beginPath(),ft.arc(160,160,153,0,Math.PI*2),ft.fill(),ft.clip(),ft.fillStyle="#fff7dd5e";for(let Kt=0;Kt<8;Kt++)ft.fillRect(0,60+Kt*30,320,Kt%3+1);dt==="master"&&(ft.translate(320,0),ft.scale(-1,1)),ft.drawImage(c[dt].image,ht,zt,St,St,0,0,320,320),ft.restore(),ft.lineWidth=3,ft.strokeStyle="#a68653",ft.beginPath(),ft.arc(160,160,157,0,Math.PI*2),ft.stroke()}function Qt(O){if(!O)return null;const q=O.track;return{x:O===S?D:O.xx,face:q?.face??1,pace:q?.pace??0,air:q?.air??0}}return{setStage:st,frame:nt,portrait:Dt,art:c,inspect(){return{player:Qt(S),friend:Qt(R)}},speak(O){V=O},cat(O){Rt=O},setBeat(O){y=O,it(),R&&en(R.xx-D)>5.1&&(R.xx=Z())},move(O,q){D=O,F=!!q,q&&(I=q)},flash(O){Vt=O,it(),R.xx=Z()},face(O){I=O},leap(){At=1},hit(){Ft=1},bow(){Ot=1},defeat(){N=!0},at(O,q=0,dt=0){return pt(O,q+Je(O),Ei(O)+dt)},screenToX(O){let q=et;for(let dt=0;dt<3;dt++){const ht=this.at(q),zt=this.at(q+.2);q+=.2*(O-ht.x)/Xn(.2,zt.x-ht.x)}return q}}}const da=["壹","貳","叁","肆","伍","陆"],Xi=[{name:"牵衣角",place:"扬州",date:"九岁 · 三月",token:["青瓷盏","茶烫得厉害。她接过去时，把手指垫在我手底下。","tea"],beats:[{x:-3.58,label:"奉茶拜师",prop:"tea",bow:!0,lines:[["闻砚","我拜师那天，扬州城里正放纸鸢。人家问我师承何处，我还叫不全她的名字。"],["沈照溪","慢着，茶要洒了。来，连我的手一起捧着。"],["小砚","喝了这碗茶，你就得管我了？"],["沈照溪","那得说好。出来几个人，回去还得是几个。少一个，我可要回来找的。"]]},{x:-.62,label:"穿过长街",prop:"candy",lines:[["闻砚","过了桥，卖糖的挑子叫人潮冲到了街对面。她刚迈出一步，衣襟便绷紧了。"],["沈照溪","咦，哪来的小钩子，把我的衣裳钩住了？"]],choice:["攥得再紧些","赶紧松开手"],replies:[[["小砚","你一走远，我就找不到你了。"],["沈照溪","那就攥牢了。等会儿买了糖，拿另一只手接。"]],[["小砚","是你走得太快，衣裳自己挂上来的。"],["闻砚","她没拆穿我。走了十几步，那截袖子又轻轻落进我手里。"]]]},{x:4.25,label:"栽下一树桃花",prop:"peach",lines:[["闻砚","回山时我吃光了她带的桃脯，央她在院里种棵桃树。她找来一株歪脖子树苗。"],["小砚","等它比屋顶还高，我就是大侠了。"],["沈照溪","成。那年春天，我在这儿摆酒，请闻大侠来。"],["小砚","我就住隔壁，你请我做什么？"]]}]},{name:"嫌春早",place:"落雁坡",date:"十五岁 · 春末",token:["一串山楂","糖衣碎成小片，粘在袖中。洗了两遍也没洗掉。","candy"],beats:[{x:-3.83,label:"越过竹梢",jump:!0,face:-1,lines:[["闻砚","十五岁，我一口气掠过三重竹梢。落地时，几个同门拍着手笑。"],["同门","闻少侠好轻功！后头还带着个接你摔跤的。"],["少年闻砚","你回去行不行？我又不是九岁。"],["闻砚","她停了。往后我走十步，才听见她走一步。"]]},{x:-.36,label:"回身看她",face:-1,lines:[["少年闻砚","怎么一路都不吭声？"],["沈照溪","我在数。"],["少年闻砚","数什么？"],["沈照溪","隔多少步，才不算跟着你。"],["闻砚","我张了张嘴。那几个同门还看着，便把脸转了回去。"]]},{x:4.13,label:"接过纸包",prop:"candy",face:-1,lines:[["沈照溪","出师那天穿的，袖口给你绣了云。你往日说，扬名的剑客都穿这个。"],["少年闻砚","那是几年前说的了。谁还穿这么笨的衣裳。"],["闻砚","她把新衣叠回去，从底下取出一串糖葫芦。糖化了，粘着半张纸。"]],choice:["当众推还给她","塞进袖子里"],replies:[[["少年闻砚","往后别买了。叫人看见，又得笑我。"],["闻砚","她一个人把山楂吃完了。我后来才想起，她一向怕酸。"]],[["少年闻砚","最后一次。以后别带这个了。"],["闻砚","下山才发觉，那件我嫌丑的新衣上留了一块红糖印。"]]]}]},{name:"独行客",place:"折柳渡",date:"十七岁 · 霜降",token:["旧冬衣","左右衣袖都放长了两寸。原来她知道我还会长大。","coat"],beats:[{x:-3.92,label:"走到水边",lines:[["闻砚","出师前一日，我在渡口找着她。岸边的茶摊撤了，船也收了。"],["少年闻砚","你年年往这儿跑，是在等什么人？"],["沈照溪","没等。末班船都过去了。"],["少年闻砚","守着这么个地方，不嫌闷么？你就没想过往别处去？"],["沈照溪","我……"],["闻砚","对岸有人唤我，说新铸的剑到了。我没等她说完。"]]},{x:-.51,label:"缠上新剑穗",prop:"tassel",lines:[["闻砚","出师那早，我站在门槛上，指着山下的路，数给她听我要去哪几座城。"],["少年闻砚","有朝一日，别人一听闻砚这两个字，就知道是天下第一快剑。"],["闻砚","她低着头，把一绺绺红丝理顺。我伸出两根手指替她压住线头。"]],activity:"knot",after:[["沈照溪","到那天，你可别嫌我……"],["少年闻砚","什么？"],["沈照溪","剑穗长了些。可别嫌绊手。"]]},{x:4.6,label:"独自渡江",prop:"coat",face:-1,lines:[["闻砚","船开了。我翻开包袱，里面还是那件难看的冬衣。"],["闻砚","渡口越退越远，她站在原处，手里拎着一双我忘了带的鞋。"],["闻砚","我想朝她喊一声，又觉得满船人听着，有点儿难为情。"],["闻砚","反正明年还要回来的。"]]}]},{name:"胜一招",place:"试剑坪",date:"二十三岁 · 深秋",token:["褪色的剑穗","线快断了。有人想换，我说这把剑轻重正合适。","tassel"],beats:[{x:-3.52,label:"下马赴约",lines:[["闻砚","这一趟走了六年。等我骑着新马回来，桃树的枝丫早翻过了院墙。"],["沈照溪","这衣裳倒是好看。站远了，我还真没敢认。"],["闻砚","师父，再跟我比一场。朋友们都等着看呢。"]]},{x:-.92,label:"与她试剑",lines:[["沈照溪","还记得我教过的三剑么？挑、横、压。"],["闻砚","留三分力，剑尖才停得住。"],["闻砚","我笑了。那句儿时的口诀，竟比我的名字还顺口。"]],activity:"learn",after:[["闻砚","剑尖停在她的袖口。围观的人喝起彩来。"],["闻砚","又是我赢。往后总不用你跟着了吧？"],["沈照溪","是啊。你走得这样快，我也追不上了。"]]},{x:4.44,label:"牵马辞行",lines:[["闻砚","从前同你喝酒的那些人，怎么一个都不见了？"],["沈照溪","……你这匹小马认生么？看它后腿沾了泥，夜里要记得刷干净。"],["闻砚","这些我知道。"],["沈照溪","后院还晒着一捆嫩草。等我拿来，包在鞍后，路上也好——"]],choice:["我什么都有。","朋友们还等着。"],replies:[[["闻砚","不用。师父，我如今什么都有。"],["闻砚","她松了缰绳。那时我以为她终于放心了。"]],[["闻砚","不用了，他们等我开席呢。"],["闻砚","她把手拢进袖里，往路边让了一步。那条路，两匹马并着走都宽。"]]]}]},{name:"席间雪",place:"扬州酒肆",date:"又五年 · 初雪",token:["未尽的酒","一碗敬了满堂新交，一碗泼在一张空凳上。","wine"],beats:[{x:-3.94,label:"入席避雪",prop:"wine",lines:[["闻砚","后来，连我没去过的地方，都有人说见过我的剑。"],["闻砚","扬州那间酒肆，掌柜换了两回，靠窗的方桌还在。我坐下，习惯性地把对面的凳子往外挪了挪。"],["店小二","闻大侠，几位？"],["闻砚","……一位。"]]},{x:-.53,label:"提壶斟酒",lines:[["闻砚","我最怕席间有人聊起旧日江湖。怕一个素不相识的人，用比我还熟络的口气，叫出她的名字。"]],activity:"tavern",after:[["店小二","客官，酒满了。"],["邻桌客","闻大侠也认得她？"],["闻砚","沈照溪？哪一派的？"],["闻砚","我笑着问的。那人当真从头给我讲了一遍，我师父是个什么样的人。"],["邻桌客","她收过一个徒弟，宝贝得很。逢人就说，那孩子的剑，快得能把雪接住。"]]},{x:4.25,label:"推窗接雪",lines:[["闻砚",n=>n[3]===1?"那年我急着赶的那桌酒，如今连同席的人都记不得了。":"我当年怎么说的来着？师父，我如今什么都有。"],["闻砚",n=>n[1]===0?"楼下有人卖糖葫芦。我买了一串。第一颗便酸得我睁不开眼。":"我从箱底找出那件冬衣。糖印旁边，多了一朵绣上去的小红梅。"],["闻砚","雪化在眉毛上。我抬起手，才想起来，往日总有人拿袖子替我擦。"],["闻砚","那夜我雇了匹马，沿来时的路，一直往回走。"]]}]},{name:"无人归",place:"旧山门",date:"经年 · 大雪",token:["一枝旧桃","她说花开了便请我喝酒。酒还埋在树下。","peach"],beats:[{x:-3.65,label:"叩响旧门",lines:[["闻砚","门轴锈住了。我推第一下，伸手去扶门后那把总会倒的扫帚。"],["闻砚","手落了空。"],["闻砚","隔壁说她早搬走了。问去了哪里，有人说关外，有人说江南。"],["闻砚","我这才发觉，我知道江湖上那么多人的来历，却连师父的故乡在哪儿都不知道。"]]},{x:-.12,label:"拂去坛上雪",prop:"wine",lines:[["闻砚","歪脖子桃树底下埋着两坛酒。封泥上，一坛一个「师」字，一坛一个「徒」字。"],["闻砚","我把酒又埋了回去。在那院子里，一住就是好几年。"],["闻砚","也收了一个小徒弟。教他习剑，替他补衣裳。下山买糖，一买就是两串。"]]},{x:3.83,label:"送徒弟下山",lines:[["小满","师父，这段路我自己能走。让他们瞧见，又该笑我了。"],["闻砚","我应了声好。等他走远，才发现自己也跟了出来。"],["闻砚","我站住，默默数了十步。"],["闻砚","十五岁那年，她在我身后，原来是这么数的。"]]}]}],Ou=[["小满","师父，你每天站在渡口，到底在等谁呀？"],["闻砚","没等。末班船都过去了。"],["小满","那你干吗不去别处看看？"],["闻砚","我……"],["少年闻砚","守着这么个地方，不嫌闷么？你就没想过往别处去？","past"],["沈照溪","我怕走开一会儿，回头找你的时候，你也走了。"],["沈照溪","阿砚，快看。落雪了。"],["小满","师父，快看。落雪了。","now"],["闻砚",n=>n[0]===1?"我把袖子往他手边送了送。袖子在风里空荡荡地摆了两下。":"我低头等了一会儿。那只小手没有来牵我的袖子。"],["闻砚","他向山下跑去。我没有跟上去。","alone"],["闻砚","师父。"],["闻砚","这回，渡口只有我一个人了。"]],Qg=""+new URL("track-DOnXDX7T.mp3",import.meta.url).href,Ae=(n,t)=>n+Math.random()*(t-n),Pf=["market","grove","river","yard","inn","home","home"],Ro=.189;class Yg{constructor(){this.enabled=!0,this.active=!1,this.held=!1,this.pending=null,this.failure=null,this.request=0,this.ctx=null,this.zone=null,this.chapter=0,this.scene=null,this.nextStep=this.nextFold=0,this.track=new Audio,this.track.preload="metadata",this.track.loop=!0,this.track.volume=Ro,this.track.addEventListener("loadedmetadata",()=>{this.pending!==null&&this.seek(this.pending)}),this.track.src=Qg,document.addEventListener("visibilitychange",()=>{this.sync(),this.syncEffects()})}get error(){return this.active?this.track.error||this.failure:null}begin(t,e=0){this.active=!0,this.held=!1,this.failure=null,this.track.muted=!this.enabled,this.seek(e),this.sync(),this.enabled&&this.unlock()}stop(){this.active=this.held=!1,this.failure=null,this.zone=null,this.sync(),this.syncScene(),this.seek(0)}hold(t){this.held=!!t,this.sync(),this.syncScene()}seek(t){const e=Math.max(0,Number.isFinite(t)?t:0);if(!this.track.readyState){this.pending=e;return}this.pending=null,this.track.currentTime=Number.isFinite(this.track.duration)?Math.min(e,this.track.duration):e}sync(){const t=this.track;if(!this.active||this.held||document.hidden){++this.request,t.pause();return}if(!t.paused)return;const e=++this.request;this.failure=null;const i=s=>{e===this.request&&s.name!=="AbortError"&&(this.failure=s)};try{t.play()?.catch(i)}catch(s){i(s)}}setEnabled(t){this.enabled=!!t,this.track.muted=!this.enabled,this.enabled?this.unlock():this.syncEffects()}setChapter(t){t!==this.chapter&&(this.chapter=t,this.syncScene())}place(t,e=this.chapter){this.zone===t&&this.chapter===e||(this.zone=t,this.chapter=e,this.syncScene())}unlock(){if(this.active&&this.failure&&this.sync(),!!this.enabled){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.ctx=new t}catch{return}const e=this.ctx;this.fx=e.createGain(),this.fx.connect(e.destination),this.paper=e.createBuffer(1,e.sampleRate*2,e.sampleRate);const i=this.paper.getChannelData(0);for(let s=0;s<i.length;++s)i[s]=Ae(-1,1);if(this.track.volume!==Ro)try{const s=e.createMediaElementSource(this.track),r=e.createGain();r.gain.value=Ro/(this.track.volume||1),s.connect(r).connect(e.destination)}catch{}}this.syncEffects()}}syncEffects(){const t=this.ctx;t&&(this.fx.gain.value=this.enabled&&!document.hidden?.28:0,this.syncScene(),document.hidden?t.suspend().catch(()=>{}):this.enabled&&t.state!=="running"&&t.resume().catch(()=>{}))}syncScene(){const t=this.ctx;if(!t)return;const e=this.zone??Pf[this.chapter],i=this.enabled&&this.active&&!this.held&&!document.hidden&&Pf.includes(e),s=this.scene;if(s){if(i&&s.zone===e&&s.chapter===this.chapter)return;clearTimeout(s.timer),i?s.bus.gain.setTargetAtTime(0,t.currentTime,.18):s.bus.disconnect(),this.scene=null}if(!i)return;const r=t.createGain();r.gain.value=0,r.gain.setTargetAtTime(this.chapter>=5?.78:1,t.currentTime,.34),r.connect(this.fx);const a=this.scene={zone:e,chapter:this.chapter,bus:r},o=()=>{if(this.scene!==a)return;const c=this.landscape(a,t.currentTime+.035);a.timer=setTimeout(o,c*1e3)};a.timer=setTimeout(o,260)}position(t,e){if(!this.ctx.createStereoPanner)return t;const i=this.ctx.createStereoPanner();return i.pan.value=e,i.connect(t),i}envelope(t,e,i,s,r){const a=this.ctx.createGain();return a.gain.setValueAtTime(0,t),a.gain.linearRampToValueAtTime(i,t+s),a.gain.exponentialRampToValueAtTime(1e-5,t+e),a.connect(r),a}tone(t,e,i,s,r,a=this.fx,o=.007){if(!this.ctx||!this.enabled||document.hidden)return;const c=this.ctx.createOscillator();c.frequency.setValueAtTime(e,t),c.frequency.exponentialRampToValueAtTime(i,t+s*.68),c.connect(this.envelope(t,s,r,o,a)),c.start(t),c.stop(t+s)}rustle(t,e,i,s,r,a=1,o=.012,c=this.fx){if(!this.ctx||!this.enabled||document.hidden)return;const l=this.ctx.createBufferSource(),f=this.ctx.createBiquadFilter();l.buffer=this.paper,f.type="bandpass",f.Q.value=a,f.frequency.setValueAtTime(s,t),f.frequency.exponentialRampToValueAtTime(r,t+e*.68),l.connect(f).connect(this.envelope(t,e,i,o,c)),l.start(t,Ae(0,.35)),l.stop(t+e)}knock(t,e,i,s){this.tone(e,i,i*.91,.17,s,t,.003),this.tone(e,i*1.58,i*1.54,.093,s*.49,t,.002),this.rustle(e,.082,s*1.23,1560,570,1.1,.003,t)}ring(t,e,i,s,r){this.tone(e,i,i,r,s,t),this.tone(e,i+2.1,i+2.1,r*.73,s*.36,t),this.tone(e,i*2.68,i*2.678,r*.33,s*.18,t)}landscape({zone:t,chapter:e,bus:i},s){const r=Math.random()<.5?-1:1,a=this.position(i,r*Ae(.24,.61)),o=Ae(.91,1.08);switch(t){case"market":{const c=Ae(.35,.52);this.rustle(s,1.11,.083,420,1260,1.6,.26,a);for(let l=0;l<5;l++){const f=this.position(i,r*(.63-.31*l)),u=(.107-Math.abs(l-2)*.028)*o,h=s+l*c+Ae(0,.028);this.knock(f,h,164*o,u),this.knock(f,h+c*.32,239*o,u*.67)}return Ae(5.8,9.3)}case"river":{this.rustle(s,1.54,.26,340*o,670,1.27,.39,a),this.rustle(s+.22,.95,.107,1230,430*o,1.4,.24,a);for(let c=0;c<6;c++){const l=Ae(310,780);this.tone(s+Ae(.22,1.16),l,l*1.36,Ae(.068,.15),Ae(.014,.038),a,.006)}return Ae(1.41,2.65)}case"grove":return this.rustle(s,1.5,.125,940,2110*o,1.46,.35,a),this.rustle(s+.48,1.05,.085,1750*o,570,1.5,.25,a),Math.random()<.6?(this.knock(a,s+.33,396*o,.059),this.knock(a,s+Ae(.45,.62),293*o,.045)):(this.tone(s+.72,1490*o,2160*o,.22,.021,a,.047),this.tone(s+.92,2020*o,1270*o,.29,.016,a,.033)),Ae(2.7,5.2);case"home":return this.rustle(s,.84,.068,680,295,1.1,.19,a),this.ring(a,s+.17,622.25,.051,2.65),e<5&&this.ring(a,s+Ae(.56,.89),830.6,.026,1.67),e<5?Ae(6,9):Ae(9.2,13.5);case"yard":return this.rustle(s,.51,.137,450,1900,1.2,.092,a),this.knock(a,s+.23,284*o,.071),this.ring(a,s+.24,932.3,.021,1.36),this.knock(a,s+Ae(.47,.72),178*o,.054),Ae(4.4,7.4);case"inn":return this.knock(a,s,139*o,.09),this.ring(a,s+.012,830.6,.032,.62),this.rustle(s+.22,.51,.095,770,410,.95,.069,a),this.knock(a,s+Ae(.58,1.03),362*o,.052),Ae(4.4,8.5)}}foot(t,e,i=!1){if(!this.ctx||!this.enabled||!this.active||this.held||document.hidden)return;const s=this.ctx.currentTime+.003,r=Math.min(1,Math.abs(e||0)/6);if(!i&&(!r||s<this.nextStep))return;this.nextStep=s+(i?.13:.055),i||(this.left=!this.left);const a=i?0:this.left?-1:1,o=this.position(this.fx,a*.11),c=(1+a*.035)*Ae(.974,1.026),l=(i?1.16+.12*r:.55+.45*r)*Ae(.94,1.04),f=s+(i?.03:.052-.028*r);t==="snow"?(this.tone(s,116*c,72,.16,.037*l,o,.014),this.rustle(s,.18,.126*l,780*c,370,.78,.021,o),this.rustle(f,.21,.094*l,2180*c,810,1.23,.025,o)):t==="wood"?(this.tone(s,166*c,139*c,.23,.058*l,o,.005),this.tone(s,337*c,316*c,.12,.026*l,o,.004),this.rustle(f,.123,.081*l,1190*c,480,1.04,.009,o)):(this.tone(s,177*c,81,.124,.064*l,o,.004),this.rustle(s,.074,.086*l,1820*c,760,.91,.004,o),this.rustle(f,.13,.049*l,1160*c,660,1.17,.013,o)),i&&(this.tone(f,129,66,.19,.044,o,.011),this.rustle(f,.28,.069,820,425,.87,.036,o))}play(t){if(!this.ctx||!this.enabled||document.hidden)return;const e=this.ctx.currentTime+.003;if(!((!this.active||this.held)&&t!=="page"&&t!=="ui"))switch(t){case"unfold":{if(e<this.nextFold)return;this.nextFold=e+.14;const i=this.position(this.fx,Ae(-.32,.32)),s=Ae(.84,1.12);this.rustle(e,.149,.207,470,2130*s,.94,.032,i),this.rustle(e+.057,.15,.148,2120*s,540,.95,.019,i),this.knock(i,e+Ae(.071,.088),218*s,.078);break}case"step":if(e<this.nextStep)return;this.foot(this.chapter>=4?"snow":"stone",3),this.nextStep=e+.22;break;case"jump":this.rustle(e,.39,.102,410,1790,.81,.066);break;case"page":this.rustle(e,.28,.16,620,3100,.7,.052),this.rustle(e+.11,.44,.18,2500,490,.7,.092),this.tone(e+.29,154,78,.12,.078);break;case"ui":case"miss":this.knock(this.fx,e,t==="miss"?181:372,.061);break;case"sword":this.rustle(e,.28,.17,640,3720,.85,.046),this.ring(this.fx,e+.074,932.3,.047,.57);break;case"bell":case"win":case"pick":this.ring(this.fx,e,t==="win"?830.6:622.25,.049,.73);break}}}const Zg=`
<g transform="translate(260 137) rotate(-64)" stroke="#483924" stroke-width="2.2">
  <g mask="url(#tieMist)">
    <path fill="url(#tieSteel)" d="M-23-175V-342H23V-175Z"/>
    <path stroke="#f2f2e2" d="M-7-333v154"/>
  </g>
  <rect x="-16" y="-181" width="32" height="160" rx="7" fill="url(#tieJade)"/>
  <g stroke-width="3" stroke-linejoin="round">
    ${Array.from({length:9},(n,t)=>`<g transform="translate(0 ${-157+t*13})">
      <path d="M-16-8 16 6" stroke="#142a26"/>
      <path d="M-17 6 17-8" stroke="#658071" stroke-width="5"/>
      <path d="M-17 4 17-10" stroke="#a4a88d" stroke-width="1"/>
    </g>`).join("")}
  </g>
  <g fill="url(#tieBronze)">
    <path d="M-20-174h40v20h-40zM-19-54h38v20h-38Z"/>
    <path d="M-13-165Q-40-188-58-168L-53-191Q-28-195-13-187L0-201L13-187Q28-195 53-191L58-168Q40-188 13-165L0-157Z"/>
    <path d="M-16-46H16L28-26L15-10H-15L-28-26Z"/>
    <circle cy="-6" r="11"/>
  </g>
  <g stroke-width="1.4">
    <path d="M-51-184q18-4 27 1t3 8q-4 1-5-3M51-184q-18-4-27 1t-3 8q4 1 5-3M-18-161H18M-17-49H17"/>
    <path d="M-19-31H19M-14-21H14M-11-185H11M-12-174H12"/>
  </g>
  <path d="M0-190 11-179 0-168-11-179ZM0-39l11 12-11 12-11-12Z" fill="url(#tieJade)"/>
  <circle cy="-6" r="5" fill="#fff2d9"/>
</g>`,Kg=`
<g transform="translate(260 137) rotate(-11)" stroke="#523721" stroke-width="2.5">
  <path d="M-1-124Q-14-103 0-93Q10-100-1-124Z" stroke="#a3351f" fill="none" stroke-width="5"/>
  <circle cy="-96" r="11" fill="url(#tieBronze)"/>
  <path d="M-61-27C-33-38-54-90 0-90S33-38 61-27Q0-1-61-27Z" fill="url(#tieBronze)"/>
  <path d="M-61-27Q0-43 61-27Q0-3-61-27Z" fill="#593b22"/>
  <ellipse cy="-26" rx="48" ry="4" fill="#271e12"/>
  <path d="M-43-55Q0-65 43-55M-45-48Q0-59 45-48M-34-73Q0-81 34-73"/>
  <path d="M-43-43Q0-53 43-43M-37-66Q0-74 37-66" stroke="#ffedb6" stroke-width="1.4"/>
  <path d="M-37-54Q-29-66-13-67M-42-38-33-48" stroke="#fff5d0" stroke-width="4" opacity=".69"/>
  <path d="M0-80 14-61 0-42-14-61Z" fill="url(#tieJade)"/>
  <path d="M0-70 6-61 0-52-6-61Z" fill="#efd38d"/>
  <path d="M0-28V-4" stroke="#c19b4d" stroke-width="7"/>
  <circle cy="-4" r="10" fill="url(#tieBronze)"/>
  <circle cy="-4" r="4.2" fill="#855423"/>
</g>`,Bu=["M260 253 C182 291 63 253 107 190","M107 190 C145 137 230 242 260 253 C338 291 457 253 413 190","M413 190 C375 137 290 242 260 253 C243 266 288 294 312 317 S328 373 368 386"],Co=[[260,253],[107,190],[413,190],[368,386]],Df=["向左绕个圈","从右边穿过","轻轻拉紧"],Jg=n=>Math.min(1,Math.max(0,n));function aa(n,t=""){return`<g ${t}>
    <path d="${n}" pathLength="100" stroke="#661e12" stroke-width="13"/>
    <path d="${n}" pathLength="100" stroke="#bd3822" stroke-width="10"/>
    <path d="${n}" pathLength="100" stroke="#fc7543" stroke-width="2.6" transform="translate(-1.65 -2)"/>
  </g>`}function jg(n){return`<svg class="tie-art" viewBox="0 0 520 440" aria-hidden="true" fill="none" stroke-linejoin="round" stroke-linecap="round">
    <defs>
      <linearGradient id="tieJade">
        <stop stop-color="#1a3531"/><stop offset=".37" stop-color="#4f7063"/><stop offset="1" stop-color="#172721"/>
      </linearGradient>
      <linearGradient id="tieBronze">
        <stop stop-color="#916235"/><stop offset=".27" stop-color="#f4d591"/><stop offset=".57" stop-color="#c7984b"/>
        <stop offset=".86" stop-color="#97632b"/><stop offset="1" stop-color="#d0a864"/>
      </linearGradient>
      <linearGradient id="tieSteel">
        <stop stop-color="#61706c"/><stop offset=".48" stop-color="#dde3d1"/><stop offset=".52" stop-color="#798882"/><stop offset="1" stop-color="#455a54"/>
      </linearGradient>
      <linearGradient id="tieCloud" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop stop-color="#000"/><stop offset=".17" stop-color="#000"/><stop offset=".8" stop-color="#fff"/>
      </linearGradient>
      <mask id="tieMist">
        <rect x="-30" y="-346" width="60" height="180" fill="url(#tieCloud)"/>
      </mask>
    </defs>
    <g stroke="#92642c" stroke-width="1" opacity=".58">
      <path d="M65 249A196 196 0 0 1 411 95M440 140A196 196 0 0 1 225 415M193 406A196 196 0 0 1 76 290"/>
      <path d="M141 71A192 192 0 0 1 356 55M445 174A192 192 0 0 1 329 400" stroke-width="1.9"/>
      <path d="M357 122H477Q486 122 486 113T478 105Q472 105 472 111M386 131H453M406 140H443M41 339H162Q171 339 171 331T163 323Q157 323 157 329M73 348H137M82 357H114"/>
    </g>
    <g class="tie-object">
      ${n?Kg:Zg}
      ${aa("M258 135 C282 161 249 207 260 253 C277 271 231 283 218 311 S210 370 168 383")}
      <g stroke="#ac3722" stroke-width="3">
        <path d="M168 382Q158 393 140 391M166 384 145 399M167 385 152 401M167 385 160 403"/>
        <path stroke="url(#tieBronze)" stroke-width="5" d="m160 379 11 13m-8-16 11 14"/>
      </g>
      <g class="tie-loops">
        ${Bu.map(t=>aa(t,'class="tie-strand" visibility="hidden"')).join("")}
        <g class="tie-centre">
          ${aa("M240 263 266 242Q274 238 278 252L254 269Q244 274 240 263Z")}
          ${aa("M249 240Q260 269 269 268L276 265 262 236Q250 230 249 240Z")}
        </g>
        <g class="tie-tip">
          <path class="tie-fringe" stroke="#ac3722" stroke-width="3" d="M3 1Q11 7 25 6M4 1 21 13M1 2 16 17M0 3 8 19"/>
          <circle r="8" fill="url(#tieBronze)" stroke="#663d22" stroke-width="1.5"/>
          <circle r="4" fill="#ad2d17"/>
        </g>
      </g>
    </g>
    <path class="tie-guide" stroke="#fff7e0" stroke-width="7"/>
    <path class="tie-guide" stroke="#96622b" stroke-dasharray="4 11" stroke-width="3.5"/>
    <g class="tie-trace">
      <circle r="8" fill="#fffbe5"/><circle r="5" fill="#e6a64a"/>
    </g>
    <g class="tie-glints" fill="#ac772a">
    ${Array.from({length:9},(t,e)=>`<g transform="rotate(${e*40} 260 253) translate(260 ${133+e%3*24})">
      <path d="M0-12Q1-1 7 0Q1 1 0 12Q-1 1-7 0Q-1-1 0-12"/>
    </g>`).join("")}
    </g>
  </svg>`}function t_({mount:n,sound:t,ending:e=!1,onDone:i}){const s=document.createElement("div");s.className="tie-knot",s.innerHTML=`<div class="tie-layout">
    <div class="tie-stage">
      ${jg(e)}
      <button type="button" class="tie-target"><i></i></button>
    </div>
    <div class="tie-copy">
      <span class="tie-dedication">${e?"给小姑娘系铃":"与师父共系剑穗"}</span>
      <strong aria-live="polite"></strong>
      <span class="tie-hint">${matchMedia("(pointer:coarse)").matches?"牵引红绳，或轻点金圈":"拖动红绳、点金圈或按空格"}</span>
    </div>
  </div>`,n.append(s);const r=s.querySelector(".tie-stage"),a=s.querySelector(".tie-target"),o=s.querySelector(".tie-copy strong"),c=s.querySelector(".tie-trace"),l=s.querySelectorAll(".tie-guide"),f=s.querySelector(".tie-tip"),u=[...s.querySelectorAll(".tie-strand")],h=u.map(U=>U.querySelector("path")),d=h.map(U=>U.getTotalLength()),g=new AbortController,_={signal:g.signal};let m,p=0,M,x,v=0,E=performance.now(),T=0,w=0;function C(){const[U,P]=Co[p+1];a.style.left=U/5.2+"%",a.style.top=P/4.4+"%",a.setAttribute("aria-label",Df[p]),o.textContent=Df[p],l.forEach(V=>V.setAttribute("d",Bu[p])),E=performance.now()}function y(){w!==p||p>=3||x||(w++,v=0,a.hidden=!0,c.style.opacity="0",l.forEach(U=>U.setAttribute("d","")),t.play(p===2?"ui":"pick"))}function S(U){if(g.signal.aborted)return;const P=Math.min(.065,Math.max(0,(U-F)/1e3));if(F=U,x){const V=U-x;if(V>1080&&s.classList.add("tie-fade"),V>1410){I(),i?.();return}}else{const V=h[p],B=d[p];w>p?T=Math.min(1,T+P*3.6):T+=(v-T)*(1-Math.exp(-P*26));const J=V.getPointAtLength(T*B);if(u[p].setAttribute("visibility",T>0?"visible":"hidden"),u[p].setAttribute("stroke-dasharray",T*100+" 120"),f.setAttribute("transform",`translate(${J.x} ${J.y})`),w===p){const et=Math.min(1,(U-E)%1660/1250),j=V.getPointAtLength(et*B);c.setAttribute("transform",`translate(${j.x} ${j.y})`),c.style.opacity=M==null?Math.sin(et*Math.PI):0}T===1&&(p++,T=0,p===3?(x=U,s.classList.add("tie-done"),o.textContent=e?"这一回，换我教她。":"红线一紧，剑穗便系好了。",t.play(e?"bell":"pick")):(C(),a.hidden=!1))}m=requestAnimationFrame(S)}function R(U){if(M!==U.pointerId||w!==p||p>=3)return;const P=r.getBoundingClientRect(),V=P.width/520,B=(U.clientX-P.left)/V,J=(U.clientY-P.top)/V,[et,j]=Co[p],[ct,vt]=Co[p+1];if(Math.hypot(B-ct,J-vt)*V<Math.max(34,34*V))y();else{const gt=((B-et)*(ct-et)+(J-j)*(vt-j))/((ct-et)**2+(vt-j)**2);v=Math.min(.95,Jg(gt))}}function D(U){M===U.pointerId&&(M=void 0,v=0)}a.addEventListener("click",U=>{U.stopPropagation(),y()},_),s.addEventListener("pointerdown",U=>{U.stopPropagation(),!(U.button!==0||M!=null||x||a.contains(U.target))&&(s.setPointerCapture(U.pointerId),M=U.pointerId,R(U))},_),s.addEventListener("pointermove",R,_),s.addEventListener("pointerup",U=>{R(U),D(U)},_),s.addEventListener("lostpointercapture",D,_),s.addEventListener("pointercancel",D,_),window.addEventListener("keydown",U=>{!["Space","Enter","NumpadEnter"].includes(U.code)||U.altKey||U.ctrlKey||U.metaKey||(U.preventDefault(),U.stopImmediatePropagation(),U.repeat||y())},{..._,capture:!0});function I(){g.abort(),cancelAnimationFrame(m),s.remove()}let F=performance.now();return C(),m=requestAnimationFrame(S),I}const If=[{name:"右",angle:0},{name:"下",angle:Math.PI/2},{name:"左",angle:Math.PI},{name:"上",angle:-Math.PI/2}],Uf={ArrowRight:0,KeyD:0,ArrowDown:1,KeyS:1,ArrowLeft:2,KeyA:2,ArrowUp:3,KeyW:3},e_=[3,0,1],n_=["挑月","横云","压雪"],i_=[2,3,0,1,2],zu=2*Math.PI,pa=n=>Math.min(1,Math.max(0,n)),Lo=(n,t)=>n+Math.random()*(t-n);function ci(n,t,e,i,s){n.fillStyle=s,n.beginPath(),n.moveTo(-t/2,0),n.quadraticCurveTo(-t*.05,i-e,t/2,0),n.bezierCurveTo(t*.28,i*.58,-t*.18,i*.77+e,-t/2,0),n.fill()}function qi(n,t,e,i,s,r=1,a=!1){n.beginPath(),n.arc(t,e,i,0,zu),a?(n.fillStyle=s,n.fill()):(n.strokeStyle=s,n.lineWidth=r,n.stroke())}function s_(n,t,e,i,s,r,a){n.save(),n.translate(t,e),n.rotate(s.angle);const o=a?"#ffb472":"#ac3022",c=a?"#243433":"#fff5d9",l=i/2;n.shadowColor=c,n.shadowBlur=6,ci(n,i,6,14,c),ci(n,i,4.6,14,o),qi(n,-l,0,8,c,1,!0),qi(n,-l,0,7,o,1.5),qi(n,-l,0,3.2,o,1,!0),n.beginPath(),n.moveTo(l+11,-1.5),n.lineTo(l-15,-9),n.lineTo(l-6,1),n.lineTo(l-12,13),n.closePath(),n.strokeStyle=c,n.lineWidth=2,n.stroke(),n.fillStyle=o,n.fill();const f=pa(r*1.35),u=f*i-l,h=f*(1-f)*28;n.globalAlpha*=Math.sin(f*Math.PI)**.35,qi(n,u,h,10,c,1.5),qi(n,u,h,6,c,1,!0),qi(n,u,h,5,o,1,!0),n.restore()}function Nf(n,t,e,i,s,r=0){if(n.save(),n.translate(t,e),n.rotate(i),n.scale(s,s),n.shadowColor="#ffdfa0",n.shadowBlur=5,r!==-1&&(n.fillStyle="#40261f",n.fillRect(0,-2,66,4),n.fillStyle="#eca156",n.fillRect(0,-2,66,1.3),n.fillStyle="#ffd58d",n.beginPath(),n.moveTo(88,0),n.lineTo(61,-8),n.lineTo(67,0),n.lineTo(61,8),n.closePath(),n.fill()),r!==1){r||(ci(n,260,3,0,"#ffdb8d66"),n.translate(-145,0),ci(n,215,4,0,"#ffdb8d77"),n.translate(145,0)),n.fillStyle="#40261f",n.fillRect(-76,-2,77,4),n.fillStyle="#eca156",n.fillRect(-76,-2,77,1.3),n.fillStyle="#bb3927";for(const a of[-1,1])for(let o=-69;o<-45;o+=6)n.beginPath(),n.moveTo(o,a*1.5),n.lineTo(o-12,a*9),n.lineTo(o-5,a*9),n.lineTo(o+6,a*1.5),n.fill()}n.restore()}function Ll({mount:n,mode:t,sound:e,onHit:i,onDone:s}){const r=t==="duel",a=r?i_:e_,o=document.createElement("div");o.className="swordplay"+(r?" sp_duel":""),o.innerHTML=`
    <canvas aria-hidden="true"></canvas>
    <div class="sp_prompt">
      <div class="sp_challenge">
        <span class="sp_form"></span>
        <span class="sp_progress">${"<i></i>".repeat(a.length)}</span>
      </div>
      <div class="sp_move" aria-live="polite">
        <span></span>
        <button type="button" class="sp_key">
          <svg viewBox="0 0 28 28" aria-hidden="true">
            <path d="M3 14H24M15 5L24 14 15 23" stroke="currentColor" stroke-width="2" fill="none"/>
          </svg>
        </button>
      </div>
      <div class="sp_tip"></div>
    </div>`,n.append(o);const c=o.querySelector("canvas"),l=c.getContext("2d"),f=o.querySelector(".sp_prompt"),u=f.querySelector(".sp_form"),h=f.querySelector(".sp_move span"),d=f.querySelector(".sp_key"),g=f.querySelector(".sp_tip"),_=[...f.querySelectorAll("i")],m=matchMedia("(pointer:coarse)").matches?"在画面上顺着箭头划动":"沿箭头拖动，也可按方向键或 WASD",p=new AbortController;let M,x,v,E,T=0,w,C=0,y,S,R=performance.now(),D=[],I=If[a[0]];function F(){const tt=Math.min(window.devicePixelRatio||1,2);M=o.clientWidth,x=o.clientHeight,v=Math.max(.56,Math.min(1.4,x/760,M/720)),E=Math.min(x*.68,f.offsetTop-84*v-15),c.width=Math.max(1,Math.round(M*tt)),c.height=Math.max(1,Math.round(x*tt)),l.setTransform(tt,0,0,tt,0,0)}function U(){const tt=T===a.length;o.classList.toggle("sp_finish",tt),o.classList.remove("sp_miss"),_.forEach((gt,X)=>{gt.className=X<T?"sp_done":X===T?"sp_current":""}),d.hidden=tt,u.textContent=r?"护舟断箭":tt?"师门试剑":"听风 · "+n_[T],g.textContent=tt?"":m,tt?h.textContent=r?"渡船无恙":"三式已成":(I=If[a[T]],h.textContent="向"+I.name+(r?"截箭":"挥剑"),d.setAttribute("aria-label",h.textContent),d.querySelector("svg").style.transform=`rotate(${I.angle}rad)`)}U(),F();const P=new ResizeObserver(F);P.observe(o),P.observe(f);function V(tt){const X=[1,-1,-1,1,1][T]>0?Math.PI-.32:.32,Y=52*v+M*.47*(1-pa(tt/1420))**2.5;return{x:M/2-Y*Math.cos(X),y:x*.51-Y*Math.sin(X),angle:X}}function B(tt){const gt=performance.now();if(p.signal.aborted||S||T>=a.length)return;if(w=null,!tt){gt>=C&&e.play("miss"),C=gt+760,o.classList.add("sp_miss"),g.textContent="看准箭头，再试一次";return}const X=r?V(gt-R):null;S={when:gt,angle:I.angle,shaft:X,x:X?.x??M*.5,y:X?.y??x*.52,sparks:Array.from({length:36},()=>({angle:Lo(0,zu),speed:Lo(50,240)*v,size:Lo(.5,3.2)*v,color:r?Math.random()<.6?"#ffd17d":"#fffce0":Math.random()<.42?"#9f3123":"#1d302d"}))},T++,e.play("sword"),T===a.length?U():(_[T-1].className="sp_done",f.style.opacity=".36"),i?.(T-1)}function J(tt){const{when:gt,x:X,y:Y,angle:_t,shaft:Ft,sparks:At}=S,Ot=pa((tt-gt)/450),ue=1-(1-Ot)**3;if(l.save(),l.globalAlpha=(1-Ot)**.68,Ft)for(const Rt of[-1,1])Nf(l,X+Rt*96*Ot*v,Y+(225*Ot*Ot-(100+Rt*65)*Ot)*v,Ft.angle+Rt*Ot*4.8,v,Rt);l.translate(X,Y);for(const Rt of At){const Nt=Rt.speed*ue;l.save(),l.translate(Math.cos(Rt.angle)*Nt,Math.sin(Rt.angle)*Nt+67*v*Ot*Ot),l.rotate(Rt.angle),r?ci(l,Rt.size*14,Rt.size,0,Rt.color):qi(l,0,0,Rt.size,Rt.color,0,!0),l.restore()}l.rotate(_t-.2),l.scale(v,v),l.translate(100*(ue-.68),0);const N=220+400*ue,Jt=r?"#ffcf75":"#293938";ci(l,N,19*(1-Ot),-86,Jt),ci(l,N*1.08,8*(1-Ot),-78,"#fff9da"),ci(l,N*.89,2,-111,Jt),ci(l,N*1.04,2.4,-67,r?"#fff4b1":"#b53424"),l.restore()}function et(tt){if(!p.signal.aborted){if(l.clearRect(0,0,M,x),S){J(tt);const gt=tt-S.when;if(T===a.length){if(!S.win&&gt>220&&(S.win=!0,e.play("win")),gt>1100){vt(),s?.();return}}else gt>370&&(S=null,R=tt,f.style.opacity="1",U())}else{const gt=tt-R;if(tt>C&&C&&(C=0,o.classList.remove("sp_miss"),g.textContent=m),r){const Y=V(gt);Nf(l,Y.x,Y.y,Y.angle,v)}const X=(a[T]%2?138:210)*v;s_(l,M/2,E,X,I,gt/1250%1,r)}D=D.filter(gt=>tt-gt.time<210);for(let gt=1;gt<D.length;gt++){const X=D[gt-1],Y=D[gt],_t=pa(1-(tt-X.time)/210);l.save(),l.lineCap="round",l.strokeStyle=r?"#ffd485":"#af3622",l.globalAlpha=_t*.8,l.lineWidth=10*_t,l.beginPath(),l.moveTo(X.x,X.y),l.lineTo(Y.x,Y.y),l.stroke(),l.restore()}y=requestAnimationFrame(et)}}function j(tt){if(!w||w.id!==tt.pointerId)return;const gt=tt.clientX-w.x,X=tt.clientY-w.y,Y=Math.hypot(gt,X);D.push({x:tt.clientX,y:tt.clientY,time:performance.now()}),Y>=Math.max(18,35*v)&&(gt*Math.cos(I.angle)+X*Math.sin(I.angle)>.56*Y?B(!0):tt.type==="pointerup"&&B(!1))}const ct={signal:p.signal};d.addEventListener("click",()=>B(!0),ct),o.addEventListener("pointerdown",tt=>{tt.stopPropagation(),!(tt.button!==0||S||w||d.contains(tt.target))&&(o.setPointerCapture(tt.pointerId),w={id:tt.pointerId,x:tt.clientX,y:tt.clientY},D=[{...w,time:performance.now()}])},ct),o.addEventListener("pointermove",tt=>{tt.stopPropagation(),j(tt)},ct),o.addEventListener("pointerup",tt=>{tt.stopPropagation(),j(tt),w?.id===tt.pointerId&&(w=null)},ct),o.addEventListener("lostpointercapture",tt=>{w?.id===tt.pointerId&&(w=null)},ct),o.addEventListener("click",tt=>tt.stopPropagation(),ct),window.addEventListener("keydown",tt=>{tt.target.closest?.("dialog")||tt.altKey||tt.metaKey||tt.ctrlKey||!(tt.code in Uf)||(tt.preventDefault(),tt.stopImmediatePropagation(),tt.repeat||B(Uf[tt.code]===a[T]))},{...ct,capture:!0});function vt(){p.abort(),cancelAnimationFrame(y),P.disconnect(),o.remove()}return y=requestAnimationFrame(et),vt}const Dr=(n,t="0 0 100 100")=>`<svg viewBox="${t}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${n}</svg>`,r_=Dr('<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',"0 0 24 24"),a_=Dr('<path d="M4 12h15m-6-6 6 6-6 6"/>',"0 0 24 24"),o_=Dr('<path d="m5 5 14 14M5 19 19 5"/>',"0 0 24 24"),l_=Dr('<path d="M20 4H7a3 3 0 0 0-3 3v11a2 2 0 0 1 2-2h14zM4 18q0 2 2 2h14m-2-4v4M8 4v12"/>',"0 0 24 24"),Po=new Map;function ku(n){if(!Po.has(n)){const t=document.createElement("canvas");t.width=t.height=320,Pu(t.getContext("2d"),n),Po.set(n,t.toDataURL())}return'<img alt="" src="'+Po.get(n)+'"/>'}function c_(n){const[t,e,i]=n||["桃花旧约","行过一折，拾得一件旧物。","peach"],s=e.replace(/([，。])(?!$)/g,"$1<wbr>");return`
    <div class="jn_drawing">
      ${ku(i)}
    </div>
    <div class="jn_note"><strong>${t}</strong><p>${s}</p></div>`}function f_({chapter:n,unlocked:t,collected:e,onJump:i,onClose:s,onHome:r}){const a=document.createElement("dialog"),o=_=>e.includes(_),c=Xi.filter((_,m)=>o(m)).length,l=o(n)?n:Xi.findLastIndex((_,m)=>o(m));a.className="jn_dialog",a.setAttribute("aria-label","卷目与信物"),a.innerHTML=`
    <div class="jn_scroll">
      <div class="jn_rod"></div>
      <div class="jn_sheet" tabindex="-1" autofocus>
        <svg class="jn_fibres" aria-hidden="true" width="100%" height="100%">
          <filter id="jn_noise"><feTurbulence type="fractalNoise" baseFrequency=".83 .55" numOctaves="3" stitchTiles="stitch"/></filter>
          <rect width="100%" height="100%" filter="url(#jn_noise)"/>
        </svg>
        <button class="jn_close" aria-label="关闭卷目">${o_}</button>
        <div class="jn_folio">
          <section class="jn_contents" aria-label="卷目">
            <div class="jn_heading"><span>卷目</span><span class="jn_seal">眉间<br>雪</span></div>
            <div class="jn_entries">${Xi.map((_,m)=>`
              <button class="jn_entry" ${m>t?"disabled":""} ${m===n?'aria-current="step"':""}
                aria-label="${da[m]} ${_.name}，${m>t?"未解锁":"从本折开头重温"}" data-idx="${m}">
                <span class="jn_index">${da[m]}</span>
                <span class="jn_name">${_.name}</span>
                <span class="jn_place">${_.place}</span>
                ${m>t?r_:a_}
              </button>`).join("")}</div>
          </section>
          <section class="jn_tokens" aria-label="信物">
            <div class="jn_heading"><span>信物</span><small>${c} / ${Xi.length}</small></div>
            <div class="jn_memory" aria-live="polite"></div>
            <div class="jn_collection">${Xi.map((_,m)=>`
              <button class="jn_memento" data-idx="${m}" ${o(m)?"":"disabled"}
                aria-label="${o(m)?_.token[0]:da[m]+"，未拾得"}">
                ${o(m)?ku(_.token[2]):Dr('<circle cx="50" cy="50" r="30" stroke-dasharray="4 7"/><path d="m50 42 8 8-8 8-8-8Z"/>')}
              </button>`).join("")}</div>
          </section>
        </div>
        <div class="jn_foot">
          <span>点选卷目，从本折开头重温</span>
          ${n!==-1?`<button class="jn_home">${l_}回封面</button>`:""}
        </div>
      </div>
      <div class="jn_rod"></div>
    </div>`;const f=a.querySelector(".jn_memory"),u=a.querySelectorAll(".jn_memento");function h(_){u.forEach((p,M)=>p.setAttribute("aria-pressed",String(_===M))),f.replaceChildren();const m=document.createElement("div");m.className="jn_illustration",m.innerHTML=c_(Xi[_]?.token),f.append(m)}function d(_){a.open&&(a.close(),a.remove(),_?.())}a.querySelectorAll(".jn_entry").forEach((_,m)=>_.onclick=()=>{m<=t&&d(()=>i(m))}),u.forEach((_,m)=>_.onclick=()=>{o(m)&&h(m)}),a.querySelector(".jn_close").onclick=()=>d(s);const g=a.querySelector(".jn_home");g&&(g.onclick=()=>d(r)),a.oncancel=_=>{_.preventDefault(),d(s)},a.onkeydown=_=>{_.stopPropagation(),_.key==="Escape"&&(_.preventDefault(),d(s))},a.onclick=_=>{_.stopPropagation(),_.target===a&&d(s)},h(l),document.body.append(a),a.showModal()}const qt=n=>document.querySelector(n),En=(n,t=!0)=>qt(n).hidden=!t,ne=new Yg;let ge;function u_(){const n=Di(760,206),t=n.getContext("2d"),e=is(94);for(let i=0;i<1500;i++){const s=e(),r=Math.abs(s-.5)*2,a=(e()-.5)*72,o=31+r*35+e()**4*79+a,c=734-r*34-e()**4*80+a;t.lineWidth=.7+4*e(),t.strokeStyle=e()<.75?"#a22417":"#bf3321",t.globalAlpha=.16+e()*.4,t.beginPath(),t.moveTo(o,21+160*s+e()*5),t.quadraticCurveTo(416,5+178*s,c,11+s*166+e()*8),t.stroke()}for(let i=0;i<480;i++)t.fillStyle="#fce5ad",t.globalAlpha=e()*.28,t.fillRect(35+690*e(),27+e()*140,e()*11,e()*1.48);document.body.style.setProperty("--stroke","url("+n.toDataURL()+")")}u_();$g(qt("#world"),qt("#sky"),qt("#weather"),()=>ne.play("unfold"),(...n)=>ne.foot(...n)).then(n=>{ge=n,y_(),qt("#load").classList.add("out")}).catch(n=>{console.error(n),qt("#load span").textContent="未能展开画卷，请用开启图形加速的新版浏览器重试。"});const Hu="mei-jian-xue:scroll-v3",ce={chapter:0,beat:0,unlocked:0,collected:[],notes:[],cat:{},memory:{},mute:!1,started:!1,finished:!1,x:-3.71};try{Object.assign(ce,JSON.parse(localStorage.getItem(Hu)||"{}"))}catch{}function Wn(){try{localStorage.setItem(Hu,JSON.stringify(ce))}catch{}}let Re="title",ve=0,Gs=0,le=-3.71,Ln=null,Dn=!1,ji=null,Ti=null,Ps=0,Es=0,wa=null,wr=!1,Vu=null,Ai=0,Ds="",lc=0,mr,Pl=0,Dl=0,Ff=0,Il=!1,gr=null;const wi=new Set,Oa=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Ba=()=>ji.beats[Gs],pn=()=>No[ve][Gs],In=(n,t)=>qt(n).textContent=t,Ir=()=>{wi.clear(),Ln=Ti=null,Dl=0,qt("#target").classList.remove("onway")},Kn=n=>{Re=n;for(const[t,e]of Object.entries({"#home":"title","#lines":"dialog","#walk":"walk","#end":"end"}))En(t,e===n);En("#chapter",n==="walk"||n==="dialog"),En("#chapters",n!=="blade"&&n!=="room"),En("nav",n!=="room"),Ir(),Es=0,n!=="title"&&ge.move(le,0),document.activeElement instanceof HTMLButtonElement&&document.activeElement.blur()},Ra=()=>ve<4?"past":"late",za=()=>ce.cat[Ra()]||"inn";function h_(){if(za()!=="inn")return;ce.cat[Ra()]="follow",ge.cat("follow"),Wn(),ne.play("bell");const n=ve<4?"一只黄猫把爪子搭在我鞋面上。师父说，它认得回山的路，偏要人陪。":"小黄猫衔着一根褪色的红线。我蹲下去，认出那是她给猫系的结。";Zn([["闻砚",n],["闻砚","走吧，跟我一块儿回桃溪居。"]],()=>{Is(),Ws("带小猫回家 · 往桃溪居走")})}function d_(){if(za()!=="follow"||Math.abs(le-35.3)>1)return;ce.cat[Ra()]="home",ge.cat("home");const n=ve<4?"她嘴上说不许我养，晚饭桌下却多了一只盛小鱼的碗。":"院里排着几只旧猫碗，碗底都画着一条小鱼。师父走的这几年，这里倒从没断过住客。";ma("cat-"+Ra(),ve<4?"一只小碗":"院里的住客",n),Ws("小猫到家了 · 已收入见闻"),ne.play("bell")}function cc(){ne.stop(),ve=0,ge.cat("inn"),ge.setStage(0,!0,-.64),ne.setChapter(0),In("#play span",ce.finished?"重入江湖":ce.started?"继续前行":"步入江湖"),document.body.classList.remove("night"),Kn("title"),En("#toast",!1)}const p_=(n,t)=>t?No[n][t-1]:n?No[n-1][2]:-3.71,Gu=[0,31.6,62.1,113.5,153.2,207.7,229.2];function Ca(n,t=0,e=p_(n,t),i=!0){ve=n,Gs=t,le=Oa(e,-8.6,82.48),ne.setChapter(ve),Object.assign(ce,{chapter:n,beat:t,x:le,started:!0,finished:!1,unlocked:Math.max(ce.unlocked,Math.min(n,5))}),Wn(),ji=Xi[ve]??{name:"眉间雪",date:"经年 · 大雪",beats:[{label:"再临渡口",lines:Ou}]},Ps=0,ge.cat(za()),ge.setStage(n,!1,le,t,i),document.body.classList.toggle("night",n===4),In("#fold",ve===6?"尾声":da[n]),In(".head h2",ji.name),In("#chapter small",ji.date),mr=null,Is()}function Is(){Kn("walk"),ge.setBeat(Gs),In("#target span",Ba().label),Il=Math.abs(le-pn())<.35,qt("#target").classList.remove("onway"),Wu()}function Ws(n){In("#toast",n),En("#toast"),Pl=3.2}function Ul(){Ps>0||Re!=="walk"||(Ps=.9,ge.leap(),ne.play("jump"))}function ma(n,t,e){return ce.notes.some(i=>i.id===n)?!1:(ce.notes.push({id:n,title:t,description:e}),Wn(),!0)}function Of(n){const[t,e,i,s,r,a]=n;if(t===23.11){h_();return}if(t===60&&ve>=2){Zn([["闻砚","一声哨响，芦苇丛里钻出几支冷箭，直奔江心那条小船。"]],()=>{Kn("blade"),Ll({mount:qt("#blade"),mode:"duel",sound:ne,onHit:()=>ge.hit(),onDone:()=>{const f="摇橹人从舱里牵出个小姑娘。她一把揪住他的衣角，紧紧的，像当年那个不肯松手的我。";ma("ferry-archers","护舟",f),Zn([["闻砚",f]],()=>{Is(),Ws("见闻 · 护舟")})}})});return}if(["inn","home"].includes(i)){Kn("room"),ne.place(i,ve),ne.play("unfold"),Ku({mount:qt("#roomMount"),room:i,chapter:ve,sound:ne,seen:ce.notes.map(f=>f.id),onFind:ma,art:ge.art,onClose(){Is(),mr=null}});return}const o=ve>=4?r:i,c=ve>=4?a:s,l=()=>{const f=ma("walk-"+t+(ve>=4?"-late":"-past"),o,c);Zn([["闻砚",c]],()=>{Is(),f&&Ws("见闻 · "+o)})};t===53.2||t===75?(Kn("blade"),Ll({mount:qt("#blade"),mode:"learn",sound:ne,onHit:()=>ge.hit(),onDone:l})):(ne.play(t===31.06?"bell":"pick"),l())}function Us(n,t="free",e=null){Re!=="walk"||Dn||(Ir(),Ln=Oa(n,-8.6,82.48),Ti={type:t,stop:e,xx:n},qt("#target").classList.toggle("onway",t==="story"))}function La(){Us(pn(),"story")}function m_(){va.push([23.11,"唤小猫",null,null]);for(const n of va){const t=document.createElement("button");t.textContent=n[1],t.className="place",n.length===3&&t.classList.add("inside"),t.hidden=!0,t.onclick=()=>Us(n[0],"visit",n),qt("#spots").append(t),n.node=t}}function Wu(){const n=pn()-le;qt("#target").classList.toggle("left",n<-.31);const e=Gf(le);e.name!==mr&&(mr=e.name,In("#map b",mr),ne.place(e.sound,ve));const i=ge.at(pn(),.22,.28),s=qt("#pin");s.hidden=Math.abs(n)>14||i.x<25||i.x>innerWidth-25,s.hidden||(s.style.left=i.x+"px",s.style.top=i.y+"px");let r=4.65;gr=null;const a=innerWidth<740?4.25:6.37;for(const o of va){const c=Math.abs(o[0]-le),l=o.node;if(o[0]===60){const h=ve>=2?"护舟断箭":"问船期";l.textContent!==h&&(l.textContent=h)}if(o[0]===23.11&&za()!=="inn"){l.hidden=!0;continue}const f=ge.at(o[0],o[0]===23.11?.7:o.length===3?3.54:2.28,o[0]===23.11?1.08:-.94);if(l.hidden=c>a||f.x<47||f.x>innerWidth-47,l.hidden)continue;l.style.left=f.x+"px",l.style.top=Oa(f.y,innerHeight*.27,innerHeight*.58)+"px";const u="walk-"+o[0]+(ve>=4?"-late":"-past");l.classList.toggle("known",ce.notes.some(h=>h.id===u)),c<r&&(gr=o,r=c)}}function g_(n){const t=Ba();Ps=Math.max(0,Ps-n);let e=Number(wi.has("ArrowRight")||wi.has("KeyD"))-Number(wi.has("ArrowLeft")||wi.has("KeyA"));e&&(Ln=Ti=null,qt("#target").classList.remove("onway")),Ln!=null&&(e=Math.sign(Ln-le),Dl+=n);const i=le;if(e){const a=ve===0,o=Ln==null?a?2.66:3.42:Math.min(a?4.18:5.4,(a?2.67:3.34)+Dl*1.35),c=Ln==null?1/0:Math.abs(Ln-le),l=Ps>.06?6.21:Math.min(o,Math.max(.54,Math.sqrt(21*c)));Math.sign(Es)!==e&&(Es=0);const f=Math.min(l,Math.abs(Es)+n*12.5);Es=e*f;const u=Ln===null?n*f:Math.min(n*f,Math.abs(Ln-le));le=Oa(le+u*e,-8.6,82.48),t.jump&&le>pn()-2.17&&i<=pn()-2.17&&Ul(),Math.abs(le-Ff)>1.5&&(ce.x=Ff=le,Wn())}le===i&&(Es=0),ge.move(le,le===i?0:e),d_(),Math.abs(le-pn())>.7&&(Il=!1);const s=Ln!==null&&Math.abs(le-Ln)<1e-4,r=Ti?.type==="story";if((!Ti||Ti.type==="press")&&!Il&&e&&(i-pn())*(le-pn())<=0){le=pn(),Do();return}if(s){const a=Ti;if(Ir(),ce.x=le,Wn(),ge.move(le,0),r){Do();return}if(a.type==="visit"){Of(a.stop);return}a.type==="map"&&[24.35,35.3].includes(a.xx)?Of(va.find(o=>o[0]===a.xx)):a.type==="map"?Ws(Gf(le).name):a.type==="free"&&Math.abs(le-pn())<.32&&Do()}}function Do(){const n=Ba();if(le=pn(),ge.move(le,0),ce.x=le,Wn(),n.prop&&ne.play("pick"),ge.face(n.face||(ve===4?-1:1)),n.bow&&ge.bow(),ve===6){Zn(Ou,M_);return}Zn(n.lines,()=>{n.activity==="knot"?__(!1,()=>Zn(n.after,()=>ga(n))):n.activity==="tavern"?(Kn("blade"),oh({mount:qt("#blade"),sound:ne,onDone:()=>Zn(n.after,()=>ga(n))})):n.activity?v_(n):ga(n)})}function __(n,t){Kn("blade"),t_({mount:qt("#blade"),sound:ne,ending:n,onDone:t})}function v_(n){Kn("blade"),Ll({mount:qt("#blade"),mode:n.activity,sound:ne,onHit:()=>ge.hit(),onDone:()=>{ge.hit(),Zn(n.after,()=>ga(n))}})}function ga(n){if(!n.choice){Bf();return}wr=!0;const t=qt("#actions");t.replaceChildren(),n.choice.forEach((e,i)=>{const s=document.createElement("button");s.textContent=e,s.onclick=r=>{r.stopPropagation(),!(!wr||Dn)&&(ce.memory[ve]=i,Wn(),ne.play("pick"),Zn(n.replies[i],Bf))},t.append(s)}),En("#actions"),En("#more",!1),matchMedia("(pointer:coarse)").matches||t.firstElementChild.focus({preventScroll:!0})}function Zn(n,t){Kn("dialog"),wa=n.slice(),Vu=t,wr=!1,En("#actions",!1),En("#more"),Xu()}function Xu(){const[n,t,e]=wa.shift();e&&(e==="alone"?(ge.defeat(),ge.face(-1)):(ge.flash(e==="past"),qt("#game").classList.remove("flash"),qt("#game").offsetWidth,qt("#game").classList.add("flash"),ne.play("wind"))),ge.speak(n),In("#talker",n),ge.portrait(qt("#portrait"),n),Ds=typeof t=="function"?t(ce.memory):t,Ai=0,lc=.065,In("#said",""),In("#more span",wa.length?"继续":"下一步")}function x_(n){lc-=n;const t=Math.floor(Ai);Ai=Math.min(Ds.length,Ai+n*22),t!==Math.floor(Ai)&&In("#said",Ds.slice(0,Ai))}function qu(){if(!(Re!=="dialog"||Dn||wr||lc>0)){if(Ai<Ds.length){Ai=Ds.length,In("#said",Ds);return}ne.play("ui"),wa.length?Xu():Vu()}}function Bf(){if(++Gs<ji.beats.length)ce.beat=Gs,ce.x=le,Wn(),Is();else{ce.collected.includes(ve)||ce.collected.push(ve);const n=ji.token[0];ne.play("win");const t=ve;Ca(ve+1,0,le,!1),qt("#game").classList.remove("season"),qt("#game").offsetWidth,t!==5&&qt("#game").classList.add("season"),Ws("收下「"+n+"」　·　"+ji.date)}}function M_(){ce.finished=!0,Wn(),Kn("end"),ne.play("wind")}function zf(){if(Re==="title"){const n=ce.finished?0:ce.chapter;ne.begin("story",Gu[n]),ce.finished?Ca(0):Ca(n,ce.beat,ce.x,ce.started),qt("#game").classList.remove("season"),qt("#game").offsetWidth,qt("#game").classList.add("season")}else Re==="walk"?La():Re==="dialog"?qu():Re==="end"&&cc()}function $u(){return Dn=!0,Ir(),ne.hold(!0),()=>{Dn=!1,ne.hold(!1)}}function kf(){if(["room","blade"].includes(Re)||Dn)return;ne.play("page");const n=$u();f_({chapter:Re==="title"?-1:Math.min(ve,5),unlocked:ce.unlocked,collected:ce.collected,onClose:n,onHome:()=>{n(),cc()},onJump:t=>{n(),ne.begin("story",Gu[t]),Ca(t)}})}function Hf(){if(Re!=="walk"||Dn)return;ne.play("unfold");const n=$u();th({art:ge.art,x:le,chapter:ve,goal:pn(),label:Ba().label,notes:ce.notes,onClose:n,onGo:(t,e)=>{n(),e?La():Us(t,"map")}})}function S_(){m_(),qt("#map").onclick=Hf,qt("#pin").onclick=La,ce.mute&&ne.setEnabled(!1);const n=()=>{qt("#sound").classList.toggle("off",!ne.enabled),qt("#sound").setAttribute("aria-pressed",String(ne.enabled)),qt("#sound").title=ne.enabled?"关闭声音":"开启声音"};n(),qt("#sound").onclick=()=>{ne.setEnabled(!ne.enabled),ce.mute=!ne.enabled,Wn(),ne.play("bell"),n()},En("#full",!!document.fullscreenEnabled),qt("#full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{}},addEventListener("fullscreenchange",()=>qt("#full").title=document.fullscreenElement?"退出全屏":"全屏"),qt("#chapters").onclick=kf,qt("#lines").onclick=qu,qt("#leap").onclick=Ul;for(const i of["#target","#back","#play"])qt(i).onclick=()=>{Dn||zf()};qt("#world").onclick=i=>{if(Re!=="walk"||Dn)return;const s=ge.screenToX(i.clientX);Math.abs(s-pn())<.48?La():Us(s)};let t;qt("#world").addEventListener("pointerdown",i=>{if(Re!=="walk"||Dn||i.button!==0)return;const s=Math.sign(i.clientX-innerWidth/2);t=setTimeout(()=>{Us(s>0?82.48:-8.6,"press")},310)});const e=()=>{clearTimeout(t),Ti?.type==="press"&&(Ir(),qt("#world").addEventListener("click",i=>i.stopImmediatePropagation(),{once:!0,capture:!0,signal:AbortSignal.timeout(180)}))};addEventListener("pointerup",e),addEventListener("pointercancel",e),addEventListener("pagehide",()=>{Re==="walk"&&(ce.x=le,Wn())}),addEventListener("pointerdown",i=>{i.target.closest("#sound")||ne.unlock()},!0),addEventListener("keydown",i=>{if(Dn||i.ctrlKey||i.metaKey||i.altKey)return;ne.unlock();const s=i.code;if(Re!=="room"){if(Re==="walk"&&s==="KeyM"){i.repeat||Hf();return}if(Re==="walk"&&s==="KeyF"&&gr){i.repeat||Us(gr[0],"visit",gr);return}if(s==="Escape"||s==="KeyM"){i.repeat||kf();return}if(Re!=="blade"){if(wr){if((s==="Enter"||s==="Space")&&!i.target.closest("#actions button")){i.preventDefault(),i.repeat||qt("#actions button").click();return}if(["ArrowRight","ArrowLeft","Digit1","Digit2"].includes(s)){i.preventDefault();const r=qt("#actions").children[+(s==="ArrowRight"||s==="Digit2")];r.focus(),s.startsWith("Digit")&&r.click()}return}if(Re==="walk"&&["ArrowLeft","ArrowRight","KeyD","KeyA"].includes(s)){i.preventDefault(),wi.add(s);return}if(Re==="walk"&&(s==="Space"||s==="ArrowUp"||s==="KeyW")){i.preventDefault(),i.repeat||Ul();return}i.target instanceof HTMLButtonElement&&["Enter","Space"].includes(s)&&i.target.matches(":focus-visible")||["Space","Enter","KeyE"].includes(s)&&(i.preventDefault(),i.repeat||zf())}}}),addEventListener("keyup",i=>wi.delete(i.code)),addEventListener("blur",()=>wi.clear())}function y_(){S_(),cc(),En("nav");let n=performance.now();function t(e){const i=Math.min((e-n)*.001,.1);n=e,!Dn&&Re!=="room"&&(Re==="walk"?g_(i):Re==="dialog"&&x_(i),document.querySelector(".tv-scene,.tie-knot")||ge.frame(i,Re),Re==="walk"&&Wu(),Pl>0&&(Pl-=i)<=0&&En("#toast",!1)),requestAnimationFrame(t)}t(n)}
