// Four miniature portraits painted in a 40 x 38 coordinate space.
export function moonSkins({artSkin,studioArt,motif,backdrop}) {
  const path=(d,fill,stroke='none',w=1)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-linecap="round" stroke-linejoin="round" stroke-width="'+w+'"/>';
  const line=(d,c,w=1)=>path(d,'none',c,w);
  const circle=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
  const move=(x,y,s,angle,body)=>'<g transform="translate('+x+' '+y+') rotate('+angle+') scale('+s+')">'+body+'</g>';
  const sym=body=>body+'<g transform="translate(40 0) scale(-1 1)">'+body+'</g>';
  const art=(w,h,anchor,drawing)=>anchor+';width:'+w+'px;height:'+h+'px;max-width:calc(100% + 10px);'+motif(w,h,drawing)+';background-size:contain';
  const white='#fffdf9',skin='#ffead9',ink='#463044',red='#d33555',midnight='#25213a';
  const sparkle=(x,y,c,k=1)=>move(x,y,k,0,path('M0-5Q.7-1 4 0Q.7.5 0 5Q-.6.5-4 0Q-.6-1 0-5Z',c));
  const bow=(x,y,k,a,c)=>move(x,y,k,a,
    path('M0-1Q-7-7-8-3L-7 5Q-4 5 0 2Q6 6 8 4L7-4Q4-5 0-1Z',c,ink,1.1)+
    line('M-5-1l4 2M5-1 1 1','#ffffff',.8)+circle(0,.5,2.2,ink)+circle(0,.5,1.65,c));
  const face=(iris,expression)=>{
    const eye=expression==='smile'?line('M10 23Q13 19 16 23',ink,2):
      path('M11 21Q14 18 16 21V24Q14 28 11 24Z',ink)+circle(13.65,23.6,1.8,iris)+
      circle(12.7,21.6,.94,white)+line('M10 20L12 21',ink,1.1);
    return path('M7 22Q5 10 20 10T33 22Q33 31 20 31T7 22Z',skin,ink,1.25)+
      sym(eye+line('M10 26h3','#f1a29c',1.7))+
      (expression==='smile'?path('M18 25Q20 26 22 25Q22 30 18 25Z','#bd495d',ink,.6):
        line('M18.7 26Q20 27 21.3 26',ink,1.05));
  };
  const paws=sym(path('M7 33Q6 29 10 29T13 34Q10 36 7 33Z',skin,ink,1.1));
  const hair=(fill,shade,style,iris,expression)=>{
    const length=style==='bob'?'M3 29Q3 3 20 5Q37 3 37 29L30 28 32 31H8L10 28Z':
      'M2 30Q6 24 4 18C3 0 37 0 36 18Q36 26 39 31Q35 36 29 31Q20 34 13 31Q6 36 2 30Z';
    return path(length,shade,ink,1.25)+face(iris,expression)+
      path('M5 26Q0 5 20 5Q38 4 35 27L31 23 30 17 27 19 23 14Q23 20 18 21L17 16Q13 20 10 19L8 27Z',fill,ink,1.15)+
      path('M6 18Q7 10 13 10Q9 14 9 19ZM27 11Q34 15 33 21L30 16Z',shade)+
      line('M10 13l2-1m2-1 4-1M30 14l1 1',white,1.5)+paws;
  };
  const gardener=hair('#eef7f4','#a9c4cc','bob','#38a87d','watch')+
    line('M9 9Q19 2 30 9',midnight,2.6)+bow(10,7,1.08,-24,midnight);
  const spirit=path('M7 20C-2 15 5 7 12 10Q20 13 21 1Q25 13 18 18Q13 23 7 20Z',white,'#5b9e8e',1.1)+
    line('M7 14v1m4-1v1',ink,1.5)+line('M8 17h2','#ffaca6',1.3);
  const katana=move(3,16,.98,-17,path('M0-2Q15 1 33-2V1Q13 3 0-2Z',white,'#325953',.9)+
    line('M33-4V4','#ae8b41',2)+line('M35 0H48',ink,3.6)+line('M36-1l2 2 2-2 2 2 2-2 2 2','#a1e4c6',1.05));
  const blossom=(x,y,s)=>move(x,y,s,10,Array.from({length:5},(_,i)=>move(0,0,1,i*72,
    path('M0 0Q-5-4-2-7L0-6 2-7Q5-4 0 0','#ffa4ba','#d86498',.55))).join('')+circle(0,0,1.5,'#ffe79a'));
  const ghost=hair('#ffccdf','#e892bb','waves','#96538b','smile')+
    path('M1 13Q4 0 20 4Q30 2 37 11L35 15Q27 10 20 11Q14 10 5 15Z','#9dcfea',ink,1)+
    line('M5 12L10 9 12 10 16 8 22 9 26 7 32 11','#e7faff',1.45)+
    path('M12 4L29 3 20 15Z',white,'#834a7e',.9)+line('M23 5Q17 4 18 8C19 12 24 7 21 7L20 7',red,1.4)+
    blossom(33,12,.68);
  const fan=move(24,22,1,-7,
    path('M0 0L-21-8Q-21-14-15-15Q-13-20-6-19Q0-24 6-19Q13-20 15-15Q21-14 21-8Z','#ffd5e4','#97446f',1)+
    path('M0 0L-18-7Q0-25 18-7Z','#9dd6eb')+
    Array.from({length:7},(_,i)=>move(0,0,1,-65+i*21.6,line('M0 0V-16','#ad7493',.8))).join('')+
    circle(0,-2,2,'#ffe699')+blossom(8,-13,.76))+blossom(47,10,.5);
  const sage=hair('#ffed9f','#e5a855','waves','#8756a4','smile')+
    path('M2 13Q1 7 7 7Q8 1 13 4Q17-1 23 3Q30 1 32 7Q37 6 38 14Q32 10 28 13Q23 9 20 12Q15 9 10 13Q6 10 2 13Z',white,ink,1.2)+
    line('M6 9Q14 5 28 8',red,2.4)+bow(30,8,.93,21,'#e95262')+sym(bow(6,24,.42,-30,red));
  const gap=studioArt(48,13,path('M0 6Q12-4 24 6T48 6Q36 17 24 6T0 6',midnight)+
    path('M3 6Q12 0 21 6Q12 12 3 6M28 7Q36 2 44 7Q36 13 28 7',white)+
    circle(11,6,3.4,red)+circle(11,6,2,midnight)+circle(37,7,3.1,red)+circle(37,7,1.7,midnight));
  const rabbit=move(0,10,.83,0,hair('#d5c2fa','#9f89d4','long','#f73c52','watch'))+
    path('M7 18Q0 6 4 2Q9-2 13 15Z M19 15Q25-2 33 6Q36 13 28 14L27 10 24 17Z',white,ink,1.15)+
    line('M7 6l3 9M22 14l4-6','#ff9caa',2.1)+line('M4 9l5-1M26 6l1 3',red,1.3);
  const pulse=studioArt(58,14,line('M0 7H16l3-3 3 6 3-9 3 12 3-9 3 3h24','#ed5475',1.25)+circle(46,7,2,'#ff92b2'));
  return [
    artSkin('youmu','魂魄妖梦','EBF7EC 17463E 417969 D0E9DE','13px 3px 14px 3px',
      'padding-block:22px 12px!important;box-shadow:inset 0 -3px #4b8f76;'+backdrop('linear-gradient(125deg,#2eb88224,transparent 40%),linear-gradient(-40deg,#adcab72f,transparent 50%)'),
      art(62,32,'left:-6px;top:-9px',move(1,0,.89,0,gardener)+move(38,4,.96,0,spirit)),
      art(53,20,'right:-4px;bottom:-8px',katana+sparkle(7,10,'#a88241',.7))),
    artSkin('yuyuko','西行寺幽幽子','FFF2F8 713856 CB89B3 E9E6F4','7px 17px',
      'padding-block:17px 23px!important;border:0!important;box-shadow:inset 0 2px #eab0cb,inset 0 -4px #95c5e7;'+backdrop('linear-gradient(to top,#a2d6f652,transparent 28px),radial-gradient(ellipse at 30% 0%,#ffd2e480,transparent 50%)'),
      art(57,25,'left:-5px;top:-7px',fan+blossom(53,20,.35)),
      art(61,34,'right:-5px;bottom:-8px',move(23,0,.93,0,ghost)+blossom(13,19,.8)+blossom(4,9,.44))),
    artSkin('yukari','八云紫','413057 FFF0DC DBB678 E4D9F3','3px 16px',
      'padding-block:23px 17px!important;box-shadow:inset 0 0 0 3px #2a1c45,inset 0 0 0 4px #fec98870;'+backdrop('repeating-linear-gradient(45deg,#9e79bf0e 0 7px,transparent 7px 14px)'),
      art(50,33,'right:1px;top:-9px',move(6,0,.9,0,sage)+sparkle(4,22,'#ffe6a3',.75)+sparkle(45,13,white,.65)),
      'inset:auto 3px -3px;height:18px;background:'+studioArt(18,18,bow(9,8,1,13,red))+' left bottom no-repeat,'+studioArt(18,18,bow(9,8,1,-13,red))+' right bottom no-repeat,'+gap+' center repeat-x'),
    artSkin('reisen','铃仙','F3EFFE 3D3167 7D71B4 E2E0F5','18px 5px',
      'padding-block:11px 31px!important;box-shadow:inset 0 -3px #7164ae;'+backdrop('repeating-linear-gradient(0deg,transparent 0 3px,#65429c09 3px 4px),linear-gradient(125deg,transparent 30%,#cec4ed66)'),
      'inset:auto 2px 3px 22px;height:14px;background:'+pulse+' left center repeat-x',
      art(42,40,'bottom:-9px;left:-5px',move(2,0,1,0,rabbit)+sparkle(38,19,'#f7678e',.95))),
  ];
}
