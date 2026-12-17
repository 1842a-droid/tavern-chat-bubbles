// The upper and lower vignettes keep their aspect ratio on short messages.
// Leave the middle clear for text, including multi-line replies and voice notes.
export function scarletSkins({artSkin,studioArt,motif,backdrop}) {
  const mark=(position,w,h,svg)=>position+';width:'+w+'px;max-width:calc(100% + 8px);height:'+h+'px;'+motif(w,h,svg)+';background-size:contain';
  const middle=(position,w,h,svg)=>mark('left:50%;transform:translateX(-50%);'+position,w,h,svg);
  const use=(id,transform)=>'<use href="#'+id+'" transform="'+transform+'"/>';
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const twinkle='<path id="shine" d="M0-5Q.4-.5 3.5 0Q.4.4 0 5Q-.4.4-3.5 0Q-.4-.5 0-5" fill="#FFF4BB"/>';
  const satin=`<linearGradient id="silk" x2=".3" y2=".9">
    <stop stop-color="#FC7482"/><stop offset=".39" stop-color="#CF2442"/><stop offset="1" stop-color="#83102D"/></linearGradient>`;
  const steel=`<linearGradient id="steel" x2=".7" y2=".6">
    <stop stop-color="#5F7597"/><stop offset=".25" stop-color="#F8FDFF"/><stop offset=".43" stop-color="#8498B8"/><stop offset=".75" stop-color="#E5F6FC"/><stop offset="1" stop-color="#879EBB"/></linearGradient>`;
  const bow=`<g id="ribbon" stroke="#791938" stroke-width=".9" stroke-linejoin="round">
    <path d="M0 0Q-5 9-16 9L-13 6L-16 3Q-7 5 0 0Q9 4 15 2L12 6L15 8Q4 9 0 0" fill="#B7173A"/>
    <path d="M0 0Q-17-16-12-1Q-13 7 0 1Q15 7 13-1Q16-14 0 0Z" fill="url(#silk)"/>
    <path fill="#770B29" d="M-2 0Q-12-3-11 2Q-9 5-2 0M2 0Q14-3 11 2Q8 5 2 0"/>
    <path d="M-9-4L-4-2M10-4L5-2" stroke="#FFADAE" stroke-linecap="round"/>
    <rect x="-3" y="-3" width="6" height="6.5" rx="1.6" fill="url(#silk)"/>
  </g>`;

  // Remilia — black scalloped bat wings, a rose bonnet and the Scarlet Devil Mansion.
  const bonnet=`<defs>${satin}${bow}
    <g id="wing" stroke="#29162F" stroke-linejoin="round">
      <path d="M-8 15L-22 2Q-30 1-39 14Q-33 11-31 17Q-25 13-24 20Q-17 15-16 22Z" fill="#402239" stroke="#FFDFD3" stroke-width="1.8"/>
      <path d="M-38 13Q-27 3-22 3Q-29 8-31 16M-22 3Q-25 9-24 19M-22 3L-16 20" stroke="#A24C65" fill="none" stroke-width=".9"/>
      <path d="M-24 4L-19 1L-21 6" fill="#443147"/>
    </g>
  </defs>
  ${use('wing','translate(40 0)')}${use('wing','translate(40 0) scale(-1 1)')}
  <path d="M19 12Q19 7 25 7Q28 1 35 4Q42-1 52 6Q61 7 60 13Z" fill="#FFEAF1" stroke="#AB6178"/>
  <path d="M19 11Q38 7 61 11L60 14H20Z" fill="#D32848"/>
  <path d="M18 12H62Q66 17 59 15Q57 19 53 16Q51 19 47 16Q43 19 40 16Q36 18 33 16Q29 19 26 16Q22 19 21 15Q15 17 18 12Z" fill="#FFF6F1" stroke="#AC657B" stroke-width=".8"/>
  ${use('ribbon','translate(40 11) scale(1.1)')}
  <path d="M40 17Q34 23 40 24Q46 23 40 17" fill="#BA1935" stroke="#F5BC82"/>`;
  const mansion=`<defs>
    <linearGradient id="eclipse" x2=".1" y2="1"><stop stop-color="#B80B30"/><stop offset="1" stop-color="#FF9872"/></linearGradient>
    <path id="bat" fill="#402138" d="M0 0Q-5-4-7 0Q-4-2-4 1Q-1 0 0 3Q1 0 4 1Q4-2 7 0Q5-4 0 0"/>
  </defs>
  <circle cx="42" cy="12" r="11" fill="url(#eclipse)"/><path d="M29 8H39M49 6H59M48 9H53" stroke="#FFE1DB" stroke-width=".9"/>
  ${use('bat','translate(16 10) rotate(-18) scale(.81)')}${use('bat','translate(26 5) scale(.53)')}${use('bat','translate(55 6) rotate(17) scale(.52)')}
  <path fill="#321B37" d="M1 22Q8 19 16 21V15L19 10L22 15V19H26V12H25L30 3L34 12H33V17H37V14L42 8L47 14V17H50V13L53 9L56 13V20Q64 18 68 22L54 24H20Z"/>
  <path fill="#FFCD94" d="M29 13H31V16H29ZM18 16H20V18H18ZM52 14H54V16H52ZM40 22V19Q42 15 44 19V22Z"/>
  <circle cx="42" cy="14" r="1.5" fill="#FFECCA"/>`;
  const frill=studioArt(14,8,`<path d="M0 1H14V6Q10 9 7 5Q3 9 0 6Z" fill="#FFF7F2" stroke="#C16B82" stroke-width=".7"/><path d="M0 2H14" stroke="#BA3152" stroke-width="1.5"/><circle cx="3.5" cy="5" r=".85" fill="#DF9FB1"/><circle cx="10.5" cy="5" r=".85" fill="#DF9FB1"/>`);

  // Flandre — two articulated spars with seven different faceted crystals each.
  const rainbow=['#E770EF','#717CFF','#35D0FF','#4DE9AE','#FFEC51','#FF922E','#FF4658'];
  const crystalBough=`<g id="branch">
    <path d="M1 10L23 3L54 7L66 2L70 6L58 10L23 7L2 14Z" fill="#28152D" stroke="#F9CA93" stroke-width="1" stroke-linejoin="round"/>
    <path d="M18 5L14 1L23 4M55 8L59 2L60 8" fill="#311B34" stroke="#F3BD8E" stroke-width=".8"/>
    ${rainbow.map((color,i)=>{
      const x=9+i*9,y=[12,10,8,9,10,11,9][i],height=[9,12,14,16,14,12,10][i];
      return `<g transform="translate(${x} ${y}) rotate(${(3-i)*-4})">
        <path stroke="#FFD78D" d="M0-2V4"/><circle r="1.25" cy="-1" fill="#FFEDAD"/>
        <path d="M0 1L4 6L0 ${height+1}L-4 6Z" fill="${color}" stroke="#FFF4D6" stroke-width=".7" stroke-linejoin="round"/>
        <path d="M0 1L-4 6L0 7Z" fill="#FFFFFF" opacity=".8"/><path d="M0 7L4 6L0 ${height+1}Z" fill="#521056" opacity=".42"/>
        <path d="M0 7L0 ${height+1}L-3.5 6Z" fill="#FFFFFF" opacity=".23"/>
      </g>`;
    }).join('')}
  </g>`;
  const crystalWings=`<defs>${crystalBough}${twinkle}${satin}${bow}</defs>
    ${use('branch','translate(72 0)')}${use('branch','translate(72 0) scale(-1 1)')}
    ${use('ribbon','translate(72 9) scale(.8)')}
    <path d="M72 8L75 12 72 16 69 12Z" fill="#FFE581" stroke="#FFF8C0"/>
    ${use('shine','translate(8 12) scale(.7)')}${use('shine','translate(72 22)')}${use('shine','translate(135 17) scale(.7)')}`;
  const wand=`<defs>${twinkle}</defs>
    <path d="M1 14L21 14L18 6L24 10L37 3L44 5L62 1L72 5L75 10L94 7" fill="none" stroke="#F6C775" stroke-width="1" stroke-linejoin="round"/>
    <path d="M3 14L19 14L17 4L25 9L37 3L44 5L62 1L72 5L75 10L94 7Q84 11 74 12L70 7L62 3L44 7L36 5L23 13L20 10L23 16Z" fill="#271228" stroke="#FFE1A5" stroke-width=".8"/>
    <path d="M2 14Q0 7 8 7Q4 10 8 12Q14 12 12 6Q19 13 10 17Q5 18 2 14" fill="#FF6036" stroke="#FFD960" stroke-width="1"/>
    ${use('shine','translate(34 11) scale(.55)')}${use('shine','translate(66 13) scale(.65)')}${use('shine','translate(93 6) scale(.8)')}`;
  const pinpricks=studioArt(46,12,'<path fill="#FFEAB7" d="M8 3L9 5 11 6 9 7 8 9 7 7 5 6 7 5ZM34 1L35 3 34 5 33 3Z"/><circle cx="24" cy="9" r=".8" fill="#FE7372"/>');

  // Sakuya — pleated maid's lace, pocket watch and silver throwing knives.
  const lace=studioArt(20,11,`<path d="M0 1H20V8Q15 12 10 8Q5 12 0 8Z" fill="#F8FCFF" stroke="#597394" stroke-width=".7"/>
    <path d="M0 2H20" stroke="#30436D" stroke-width="2.6"/><path d="M0 3L3 9 5 3M10 3L14 9 15 3" fill="#B9CEE8"/><path d="M8 4L6 8M18 4L16 8" stroke="#829EC3" stroke-width=".7"/>`);
  const timepiece=`<defs>${steel}${twinkle}
    <path id="tick" stroke="#303562" stroke-width="1.1" d="M0-9V-7"/>
  </defs>
  <path d="M1 13Q18 25 38 9" stroke="#6B7C99" fill="none" stroke-dasharray="2 1" stroke-width="1.6"/>
  <g transform="translate(37 18) rotate(14)">
    <circle cy="-14" r="3.2" fill="none" stroke="#50678E" stroke-width="1.8"/>
    <rect x="-2.5" y="-14" width="5" height="4" fill="url(#steel)" stroke="#384064"/>
    <circle r="12.2" fill="url(#steel)" stroke="#344B74" stroke-width="1.1"/>
    <circle r="9.8" fill="#FFFFF6" stroke="#60718F" stroke-width=".8"/>
    ${repeat(12,i=>use('tick','rotate('+i*30+')'))}
    <path d="M-4-3L0 0L2-7" fill="none" stroke="#2D3458" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M-1-2L3 6" stroke="#BC465A" stroke-width=".9"/><circle r="1.4" fill="#B94456"/>
  </g>${use('shine','translate(26 13)')}${use('shine','translate(47 24) scale(.7)')}`;
  const knives=`<defs>${steel}${twinkle}
    <g id="knife" stroke="#324061" stroke-width=".9">
      <path d="M0 0L12-1V2H0Z" fill="#344778"/><path d="M12-2L43 0L27 3H11Z" fill="url(#steel)"/>
      <path d="M13 0L37 0L25 2H13Z" fill="#FFFFFF" stroke="none"/>
      <path d="M10-3H13V4H10Z" fill="#ECBE67"/>
    </g></defs>
    ${use('knife','translate(11 21) rotate(-20)')}${use('knife','translate(15 6) rotate(15)')}
    <g stroke="#295245" stroke-width=".9" fill="#4FA277" stroke-linejoin="round">
      <path d="M17 12L9 23 8 19 4 20 13 12L4 12Q-2-5 16 10Q29-4 29 13L19 12L28 19 23 19 22 23Z"/>
      <path d="M5 9Q8 8 14 12L6 12ZM26 9L18 12H27Z" fill="#225045"/>
      <rect x="13" y="9" width="6" height="6" rx="1.5" fill="#83CA8B"/>
    </g>
    ${use('shine','translate(41 16) scale(.7)')}${use('shine','translate(52 7) scale(.7)')}`;
  const rail=studioArt(24,6,'<path d="M0 3H24" stroke="#556D97"/><path d="M9 3L12 1 15 3 12 5Z" fill="#337354" stroke="#37506C"/>');

  // Patchouli — crescent cap and a floating seven-pointed grimoire.
  const nightcap=`<defs>${twinkle}
    <g id="knot" stroke="#633F69" stroke-width=".85" stroke-linejoin="round">
      <path d="M0 0L8 10 4 9 3 12 0 2-4 12-5 9-9 10ZM0 0Q-10-10-8 1Q-6 4 0 1Q9 6 8-3Q7-7 0 0" fill="currentColor"/>
      <circle r="2" fill="#FFF1D8"/>
    </g></defs>
    <path d="M7 16Q7 3 17 5Q22 0 29 4Q42 2 46 16L47 20H7Z" fill="#FFE9F9" stroke="#765487" stroke-width="1.2"/>
    <path d="M9 15Q23 6 46 14L47 18Q25 11 9 19Z" fill="#C69ACB"/>
    <path d="M7 16Q28 9 47 15Q50 20 45 20Q43 24 39 19Q35 23 31 18Q28 22 24 18Q19 23 16 19Q12 24 11 20Q3 23 7 16" fill="#FDF4FB" stroke="#98689F" stroke-width=".9"/>
    <g color="#E07B98">${use('knot','translate(10 14) rotate(-19) scale(.85)')}</g>
    <g color="#80B8E2">${use('knot','translate(45 13) rotate(15) scale(.85)')}</g>
    <path d="M29 1C15-1 15 19 30 16Q34 15 35 10C24 17 20 3 29 1" fill="#FFD35F" stroke="#BA783A" stroke-width=".95"/>
    ${use('shine','translate(31 6) scale(.76)')}`;
  const grimoire=`<defs>${twinkle}
    <g id="page" stroke-linejoin="round">
      <path d="M0 3Q-8-1-20 4L-18-6L-4-9Z" fill="#723958" stroke="#4C2445" stroke-width="1.2"/>
      <path d="M0 1Q-9-4-19 2L-17-5Q-10-11 0-5Z" fill="#FCDBAE" stroke="#BD814B" stroke-width=".8"/>
      <path d="M0-1Q-8-7-18-1L-15-8Q-8-12 0-6Z" fill="#FFF2D1" stroke="#94603D" stroke-width=".8"/>
      <path d="M-14-6Q-10-9-3-6M-13-4Q-9-6-4-4" stroke="#A15A48" fill="none" stroke-width=".9"/>
    </g></defs>
    <g transform="translate(42 12)" stroke="#FFE8A8" stroke-width=".8" fill="#784096">
      <circle r="11.4" fill="none"/><circle r="9.4" fill="#764C8F"/>
      <path d="M0-9L3.9 8.1-7-5.6 8.8 2-8.8 2 7-5.6-3.9 8.1Z" fill="none"/>
      <circle r="2.4" fill="#FAE1A7"/>
    </g>
    ${use('page','translate(42 24)')}${use('page','translate(42 24) scale(-1 1)')}
    <path d="M44 23L49 30 51 27 55 27 49 21Z" fill="#CF3865"/>
    ${use('shine','translate(12 18) scale(.65)')}${use('shine','translate(21 11)')}${use('shine','translate(64 15) scale(.74)')}`;
  const spell=studioArt(34,10,'<path d="M0 5H13L17 1 21 5H34M13 5L17 9 21 5" fill="none" stroke="#EED29D" stroke-width=".8"/><circle cx="17" cy="5" r="1.6" fill="#F3A2C3"/>');

  return [
    artSkin('remilia','蕾米莉亚','FFE7ED 571F3A AA365C EACCD7','19px 19px 6px 6px',
      'padding-block:18px 20px!important;box-shadow:inset 0 0 0 3px #FFFFFF88,inset 0 0 0 4px #E1879D66;'+
      backdrop(frill+' center bottom repeat-x,linear-gradient(to top,#B73A5C32,transparent 32px),radial-gradient(ellipse at top,#FFCCD548,transparent 75%)'),
      middle('top:-8px',80,25,bonnet),mark('bottom:-4px;right:-3px',69,25,mansion)),
    artSkin('flandre','芙兰朵露','5B1528 FFF4CD E7B170 EACCC7','5px 16px 5px 16px',
      'padding-block:20px 14px!important;box-shadow:inset 0 0 0 2px #260F27A0,inset 0 0 0 3px #F2B05569;'+
      backdrop(pinpricks+' center bottom 2px repeat-x,linear-gradient(to bottom,#2C071E55,transparent 30px),linear-gradient(124deg,#F4253236,transparent 48%,#260C3659)'),
      middle('top:-8px',144,28,crystalWings),mark('bottom:-4px;left:1px',98,18,wand)),
    artSkin('sakuya','十六夜咲夜','E5EFF9 233559 465F8A D0DBEB','4px 18px 4px 17px',
      'padding-block:22px 17px!important;box-shadow:inset 0 0 0 2px #FFFFFFB0,inset 0 0 0 3px #839EBD55;'+
      backdrop(lace+' center top repeat-x,'+rail+' center bottom 2px repeat-x,linear-gradient(130deg,#FFFFFF69 20%,transparent 20% 24%,#FFFFFF75 24% 29%,transparent 29% 72%,#C4D6F251 72%)'),
      mark('right:-6px;top:-9px',51,31,timepiece),mark('left:-5px;bottom:-7px',59,24,knives)),
    artSkin('patchouli','帕秋莉','41325D FFF2DF DDABDB E1D0E8','17px 5px 17px 5px',
      'padding-block:18px 22px!important;box-shadow:inset 0 0 0 3px #2717444D,inset 0 0 0 4px #D399CA61;'+
      backdrop(spell+' right bottom 3px repeat-x,radial-gradient(ellipse at 85% 100%,#A567C163,transparent 70%),linear-gradient(100deg,#98519227,transparent 45%)'),
      mark('left:-6px;top:-8px',56,26,nightcap),mark('right:-6px;bottom:-8px',68,30,grimoire))
  ];
}
