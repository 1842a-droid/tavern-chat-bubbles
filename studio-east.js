// Margins carry the illustrations. The printed paper underneath remains a CSS
// surface, so motif sizes don't change with line count, avatar, or font.
export function eastSkins({artSkin,studioArt,motif,lip,backdrop}){
  const repeat=(n,paint)=>Array.from({length:n},(_,i)=>paint(i)).join('');
  const g=(transform,art)=>'<g transform="'+transform+'">'+art+'</g>';
  const at=(x,y,art)=>g('translate('+x+' '+y+')',art);
  const p=(d,c)=>'<path d="'+d+'" fill="'+c+'"/>';
  const l=(d,c,w=1)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
  const o=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
  const pair=(w,art)=>art+g('translate('+w+' 0) scale(-1 1)',art);
  const art=(w,h,svg,pos)=>pos+';width:'+w+'px;height:'+h+'px;max-width:calc(100% + 5px);'+motif(w,h,svg)+';background-size:contain';
  const paper=(t,b,css='')=>'padding-block:'+t+'px '+b+'px!important;'+css;
  const flower=(n,r,c,mid)=>repeat(n,i=>g('rotate('+(360*i/n)+')',p('M0 1Q-5 -4 -1 -6L0 -5L1 -6Q5 -4 0 1',c)))+o(0,0,r,mid);
  const leaf=(x,y,a,s,c)=>g('translate('+x+' '+y+') rotate('+a+') scale('+s+')',p('M0 0Q4 -5 12 -2Q6 2 0 0',c));
  const glint=(x,y,c)=>at(x,y,p('M0-3Q.4-.6 2 0Q.4.5 0 3Q-.4.5-2 0Q-.4-.5 0-3',c));

  // A gilt proscenium with a shell fan and a pair of knotted swags.
  const gold='#F3C574',velvet='#AD3343';
  const fan=pair(60,p('M30 15L14 11L20 9L19 5L25 7L25 3L30 7Z','#60203D')+
    l('M29 15L14 11L20 9L19 5L25 7L25 3L30 7M25 7L28 12L20 9M16 8L8 8L5 11H0',gold,.95)+
    o(9,4,1.1,gold)+glint(3,7,'#FFF1C7'))+
    p('M30 1L34 9L30 15L26 9Z',gold)+p('M30 4L32 9L30 12L28 9Z','#D52D4C');
  const swag=p('M0 0H31Q27 8 8 10Q5 16 8 21L0 29Z',velvet)+
    p('M0 0Q9 6 26 1Q11 8 4 7L12 1Q9 7 2 10L3 24H0Z','#74142D')+
    l('M0 12Q21 13 32 0M3 13L6 21M1 15L2 24',gold,1.25)+o(5,12,2.5,'#FBDE96');
  const curtain=studioArt(33,29,swag),curtainR=studioArt(33,29,g('translate(33 0) scale(-1 1)',swag));

  // Cherry float and a spoon on a cream-soda counter.
  const soda=l('M24 13L30 2L35 1','#774135',1.6)+
    p('M12 9L32 9L28 22Q26 26 23 26V29H28L30 31H14L16 29H21V26Q17 26 16 22Z','#663933')+
    p('M14 11L30 11L26 22Q22 28 18 22Z','#83D4AD')+
    p('M16 15L24 23L28 15L28 20L23 25L18 22Z','#298875')+
    o(20,8,6.7,'#794532')+o(20,8,5.5,'#FFEABC')+o(18,6,2,'#FFFDDF')+
    l('M13 11H31M16 12L19 20','#FFFCE1',1.5)+o(24,17,1,'#FBF1AE')+o(22,20,.7,'#FFFBEF')+
    l('M28 9Q31 3 25 1','#593226')+o(28,9,3.5,'#BD3133')+o(27,8,1,'#FFE2AA')+
    glint(8,16,'#D9973F')+glint(36,20,'#D9973F');
  const awning=studioArt(20,10,p('M0 0H20V5Q15 13 10 5Q5 13 0 5Z','#704035')+
    p('M0 0H10V4Q5 11 0 4Z','#A54132')+p('M10 0H20V4Q15 11 10 4Z','#FFDA96'));

  // Overlapping shells retain a constant pitch as the bubble grows.
  const crest=(x,y,c)=>at(x,y,p('M-13 0A13 13 0 0 1 13 0Z',c)+
    repeat(4,i=>{const r=12-3*i;return l('M-'+r+' 0a'+r+' '+r+' 0 0 1 '+(2*r)+' 0','#BEE3D3',1.2);}));
  const sea=studioArt(52,22,repeat(3,j=>repeat(3,i=>crest(i*26-(j%2)*13,14+j*6,['#428C9A','#25687F','#174A68'][j]))));
  const ship=o(39,10,9,'#EB6145')+p('M15 20L28 2L28 20Z M30 6L39 20H30Z','#FFF4C7')+
    l('M28 2V22M10 21Q25 25 44 21','#F8D785',1.4)+p('M8 19Q20 24 46 19L41 25H16Z','#C57942')+
    l('M1 8Q4 7 6 10Q6 7 10 6M9 3Q11 2 13 5L16 2','#D0EADA');

  // Underglaze peony with a scroll of small vine leaves.
  const cobalt='#1B4685',blue='#547FC0';
  const peony=l('M0 27Q13 11 31 11C52 12 49 1 43 4C36 7 49 11 51 8Q57 7 59 4M11 16Q2 14 4 7Q6 2 9 8',cobalt,1.2)+
    leaf(33,11,-45,.95,blue)+leaf(36,11,15,.8,cobalt)+leaf(13,15,-120,.7,cobalt)+leaf(9,19,68,.78,blue)+
    at(23,10,g('scale(1.65)',flower(8,2,cobalt,'#E6F2FF'))+g('rotate(18) scale(1.4)',flower(8,1,'#A0BCE4',cobalt))+
    flower(6,2,blue,'#FFFDEC')+g('scale(.65)',flower(5,1,cobalt,'#F9F5CB')))+
    o(54,5,1.2,blue)+o(2,19,1,cobalt)+o(33,16,1,cobalt);

  // Brush silhouettes and negative cuts, with the boat following the near shore.
  const mountains=p('M0 19L15 14L25 15L39 6L44 7L50 4L60 10L67 8L82 13L99 11L111 17L127 8L153 16L168 13L182 16L201 10L220 17V25H0Z','#C7CCC2')+
    p('M0 15L12 11L20 8L24 10L29 8L43 16L52 14L64 19L78 18L103 21L130 17L165 20L192 16L198 10L207 12L220 9V27H0Z','#899994')+
    p('M0 11L9 15L18 14L36 20L67 21L45 23L23 22L4 25H0ZM220 11L214 13L210 17L203 16L178 21L142 23L163 25L220 22Z','#394744')+
    l('M2 17L17 18L29 21M15 22L38 21M52 20L85 21M106 22L136 20L151 22M183 19L201 18','#EDF0E7',1.1)+
    p('M104 17Q111 20 124 17L119 20H108Z M111 18Q110 13 115 14L119 18Z','#2B373A')+
    l('M109 16L101 22M72 10Q75 9 77 12L81 9M82 6L85 8L89 5M115 23H143M94 22L108 21','#394744',.75)+
    o(108,14,1.5,'#263330');
  const seal=p('M1 1L14 0L15 14L2 15Z','#BF452F')+
    l('M4 4H7V7H4V11H6V9M9 3V7H12V4H11M10 12V9H12V12','#FAF6E8',1.25);
  // Bookbinding holes and jade knot attached to a folded silk corner.
  const stitch=studioArt(10,17,o(7,5,2,'#324239')+l('M0 5H7L7 22','#FADE9D',1.3));
  const cord=l('M22 0L12 10L20 17L27 11L19 5L15 10L21 14L24 11L20 8L16 11L13 13L9 14Q2 14 5 11Q6 9 12 10L21 11L30 10Q35 10 33 13Q30 17 23 11M20 16V23','#9E3824',1.7)+
    o(20,19,3,'#2C776B')+o(19,18,1,'#D4F5CB')+p('M18 22L22 22L27 35L16 37Z','#C55430')+
    l('M17 24L23 23M20 26L21 36M22 26L24 35','#F5B956');
  const lotus=p('M3 9L15 14L22 10L28 14L41 9L33 20H10Z','#C75332')+
    pair(44,p('M1 11Q6 10 9 13Q9 5 12 4Q16 4 22 20Q9 21 1 11','#E7AB5F')+
    p('M5 13Q13 13 16 18Q10 18 5 13M11 7Q16 9 18 16Q11 13 11 7','#216A69')+
    l('M1 18Q12 23 21 19','#FFDFA0'))+
    p('M22 1Q32 11 22 20Q10 10 22 1Z','#FBE6A0')+
    p('M22 4Q29 12 22 18Q14 12 22 4Z','#B93228')+o(22,11,2.8,'#F9B257');
  const braid=studioArt(34,11,p('M0 0H34V11H0Z','#164B4C')+
    l('M0 6L9 1L17 6L26 1L34 6M0 6L9 10L17 6L26 10L34 6M0 1H34M0 10H34','#F4CD8D',.9)+
    p('M5 6L9 3L13 6L9 8ZM22 6L26 3L30 6L26 8Z','#E37443'));
  const bambooBranch=l('M63 1L53 6L34 11L20 9L11 13M56 5L49 14L42 18M34 10L26 5H13','#2D685A',1.2)+
    leaf(50,6,169,1.45,'#345849')+leaf(54,6,90,1.65,'#418772')+leaf(52,10,131,1.8,'#32634F')+
    leaf(28,6,200,1.6,'#669673')+leaf(31,10,160,1.54,'#305D4C')+leaf(48,14,164,1.98,'#96B382')+
    leaf(21,9,190,1.6,'#57875C')+leaf(57,5,69,2,'#AAC599');
  const lattice=l('M2 0V21H25M6 0V8H15V17H25M2 12H11V21M6 12V17H11M11 17H15','#437463',1.35)+
    at(18,9,g('scale(.76)',flower(5,1.6,'#D27251','#FFFADC')));

  // Alternating blossoms taper as they hang away from the arch.
  const raceme=(x,y,n)=>at(x,y,l('M0 0L1 '+(n*3),'#568567',.8)+repeat(n,i=>
    g('translate('+(i%2?1:0)+' '+(i*3)+') scale('+(i%2?1:-1)+' 1) scale('+(1-i/(n+2))+')',
    p('M0 0C4 -5 8 0 6 5Q1 5 0 0',['#68548B','#8271B3','#A885CA','#A395D5'][i%4])+l('M1 1L4 3','#E9D7FF',1))));
  const wisteria=l('M1 7Q16 -2 31 5T64 5','#705761',1.6)+raceme(8,6,8)+raceme(17,4,6)+raceme(27,5,7)+
    raceme(37,7,4)+raceme(46,7,5)+raceme(54,7,3)+leaf(24,3,17,1,'#448067')+
    leaf(23,4,161,1,'#679773')+leaf(40,7,-10,1.2,'#75A477')+leaf(50,6,26,1.1,'#488660');
  const butterfly=g('translate(12 10) rotate(-22)',pair(0,p('M0 0C0 -8 10 -11 10 -7Q9 -2 5 0Q9 6 3 6Q0 6 0 0','#7658AD')+
    p('M2 0Q3 -6 8 -7Q8 -3 2 0M1 1Q5 1 5 4Q3 6 1 1','#D4B3EB'))+l('M-3 -5L0 -2V5M0 -2L3 -5','#56385D'))+
    glint(26,3,'#B9914F')+o(30,10,1,'#7658AD');

  // Two stationery prints inspired by the vermilion and celadon papers.
  const blossoms=l('M0 26Q5 7 21 7L29 3L46 6L57 2M5 17L5 8L11 1M17 8L30 13','#C4653E',1.3)+
    leaf(20,8,-30,1,'#E39E55')+leaf(44,6,30,.95,'#DB6946')+
    at(11,10,g('scale(1.38)',flower(5,1.5,'#DC5747','#FFE4A0')))+
    at(31,10,flower(5,1.5,'#F48D6A','#FFF6DA'))+at(40,5,g('scale(.7)',flower(5,2,'#B44223','#FFF6DA')))+
    p('M22 12Q22 16 26 16Q26 13 22 12M58 6Q55 7 55 11Q59 9 58 6','#E49369');
  const pond=p('M3 20Q1 16 10 15Q21 13 29 17L17 18L30 19Q14 25 3 20M24 24Q27 19 46 20L38 22L52 21Q55 27 24 24','#216D69')+
    l('M27 23Q27 20 22 9M4 26H13M11 28H42M47 17H57','#418E7D')+
    p('M22 15Q9 14 10 4L17 7L19 1Q23 4 24 8L32 3Q34 14 22 15','#DB5F57')+
    p('M22 14Q28 7 38 10Q35 16 22 14M21 14Q9 17 6 9Q16 7 21 14','#F38D70')+
    p('M21 14Q15 11 20 3Q25 6 21 14','#FFEAB9')+o(47,7,5,'#F2AD70');
  return [
    artSkin('revue','大正 · 歌剧座','541934 FFF1CE E1AC5B F1DAD7','10px 10px 2px 2px',
      paper(16,11,'box-shadow:inset 0 0 0 2px #4D1428,inset 0 0 0 3px #C68640;'+
        backdrop(curtain+' left top no-repeat,'+curtainR+' right top no-repeat,linear-gradient(90deg,#900D351F,transparent 43%,#900D351F)')),
      lip(fan,60,16,'top',-6),'left:6px;right:6px;bottom:3px;height:4px;background:radial-gradient(circle,#FFDE8C 1px,transparent 1.4px) center/8px 4px'),
    artSkin('kissaten','银座喫茶','FFEDCA 59342B 814335 E7D1BD','3px 3px 14px 14px',
      paper(14,20,'box-shadow:inset 0 -4px #A94630,inset 0 -6px #E9B060;'+backdrop('linear-gradient(90deg,#DC994014 50%,transparent 50%) 0 0/12px 100%')),
      'left:0;right:0;top:0;height:10px;background:'+awning+' center top repeat-x',
      art(34,25,g('scale(.77)',soda),'bottom:-6px;right:-5px')),
    artSkin('seigai','青海波','154563 FFF7D6 418394 D7EBE5','15px 15px 5px 5px',
      paper(10,30,'border:0!important;box-shadow:inset 0 1px #EAC06F;'),
      art(55,26,ship,'right:2px;bottom:6px'),
      'left:0;right:0;bottom:0;height:18px;border-radius:0 0 5px 5px;background:'+sea+' center top repeat-x'),
    artSkin('porcelain','青花瓷','FAFDFF 1F3F74 315A94 D3E4F2','18px 4px',
      paper(18,18,'box-shadow:inset 0 0 0 2px #FCFFFF,inset 0 0 0 3px #577EA9;'+backdrop('linear-gradient(150deg,#DEEAF569,transparent 45%,#B4D2EB42)')),
      art(61,28,peony,'left:-4px;top:-6px'),art(61,28,peony,'bottom:-6px;right:-4px')+';transform:rotate(180deg)'),
    artSkin('inkwash','泼墨留白','F8F6EE 273734 BFC2B2 E7E9E2','0px',
      paper(12,28,'border:0!important;box-shadow:inset 0 1px #405A4F62;'),
      art(16,16,seal,'top:-5px;right:-4px')+';transform:rotate(6deg)',
      'bottom:0;left:0;right:0;height:27px;background:'+studioArt(220,27,mountains)+' 50% bottom/auto 27px repeat-x'),
    artSkin('bamboo','青简书','EBE9C9 2D4F3E 54705A DDE3CF','2px 5px 5px 2px',
      paper(14,11,'border:0!important;box-shadow:1px 2px #B8995D,2px 4px #4B6653;'+backdrop('linear-gradient(90deg,#516A52 9px,transparent 9px),repeating-linear-gradient(90deg,#91642D12 0 1px,transparent 1px 17px)')),
      'left:0;top:0;bottom:0;width:10px;background:'+stitch+' center repeat-y',
      art(25,26,g('translate(-1 0) scale(.68)',cord),'top:-6px;right:-7px')),
    artSkin('brocade','敦煌织锦','883C31 FFEFC8 EDB75E E9D3BB','4px',
      paper(12,17,'box-shadow:inset 0 0 0 2px #266561,inset 0 0 0 3px #EBB659;'+backdrop('radial-gradient(circle,#FADE8116 1px,transparent 1px) 0 0/6px 6px')),
      'left:0;right:0;bottom:0;height:11px;background:'+braid+' center repeat-x', lip(lotus,44,23,'bottom',-5)),
    artSkin('jade','竹影小窗','EFF6EA 24463A 5B8976 D1E3D9','1px 14px',
      paper(14,15,'border:0!important;box-shadow:inset 0 1px var(--rim),inset 0 -1px var(--rim);'+backdrop('linear-gradient(120deg,#8CAF7D26,transparent 30%,#ACCEA33D)')),
      art(56,22,bambooBranch,'right:-5px;top:-7px')+';background-position:top right',
      art(21,19,lattice,'bottom:-1px;left:-1px')),
    artSkin('wisteria','藤花回廊','F6F1FD 4F3767 9783BD E7E4F5','2px 20px 2px 20px',
      paper(20,12,'border:0!important;box-shadow:inset 0 1px var(--rim),inset 0 -2px #CBB3E3;'+backdrop('linear-gradient(#C1A3E55C,transparent 21px)')),
      art(65,30,wisteria,'top:-8px;left:-4px')+';background-position:top left',
      art(32,21,butterfly,'bottom:-7px;right:-5px')),
    artSkin('kasumi','春霞素笺','FFF2E3 783B30 C2492E F4DAD0','1px',
      paper(13,10,'border:0!important;box-shadow:inset 0 1px var(--rim),inset 0 -1px var(--rim);'+
        backdrop('linear-gradient(#BB482B,#BB482B) 0 3px/100% 1px no-repeat,linear-gradient(#BB482B,#BB482B) 0 calc(100% - 3px)/100% 1px no-repeat,repeating-linear-gradient(45deg,#CE794309 0 1px,transparent 1px 4px)')),
      art(60,25,blossoms,'top:-8px;left:-4px')+';background-position:top left',art(16,16,seal,'right:5px;bottom:-6px')),
    artSkin('lotusLetter','碧池菡萏','DBEDE2 235456 559488 E7D9BB','19px 19px 19px 3px',
      paper(10,23,'border:0!important;'+backdrop('radial-gradient(ellipse at 30% 0,#FFFBDECA,transparent 90%),linear-gradient(0deg,#7DBCAF66,transparent 23px)')),
      'left:8px;right:10px;bottom:5px;height:5px;border-block:1px solid #5FA69881',
      art(58,29,pond,'bottom:-6px;left:-5px')),
  ];
}
