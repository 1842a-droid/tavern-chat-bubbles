// Chibi portraits use a 72-unit drawing grid, independently of message width.
// The framing objects sit in the opposite corner so a two-line message still fits.
export function gensokyoSkins({artSkin, studioArt, motif, backdrop}) {
  const stamp=(where,w,h,svg)=>where+';width:'+w+'px;height:'+h+'px;max-width:calc(100% + 6px);'+motif(w,h,svg)+';background-size:contain';
  const portrait=(where,art)=>stamp(where,36,36,'<g transform="scale(.5)" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.2">'+art+'</g>');
  const mirror=svg=>svg+'<g transform="translate(72 0) scale(-1 1)">'+svg+'</g>';
  const spark=(x,y,s,color)=>'<path transform="translate('+x+' '+y+') scale('+s+')" fill="'+color+'" d="M0-5Q.6-.6 4 0 .7.6 0 5-.7.6-4 0-.6-.6 0-5"/>';
  // Use separate eye highlights to preserve the expression at normal reading size.
  const eye=(iris,glint)=>`
    <ellipse fill="${iris}" cx="27" cy="43" rx="4.1" ry="6.1"/>
    <path fill="${glint}" d="M24 44Q27 46 30 43C30 50 24 50 24 44"/>
    <path fill="none" d="M21 36.5Q23 40 25 38C28 36 31 38 31 39"/>
    <circle cx="25.6" cy="40.5" r="1.9" fill="#FFFFFF" stroke="none"/>`;
  const face=(outline,eyes,mouth)=>`
    <g stroke="${outline}">
      <path fill="#FFE6CE" d="M15 38C14 49 20 56 36 56S58 49 57 38L52 26H20Z"/>
      <path fill="#FFCCB5" stroke="none" d="M17 43Q20 36 28 33L27 37 36 33 34 37 42 34 44 31 54 41 52 26H18Z"/>
      <g stroke-width="1.5">${eyes}${mouth}</g>
      ${mirror('<ellipse fill="#FF9888" cx="20.5" cy="47.5" rx="4" ry="2.2" stroke="none"/>')}
    </g>`;
  const smile='<path fill="none" d="M33.2 48Q36 51.2 38.8 48"/>';
  const laugh='<path fill="#EE6C75" d="M32 47.8Q36 46.5 40 47.8 36 57 32 47.8Z"/>';
  const wink='<path fill="none" d="M42 43Q46 38 51 41L44 43 49 44" stroke-width="2.4"/>';
  const whiteSleeve='<path fill="#FFFDF9" d="M27 67 19 56Q9 53 7 64L18 69Z"/>';

  // Reimu: pleated ribbon, tied sidelocks, red hakama and folded paper charms.
  const reimu=`<g stroke="#552937">
    ${mirror(`<path fill="#EA2444" d="M35 13Q22 2 9 3 3 15 7 28L25 24 30 12Z"/>
      <path stroke="#FFF4DE" stroke-width="3" d="M12 6 9 10 11 13 8 16 10 20 8 23" fill="none"/>
      <path fill="#941530" stroke="none" d="M32 13Q22 8 15 11L25 15 16 21Z"/>`)}
    <path fill="#F9384B" d="M29 12Q33 7 42 11L43 19H30Z"/>
    <path fill="#352531" d="M14 34Q14 12 36 13C59 12 61 30 60 45L65 62 53 61 55 64 18 63 8 62Q13 51 14 34Z"/>
    <path fill="#EF3249" d="M19 66 27 53H45L55 66Q36 74 19 66"/>
    <path fill="#FFFBEF" d="M25 54 30 61 36 58 42 61 47 54Z"/>
    <path fill="#FECB38" d="m36 56-4 10 4 3 4-3Z"/>
    ${mirror(whiteSleeve+'<path d="m12 59 6 9" stroke="#D5253D" stroke-width="3"/>')}
    ${face('#542734',mirror(eye('#8F2B33','#FF7954')),smile)}
    <path fill="#352531" d="M13 42C11 26 20 14 36 14S62 24 59 42L51 46 48 29 44 36Q36 33 35 26L31 35 22 35 24 30 18 44Z"/>
    <path d="M21 24Q24 20 30 20M43 20 46 21" fill="none" stroke="#815366" stroke-width="3"/>
    ${mirror('<path fill="#342132" d="M13 37Q6 42 8 55L17 51 16 39Z"/><path fill="#EB2840" d="M11 34 18 35 17 42 9 39Z"/><path fill="none" d="m10 38 7 2" stroke="#FFF9EA" stroke-width="1.7"/>')}
  </g>`;
  const seals=`<g transform="rotate(-15 12 10)" stroke="#9D3636" stroke-linejoin="round">
    <path fill="#FFFCEC" d="M5 1H13V18H5Z"/><path d="M6 4H12M7 7 10 9 7 10 11 14M11 6 8 13" fill="none" stroke="#DA4140"/>
    <circle fill="#FFF9E2" cx="16" cy="12" r="7"/>
    <path fill="#D82841" stroke="none" d="M16 5.6A6.4 6.4 0 0 0 16 18.4A3.2 3.2 0 0 0 16 12A3.2 3.2 0 0 1 16 5.6Z"/>
    <circle cx="16" cy="8.8" r="1.2" fill="#DB2441" stroke="none"/><circle cx="16" cy="15.2" r="1.2" fill="#FFF9E2" stroke="none"/>
  </g>`+spark(28,8,.8,'#E69E3D')+spark(34,13,.4,'#D4363A');
  const shrine=studioArt(54,10,'<path d="M0 8H54" stroke="#D63843" stroke-width="1.4"/><path fill="#D63843" d="M23 8 28 3 33 8Z"/><path fill="#EDA949" d="M8 8 12 4 16 8Z"/>');

  // Marisa: broad brim, a knotted witch hat and a single braid.
  const marisa=`<g stroke="#402C38">
    <path fill="#FFBD36" d="M11 32C12 22 55 13 59 32Q60 43 66 52L60 51Q59 58 64 60L49 63 30 61 9 64 12 57 4 57 10 48 6 49Z"/>
    <path fill="#282037" d="M18 66 27 52H45L54 66Q36 71 18 66Z"/>
    <path fill="#FFFFE7" d="M25 55 35 59 45 55V68H27Z"/>
    <path fill="#8C71C7" d="m35 58-6-2 1 6 6-2 6 2 1-6Z"/>
    ${mirror(whiteSleeve)}
    ${face('#644236',eye('#AB661D','#FFC826')+wink,laugh)}
    <path fill="#FFDA56" d="M11 41 13 27 56 21 63 45 55 42 52 48Q48 39 49 30L42 35 43 31 34 36 35 31 29 35 28 31Q25 37 21 37L19 49 14 43 10 47Z"/>
    <path d="M14 36 17 32M52 33 54 37" stroke="#FFF7A9" stroke-width="3"/>
    <path fill="#FFCA36" d="M51 43Q61 40 59 48 65 50 60 55 66 62 56 62L57 68 49 64 53 60Q47 55 53 52 47 46 51 43Z"/>
    <path d="m52 46 7 3m-6 3 5 1-4 3" fill="none" stroke="#9C6426" stroke-width="1.5"/>
    <path fill="#392F49" d="M54 59 49 56 48 63 55 61 60 65 62 58Z"/>
    <path fill="#2D273D" d="M19 23Q22 3 37 2L52 6 42 9 54 19Z"/>
    <path fill="#FDF7E9" d="M18 19Q32 22 50 15L55 21 16 25Z"/>
    <path fill="#2A223C" d="M2 26Q9 20 31 20 60 15 70 20C72 26 47 30 31 30 14 33-1 31 2 26Z"/>
    <path d="M7 26 20 24M37 23 45 22" stroke="#766792"/>
    <path fill="#FFFCF5" d="M50 17 42 9Q38 10 39 20L50 18 60 21Q66 14 61 8Z"/>
    <path fill="#FFF0D6" d="M47 15 52 13 54 19 49 20Z"/>
  </g>`+spark(14,14,1,'#FFCC40');
  const broom=`<g transform="rotate(-13 21 10)" stroke="#573934" stroke-linejoin="round">
    <path d="M5 10H37" stroke-width="2.6" stroke="#C07B43" stroke-linecap="round"/>
    <path fill="#F5B636" d="M2 4Q13 2 19 9V12Q16 17 3 16L6 14 1 13 5 11 2 10Z"/>
    <path d="m7 6 9 4-9-1m2 4 7-2" fill="none" stroke="#B77137"/>
    <path d="M16 7V14M18 8V13" stroke="#FCF1D2"/>
  </g>`+spark(22,5,.8,'#FFCE5B')+spark(30,13,.5,'#C8AEFF')+spark(43,9,.7,'#FFF8DA');
  const stars=studioArt(74,14,spark(8,6,.6,'#EFC868')+spark(46,9,.3,'#DFBEFF')+spark(70,3,.45,'#FFE7B8')+'<path fill="none" d="M14 6Q40 1 66 4" stroke="#B4A3D5" opacity=".5" stroke-width=".7"/>');

  // Cirno's six cut-glass wings frame the ends of her short blue hair.
  const cirno=`<g stroke="#26559B">
    ${mirror(`<path fill="#C1F6FF" d="M18 47 2 31 3 44 15 52 1 50 5 58 17 56 7 66 18 64 25 53Z"/>
      <path fill="#75C7FD" d="M2 31 13 47 3 44M1 50 13 55 5 58M7 66 19 58 18 64" stroke="none"/>
      <path fill="#2556BC" d="M35 14Q24 3 13 1L11 17 25 26 36 20Z"/>
      <path fill="#458FFF" d="M14 4 28 13 16 10Z" stroke="none"/>`)}
    <path d="M12 34C12 5 55 5 60 29L63 52 52 51 53 56 20 56 19 52 9 53Z" fill="#51A2F4"/>
    <path d="M22 66 27 52H45L51 66Q35 72 22 66Z" fill="#1F5FCB"/>
    <path d="M23 55 29 60 36 57 42 60 49 54Z" fill="#FFFFFF"/>
    <path fill="#F64440" stroke="#973F5F" d="M36 59 29 57V65L36 62 43 65V57Z"/>
    ${face('#215E9A',mirror(eye('#235EB1','#57D9FF')),laugh)}
    <path fill="#66C3FF" d="M13 41C7 24 22 12 36 12S64 24 59 41L53 36 51 41 47 29 42 36 38 32 35 37 30 29 22 37 22 32 18 43Z"/>
    <path d="M19 26 24 22 23 25 28 22M46 20 50 23" fill="none" stroke="#D8FAFF" stroke-width="2.8"/>
    ${mirror('<path fill="#FFFFFF" d="M17 58Q20 53 24 57L28 63 20 66Z"/><path fill="#FFE7D6" d="M16 59C10 56 15 49 19 53 24 57 20 61 16 59Z"/>')}
  </g>`;
  const snowflake='<g stroke="#5697DA" stroke-width="1.1" stroke-linecap="round" fill="none">'+
    Array.from({length:6},(_,n)=>'<path transform="rotate('+n*60+' 22 10)" d="M22 1V10M19 3 22 6 25 3"/>').join('')+
    '<path fill="#FCFFFF" d="M18 8 22 6 26 8V12L22 14 18 12Z"/></g>';
  const ice=penIce()+snowflake+spark(6,13,.9,'#6CB8FA')+spark(34,6,.65,'#69C6F6');
  function penIce(){
    return '<path fill="#96EBFE" stroke="#408EE1" stroke-width=".8" d="M11 1 15 6 11 13 8 6ZM34 10 36 13 34 17 32 13Z"/><path fill="#FFFFFF" d="M11 2V11L9 6Z"/>';
  }
  const frost=studioArt(34,8,'<path fill="#89D8F7" d="M0 0H34L30 3 26 1 22 6 18 3 13 4 8 8Z"/><path fill="#FFFFFF" d="M0 0H26L22 3 18 1 13 3 8 5Z"/>');

  // Sanae: frog pin, snake winding around her sidelock, starched shrine sleeves.
  const sanae=`<g stroke="#245959">
    <path fill="#4BAF8B" d="M11 30C9 16 23 5 37 6S63 18 62 37Q60 55 69 61L58 60 61 66 40 63 13 65 16 59 4 62Q12 53 11 30Z"/>
    <path fill="#22569E" d="M24 67 26 52H47L50 67Q36 70 24 67Z"/>
    <path fill="#F4FFFF" d="M23 53 30 58 36 55 40 60 48 54Z"/>
    ${mirror(whiteSleeve+'<path d="m13 59 5 9" stroke="#2373C1" stroke-width="3"/>')}
    ${face('#245959',mirror(eye('#317976','#80DFAD')),smile)}
    <path fill="#79D09A" d="M11 40C5 22 20 5 35 6Q39 1 48 4L44 7C59 10 66 21 60 43L54 39 51 43 47 29 41 36 36 26Q30 34 18 36L21 30 16 47 11 55 6 54Q14 49 11 40Z"/>
    <path d="M31 15 36 14 34 18 41 15 47 18" fill="none" stroke="#D8FFBE" stroke-width="3"/>
    <path fill="#78CB95" d="M50 35Q56 41 50 49 45 56 53 66L52 61 59 66Q53 57 59 49L59 38"/>
    <path fill="#FFFFFF" d="M59 50C53 54 43 50 48 47L50 49C55 49 56 46 51 46L50 42C67 40 62 54 51 55 46 54 45 50 52 50Z"/>
    <path d="M49 40Q55 38 55 43 55 48 48 46 43 43 49 40Z" fill="#FFFFFF"/>
    <circle cx="49" cy="43" r="1.4" fill="#BE455D" stroke="none"/>
    <g transform="rotate(-23 17 18)">
      <path fill="#99D549" d="M9 17C4 12 11 4 16 11L21 11C25 5 32 12 28 17Q33 24 19 24 4 24 9 17Z"/>
      <path fill="#FFFECA" d="M13 19Q18 15 25 19 19 25 13 19Z" stroke="none"/>
      <circle cx="12" cy="13" r="1.8" fill="#215447" stroke="none"/>
      <circle cx="25" cy="13" r="1.8" fill="#215447" stroke="none"/>
    </g>
  </g>`;
  const rope=`<path stroke="#855A2B" stroke-width="3.2" d="M2 2Q18 16 43 2" fill="none"/>
    <path stroke="#FCCA6F" stroke-width="2.7" d="M2 2Q18 16 43 2" fill="none" stroke-dasharray="2 1"/>
    <g stroke="#4D8F90" stroke-width=".75" fill="#FFFFFF">
      <path d="M11 6 8 11H11L9 15 13 16 16 10H13L15 7Z"/>
      <path d="M31 7 33 11H30L32 15 29 17 26 10H29L28 8Z"/>
    </g><path fill="#F9CD5B" stroke="#826728" d="M19 10Q24 6 25 14L26 16 18 17Z"/>`+
    spark(39,11,.8,'#6EB77B');
  const breeze=studioArt(76,11,'<path stroke="#61B598" stroke-width=".8" fill="none" d="M0 5Q17-1 38 5T76 5M0 8Q17 2 38 8T76 8"/><path fill="#8DC674" d="M15 5Q19 0 26 1 23 6 15 5Z"/>');

  return [
    artSkin('hakurei','博丽灵梦','FFF7E9 642632 CC3A48 F4DCE0','4px 15px 4px 15px',
      'padding-block:14px 28px!important;box-shadow:inset 0 0 0 3px #FFF8EF,inset 0 0 0 4px #E4A392;'+backdrop(shrine+' center bottom 3px repeat-x'),
      stamp('left:-5px;top:-8px',37,20,seals),portrait('right:-6px;bottom:-10px',reimu)),
    artSkin('kirisame','雾雨魔理沙','302845 FFFFDD F1BD62 DCD4EA','19px 7px 16px 5px',
      'padding-block:28px 13px!important;box-shadow:0 2px #44325A,inset 0 -4px #F1CE6724;'+backdrop(stars+' center top 2px repeat-x,radial-gradient(ellipse at 95% 0,#BF81FA35,transparent 67%)'),
      portrait('left:-6px;top:-10px',marisa),stamp('right:-5px;bottom:-8px',47,20,broom)),
    artSkin('cirno','琪露诺','DFF7FF 1D4981 599AE2 D5EAFF','16px 4px 19px 5px',
      'padding-block:14px 28px!important;box-shadow:inset 0 -4px #8AD6FC,0 2px #478DD5;'+backdrop(frost+' center top repeat-x,linear-gradient(12deg,#8EDBFF55,transparent 36%)'),
      stamp('top:-8px;right:-5px',38,20,ice),portrait('bottom:-10px;left:-6px',cirno)),
    artSkin('sanae','东风谷早苗','F1FBEA 174D4A 4A9F85 CDE9DA','7px 20px 7px 20px',
      'padding-block:28px 13px!important;box-shadow:inset 0 3px #FFFFFF,inset 0 -2px #94CDB5;'+backdrop(breeze+' center top 3px repeat-x'),
      portrait('top:-10px;right:-5px',sanae),stamp('bottom:-7px;left:-2px',45,19,rope)),
  ];
}
