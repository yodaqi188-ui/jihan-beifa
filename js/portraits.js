/**
 * 纯 SVG 精致古风角色头像库（暗金铜镜边框 + 独特衣冠神态，零外部图片依赖）
 */

window.PORTRAITS = (function () {
  function wrapFrame(bg1, bg2, ringColor, innerSvg, badgeEmoji) {
    return `<svg viewBox="0 0 120 120" class="portrait-svg" xmlns="http://www.w3.org/2000/svg" role="img">
      <defs>
        <radialGradient id="g_${bg1.replace('#','')}_${bg2.replace('#','')}" cx="50%" cy="35%" r="68%">
          <stop offset="0%" stop-color="${bg1}"/>
          <stop offset="100%" stop-color="${bg2}"/>
        </radialGradient>
        <clipPath id="clipCircle">
          <circle cx="60" cy="60" r="52"/>
        </clipPath>
      </defs>
      <circle cx="60" cy="60" r="57" fill="#140f0c" stroke="${ringColor}" stroke-width="2.6"/>
      <circle cx="60" cy="60" r="53" fill="url(#g_${bg1.replace('#','')}_${bg2.replace('#','')})" stroke="#2f2419" stroke-width="1"/>
      <g clip-path="url(#clipCircle)">
        <path d="M10 90 Q60 72 110 90 L110 120 L10 120 Z" fill="rgba(0,0,0,0.22)"/>
        ${innerSvg}
      </g>
      <circle cx="60" cy="60" r="52" fill="none" stroke="${ringColor}" stroke-width="1.4" stroke-dasharray="6 3" opacity="0.65"/>
      ${badgeEmoji ? `<g transform="translate(92,92)">
        <circle cx="0" cy="0" r="14" fill="#18120e" stroke="${ringColor}" stroke-width="1.6"/>
        <text x="0" y="5" text-anchor="middle" font-size="13">${badgeEmoji}</text>
      </g>` : ''}
    </svg>`;
  }

  const map = {
    adou: () => wrapFrame('#3d2515', '#170f0b', '#e5be67', `
      <!-- 龙袍 -->
      <path d="M22 118 Q35 84 60 84 Q85 84 98 118 Z" fill="#8b1e1b" stroke="#e5be67" stroke-width="2"/>
      <path d="M48 86 L60 112 L72 86" fill="none" stroke="#f0cf7b" stroke-width="2.5"/>
      <!-- 脸部 -->
      <ellipse cx="60" cy="61" rx="19" ry="22" fill="#f0cba8"/>
      <!-- 自信挑眉与眼 -->
      <path d="M48 54 Q52 51 56 54" stroke="#2a1b12" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <path d="M64 54 Q68 51 72 54" stroke="#2a1b12" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <circle cx="52" cy="59" r="2.4" fill="#1d140e"/>
      <circle cx="68" cy="59" r="2.4" fill="#1d140e"/>
      <path d="M54 70 Q60 75 67 69" stroke="#7a3e28" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <!-- 冕冠 -->
      <rect x="41" y="34" width="38" height="10" rx="2" fill="#1a1512" stroke="#e5be67" stroke-width="1.6"/>
      <rect x="33" y="29" width="54" height="5" rx="1.5" fill="#231c17" stroke="#f3d082" stroke-width="1.4"/>
      <!-- 冕旒珠串 -->
      <g stroke="#f3d082" stroke-width="1.2">
        <line x1="40" y1="34" x2="40" y2="48"/><circle cx="40" cy="49" r="1.7" fill="#f3d082"/>
        <line x1="50" y1="34" x2="50" y2="46"/><circle cx="50" cy="47" r="1.7" fill="#f3d082"/>
        <line x1="70" y1="34" x2="70" y2="46"/><circle cx="70" cy="47" r="1.7" fill="#f3d082"/>
        <line x1="80" y1="34" x2="80" y2="48"/><circle cx="80" cy="49" r="1.7" fill="#f3d082"/>
      </g>
    `, '👑'),

    zhuge_happy: () => wrapFrame('#1e332b', '#0f1714', '#7ed3a8', `
      <!-- 仙气光环 -->
      <circle cx="60" cy="56" r="35" fill="none" stroke="#8de0b5" stroke-width="1" opacity="0.35"/>
      <!-- 鹤氅道袍 -->
      <path d="M22 118 Q36 84 60 84 Q84 84 98 118 Z" fill="#dcd6c8" stroke="#2d2620" stroke-width="2"/>
      <path d="M47 85 L60 110 L73 85" fill="none" stroke="#221e1a" stroke-width="3"/>
      <!-- 脸部 -->
      <ellipse cx="60" cy="60" rx="17.5" ry="21" fill="#eed0b4"/>
      <!-- 儒雅眉眼 -->
      <path d="M48 54 Q52 52 56 54" stroke="#231c18" stroke-width="2" fill="none"/>
      <path d="M64 54 Q68 52 72 54" stroke="#231c18" stroke-width="2" fill="none"/>
      <path d="M49 59 Q52 57 55 59" stroke="#1e1712" stroke-width="2" fill="none"/>
      <path d="M65 59 Q68 57 71 59" stroke="#1e1712" stroke-width="2" fill="none"/>
      <!-- 飘逸三缕美髯 -->
      <path d="M51 70 Q60 73 69 70" stroke="#2d2723" stroke-width="1.8" fill="none"/>
      <path d="M55 77 Q60 95 65 77" fill="#2c2723"/>
      <path d="M53 74 Q50 86 54 91" stroke="#2c2723" stroke-width="2" fill="none"/>
      <path d="M67 74 Q70 86 66 91" stroke="#2c2723" stroke-width="2" fill="none"/>
      <!-- 纶巾 -->
      <path d="M41 44 Q43 24 60 22 Q77 24 79 44 Z" fill="#232a2c" stroke="#d8ad5e" stroke-width="1.5"/>
      <rect x="40" y="40" width="40" height="6" rx="2" fill="#2f393c" stroke="#d8ad5e" stroke-width="1.2"/>
      <circle cx="60" cy="35" r="3" fill="#7ed3a8"/>
      <!-- 白羽扇 -->
      <path d="M77 95 Q95 75 103 83 Q97 98 81 102 Z" fill="#f6f3ea" stroke="#a69c88" stroke-width="1.2"/>
      <line x1="76" y1="108" x2="90" y2="88" stroke="#8a6534" stroke-width="2"/>
    `, '🪶'),

    zhuge_tired: () => wrapFrame('#2c2224', '#130e10', '#d48276', `
      <!-- 鹤氅 -->
      <path d="M22 118 Q36 85 60 85 Q84 85 98 118 Z" fill="#c7bfb2" stroke="#2d2620" stroke-width="2"/>
      <path d="M47 86 L60 110 L73 86" fill="none" stroke="#221e1a" stroke-width="3"/>
      <!-- 略显苍白的脸 -->
      <ellipse cx="60" cy="61" rx="17" ry="20.5" fill="#e2c6b0"/>
      <!-- 紧锁眉头与疲惫眼 -->
      <path d="M48 55 L56 52" stroke="#302824" stroke-width="2" stroke-linecap="round"/>
      <path d="M72 55 L64 52" stroke="#302824" stroke-width="2" stroke-linecap="round"/>
      <line x1="49" y1="60" x2="55" y2="60" stroke="#2b211c" stroke-width="2"/>
      <line x1="65" y1="60" x2="71" y2="60" stroke="#2b211c" stroke-width="2"/>
      <!-- 淡青眼袋 -->
      <path d="M49 63 Q52 65 55 63" stroke="#8b7d82" stroke-width="1.2" fill="none"/>
      <path d="M65 63 Q68 65 71 63" stroke="#8b7d82" stroke-width="1.2" fill="none"/>
      <!-- 霜白胡须 -->
      <path d="M55 77 Q60 93 65 77" fill="#5e5957"/>
      <path d="M54 71 Q60 69 66 71" stroke="#7a4c46" stroke-width="1.8" fill="none"/>
      <!-- 纶巾 -->
      <path d="M41 45 Q43 25 60 23 Q77 25 79 45 Z" fill="#232a2c" stroke="#b69358" stroke-width="1.4"/>
      <rect x="40" y="41" width="40" height="6" rx="2" fill="#2f393c"/>
    `, '💊'),

    qiaozhou: () => wrapFrame('#2f2720', '#14100c', '#a8967d', `
      <path d="M24 118 Q38 86 60 86 Q82 86 96 118 Z" fill="#4f483d" stroke="#8e7f69" stroke-width="1.8"/>
      <ellipse cx="60" cy="61" rx="16.5" ry="20" fill="#dfc0a1"/>
      <!-- 八字皱眉 -->
      <path d="M48 56 L55 53" stroke="#3b332c" stroke-width="2"/>
      <path d="M72 56 L65 53" stroke="#3b332c" stroke-width="2"/>
      <circle cx="52" cy="60" r="2" fill="#1e1712"/>
      <circle cx="68" cy="60" r="2" fill="#1e1712"/>
      <!-- 山羊白须 -->
      <path d="M56 76 L60 94 L64 76 Z" fill="#cfc9be"/>
      <path d="M52 70 Q60 67 68 70" stroke="#775847" stroke-width="1.8" fill="none"/>
      <!-- 进贤冠 -->
      <rect x="43" y="34" width="34" height="10" rx="2" fill="#25211d" stroke="#9d8d75" stroke-width="1.4"/>
      <path d="M47 34 L50 24 L70 24 L73 34 Z" fill="#1b1815" stroke="#9d8d75" stroke-width="1.2"/>
    `, '🔮'),

    weiyan: () => wrapFrame('#451c17', '#190b09', '#d95346', `
      <!-- 铁甲与红披风 -->
      <path d="M18 118 Q32 82 60 82 Q88 82 102 118 Z" fill="#3a3d42" stroke="#d95346" stroke-width="2"/>
      <path d="M24 90 L38 118 M96 90 L82 118" stroke="#a62c24" stroke-width="6"/>
      <ellipse cx="60" cy="62" rx="18" ry="20" fill="#d9a57e"/>
      <!-- 浓眉虎目 -->
      <path d="M45 53 L56 56" stroke="#18120e" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M75 53 L64 56" stroke="#18120e" stroke-width="3.2" stroke-linecap="round"/>
      <circle cx="52" cy="60" r="2.6" fill="#160f0c"/>
      <circle cx="68" cy="60" r="2.6" fill="#160f0c"/>
      <!-- 钢须 -->
      <path d="M46 72 Q60 92 74 72 L70 84 Q60 90 50 84 Z" fill="#1c1816"/>
      <path d="M54 72 Q60 70 66 72" stroke="#e8c2a4" stroke-width="1.5" fill="none"/>
      <!-- 红缨铁盔 -->
      <path d="M38 48 Q40 25 60 23 Q80 25 82 48 Z" fill="#464b52" stroke="#d8ad5e" stroke-width="1.6"/>
      <path d="M58 23 Q60 10 74 16 Q66 20 62 23 Z" fill="#d93b32"/>
      <rect x="40" y="44" width="40" height="5" fill="#d8ad5e"/>
    `, '⚔️'),

    masu: () => wrapFrame('#262838', '#10111a', '#8c96d1', `
      <path d="M24 118 Q38 86 60 86 Q82 86 96 118 Z" fill="#384166" stroke="#c7b278" stroke-width="1.8"/>
      <ellipse cx="60" cy="61" rx="17" ry="20" fill="#ecc8a6"/>
      <!-- 傲气上挑眉 -->
      <path d="M47 55 Q52 51 56 54" stroke="#221c18" stroke-width="2.2" fill="none"/>
      <path d="M64 54 Q68 51 73 55" stroke="#221c18" stroke-width="2.2" fill="none"/>
      <circle cx="52" cy="59" r="2.2" fill="#1c1613"/>
      <circle cx="68" cy="59" r="2.2" fill="#1c1613"/>
      <path d="M54 71 Q60 73 66 69" stroke="#7a4232" stroke-width="2" fill="none"/>
      <path d="M58 78 L60 88 L62 78 Z" fill="#2c2623"/>
      <!-- 儒将冠 -->
      <path d="M42 45 Q45 27 60 26 Q75 27 78 45 Z" fill="#2a314d" stroke="#d8ad5e" stroke-width="1.5"/>
      <circle cx="60" cy="36" r="3.5" fill="#d8ad5e"/>
    `, '📖'),

    liyan: () => wrapFrame('#2d1f2d', '#120c13', '#b37eb5', `
      <path d="M22 118 Q38 85 60 85 Q82 85 98 118 Z" fill="#462b47" stroke="#c9a55b" stroke-width="1.8"/>
      <ellipse cx="60" cy="62" rx="18" ry="20" fill="#dfc0a2"/>
      <!-- 阴沉细目 -->
      <path d="M47 54 L56 56" stroke="#241c1a" stroke-width="2.4"/>
      <path d="M73 54 L64 56" stroke="#241c1a" stroke-width="2.4"/>
      <line x1="48" y1="60" x2="56" y2="60" stroke="#181210" stroke-width="2.5"/>
      <line x1="64" y1="60" x2="72" y2="60" stroke="#181210" stroke-width="2.5"/>
      <!-- 八字胡 -->
      <path d="M50 72 Q60 67 70 72" stroke="#2c2422" stroke-width="2.4" fill="none"/>
      <path d="M57 77 L60 87 L63 77 Z" fill="#2c2422"/>
      <!-- 权臣高冠 -->
      <rect x="42" y="30" width="36" height="14" rx="2" fill="#1f1620" stroke="#c9a55b" stroke-width="1.6"/>
      <line x1="42" y1="37" x2="78" y2="37" stroke="#c9a55b" stroke-width="1.2"/>
    `, '💰'),

    simayi: () => wrapFrame('#271c2b', '#0d0910', '#a96ec9', `
      <!-- 魏国紫黑大氅 -->
      <path d="M20 118 Q35 84 60 84 Q85 84 100 118 Z" fill="#271c33" stroke="#9b72b5" stroke-width="2"/>
      <path d="M48 85 L60 112 L72 85" fill="none" stroke="#c2a3d9" stroke-width="2"/>
      <ellipse cx="60" cy="61" rx="16.5" ry="21" fill="#e1c7b2"/>
      <!-- 鹰视狼顾斜眼 -->
      <path d="M46 54 Q52 57 57 53" stroke="#1c151f" stroke-width="2.4" fill="none"/>
      <path d="M63 53 Q68 57 74 54" stroke="#1c151f" stroke-width="2.4" fill="none"/>
      <circle cx="54" cy="59" r="2.2" fill="#1a0d21"/>
      <circle cx="70" cy="59" r="2.2" fill="#1a0d21"/>
      <!-- 诡谲冷笑 -->
      <path d="M53 71 Q61 74 68 68" stroke="#5e3a42" stroke-width="2" fill="none"/>
      <path d="M56 77 Q60 91 64 77" fill="#3a333d"/>
      <!-- 魏冠 -->
      <path d="M41 44 L45 24 L60 28 L75 24 L79 44 Z" fill="#1b1422" stroke="#c9a55b" stroke-width="1.5"/>
    `, '🐢'),

    zhaoyun: () => wrapFrame('#243038', '#0e1418', '#c8d6e0', `
      <!-- 白袍银甲 -->
      <path d="M18 118 Q34 83 60 83 Q86 83 102 118 Z" fill="#d9dfe6" stroke="#8596a6" stroke-width="2"/>
      <path d="M44 85 L60 105 L76 85" fill="#7d8f9e"/>
      <ellipse cx="60" cy="61" rx="17.5" ry="20.5" fill="#ebd0b5"/>
      <!-- 剑眉星目白须 -->
      <path d="M46 53 L56 54" stroke="#cfd4d9" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M74 53 L64 54" stroke="#cfd4d9" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="52" cy="59" r="2.4" fill="#1b2229"/>
      <circle cx="68" cy="59" r="2.4" fill="#1b2229"/>
      <path d="M50 73 Q60 92 70 73 L66 86 Q60 92 54 86 Z" fill="#e5e9ed"/>
      <!-- 银盔 -->
      <path d="M39 46 Q41 22 60 20 Q79 22 81 46 Z" fill="#b7c4cf" stroke="#f0f5fa" stroke-width="1.6"/>
      <path d="M58 20 Q60 10 66 14 L62 21 Z" fill="#d94136"/>
    `, '🛡️'),

    jiangwei: () => wrapFrame('#1e2e36', '#0d151a', '#6eb8d6', `
      <!-- 亮铁轻甲 -->
      <path d="M22 118 Q36 84 60 84 Q84 84 98 118 Z" fill="#2e4a59" stroke="#d8ad5e" stroke-width="2"/>
      <ellipse cx="60" cy="61" rx="17" ry="20" fill="#f0cdb0"/>
      <!-- 少年英气 -->
      <path d="M47 54 L56 53" stroke="#1c1816" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M73 54 L64 53" stroke="#1c1816" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="52" cy="59" r="2.5" fill="#161b20"/>
      <circle cx="68" cy="59" r="2.5" fill="#161b20"/>
      <path d="M55 71 Q60 74 65 71" stroke="#85493a" stroke-width="2" fill="none"/>
      <!-- 麒麟束发冠 -->
      <path d="M41 47 Q43 32 60 30 Q77 32 79 47 Z" fill="#1c1c20"/>
      <path d="M52 32 L54 20 L66 20 L68 32 Z" fill="#d8ad5e"/>
      <path d="M60 20 L69 13" stroke="#d94336" stroke-width="2.5" stroke-linecap="round"/>
    `, '⚡'),

    jiangwan: () => wrapFrame('#293024', '#11160f', '#9ec284', `
      <path d="M22 118 Q36 85 60 85 Q84 85 98 118 Z" fill="#3a4a37" stroke="#d8ad5e" stroke-width="1.8"/>
      <ellipse cx="60" cy="61" rx="18" ry="20" fill="#ecc8a6"/>
      <path d="M48 54 Q52 52 56 54" stroke="#2c241e" stroke-width="2" fill="none"/>
      <path d="M64 54 Q68 52 72 54" stroke="#2c241e" stroke-width="2" fill="none"/>
      <circle cx="52" cy="59" r="2.2" fill="#1c1714"/>
      <circle cx="68" cy="59" r="2.2" fill="#1c1714"/>
      <path d="M54 70 Q60 74 66 70" stroke="#7d4a39" stroke-width="2" fill="none"/>
      <path d="M56 76 Q60 88 64 76" fill="#332b26"/>
      <!-- 贤臣朝冠 -->
      <rect x="43" y="33" width="34" height="11" rx="2" fill="#232922" stroke="#d8ad5e" stroke-width="1.4"/>
      <rect x="52" y="24" width="16" height="9" rx="1" fill="#2b3329" stroke="#d8ad5e" stroke-width="1.2"/>
    `, '📜'),

    huanghao: () => wrapFrame('#36222c', '#150d11', '#d47ca0', `
      <path d="M26 118 Q40 87 60 87 Q80 87 94 118 Z" fill="#6e3552" stroke="#d8ad5e" stroke-width="1.6"/>
      <ellipse cx="60" cy="62" rx="16" ry="19.5" fill="#f3d9c6"/>
      <!-- 谄媚吊眼 -->
      <path d="M47 55 Q52 53 56 56" stroke="#36262a" stroke-width="1.8" fill="none"/>
      <path d="M73 55 Q68 53 64 56" stroke="#36262a" stroke-width="1.8" fill="none"/>
      <circle cx="52" cy="60" r="2" fill="#211618"/>
      <circle cx="68" cy="60" r="2" fill="#211618"/>
      <ellipse cx="47" cy="66" rx="3" ry="1.8" fill="#e6919b" opacity="0.6"/>
      <ellipse cx="73" cy="66" rx="3" ry="1.8" fill="#e6919b" opacity="0.6"/>
      <path d="M56 71 Q60 74 64 71" stroke="#b54c61" stroke-width="2" fill="none"/>
      <!-- 宦官软帽 -->
      <path d="M43 45 Q46 31 60 31 Q74 31 77 45 Z" fill="#241c21" stroke="#c9a55b" stroke-width="1.3"/>
      <path d="M35 42 L45 43 M75 43 L85 42" stroke="#241c21" stroke-width="4" stroke-linecap="round"/>
    `, '🐍'),

    caowei: () => wrapFrame('#21273b', '#0c0f18', '#7d92cf', `
      <path d="M20 118 Q35 84 60 84 Q85 84 100 118 Z" fill="#253254" stroke="#c9a55b" stroke-width="2"/>
      <ellipse cx="60" cy="61" rx="18" ry="20" fill="#e4be9c"/>
      <path d="M46 53 L57 56" stroke="#1e1a18" stroke-width="2.8"/>
      <path d="M74 53 L63 56" stroke="#1e1a18" stroke-width="2.8"/>
      <circle cx="52" cy="60" r="2.3" fill="#171412"/>
      <circle cx="68" cy="60" r="2.3" fill="#171412"/>
      <path d="M52 72 Q60 69 68 72" stroke="#2c2420" stroke-width="2.5" fill="none"/>
      <path d="M54 78 Q60 89 66 78" fill="#2c2420"/>
      <!-- 魏国铁冠 -->
      <path d="M39 46 Q41 25 60 23 Q79 25 81 46 Z" fill="#323d59" stroke="#d8ad5e" stroke-width="1.6"/>
    `, '🏯'),

    artisan: () => wrapFrame('#362818', '#150f09', '#e8a248', `
      <path d="M22 118 Q36 86 60 86 Q84 86 98 118 Z" fill="#593f27" stroke="#e8a248" stroke-width="1.8"/>
      <ellipse cx="60" cy="62" rx="17.5" ry="19.5" fill="#e5be97"/>
      <!-- 青铜护目镜（穿越感彩蛋） -->
      <circle cx="51" cy="59" r="6" fill="#2d4c54" stroke="#e5be67" stroke-width="2.2"/>
      <circle cx="69" cy="59" r="6" fill="#2d4c54" stroke="#e5be67" stroke-width="2.2"/>
      <line x1="57" y1="59" x2="63" y2="59" stroke="#e5be67" stroke-width="2"/>
      <circle cx="49" cy="57" r="1.6" fill="#b4eef7"/>
      <circle cx="67" cy="57" r="1.6" fill="#b4eef7"/>
      <path d="M53 72 Q60 77 67 72" stroke="#6b3d28" stroke-width="2.2" fill="none"/>
      <!-- 匠师布巾 -->
      <path d="M41 47 Q45 32 60 31 Q75 32 79 47 Z" fill="#3b2d21" stroke="#e5be67" stroke-width="1.4"/>
    `, '⚙️'),

    scout: () => wrapFrame('#262d24', '#0f130e', '#92ad7b', `
      <path d="M22 118 Q36 86 60 86 Q84 86 98 118 Z" fill="#3c4738" stroke="#99825d" stroke-width="1.8"/>
      <ellipse cx="60" cy="62" rx="17" ry="19.5" fill="#dfb58e"/>
      <path d="M48 54 L56 55" stroke="#221b15" stroke-width="2.4"/>
      <path d="M72 54 L64 55" stroke="#221b15" stroke-width="2.4"/>
      <circle cx="52" cy="59" r="2.3" fill="#18130e"/>
      <circle cx="68" cy="59" r="2.3" fill="#18130e"/>
      <path d="M55 71 L65 71" stroke="#6e3e2d" stroke-width="2"/>
      <!-- 皮盔 -->
      <path d="M40 48 Q43 29 60 28 Q77 29 80 48 Z" fill="#4f3d2b" stroke="#c9a55b" stroke-width="1.5"/>
    `, '🐎')
  };

  return {
    get(key) {
      const fn = map[key] || map.adou;
      return fn();
    }
  };
})();
