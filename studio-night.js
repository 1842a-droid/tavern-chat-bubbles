// The small illustrations have fixed optical sizes. Only the paper, rails
// and fine linework grow with the message.
export function nightSkins({artSkin,studioArt,backdrop,motif}) {
  const path=(d,fill,stroke='none',width=1)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round"/>';
  const line=(d,c,w)=>path(d,'none',c,w);
  const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
  const at=(x,y,art,s=1,a=0)=>'<g transform="translate('+x+' '+y+') rotate('+a+') scale('+s+')">'+art+'</g>';
  const pair=art=>art+'<g transform="scale(-1 1)">'+art+'</g>';
  const star=(x,y,r,c)=>at(x,y,path('M0-6Q.3-.4 4 0Q.3.4 0 6Q-.3.4-4 0Q-.3-.4 0-6Z',c),r/6);
  const ring=(x,y,r,c,width=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="'+c+'" stroke-width="'+width+'"/>';
  const inset=(pos,w,h,art)=>pos+';width:'+w+'px;height:'+h+'px;'+motif(w,h,art);
  const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const ivory='#fff4cf',brass='#e5bc74',navy='#232042';
  const eyes=at(31,12,
    pair(line('M0-6Q9-6 16 1Q20 4 25 1M10-3L13-7M5-5L7-10M17 2L20-1M12 4L16 6',brass,1.2))+
    path('M-16 1Q0-12 16 1Q0 15-16 1Z','#fbefd6','#3d2549')+
    dot(0,1,6.1,'#1c988f')+ring(0,1,4.8,'#62fbe2')+dot(0,1,4,'#301c45')+
    star(-1,1,3,ivory)+dot(3,-1,.95,'#ffffff')+line('M-16 1Q0-13 16 1',navy,1.6))+
    star(4,11,4,ivory)+star(58,11,4,ivory)+dot(31,1,1,brass);
  const shelf=repeat(5,i=>{
    const x=3+i*5,y=[6,3,8,5,7][i];
    return path('M'+x+' '+y+'h5V19h-5Z',['#eaa45b','#bd5438','#edcc87','#518377','#b66546'][i],'#4b3528',.7)+
      line('M'+(x+1)+' '+(y+2)+'h3M'+(x+1)+' 16h3',ivory,.7);
  })+path('M28 8l5-2 4 11-5 2Z','#a2af98','#4b3528')+line('M30 10l3-1m0 7 2-1',ivory)+
    path('M39 15h21v4H39zM44 11h14v4H44z','#bb6340','#452823')+path('M41 16h19v2H41zM46 12h12v2H46z',ivory)+
    path('M43 5Q49-4 55 5v2H43Z','#528b71',brass)+line('M49 7v3m-3 0h6m2-3v3',brass)+
    line('M1 20h62',brass,1.5);
  const flask=path('M17 4h7v7l8 10q2 4-3 4H12q-5 0-3-4l8-10Z','#19435c','#f6d19d',1.35)+
    path('M14 16Q18 14 22 16T27 16L31 22Q32 24 28 24H12Q9 24 11 21Z','#57d3c0')+
    line('M15 4h11m-11 3h11',brass,1.6)+line('M19 9v3l-5 7',ivory,1.2)+
    dot(21,20,1.5,ivory)+dot(24,13,1,'#7bebd7')+dot(24,22,.8,ivory)+ring(16,1.6,1,'#96e6db')+
    star(33,11,5,brass)+star(5,18,4,ivory)+dot(10,10,1,brass)+dot(37,17,1,brass);
  const feather=path('M3 22Q9 4 27 1L22 8 25 7 16 14 20 13Q15 17 6 19Z','#317878','#274f52')+
    path('M5 20Q14 9 27 1Q10 5 5 20Z','#5f9891')+line('M1 25Q10 13 22 5M10 15L12 9M14 12L18 11',ivory,.9);
  const wax=path('M6 5Q7 0 12 2Q16 0 18 5Q23 7 21 12Q23 17 18 18Q16 24 11 21Q5 23 4 18Q-1 16 2 12Q0 6 6 5','#a32b32','#721825')+
    dot(11.6,11.6,8.3,'#bd453a')+ring(11.6,11.6,7.1,'#f19263',.85)+at(11.6,11.6,pair(line('M0 4Q-5 1-5-2M-3 1l-2 .5M-3 1v-2',brass,.9)))+star(11.6,10,3.6,ivory);
  const moth=at(28,12,pair(
    path('M0-2C5-10 18-12 26-9Q24-3 17 1L9 5Q20 6 25 14Q16 11 8 11Q1 9 0 1Z','#92deca','#253c58',1.3)+
    path('M1-2Q11-11 25-9L21-6Q11-7 1 0Z','#f4e2aa')+
    line('M1 0Q14-5 22-6M2 1Q10-2 18 0M3 3Q8 8 18 10M.5-3Q1-8 6-10','#396079',.8)+
    dot(12,-3,3.25,'#326473')+dot(12,-3,2.4,'#f8c296')+dot(12.6,-3.3,1.5,'#343457')+
    dot(7,5,1.7,'#487c92')+dot(7,5,.9,ivory))+
    line('M-1-3Q-3-8-5-8M1-3Q3-8 5-8',ivory,.85)+path('M0-5Q5-2 0 10Q-5-2 0-5',ivory,navy,.8));
  const medusa=at(15,15,
    line('M-2 2C-8 9 1 12-4 17M4 3Q8 6 4 9T6 17M-7 0C-15 8-5 9-11 14M7 0C16 5 7 11 12 12','#8272bb',1.6)+
    line('M1 1Q4 5 1 9T1 15M-5 2Q-9 7-5 10','#e48eae',1.4)+
    path('M-12 1C-13-14 8-18 12-2Q15 4 9 3Q6 7 2 4Q0 7-4 4Q-11 6-12 1Z','#f5cbe5','#7967a7',1.15)+
    path('M-10-1Q-8-9-4-8Q-5-5-6-1Q0-5 2-2Q6-4 11-1Q13 3 9 2Q6 6 2 3Q-1 6-4 3Q-10 5-10-1','#b09adb')+
    line('M-8-4Q-6-9-1-9M5-7l1 .6','#ffffff',1.9)+dot(0,0,1.4,'#ffffff'))+
    ring(32,10,2.2,'#92bddd')+ring(36,4,1.3,'#a993cd');
  const zip=studioArt(5,8,path('M0 0h3v2h1v2H1V2H0ZM2 8V6H0V4H3V6H5V8Z','#f5c880')+line('M1 1h1M3 7h1','#fff4cf'));
  const slider=path('M6 2h12l1 4-3 6H8L5 6Z','#fccd81','#542f34')+path('M9 4h6v5H9Z','#fff4bc','#915447')+
    at(12,9,path('M-3-2H3L5 13Q0 16-5 13Z','#ee9863','#552d38')+path('M-2 7h4v4h-4Z','#446084','#723c39')+line('M-2 1h4','#ffe5b3'),1,-28);
  const mask=path('M2 7L0 1Q10 0 16 6Q24 0 33 1L29 12Q24 19 16 13Q8 20 2 7Z',brass,'#642f42')+
    path('M4 5Q9 5 13 10Q7 12 4 5M19 10Q23 5 29 5Q26 12 19 10','#492236')+
    line('M1 2Q9 1 16 8Q24 1 32 2',ivory,1)+star(16,6,5,'#fff3c9')+dot(16,12,1,'#8f3646');
  const drape=studioArt(38,14,path('M0 0H38V3Q19 22 0 3Z','#a82e46',brass)+path('M0 0H38Q19 15 0 0','#64182d')+line('M5 2Q19 12 33 2','#f16860')+dot(19,10,1.5,brass));
  return [
    artSkin('eye','窥梦','33274B FBF1DC B79469 E3DDEC','4px 21px',
      'padding-block:16px 12px!important;box-shadow:inset 0 0 0 3px #1c1634,inset 0 0 0 4px #bda68180;'+backdrop('radial-gradient(ellipse at 50% -14px,#9a668448,transparent 70%),linear-gradient(160deg,#01032844,transparent 50%)'),
      'inset:-9px 0 auto;height:23px;'+motif(62,23,eyes)+';background-size:contain',
      'inset:auto 0 -5px;height:12px;'+motif(52,12,line('M0 6H52',brass)+at(26,6,path('M-6 0L0-5 6 0 0 5Z','#167c77',brass))+dot(13,6,2,ivory)+dot(39,6,2,ivory))),
    artSkin('miskatonic','密大图书馆','244643 F9F0D6 112F2C DDE4DB','6px 3px 3px 6px',
      'padding-block:12px 21px!important;box-shadow:inset 4px 0 #16322d,inset 6px 0 #c1a778,inset 0 0 0 2px #172e28,inset 0 0 0 3px #ceb07099,1px 2px 0 #fff0c1,1px 3px 0 #744638;'+backdrop('linear-gradient(90deg,#00000028,transparent 12px),repeating-linear-gradient(115deg,#eec67008 0 1px,transparent 1px 3px)'),
      'top:-4px;right:14px;width:11px;height:16px;clip-path:polygon(0 0,100% 0,100% 100%,50% 75%,0 100%);background:linear-gradient(90deg,#952f29,#cf5741 35%,#ab3226 80%)',
      inset('bottom:-1px;right:5px',64,22,shelf)+';max-width:91%;background-size:contain;background-position:bottom right'),
    artSkin('alchemy','炼金手稿','173654 DAF5FF 99B9C4 D9E1E5','1px 12px 1px 1px',
      'padding-block:13px 19px!important;outline:1px dashed #b0cfdb75;outline-offset:-4px;'+backdrop('linear-gradient(90deg,#82d2fd0e 1px,transparent 1px) 0 0/12px 12px,linear-gradient(#82d2fd0e 1px,transparent 1px) 0 0/12px 12px'),
      inset('left:-6px;top:-8px',48,20,ring(11,10,8,brass)+path('M3 14L11 1 19 14Z','#193c53',brass)+line('M1 10H29m4 0h8',ivory)+star(27,10,4,ivory)+dot(44,10,1.4,brass)),
      inset('bottom:-7px;right:-4px',40,27,flask)),
    artSkin('quill','法师羊皮卷','F8E6BA 543528 B38C51 EADDCF','6px 1px 9px 2px',
      'padding-block:15px 16px!important;box-shadow:inset 0 0 12px #aa561d46,1px 2px 0 #d9bb89,2px 3px 0 #a2784b;'+backdrop('linear-gradient(#c4954d77,#f9e7bb 3px,#af7f41 5px,transparent 6px),repeating-linear-gradient(8deg,transparent 0 5px,#b37b3910 6px 7px)'),
      inset('right:-6px;top:-8px',28,26,feather),
      inset('left:6px;bottom:-8px',24,24,wax)),
    artSkin('mothWing','月蛾鳞粉','202945 DFF3E8 749B9B D2DCE7','17px 17px 4px 4px',
      'padding-block:12px 18px!important;box-shadow:0 2px 0 #a5bdba;'+backdrop('radial-gradient(ellipse at 50% 120%,#66ddc84a,transparent 62%),linear-gradient(135deg,#61468343,transparent 55%)'),
      'inset:-6px 0 auto;height:15px;'+motif(50,15,star(5,10,3,brass)+star(45,10,3,ivory)+dot(13,6,1,ivory)+dot(37,6,1,ivory)+path('M27 1A6 6 0 1 0 31 10Q22 10 27 1',ivory)),
      'inset:auto -4px -9px;height:28px;'+motif(56,28,moth)+';background-size:contain'),
    artSkin('jelly','潮汐水母','DBF5FB 3E3B70 9992CC E7E5F9','22px 19px 9px 22px',
      'padding-block:12px 23px!important;box-shadow:inset 0 3px #ffffff80,inset 0 -5px #bba4e13b;'+backdrop('radial-gradient(ellipse at 0 100%,#efa6e264,transparent 62%),radial-gradient(ellipse at 88% 0,#99baef42,transparent 55%)'),
      inset('top:-7px;right:4px',34,17,ring(26,11,4.6,'#8eb5e1')+dot(25,10,1.6,'#ffffff')+dot(17,4,2.3,'#c0addd')+star(9,7,6,'#8979bb')),
      inset('bottom:-9px;left:-6px',39,34,medusa)+';transform:rotate(-9deg) scale(.9);transform-origin:center'),
    artSkin('zipper','拉链口袋','395887 FBF6E8 203657 D5E1F3','4px 4px 16px 16px',
      'padding-block:17px 10px!important;outline:1px dashed #f4e1b9;outline-offset:-5px;box-shadow:0 3px #1e365a;'+backdrop('repeating-linear-gradient(125deg,#ffffff0b 0 1px,transparent 1px 3px),repeating-linear-gradient(30deg,transparent 0 3px,#010e290b 3px 5px)'),
      'top:0;inset-inline:-1px;height:10px;background:'+zip+' left center repeat-x,#1b2c46;border-radius:3px',
      inset('top:-2px;right:2px',26,26,slider)+';transform:rotate(-32deg);transform-origin:50% 25%'),
    artSkin('opera','歌剧院包厢','4B182C FFF0D6 DAA358 EAD8D5','5px 5px 15px 15px',
      'padding-block:17px 12px!important;box-shadow:inset 3px 0 #862836,inset -3px 0 #862836,inset 0 -3px #bd8942;'+backdrop('linear-gradient(90deg,#25071780,transparent 20px,transparent calc(100% - 20px),#25071780)'),
      'inset:-1px 0 auto;height:14px;border-radius:5px 5px 0 0;background:'+drape+' center top repeat-x',
      inset('bottom:-7px;right:9px',35,18,mask)+';transform:rotate(-8deg)'),
  ];
}
