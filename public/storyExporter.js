// ROAMD — Free Instant In-Browser MP4 Story Exporter
// Renders 9:16 (Reels/WhatsApp) or 16:9 (Widescreen) travel story videos
// with Ken Burns motion, editorial typography, and optional ambient soundtrack.

(function () {
  function pickMimeType() {
    if (typeof MediaRecorder === 'undefined') return null;
    const candidates = [
      { mime: 'video/mp4;codecs=avc1.42E01E,mp4a.40.2', ext: 'mp4' },
      { mime: 'video/mp4;codecs=avc1.42E01E', ext: 'mp4' },
      { mime: 'video/mp4', ext: 'mp4' },
      { mime: 'video/webm;codecs=vp9,opus', ext: 'webm' },
      { mime: 'video/webm;codecs=vp8,opus', ext: 'webm' },
      { mime: 'video/webm', ext: 'webm' },
    ];
    for (const c of candidates) {
      try {
        if (MediaRecorder.isTypeSupported(c.mime)) return c;
      } catch {}
    }
    return { mime: '', ext: 'mp4' };
  }

  function loadImage(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  function wrapText(ctx, text, maxWidth, maxLines) {
    const words = String(text || '').split(/\s+/).filter(Boolean);
    const lines = [];
    let current = '';
    for (const w of words) {
      const test = current ? current + ' ' + w : w;
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = w;
        if (lines.length >= maxLines) break;
      } else {
        current = test;
      }
    }
    if (current && lines.length < maxLines) lines.push(current);
    return lines;
  }

  function drawCoverKenBurns(ctx, img, w, h, progress, idx) {
    if (!img) {
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, '#292524');
      g.addColorStop(1, '#1C1917');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      return;
    }
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = w / h;
    let drawW, drawH;
    if (imgRatio > canvasRatio) {
      drawH = h;
      drawW = h * imgRatio;
    } else {
      drawW = w;
      drawH = w / imgRatio;
    }
    const zoom = 1.0 + 0.09 * progress;
    const dir = idx % 2 === 0 ? 1 : -1;
    const panX = dir * 18 * (progress - 0.5);
    const panY = -12 * (progress - 0.5);
    const sw = drawW * zoom;
    const sh = drawH * zoom;
    const dx = (w - sw) / 2 + panX;
    const dy = (h - sh) / 2 + panY;
    ctx.drawImage(img, dx, dy, sw, sh);
  }

  function createAmbientTrack(durationSec) {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      const ctx = new AudioCtx();
      const dest = ctx.createMediaStreamDestination();
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.001, ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + 1.2);
      master.gain.setValueAtTime(0.14, ctx.currentTime + Math.max(1.5, durationSec - 1.5));
      master.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationSec);
      master.connect(dest);

      // Warm travel-documentary chord progression (C major9 -> A minor9 -> F major7 -> G6)
      const chords = [
        [261.63, 329.63, 392.0, 493.88],
        [220.0, 261.63, 329.63, 392.0],
        [174.61, 220.0, 261.63, 329.63],
        [196.0, 246.94, 293.66, 329.63],
      ];
      const chordDur = 3.2;
      const totalChords = Math.ceil(durationSec / chordDur);
      for (let i = 0; i < totalChords; i++) {
        const start = ctx.currentTime + i * chordDur;
        const notes = chords[i % chords.length];
        for (const freq of notes) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, start);
          gain.gain.setValueAtTime(0.0001, start);
          gain.gain.linearRampToValueAtTime(0.18 / notes.length, start + 0.6);
          gain.gain.linearRampToValueAtTime(0.0001, start + chordDur + 0.2);
          osc.connect(gain);
          gain.connect(master);
          osc.start(start);
          osc.stop(start + chordDur + 0.25);
        }
      }
      return { ctx, stream: dest.stream };
    } catch {
      return null;
    }
  }

  let activeCancel = false;

  async function exportStoryVideo(options) {
    const {
      slides = [],
      aspect = '9:16', // '9:16' | '16:9'
      secondsPerSlide = 3.0,
      withMusic = true,
      lang = 'en',
      accent = '#B8502D',
      title = 'ROAMD Travel Story',
      onProgress = () => {},
    } = options;

    activeCancel = false;
    const format = pickMimeType();
    if (!format) throw new Error('Your browser does not support video recording.');
    if (!slides.length) throw new Error('No slides to export.');

    const w = aspect === '9:16' ? 720 : aspect === '1:1' ? 1080 : 1280;
    const h = aspect === '9:16' ? 1280 : aspect === '1:1' ? 1080 : 720;
    const fps = 30;

    onProgress(5, lang === 'ar' ? 'جاري تجهيز الصور...' : 'Preparing photography...');
    const loadedSlides = [];
    for (let i = 0; i < slides.length; i++) {
      if (activeCancel) return null;
      const img = await loadImage(slides[i].photoUrl);
      loadedSlides.push({ ...slides[i], img });
      onProgress(5 + Math.round(((i + 1) / slides.length) * 15), lang === 'ar' ? `تجهيز فصل ${i + 1} من ${slides.length}...` : `Loading chapter ${i + 1} of ${slides.length}...`);
    }

    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');

    const stream = canvas.captureStream(fps);
    const totalSec = loadedSlides.length * secondsPerSlide + 2.2;
    let audioBundle = null;
    if (withMusic) {
      audioBundle = createAmbientTrack(totalSec);
      if (audioBundle?.stream) {
        audioBundle.stream.getAudioTracks().forEach((tr) => stream.addTrack(tr));
      }
    }

    const recorderOpts = format.mime ? { mimeType: format.mime, videoBitsPerSecond: 3_500_000 } : { videoBitsPerSecond: 3_500_000 };
    const recorder = new MediaRecorder(stream, recorderOpts);
    const chunks = [];
    recorder.ondataavailable = (e) => { if (e.data && e.data.size > 0) chunks.push(e.data); };

    const donePromise = new Promise((resolve) => {
      recorder.onstop = () => {
        if (audioBundle?.ctx) { try { audioBundle.ctx.close(); } catch {} }
        const blob = new Blob(chunks, { type: format.mime || 'video/mp4' });
        resolve({ blob, ext: format.ext });
      };
    });

    recorder.start(250);

    const frameMs = 1000 / fps;
    const totalFramesPerSlide = Math.round(secondsPerSlide * fps);
    const outroFrames = Math.round(2.0 * fps);
    const totalFrames = loadedSlides.length * totalFramesPerSlide + outroFrames;
    let frameCount = 0;

    const padX = aspect === '9:16' ? 52 : 84;
    const isAr = lang === 'ar';
    const fontHead = isAr ? 'Readex Pro, Cairo, sans-serif' : 'Cormorant Garamond, Georgia, serif';
    const fontBody = isAr ? 'Cairo, sans-serif' : 'DM Sans, -apple-system, sans-serif';

    for (let sIdx = 0; sIdx < loadedSlides.length; sIdx++) {
      const s = loadedSlides[sIdx];
      for (let f = 0; f < totalFramesPerSlide; f++) {
        if (activeCancel) {
          recorder.stop();
          return null;
        }
        const t0 = performance.now();
        const prog = f / totalFramesPerSlide;

        // 1. Background image with smooth Ken Burns
        ctx.save();
        drawCoverKenBurns(ctx, s.img, w, h, prog, sIdx);

        // 2. Warm editorial gradient scrim
        const grad = ctx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, 'rgba(20,17,15,0.48)');
        grad.addColorStop(0.45, 'rgba(20,17,15,0.16)');
        grad.addColorStop(1, 'rgba(20,17,15,0.88)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        // 3. Fade in / out per slide
        const alpha = f < 10 ? f / 10 : f > totalFramesPerSlide - 10 ? (totalFramesPerSlide - f) / 10 : 1;
        ctx.globalAlpha = Math.max(0, Math.min(1, alpha));

        // 4. Top Brand Mark
        ctx.direction = isAr ? 'rtl' : 'ltr';
        ctx.textAlign = isAr ? 'right' : 'left';
        ctx.fillStyle = '#FFFFFF';
        ctx.font = isAr ? `700 32px ${fontHead}` : `700 28px ${fontBody}`;
        ctx.fillText(isAr ? 'رومـد' : 'roamd', isAr ? w - padX : padX, 66);

        // Chapter counter on opposite side
        ctx.textAlign = isAr ? 'left' : 'right';
        ctx.fillStyle = 'rgba(255,255,255,0.75)';
        ctx.font = `600 18px ${fontBody}`;
        ctx.fillText(`${sIdx + 1} / ${loadedSlides.length}`, isAr ? padX : w - padX, 64);

        // 5. Bottom Editorial Typography
        const textX = isAr ? w - padX : padX;
        const maxTextW = w - padX * 2;
        ctx.textAlign = isAr ? 'right' : 'left';

        const subLines = wrapText(ctx, s.subtitle, maxTextW, 3);
        const headSize = aspect === '9:16' ? (isAr ? 44 : 56) : (isAr ? 48 : 62);
        ctx.font = `600 ${headSize}px ${fontHead}`;
        const headLines = wrapText(ctx, s.headline, maxTextW, 2);

        const bottomBase = h - 76;
        const subLineH = 30;
        const headLineH = headSize + 8;

        // Subtitle
        ctx.font = `400 22px ${fontBody}`;
        ctx.fillStyle = 'rgba(231,229,228,0.92)';
        subLines.forEach((line, i) => {
          const y = bottomBase - (subLines.length - 1 - i) * subLineH;
          ctx.fillText(line, textX, y);
        });

        // Headline
        const headBottom = bottomBase - subLines.length * subLineH - 18;
        ctx.font = `600 ${headSize}px ${fontHead}`;
        ctx.fillStyle = '#FFFFFF';
        headLines.forEach((line, i) => {
          const y = headBottom - (headLines.length - 1 - i) * headLineH;
          ctx.fillText(line, textX, y);
        });

        // Kicker
        const kickerY = headBottom - headLines.length * headLineH - 12;
        ctx.font = `700 17px ${fontBody}`;
        ctx.fillStyle = '#FDBA74';
        ctx.fillText(String(s.kicker || '').toUpperCase(), textX, kickerY);

        // 6. Bottom progress bar
        ctx.globalAlpha = 1;
        const barY = h - 32;
        ctx.fillStyle = 'rgba(255,255,255,0.22)';
        ctx.fillRect(padX, barY, w - padX * 2, 4);
        ctx.fillStyle = accent;
        const overallProg = (frameCount + 1) / totalFrames;
        ctx.fillRect(padX, barY, (w - padX * 2) * overallProg, 4);

        ctx.restore();

        frameCount++;
        if (frameCount % 6 === 0) {
          const pct = 20 + Math.round((frameCount / totalFrames) * 76);
          onProgress(
            pct,
            isAr
              ? `جاري تصدير الفصل ${sIdx + 1} من ${loadedSlides.length}...`
              : `Rendering chapter ${sIdx + 1} of ${loadedSlides.length}...`
          );
        }

        const elapsed = performance.now() - t0;
        const wait = Math.max(4, frameMs - elapsed);
        await new Promise((r) => setTimeout(r, wait));
      }
    }

    // Outro Card (2 seconds)
    for (let f = 0; f < outroFrames; f++) {
      if (activeCancel) {
        recorder.stop();
        return null;
      }
      const t0 = performance.now();
      ctx.fillStyle = '#1B1917';
      ctx.fillRect(0, 0, w, h);

      ctx.textAlign = 'center';
      ctx.direction = isAr ? 'rtl' : 'ltr';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = isAr ? `700 64px ${fontHead}` : `700 58px ${fontBody}`;
      ctx.fillText(isAr ? 'رومـد' : 'roamd', w / 2, h / 2 - 18);

      ctx.fillStyle = '#FDBA74';
      ctx.font = `500 24px ${fontBody}`;
      ctx.fillText(isAr ? 'لف العالم في أجمل مواسمه.' : 'Roam the world, in season.', w / 2, h / 2 + 34);

      ctx.fillStyle = 'rgba(255,255,255,0.55)';
      ctx.font = `500 18px ${fontBody}`;
      ctx.fillText('roamd.web.app', w / 2, h / 2 + 78);

      frameCount++;
      const elapsed = performance.now() - t0;
      await new Promise((r) => setTimeout(r, Math.max(4, frameMs - elapsed)));
    }

    onProgress(98, isAr ? 'جاري حفظ الفيديو...' : 'Finalizing video file...');
    recorder.stop();
    const res = await donePromise;
    onProgress(100, isAr ? 'تم تجهيز الفيديو!' : 'Video ready!');
    return { ...res, filename: `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'roamd-story'}.${res.ext}` };
  }

  window.RoamdExporter = {
    exportStoryVideo,
    cancel() { activeCancel = true; },
    supportsRecording() { return typeof MediaRecorder !== 'undefined'; },
  };
})();
