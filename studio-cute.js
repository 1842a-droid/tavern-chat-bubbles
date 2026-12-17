// Each illustration keeps the same footprint at any number of text lines.
export function cuteSkins({artSkin, studioArt, motif, backdrop}) {
  const spot=(where,w,h,svg)=>where+';width:'+w+'px;height:'+h+'px;max-width:calc(100% + 6px);'+motif(w,h,svg)+';background-size:contain';
  const pen=(color,svg,width=1.2)=>'<g stroke="'+color+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round" fill="none">'+svg+'</g>';
  const dot=(x,y,r,color)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+color+'" stroke="none"/>';
  const gleam=(x,y,c)=>'<path transform="translate('+x+' '+y+')" d="M0-4Q.4-.5 3.2 0 0 .7 0 4-.4.7-3.2 0-.4-.4 0-4" fill="'+c+'" stroke="none"/>';

  const panda=pen('#243433',`
    <path fill="#243433" d="M5 10C-2 4 8-2 11 5L20 5C25-2 33 6 26 11Z"/>
    <path fill="#FFFEF7" d="M2.5 12C2.9 5.7 9 3.7 15.8 3.7 22 3.7 27.9 6.3 28.4 12.3 28.8 17.9 22 18.6 15.5 18.6 9 18.6 2.2 17.9 2.5 12Z"/>
    <g fill="#243433" stroke="none">
      <path d="M7.1 10C10.4 6 14 9 11.6 12.4 9 16.1 4 14.5 7.1 10ZM23.9 10C20.6 6 17 9 19.4 12.4 22 16.1 27 14.5 23.9 10Z"/>
      <path d="M14 12.4Q15.5 11.9 17 12.4 15.5 15.2 14 12.4"/>
    </g>
    <path stroke-width=".8" d="M14.1 14Q15.5 15.7 17 14"/>
    <path stroke="#F3AB94" stroke-width="1.8" d="M5.7 14.6h1.5M23.8 14.6h1.5"/>
    <path fill="#243433" d="M3 18C2 13.5 10 14 10.8 17.4 11.5 21.5 4 21.8 3 18ZM19 17.9C18.9 14 27 13.5 27.5 17.1 28 21 19 21.5 19 17.9Z"/>
    <path stroke="#789187" stroke-width=".8" d="m5.3 18.8.4-1m1.6 1.5.4-1.2m14.5.8-.3-1.1m2.4.7-.4-1.1"/>
    <path stroke="#478460" d="M26 7Q32 9 34 15"/>
    <path fill="#A9CE72" stroke="#487950" d="M30 9Q32 1 37 2 36 8 30 9ZM31 10Q38 7 42 12 36 14 31 10Z"/>
    `+dot(10.4,10.6,.92,'#FFFFFF')+dot(20.6,10.6,.92,'#FFFFFF'));
  const bamboo=pen('#477951',`
    <path d="M8 13Q22 12 28 3"/>
    <path fill="#A8CC75" d="M21 10Q17 3 22 1 25 3 21 10ZM22 10Q29 7 32 11 27 14 22 10Z"/>
    <path fill="#6B9C61" d="M17 11Q10 11 8 5 15 5 17 11Z"/>
    `+gleam(4,11,'#D6A842'));

  const spaniel=pen('#65402C',`
    <path fill="#F8CE76" d="M17 10C9 4 1 11 2 17 3 21 12 19 15 15L32 15C36 21 44 22 45 17 46 9 37 6 31 9Z"/>
    <path fill="#FFF1AA" d="M11.4 15C11.2 9.7 16.6 5.3 23.4 5.3 31.8 5.3 37 11 35 16 33.7 19.3 29 20.4 23 20.4S11.6 19.5 11.4 15Z"/>
    <path fill="#8D4B31" d="M15.2 7.4C14 5.3 17.5 3.5 21.8 3L22.6 1.2 24.3 1.6 24 3C32.1 3 33.9 7.1 30.9 8.2 27 9.5 16 9 15.2 7.4Z"/>
    <path stroke="#D88A56" d="M17.9 5.9 20.3 5"/>
    <path d="M15.9 13.3q1.5 1.4 3.1-.3m8.3.1q1.5 1.5 3 .1m-9 2.4q1 1.5 2-.2 1.1 1.7 2 .1"/>
    <path fill="#65402C" d="m22.5 14 1.4.1-.6.8Z"/>
    <path stroke="#F79C7C" stroke-width="1.8" d="M14.9 15.5h1.4m13.5.1h1.5"/>
    <path fill="#FFF1AA" d="M9 18Q12 15 16 19 18 23 12 22 8 21 9 18ZM31 18.6Q34 15.7 37 18 40 21 34 22 29 22.4 31 18.6Z"/>
    <path stroke="#B46839" d="m4.8 7 4-1-3-3 4-1"/>
  `);
  const cherry=pen('#793929',`
    <path d="M6 11Q12 8 12 2M12 2Q15 5 16 10"/>
    <path fill="#9ABC63" d="M12 2Q5 0 3 5 9 6 12 2Z"/>
    <path fill="#E4513E" d="M2 13C0 8 7 7 9 10 12 15 4 18 2 13ZM13 11C13 7 21 7 21 11.7 21 17 13 17 13 11Z"/>
    <path d="m4 11 1-.6m10.3.3.9-.4" stroke="#FFF4CF"/>
  `);
  const caramel=studioArt(48,8,'<path fill="#CC762E" d="M0 0H48V4Q43 2 40 5T32 5Q31 3 28 5Q22 10 17 5T8 4Q4 7 0 4Z"/>');

  const chicken=pen('#743723',`
    <path fill="#F45739" d="M18 9Q12 5 16 4 18 4 19 6 18 0 22 1 24 2 23 5 26 2 28 5 29 7 24 9Z"/>
    <path d="m14 18-1 4-2 1m8-5 2 3h3" stroke="#C96B18" stroke-width="1.6"/>
    <path d="M9 12Q2 6 1.8 10 1.7 12 5 13 1 14 5 16L9 17" fill="#FFF0C2"/>
    <path d="M4 14Q11 12 13 10C16 5 24 5 26 10 30 18 20 21 14 20Q5 20 4 14Z" fill="#FFFEF8"/>
    <path d="M15 15C12 9 6 10 8 14 9 17 13 18 15 15Z" fill="#FFF1CB"/>
    <path d="M25.8 10.8 31 12.8 26 14.1Z" fill="#FFAD23"/>
    <path d="M25 14Q23 18 26 17.5 28 17 26.6 14Z" fill="#F66A47"/>
    <path d="M20 14.1h1.6" stroke="#FFA779" stroke-width="1.9"/>
    `+dot(22.5,10.7,1.25,'#512F22'));
  const chick=pen('#8E5024',`
    <path d="M9 15 7 17m7-2v2M8 5Q5 2 8 3L11 5 10 1"/>
    <path d="M5 8C7 3 15 3 17 8Q19 11 21 10C23 17 12 17 9 16Q2 15 5 8Z" fill="#FFE35A"/>
    <path fill="#F9A72F" d="M5 9 1 11H5Z"/>
    <path d="M13 12q3 2 4-1" stroke="#DA8A2F"/>
    <path d="m22 5 2-3m0 6 3-1" stroke="#D1432C"/>
    `+dot(8.7,8.7,1,'#672D1F')+dot(10,11.2,1.45,'#FFA759'));
  const check=studioArt(12,6,'<path fill="#EC6447" d="M0 0H6V6H0Z"/><path fill="#D93423" opacity=".45" d="M0 0H12V3H0Z"/>');

  const bear=pen('#6A412F',`
    <path fill="#D89762" d="M15 11C9 5 16 0 20 5Q25 3 29 5C33-1 40 5 35 10 42 23 24 24 17 20Q11 18 15 11Z"/>
    <path d="M15.8 7.4q0-2 2-1.3m14-.2q3-1 2 2" stroke="#A55F3E"/>
    <ellipse cx="24" cy="15" rx="5" ry="4" fill="#FFE9B9" stroke="none"/>
    <path d="M23 13h2l-1 1Zm1 1v1q-1 2-2 .2m2-.2q1 2 2 0"/>
    <path d="M5 16Q0 24 5 24H15Q18 22 14 16Z" fill="#C17B43"/>
    <path d="M4 13H15V17Q14 19 12 17C12 23 8 21 9 18Q3 19 4 13Z" fill="#FFCA3E"/>
    <path d="M14 20Q15 16 20 19C24 24 13 25 14 20Z" fill="#D89762"/>
  `+dot(19,12,1.25,'#412F24')+dot(29,12,1.25,'#412F24')+dot(31.5,15,1.5,'#FC9878')+gleam(7,6,'#F5BC29'));
  const bee=pen('#75522D',`
    <path d="M2 4C1 15 16 14 14 8S5 16 25 10" stroke-dasharray="1.5 2"/>
    <path fill="#FFFFF9" d="M31 8C25 4 29-1 32 4 33-1 40 2 34 7Z"/>
    <ellipse fill="#FFD640" cx="32" cy="9" rx="5" ry="3.3"/>
    <path d="m30 7v4m2-5v6" stroke-width="1.6"/>
  `+dot(35,9,.65,'#462E26'));
  const bunny=pen('#AA5363',`
    <path fill="#FFFCF8" d="M10 9C3 1 9-3 16 7L21 6C28-3 34 0 27 8Q32 19 20 21C7 22 5 14 10 9Z"/>
    <path fill="#FFF6F1" d="M11 8Q3 5 2 15C2 24 10 17 11 8ZM26 7C34 4 39 16 34 18Q28 21 26 7Z"/>
    <path d="M15 14q1.6 2 2.7-.3 1.4 2 2.8 0m7-8 3-1"/>
    <g fill="#FF92A5"><path d="M25 8Q21 2 20 6T25 8Q32 12 30 7T25 8Z"/></g>
    <path d="M11 15h1m11 0h1" stroke-width="2" stroke="#F898B1"/>
  `+dot(14,12,1,'#5D3948')+dot(21.5,12,1,'#5D3948'));
  const hearts='<path fill="#EC718C" stroke="#FFFFFF" d="M4 14C-5 7 4 4 5 9 10 5 12 13 4 14ZM18 13C6 4 16 0 19 5 29-2 29 11 18 13Z"/>'+gleam(31,10,'#F8B361');
  const croc=pen('#22382D',`
    <path d="M2 14Q1 10 7 9 9 1 18 6 25 0 30 8L43 7C51 7 51 14 45 15H6Z" fill="#AEE748" stroke-width="1.65"/>
    <circle cx="13" cy="7" r="5" fill="#FFFFFF"/><circle cx="24" cy="7" r="5" fill="#FFFFFF"/>
    <path fill="#FFFFFF" d="m9 15 3 5 3-5m3 0 3 4 3-4m12 0 2 4 3-4"/>
  `+dot(15,7,2,'#192922')+dot(26,7,2,'#192922')+dot(42,11,1,'#192922')+dot(46,11,.9,'#192922'));
  const tail=pen('#22382D',`
    <path fill="#519F59" d="M11 11 15 5 19 10 25 4 28 10Z"/>
    <path fill="#B0EA43" d="M2 9Q22 15 35 2 31 16 10 16L5 15"/>
    <path d="m7 10 2 3m2-3 2 3" stroke="#628E3B"/>
  `,1.6);
  const cat=pen('#24253B',`
    <path fill="#282842" d="M9 10 11 1 17 6Q22 4 26 6L33 2 32 12C32 22 11 20 9 14Z"/>
    <path d="M11 11 5 9m6 5-7 1m27-4 5-1m-6 4 6 2"/>
    <path fill="#FDABB2" stroke="none" d="m12 4 3 3-3 1m18 0-3-1 4-3M19 13h3l-1.5 1.5Z"/>
    <path d="M11 16C15 13 18 18 14 21Q9 23 11 16ZM28 16C33 15 33 22 28 21Q25 20 28 16Z" fill="#292944" stroke="#FFF4D8"/>
  `+dot(15,11.5,2.2,'#FFDB6A')+dot(26,11.5,2.2,'#FFDB6A')+dot(14.5,12,1,'#292944')+dot(25.5,12,1,'#292944'));
  const star=pen('#6D5181',`
    <path fill="#FFDB6A" d="m10 1 3 5 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1Z"/>
    <path stroke="#FFF1AA" d="m7 8 2-.6 1-2"/>
    <path d="M16 14Q29 10 40 14" stroke="#DFB9FD" stroke-dasharray="1 3"/>
  `+gleam(23,8,'#EBC8FF')+gleam(35,10,'#FFE477'));
  const whale=pen('#1C6184',`
    <path fill="#66C9E6" d="M5 9C10 1 23 5 27 11Q35 19 39 10C32 12 32 6 32 4 38 4 40 6 40 8Q42 3 46 3 48 9 42 11C38 25-8 24 5 9Z"/>
    <path d="M4 16Q13 15 21 17T36 17Q18 25 4 16Z" fill="#FFFFFF" stroke="none"/>
    <path fill="#2BA3CA" d="M20 14q3 8 9 3Z"/>
    <path d="M4 13q3 2 4 0"/>
    <path d="M13 5Q9 0 6 2m9 2q3-4 6-2" stroke="#68BDDC"/>
  `+dot(11,11.6,1.4,'#15435B')+dot(13.8,14,1.4,'#FF9E95'));
  const spray=pen('#70B8E5','<circle cx="5" cy="8" r="3" fill="#FFFFFF"/><circle cx="17" cy="7" r="6" fill="#CEFBFF"/><path d="M14 6q1-2 3-2" stroke="#FFFFFF" stroke-width="2"/>')+gleam(29,11,'#65B3DF');

  return [
    artSkin('panda','团子熊猫','EFF7E9 22322B 3D6052 D5E8D4','4px 16px 6px 16px',
      'padding-block:16px 11px!important;box-shadow:inset 0 -3px #59905222,0 2px var(--rim);',
      spot('top:-8px;left:-5px',43,22,panda),spot('bottom:-6px;right:-5px',33,16,bamboo)),
    artSkin('custardDog','贝雷布丁狗','FFF1BC 663821 AB602E F8E0C9','12px 12px 18px 18px',
      'padding-block:12px 18px!important;box-shadow:inset 0 -4px #E78C3940,0 2px var(--rim);'+backdrop(caramel+' left top repeat-x'),
      spot('right:4px;top:-7px',23,17,cherry),spot('bottom:-7px;left:50%;transform:translateX(-50%)',47,24,spaniel)),
    artSkin('hen','咯咯早餐','FFF9E9 663728 CB5037 F9E2D7','15px 5px 14px 3px',
      'padding-block:13px 18px!important;'+backdrop(check+' left bottom repeat-x'),
      spot('bottom:-7px;left:-5px',32,24,chicken),spot('right:-5px;top:-7px',28,18,chick)),
    artSkin('honeyBear','蜂蜜罐小熊','FFF6E4 623920 DB9E58 F6EADA','22px',
      'padding-block:10px 20px!important;border:0!important;box-shadow:inset 0 -2px var(--rim);'+backdrop('linear-gradient(10deg,transparent,#FFFFFF36)'),
      spot('left:4px;top:-6px',38,15,bee),spot('bottom:-7px;right:-6px',40,25,bear)),
    artSkin('peachBun','蜜桃垂耳兔','FFF2F4 793F54 E497AF FCE1E8','16px',
      'padding-block:16px 11px!important;outline:1px dashed var(--rim);outline-offset:-4px;box-shadow:0 2px #C9698829;',
      spot('top:-8px;left:50%;transform:translateX(-50%)',38,23,bunny),spot('bottom:-6px;right:-5px',35,16,hearts)),
    artSkin('snapCroco','咔嚓小鳄','C4F373 1F3323 22382D E6F3CE','16px 20px 12px 8px',
      'padding-block:14px 12px!important;border-width:1.6px!important;box-shadow:0 2px var(--rim);',
      spot('top:-8px;left:-5px',51,21,croc),spot('bottom:-7px;right:-6px',37,17,tail)),
    artSkin('starKitten','黑猫钓星','393757 FFF5E7 C2ADE8 E3DCEF','17px 4px',
      'padding-block:16px 13px!important;box-shadow:inset 0 0 0 3px #A88ECC26,0 2px #373453;'+backdrop('radial-gradient(ellipse at 0 100%,#997ECB4D,transparent 68%)'),
      spot('top:-8px;right:-6px',38,22,cat),spot('bottom:-6px;left:-5px',41,18,star)),
    artSkin('sprayWhale','喷泉鲸鱼','E6F9FF 205471 78C4DA D9EFF6','24px 14px 20px 9px',
      'padding-block:11px 17px!important;box-shadow:inset 0 -3px #53C1DC30;'+backdrop('linear-gradient(0deg,#70C5DE38,transparent 23px)'),
      spot('top:-6px;left:4px',33,16,spray),spot('bottom:-7px;right:-5px',48,23,whale)),
  ];
}
