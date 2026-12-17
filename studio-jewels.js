// Keep the jewellery at a constant optical size as the text wraps.
export function jewelSkins({artSkin,studioArt,motif,lip,band,backdrop}){
  const reuse=(id,transform)=>'<use href="#'+id+'" transform="'+transform+'"/>';
  const mark=(at,w,h,svg)=>at+';width:'+w+'px;height:'+h+'px;max-width:calc(100% + 6px);'+motif(w,h,svg)+';background-size:contain';
  const spark='<path id="spark" d="M0-5Q.5-.4 3.6 0Q.4.4 0 5Q-.5.5-3.6 0Q-.5-.4 0-5" fill="#FFF9DB"/>';
  const gold='<linearGradient id="gold" x2=".9" y2=".4"><stop stop-color="#D09246"/><stop offset=".32" stop-color="#FFF1AB"/><stop offset=".54" stop-color="#DB9B50"/><stop offset=".8" stop-color="#FFE597"/><stop offset="1" stop-color="#B7773B"/></linearGradient>';

  // Freshwater pearl swags, shaded individually on their own nacre.
  const pearls=`<defs>
    <radialGradient id="nacre" cx=".34" cy=".24" r=".77"><stop stop-color="#FFFFFF"/><stop offset=".42" stop-color="#FFFBF6"/><stop offset=".79" stop-color="#DABCC3"/><stop offset="1" stop-color="#FBF1E6"/></radialGradient>
    <circle id="pearl" r="2.35" fill="url(#nacre)" stroke="#B98B7E" stroke-width=".4"/>
  </defs><path d="M0 2.5Q24 22.5 48 2.5" fill="none" stroke="#B78C6A" stroke-width=".9"/>`+
    Array.from({length:11},(_,i)=>{
      const x=i*4.8;
      return reuse('pearl','translate('+x+' '+(2.5+.4*i*(10-i))+') scale('+(1.13-.07*Math.abs(i-5))+')');
    }).join('');
  const bow=`<defs>${spark}${gold}</defs>
    <g stroke="#A15B6D" stroke-width=".8" stroke-linejoin="round">
      <path fill="#D18594" d="M17 8Q13 17 6 17L9 13 5 12Q13 11 17 8M18 8Q20 18 31 16L28 13 32 11Q23 13 18 8"/>
      <path fill="#F5BDCB" d="M17 8Q4-6 5 6T17 8Q32-6 29 7T17 8Z"/>
      <path fill="#CB6D85" d="M16 9Q4 7 8 11Q11 13 16 9M18 9Q29 6 26 11Q22 12 18 9"/><path fill="#FFF6DD" d="M17 10Q8 20 17 21Q26 20 17 10"/>
    </g>
    <circle cx="17" cy="8" r="3.5" fill="url(#gold)" stroke="#A96657" stroke-width=".7"/><circle cx="17" cy="8" r="2" fill="#FFFDF7"/>
    ${reuse('spark','translate(3 13) scale(.8)')}${reuse('spark','translate(32 6) scale(.6)')}`;
  // Embroidered lavender on woven linen and a running stitch.
  const lavender=`<defs><g id="sprig">
    <path d="M0 0Q9-6 22-11M5-3Q7-10 11-10Q9-5 5-3M8-4Q14-5 17-4Q12-2 8-4" stroke="#4B795D" stroke-width=".9" fill="#7E9975"/>
    <path fill="#8073AC" d="M12-7Q11-15 15-8Q19-5 12-7M16-9Q15-16 19-10Q23-7 16-9"/>
    <path fill="#AD9FD4" d="M14-8Q13-16 17-9Q22-6 14-8M18-10Q20-15 22-12Q25-10 18-10"/>
  </g></defs>
  ${reuse('sprig','translate(7 22) rotate(-14)')}${reuse('sprig','translate(5 23) scale(1.12)')}${reuse('sprig','translate(7 22) rotate(17) scale(.95)')}
  <path d="M3 26L10 20M2 22L10 20M7 26L10 20" stroke="#48674E" fill="none"/>
  <path d="M10 20C1 14 6 12 10 20C16 28 9 28 10 20L3 19M10 20L6 25" stroke="#B66B46" stroke-width="1.3" fill="none"/>`;
  const stitch=studioArt(14,6,'<path d="M0 4L3 1 6 4 9 1 12 4" fill="none" stroke="#A45F46" stroke-width="1.1"/>');

  // Waxing and waning moons sit inside the arc, not stretched across the line.
  const moons=`<defs>${spark}
    <g id="wax"><circle r="3.3" stroke="#A6AEE2" stroke-width=".5" fill="#353965"/><path d="M0-3.3A3.3 3.3 0 0 0 0 3.3Q-3.3 0 0-3.3" fill="#FFE8B3"/></g>
    <g id="half"><circle r="4.2" stroke="#BFC9FF" stroke-width=".5" fill="#444B7B"/><path d="M0-4.2A4.2 4.2 0 0 0 0 4.2Z" fill="#FFF0BF"/></g></defs>
    <path d="M2 13Q34-8 66 13" stroke="#D5B998" stroke-width=".7" fill="none"/>
    ${reuse('wax','translate(12 8.3)')}${reuse('half','translate(22 4.9)')}
    ${reuse('wax','translate(56 8.3) scale(-1 1)')}${reuse('half','translate(46 4.9) scale(-1 1)')}
    <circle cx="34" cy="6" r="5.5" fill="#FFF1BC"/><path d="M32 2Q28 9 37 10Q30 10 32 2" fill="#DCAD84"/>
    ${reuse('spark','translate(3 12) scale(.7)')}${reuse('spark','translate(65 12) scale(.7)')}`;
  const stars=`<defs>${spark}</defs><path fill="none" stroke="#A6B9F2" stroke-width=".65" d="M4 10L17 5 23 10 34 7 45 9 53 4 58 8"/>`+
    [[4,10,.55],[17,5,.94],[23,10,.49],[34,7,.55],[45,9,.33],[53,4,.58],[58,8,.34]].map(([x,y,s])=>reuse('spark','translate('+x+' '+y+') scale('+s+')')).join('');
  const orbital=studioArt(46,12,'<path stroke="#C2C9FD" d="M4 4h1m11 5h1m8-7h1m13 5h1"/><circle cx="32" cy="8" r="1" fill="#F3C7A4"/>');

  // A fan of eyed plumes grows into a tiny gilded peacock.
  const fan=`<defs>${gold}
    <g id="plume"><path d="M0 0Q-9-17 0-20Q9-17 0 0" fill="#0E776D" stroke="#D0B174" stroke-width=".65"/>
      <path d="M0-7C-8-17 2-21 3-15Q4-12 0-7M0-8V0" fill="url(#gold)" stroke="#DFBE74" stroke-width=".6"/>
      <ellipse cy="-13.1" rx="2.35" ry="3" fill="#142D59"/><circle cy="-14.4" r="1.2" fill="#46CBB8"/></g>
  </defs>
  ${[14,32,50,68,86,104,122,140,158,176].map((a,i)=>reuse('plume','translate(26 24) rotate('+(a-104)+') scale('+(1.15-.014*Math.abs(i-5))+')')).join('')}
  <g fill="#1D4163" stroke="#F4D991" stroke-width=".9"><path d="M13 12L16 10M14 10L16 13M18 10L16 13M18 14C11 19 22 31 34 19Q14 23 20 15Q20 9 15 13L12 16 16 15Z"/>
  <path d="M21 22Q26 25 31 21" fill="none"/></g><circle cx="17" cy="13" r=".85" fill="#FAEAB4"/>`;
  const plumeEdge=studioArt(26,8,'<path d="M0 7Q13-5 26 7M3 8Q13 0 23 8" fill="none" stroke="#D7B36C" stroke-width=".8"/><path d="M13 3L15 6 13 8 11 6Z" fill="#65D1B9"/>');

  const crown=`<defs>${gold}${spark}</defs>
    <g stroke="#995520" stroke-width=".8" fill="url(#gold)" stroke-linejoin="round">
      <path d="M6 6Q16 15 14 4Q21 16 24 2Q28 16 34 4Q32 15 42 6L38 17H10Z"/>
      <rect x="9" y="15" width="30" height="3.4" rx="1.6"/>
      ${[[6,6],[14,4],[24,2],[34,4],[42,6]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="1.5"/>').join('')}
      <path d="M24 5L29 11 24 17 19 11Z" fill="#A53256" stroke="#FFE8A4" stroke-width="1.5"/>
      <path d="M24 7L24 12 21 11Z" fill="#FF9FAD" stroke="none"/><path d="M24 15L24 12 27 11Z" fill="#741238" stroke="none"/>
    </g><path d="M11 16.4H37" stroke="#FFF3B6" stroke-dasharray="1 1.9" stroke-width="1.5"/>
    <g fill="#66325A"><circle cx="15" cy="12" r="1.6"/><circle cx="33" cy="12" r="1.6"/></g>
    ${reuse('spark','translate(4 12) scale(.75)')}${reuse('spark','translate(43 5) scale(.95)')}`;
  const regalFoot=`<defs>${gold}<path id="scroll" d="M23 7C15 11 10 9 11 5Q13 2 16 6C17 2 13 0 10 3Q7 6 3 2Q4 9 12 10L20 10Z" fill="url(#gold)"/></defs>
    ${reuse('scroll','')}${reuse('scroll','translate(48 0) scale(-1 1)')}
    <path d="M24 12L20 7 24 2 28 7Z" fill="#D64B61" stroke="#FFE0A4" stroke-width="1.2"/>`;

  const rose=`<defs><g id="petal" stroke="#573844" stroke-width="1" stroke-linejoin="round">
    <path d="M0-1L-6-11L0-14L6-11Z" fill="#829E9E"/><path d="M0-4L-5-9L0-12L5-9Z" fill="#FFC068"/>
    <path d="M0-2C-9-7-2-13 1-8Q4-9 4-6L0-2" fill="#B6435E"/><path d="M0-2L0-8 3-6Z" fill="#EF9094" stroke="none"/>
  </g></defs>
  <circle cx="15" cy="15" r="14" fill="#FAD19D" stroke="#573844"/>
  ${Array.from({length:8},(_,i)=>reuse('petal','translate(15 15) rotate('+45*i+')')).join('')}
  <circle cx="15" cy="15" r="3.8" fill="#FFD99F" stroke="#573844"/><circle cx="15" cy="15" r="1.8" fill="#CA4953"/>`;
  const pane=studioArt(18,6,'<path d="M0 3L5 0H13L18 3L13 6H5Z" fill="#83ABAC" stroke="#68424A"/><path d="M5 3L9 0L13 3L9 6Z" fill="#F8BD70" stroke="#68424A"/>');
  const fruit=`<g fill="#57865A">
    <path d="M18 11Q25-1 36 6Q31 12 18 11M23 11Q34 9 39 18Q31 18 23 11"/><path d="M22 11L34 5" fill="none" stroke="#234F39"/>
    <path d="M3 6L3 1 8 4 11 1 10 6Q22 2 25 14C28 27 6 30 3 18Q1 14 5 8Z" fill="#AB2644" stroke="#741436" stroke-width="1"/>
    <circle cx="16" cy="15" r="10" fill="#FFE7C1"/>
    ${[[11,11],[16,10],[21,11],[9,15],[14,15],[19,15],[23,15],[12,19],[17,20],[21,19]].map(([x,y])=>'<g transform="translate('+x+' '+y+')"><path d="M0-2L2-1V1L0 2-2 1-2-1Z" fill="#CF2245"/><path d="M-1 1V-1L1-1Z" fill="#FF977C"/></g>').join('')}
    <path d="M4 13Q4 9 9 8M13 5L18 6" stroke="#FFA292" stroke-width="1.4" fill="none"/>
  </g>`;
  const gems=`<defs>${spark}<g id="jewel" stroke="#981538" stroke-width=".55"><path d="M-4 0L-2-4H2L4 0 0 5Z" fill="#C5133C"/><path d="M0 5L2-1H4M-4 0L-2-1 0 5" fill="#8C103E"/><path d="M-4 0L-2-4H2L-2-.5Z" fill="#FF8D9F"/></g></defs>
    ${reuse('jewel','translate(10 6) rotate(30) scale(.75)')}${reuse('jewel','translate(20 11) rotate(55)')}${reuse('jewel','translate(5 15) rotate(-20) scale(.65)')}${reuse('spark','translate(17 4) scale(.75)')}`;
  const silver=`<defs><linearGradient id="frost" x2=".25" y2=".95"><stop stop-color="#7590A6"/><stop offset=".43" stop-color="#FEFFFF"/><stop offset=".68" stop-color="#778FA6"/><stop offset="1" stop-color="#BBD8E4"/></linearGradient>
    <path id="curl" d="M27 8C20 0 12 2 13 6S20 8 17 6Q25 5 24 9C21 9 21 13 15 10S6 7 1 12Q6 4 12 7C8 2 20-4 27 8M27 6C24 3 26 0 27 0Q30 2 27 6" stroke="#667D92" stroke-width=".6" fill="url(#frost)"/></defs>
    ${reuse('curl','')}${reuse('curl','translate(54 0) scale(-1 1)')}
    <ellipse cx="27" cy="8" rx="3" ry="4" fill="#6B90B9" stroke="#FBFCFF"/><ellipse cx="26" cy="7" rx="1" ry="1.6" fill="#CDEBFA"/>`;
  const tulip=(x,y,r,c)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 1L0 14Q-7 9-5 6Q-2 8 0 12Q1 5 7 4Q4 12 0 14" fill="#51835F" stroke="#51835F" stroke-width=".9"/>
    <path d="M-4-6L-2-4 0-7 2-4 4-6Q5 2 0 2Q-5 1-4-6" fill="${c}"/><path d="M-3-4Q1-1 0 1Q-4 0-3-4" fill="#FFDDD2"/></g>`;
  const bouquet=tulip(20,7,15,'#EF665A')+tulip(10,10,-20,'#DA4250')+tulip(28,11,32,'#F8A743')+
    '<path d="M14 16L22 21M15 20L21 17M17 18C7 12 8 22 17 18C29 12 24 23 17 18" stroke="#CA7453" stroke-width="1.4" fill="none"/>';
  const sprout='<path d="M4 8C16 6 19 10 23 15Q20 14 18 10Q25 9 30 3Q16 5 18 10Q15 2 8 3Q10 6 17 10" fill="#608B58"/><path d="M2 4L5 2 9 4 9 10Q0 12 2 4" fill="#F6A598"/><path d="M3 4L8 8" fill="none" stroke="#FFF0CD"/>';

  return [
    artSkin('pearl','珍珠项链','FCE8EF 573549 D597AD F7E8E8','17px 17px 7px 7px',
      'padding-block:10px 19px!important;box-shadow:inset 0 2px #FFFFFF99,0 2px 4px #AE879733;'+
      backdrop('linear-gradient(130deg,#FFFFFF66,transparent 50%,#CCD8FF40)'),
      band('bottom',48,16,pearls),lip(bow,35,22,'bottom',-6)),
    artSkin('linen','法式亚麻','EEE2CB 4B4230 AA7E50 E2D9C9','4px',
      'padding-block:12px 18px!important;border-style:dashed!important;outline:2px solid var(--paper);'+
      backdrop(stitch+' top 3px right 5px no-repeat,repeating-linear-gradient(0deg,#7145210A 0 1px,transparent 1px 3px),repeating-linear-gradient(90deg,#FFFFFF40 0 1px,transparent 1px 3px)'),
      'inset:3px;border:1px dotted #99795588;border-radius:2px',mark('right:-4px;bottom:-7px',35,27,lavender)),
    artSkin('luna','月相观测站','1E244A F9F4DC 777CB0 D8DDE7','42px 42px 9px 9px / 18px 18px 9px 9px',
      'padding-block:20px 14px!important;border:0!important;'+backdrop(orbital+' top repeat-x,radial-gradient(ellipse at 50% 0,#8290EB4A,transparent 75%),linear-gradient(to top,#C570A138,transparent 26px)'),
      lip(moons,68,16,'top',2),'bottom:1px;right:6px;left:3px;height:14px;'+motif(62,14,stars,'right center')),
    artSkin('peacock','孔雀殿','084952 FFF6D5 CFA96B D6E8E2','18px 3px 25px 3px',
      'padding-block:12px 20px!important;box-shadow:inset 0 0 0 3px #0A253839,inset 0 0 0 4px #D7B97866;'+
      backdrop('linear-gradient(125deg,#0ABB9438,transparent 50%,#12104646)'),
      'bottom:2px;left:0;right:16px;height:8px;background:'+plumeEdge+' left repeat-x',mark('right:-6px;bottom:-7px',53,28,fan)),
    artSkin('tiara','加冕礼','5A203F FFF4D3 E2B56F F0D9E1','11px 11px 20px 20px',
      'padding-block:15px 12px!important;border-top-width:2px!important;box-shadow:inset 0 0 0 3px #32132B6B,inset 0 0 0 4px #F3BD6677;'+
      backdrop('radial-gradient(ellipse at 50% 0,#DA555940,transparent 70%)'),
      lip(crown,48,20,'top',-8),lip(regalFoot,48,13,'bottom',-4)),
    artSkin('glassrose','玫瑰花窗','FFF2CE 4A2736 69404A E8D7C7','16px 3px',
      'padding-block:16px!important;box-shadow:inset 0 0 0 3px #E9B373,inset 0 0 0 4px #704441;'+
      backdrop(pane+' top repeat-x,'+pane+' bottom repeat-x,linear-gradient(125deg,#ED7C9122,transparent 45%,#48ABBC26)'),
      mark('top:-6px;left:-6px',23,23,'<g transform="scale(.76)">'+rose+'</g>'),mark('bottom:-6px;right:-6px',23,23,'<g transform="scale(.76)">'+rose+'</g>')),
    artSkin('ruby','石榴切面','FFF5F1 6A1533 C73759 F1D8D6','3px 14px',
      'padding-block:14px 19px!important;border:0!important;'+
      backdrop('linear-gradient(90deg,transparent 22px,var(--rim) 25px,transparent 88%) bottom 4px left/100% 1px no-repeat,linear-gradient(135deg,#F5ACB030,transparent 30%)'),
      mark('left:-6px;bottom:-7px',40,27,fruit),mark('top:-5px;right:-4px',26,20,gems)),
    artSkin('mirror','银镜回廊','E2EBF4 324460 788CA3 D7E0E8','22px 22px 22px 22px / 13px 13px 13px 13px',
      'padding-block:14px!important;box-shadow:inset 0 0 0 2px #FFFFFFA8,inset 0 0 0 3px #748DA640,0 2px 3px #5C779A42;'+
      backdrop('linear-gradient(121deg,transparent 12%,#FFFFFF44 12% 18%,transparent 18% 21%,#FFFFFF3D 21% 24%,transparent 24% 69%,#FFFFFF3D 69% 84%,transparent 84%)'),
      lip(silver,54,14,'top',-6),lip(silver,54,14,'bottom',-6)+';transform:rotate(180deg)'),
    artSkin('tulip','郁金香圃','FFF4E3 613836 C9705A E0E8CF','23px 4px',
      'padding-block:12px 17px!important;border:0!important;border-bottom:1px solid var(--rim)!important;'+
      backdrop('linear-gradient(0deg,#F0A2662B,transparent 21px),linear-gradient(125deg,#9BC17E3B,transparent 32%)'),
      mark('left:-3px;top:-5px',31,16,sprout),mark('right:-4px;bottom:-6px',37,23,bouquet))
  ];
}
