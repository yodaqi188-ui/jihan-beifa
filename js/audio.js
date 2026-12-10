/**
 * 原生 Web Audio API 古风音效合成器（零外部音频依赖）
 * 合成：古琴拨弦、浑厚战鼓、震惊值清脆爽感音、疗愈玉磬、凯旋/悲歌
 */

window.GAME_AUDIO = (function () {
  const MUTE_KEY = 'adou_beifa_mute_v1';
  let ctx = null;
  let muted = localStorage.getItem(MUTE_KEY) === '1';

  // 中国传统五声音阶频率（D 调宫商角徵羽）
  const PENTATONIC = [293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99];

  function ensureCtx() {
    if (muted) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  // 解锁 iOS Safari 音频上下文
  function unlock() {
    if (muted) return;
    const c = ensureCtx();
    if (!c) return;
    if (c.state === 'suspended') {
      c.resume().catch(() => {});
    }
  }

  // 古琴拨弦音（带泛音与拨弦微滑音）
  function playGuqin(noteIdx) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime;
    const freq = PENTATONIC[(noteIdx !== undefined ? noteIdx : Math.floor(Math.random() * 5)) % PENTATONIC.length];

    const master = c.createGain();
    master.gain.setValueAtTime(0.001, now);
    master.gain.linearRampToValueAtTime(0.18, now + 0.008);
    master.gain.exponentialRampToValueAtTime(0.0008, now + 0.65);
    master.connect(c.destination);

    // 主弦音（三角波模拟木质共鸣）
    const osc1 = c.createOscillator();
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq * 0.992, now);
    osc1.frequency.exponentialRampToValueAtTime(freq, now + 0.045);

    // 泛音（清雅丝弦质感）
    const osc2 = c.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, now);
    const g2 = c.createGain();
    g2.gain.setValueAtTime(0.28, now);
    g2.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

    // 低通滤波柔和音色
    const filter = c.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2600, now);
    filter.frequency.exponentialRampToValueAtTime(680, now + 0.55);

    osc1.connect(filter);
    osc2.connect(g2);
    g2.connect(filter);
    filter.connect(master);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.7);
    osc2.stop(now + 0.35);
  }

  // 浑厚战鼓声（低频俯冲 + 鼓皮爆破瞬态）
  function playDrum(heavy = false) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime;

    // 鼓腔低频正弦俯冲
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(heavy ? 150 : 132, now);
    osc.frequency.exponentialRampToValueAtTime(heavy ? 42 : 48, now + 0.28);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(heavy ? 0.52 : 0.36, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, now + (heavy ? 0.58 : 0.42));

    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + 0.62);

    // 鼓槌击打鼓皮噪声瞬态
    const bufSize = Math.floor(c.sampleRate * 0.09);
    const buffer = c.createBuffer(1, bufSize, c.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.25));
    }
    const noise = c.createBufferSource();
    noise.buffer = buffer;

    const filter = c.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(380, now);
    filter.Q.setValueAtTime(1.2, now);

    const nGain = c.createGain();
    nGain.gain.setValueAtTime(heavy ? 0.35 : 0.22, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(c.destination);
    noise.start(now);

    if (heavy) {
      // 重击连鼓“咚咚！”
      setTimeout(() => playDrum(false), 185);
    }
  }

  // 获得「朝堂震惊值」时的清脆爽感音效（古筝刮奏 + 编钟清脆叮鸣）
  function playShock() {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime;
    const notes = [587.33, 783.99, 880.0, 1174.66]; // D5, G5, A5, D6

    notes.forEach((freq, idx) => {
      const t = now + idx * 0.055;
      const osc = c.createOscillator();
      const over = c.createOscillator();
      const gain = c.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      over.type = 'sine';
      over.frequency.setValueAtTime(freq * 2.5, t);

      const oGain = c.createGain();
      oGain.gain.setValueAtTime(0.14, t);
      oGain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(idx === notes.length - 1 ? 0.22 : 0.14, t + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0008, t + (idx === notes.length - 1 ? 0.65 : 0.28));

      osc.connect(gain);
      over.connect(oGain);
      oGain.connect(gain);
      gain.connect(c.destination);

      osc.start(t);
      over.start(t);
      osc.stop(t + 0.7);
      over.stop(t + 0.26);
    });
  }

  // 温润玉磬疗愈音（相父休假 / 满血卧龙激活）
  function playHeal() {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime;
    const chord = [440.0, 587.33, 659.25];
    chord.forEach((freq, idx) => {
      const t = now + idx * 0.09;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.14, t + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0008, t + 0.85);

      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(t);
      osc.stop(t + 0.9);
    });
  }

  // 凯旋编钟
  function playVictory() {
    const c = ensureCtx();
    if (!c) return;
    playDrum(true);
    const now = c.currentTime;
    const fanfare = [392.0, 440.0, 587.33, 783.99, 880.0];
    fanfare.forEach((freq, idx) => {
      const t = now + 0.16 + idx * 0.11;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.2, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.9);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(t);
      osc.stop(t + 0.95);
    });
  }

  // 悲凉低音弦断
  function playDefeat() {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime;
    const notes = [329.63, 293.66, 220.0];
    notes.forEach((freq, idx) => {
      const t = now + idx * 0.28;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, t);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.94, t + 0.65);

      const filter = c.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(750, t);

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.12, t + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0008, t + 0.8);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(c.destination);
      osc.start(t);
      osc.stop(t + 0.85);
    });
  }

  function isMuted() {
    return muted;
  }

  function toggleMute() {
    muted = !muted;
    localStorage.setItem(MUTE_KEY, muted ? '1' : '0');
    if (!muted) {
      unlock();
      playGuqin(3);
    }
    return muted;
  }

  return {
    unlock,
    playGuqin,
    playDrum,
    playShock,
    playHeal,
    playVictory,
    playDefeat,
    isMuted,
    toggleMute
  };
})();
