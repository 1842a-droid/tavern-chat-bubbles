// Graphic treatments for text: keep the print edges at their native scale.
export function printSkins({artSkin,studioArt,backdrop,motif}) {
  const p=(d,c)=>'<path d="'+d+'" fill="'+c+'"/>';
  const l=(d,c,w=1)=>'<path d="'+d+'" stroke="'+c+'" fill="none" stroke-width="'+w+'" stroke-linecap="round"/>';
  const at=(x,y,s,a,art)=>'<g transform="translate('+x+' '+y+') rotate('+a+') scale('+s+')">'+art+'</g>';
  const mirror=art=>art+'<g transform="scale(-1 1)">'+art+'</g>';
  const icon=(w,h,css,art)=>css+';width:'+w+'px;height:'+h+'px;'+motif(w,h,art);
  const star=(x,y,c,s=1)=>at(x,y,s,0,p('M0-7Q1-1 6 0Q1 1 0 7Q-1 1-6 0Q-1-1 0-7Z',c));
  const evening='#242154',shell='#fff9dc',rose='#fa4b81',azure='#196de2';
  // Screen-printed skyline: the mast and power lines sit against the sky, not over the copy.
  const skyline=studioArt(230,26,
    '<circle cx="163" cy="16" r="10" fill="#fffab0"/>'+
    p('M0 19L16 15 29 17 47 13 75 19 103 18 131 20 167 17 180 18 202 12 215 15 230 19V26H0Z','#8461d3')+
    p('M0 23L28 20 37 21 70 19 99 21 122 22 135 18 139 18 139 15 150 15 155 19 173 20 200 16 218 20 230 23V26H0Z',evening)+
    l('M0 5Q68 21 116 6T230 5M0 11Q50 16 116 8T230 11',evening,.65)+
    l('M116 1V24M108 5H124M110 8H122M110 3V5M122 3V5M116 5L111 20M116 5L120 23',evening,1.15)+
    l('M134 4l3 1 3-2m-10 5 2 .5 2-1',evening,.85)+star(73,6,shell,.7));
  const dots='radial-gradient(#ffffff77 .65px,transparent .9px) 0 0/3px 3px';
  const swell=studioArt(124,21,p('M0 12C30 14 43-3 64 8S103 5 124 12V21H0','#4edccc')+
    p('M0 14C16 17 33 5 69 15Q90 20 124 14V21H0','#217f99')+
    l('M0 14C30 13 35 2 62 12S90 14 124 14',shell,1.7)+
    p('M19 12L32 0 30 12Z',shell)+p('M33 3L39 12H32Z','#ff6641')+p('M16 13L42 12 38 15 21 16Z','#10587b')+
    l('M54 18h8m22 1h14m7-2h2',shell,1));
  const butterfly=mirror(p('M0 2C-2-5-10-9-10-5Q-10-1-6 1Q-10 5-5 7Q-1 7 0 2','#2b4fea')+
    p('M-8-4Q-4-4-1 2Q-8-1-8-4M-2 3Q-3 7-6 5Q-6 3-2 3','#87beff')+
    l('M0 4Q-1-2-3-4','#2c35a7',.9));
  const ribbon=mirror(p('M0 0L-11-6Q-15-4-12 6L-3 3 -6 12 -1 10 1 3Z','#232335')+
    l('M-9-2l7 3M-10 2l4-.5','#686879'))+'<circle r="3" fill="#19192c"/>'+star(0,0,'#ffffff',.38);
  const cherry=at(12,17,1,0,p('M0-4C-8-8-7 6 0 6C8 5 7-8 0-4','#e31e46')+l('M-3 0q0-2 2-2','#ffffff',1.4));
  const pair=cherry+at(12,-3,1,0,cherry)+l('M12 13Q15 6 21 2Q25 5 24 10','#45343a',1.3)+
    p('M21 3Q13-3 10 3Q16 8 21 3M21 3Q25 0 33 4Q24 10 21 3','#489478');
  const sparkle=star(8,11,'#1ec6d4')+star(17,5,'#fa4c8a',.63)+star(26,8,'#ffca3f',.46)+star(3,4,'#4a64d2',.31);
  const plane=p('M1 6L28 1 16 19 11 11Z','#fafbff')+p('M11 11L28 1 9 15Z','#88a8d7')+
    l('M1 6L28 1 16 19 11 11 1 6M11 11L28 1M10 10L9 15 13 13','#315e9c',1.1);
  return [
    artSkin('lastSignal','落日频段','292969 FFF9E8 272664 D0C9FA','2px 12px 2px 2px',
      'border:0!important;padding-block:13px 28px!important;box-shadow:2px 2px #ff668f;'+
      backdrop('linear-gradient(115deg,#27197000 45%,#373aa26b),linear-gradient(16deg,#c7478a77,transparent 49%),radial-gradient(#f7dbfe20 .7px,transparent .9px) 0 0/4px 4px'),
      'inset:0 0 auto;height:6px;border-radius:inherit;background:linear-gradient(95deg,#3fc5ff 24%,#ffb6eb 50%,#ff4fa1 78%,#ffe39b);clip-path:polygon(0 0,100% 0,100% 40%,78% 100%,61% 63%,23% 98%,0 64%)',
      'inset:auto 0 0;height:26px;border-radius:0 0 2px 2px;background:'+skyline+' 56% 100% repeat-x,'+dots+',linear-gradient(180deg,#457cfa,#f790e0 37%,#ffa16a 85%)'),
    artSkin('sailClub','苏打海岸','FFF9D9 124C56 189D9B C8F2EA','3px 13px 3px 3px',
      'border:0!important;padding-block:13px 22px!important;box-shadow:inset 3px 0 #7ee1cd,2px 2px 0 #189d9b;'+
      backdrop('linear-gradient(155deg,#d8ffea 0%,transparent 40%),radial-gradient(#2fa89e17 .7px,transparent .8px) 2px 2px/4px 4px'),
      'inset:-3px 2px auto;height:11px;background:radial-gradient(circle at 72% 7px,#ff694d 4px,transparent 4.5px),repeating-linear-gradient(115deg,#17b5ac 0 6px,transparent 6px 8px) top left/58% 6px no-repeat',
      'inset:auto 0 0;height:21px;background:'+swell+' left bottom repeat-x'),
    artSkin('cobaltWings','蓝蝶来信','F5F9FF 253E82 A9BDF1 DCE9FF','15px 3px 15px 3px',
      'padding-block:10px 11px!important;border:0!important;box-shadow:inset 0 0 0 1px #9bb9f785;'+backdrop('linear-gradient(130deg,#848aff12,transparent 50%,#b3d8ff38)'),
      icon(32,21,'top:-8px;left:-6px',at(12,10,1,29,butterfly)+star(26,9,azure,.55)),
      icon(33,20,'bottom:-6px;right:-6px',at(22,11,.9,-32,butterfly)+at(6,9,.42,23,butterfly))),
    artSkin('sugarNoir','黑糖蝴蝶结','FFEBF3 50223D 322835 F5DAE7','14px',
      'padding-block:12px 10px!important;box-shadow:1px 2px #291d2e;'+backdrop('linear-gradient(#ffffff84 30%,transparent 30%) 0 0/7px 7px,linear-gradient(90deg,#ffffff69 30%,transparent 30%) 0 0/7px 7px'),
      icon(30,20,'top:-8px;right:2px',at(15,7,1,10,ribbon)),
      icon(26,17,'bottom:-7px;left:-2px',star(6,6,'#1e2439',.74)+p('M17 6C7-1 9 11 17 15Q31 5 22 3Q19 3 17 6','#ec568d'))),
    artSkin('cherryPop','双生樱桃','FFF8F7 652333 C91E47 F9E0DC','5px 20px 4px 16px',
      'padding-block:11px 15px!important;border:0!important;'+backdrop('linear-gradient(90deg,#e5446c,transparent 70%) 5px 1px/72% 1px no-repeat,linear-gradient(270deg,#e5446c,transparent) right 3px bottom 1px/80% 1px no-repeat'),
      icon(36,24,'bottom:-8px;left:-7px',pair),
      icon(31,18,'top:-7px;right:0',at(15,7,.7,9,ribbon.replaceAll('#232335','#f92152').replaceAll('#19192c','#bc1b3b'))+star(2,10,rose,.34))),
    artSkin('spectrum','跳跳糖','FFFDFB 33365E 99CDE9 E4E9FA','10px',
      'padding-block:10px!important;border:0!important;box-shadow:inset 0 -2px #5b60eb14;'+backdrop('linear-gradient(145deg,#f994c61b,transparent 45%,#6adeec1f)'),
      icon(31,20,'top:-7px;left:-5px',sparkle),
      icon(31,20,'bottom:-6px;right:-5px',at(31,20,1,180,sparkle))),
    artSkin('airNote','纸飞机','F7FAFF 214971 869CBC E0E8F6','18px 6px 18px 6px',
      'padding-block:11px 15px!important;border:1px dashed var(--rim)!important;'+backdrop('linear-gradient(25deg,#fff9ed99,transparent 55%)'),
      'bottom:-3px;inset-inline:0;height:15px;'+motif(74,15,'<path d="M0 4Q20 16 34 9C51 0 28-1 32 6Q38 16 74 2" stroke="#688dc4" stroke-width="1" stroke-dasharray="3 2" fill="none"/>','bottom right 14px'),
      icon(30,20,'right:-4px;bottom:-5px',plane)),
  ];
}
