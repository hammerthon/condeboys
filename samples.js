/* Condé Boys — screening room (sample films with spoken voices), sample story cards,
   edition finder, interview question deck, voice-phone audio, booth section, extra FAQ. */
{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const BOOTH_URL = 'booth/';
  const playIc = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4v16l14-8z"/></svg>';

  /* ===== voices =====
     No device text-to-speech: it sounds robotic. Lines play only from real recordings.
     Add files to AUDIO as { 'exact line text': 'audio/file.mp3' } once they exist. */
  const AUDIO = {};
  const HAS_AUDIO = Object.keys(AUDIO).length > 0;
  let clipEl = null, sayTok = 0;
  function hush() { sayTok++; if (clipEl) { try { clipEl.pause(); } catch (e) {} clipEl = null; } }
  function say(text, role, onend) {
    hush();
    const my = sayTok; let done = false;
    const fin = () => { if (!done && my === sayTok) { done = true; if (onend) onend(); } };
    const est = 1800 + text.length * 60;
    const src = AUDIO[text];
    if (!src) { setTimeout(fin, est); return false; }
    try {
      clipEl = new Audio(src); clipEl.onended = fin; clipEl.onerror = () => setTimeout(fin, est);
      const pr = clipEl.play(); if (pr && pr.catch) pr.catch(() => setTimeout(fin, est));
      setTimeout(fin, est * 3 + 4000); return true;
    } catch (e) { setTimeout(fin, est); return false; }
  }
  const pauseMain = () => { const mp = $('#player'); if (mp && mp.classList.contains('playing')) { const b = $('#pp'); if (b) b.click(); } };

  /* ===== nav ===== */
  const nav = $('.nav');
  if (nav && !$('a[href="#samples"]', nav)) {
    const a = document.createElement('a'); a.href = '#samples'; a.textContent = 'Samples';
    const p = $('a[href="#preview"]', nav); if (p) p.after(a); else nav.prepend(a);
  }

  /* ===== photo band ===== */
  const prev = $('#preview');
  if (prev && !$('.photo-band')) {
    prev.insertAdjacentHTML('beforebegin', `
<section class="photo-band" aria-label="A happy older couple sharing tea in a garden">
  <video class="pb-film" src="video/hero-film.mp4" poster="img/couple-garden.jpg" muted loop playsinline preload="metadata" aria-label="Short film: an older couple laughing over tea in a sunny garden, holding hands, her head on his shoulder"></video>
  <div class="pb-copy wrap">
    <p class="eyebrow">Fifty years from now</p>
    <p class="pb-line">Every couple has a story they love to tell. <em>We make sure it’s never lost.</em></p>
    <button type="button" class="pb-play" aria-pressed="false"><span class="pb-ico" aria-hidden="true">▶</span> <span class="pb-lbl">Watch with sound</span> <span class="pb-len">0:15</span></button>
  </div>
</section>`);
    const band = $('.photo-band'), film = $('.pb-film', band), btn = $('.pb-play', band);
    const lbl = $('.pb-lbl', btn), ico = $('.pb-ico', btn);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const setBtn = on => { btn.setAttribute('aria-pressed', on); $('.pb-len', btn).hidden = on; lbl.textContent = on ? 'Mute' : 'Watch with sound'; ico.textContent = on ? '❚❚' : '▶'; };
    if (!still) new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) film.play().catch(()=>{});
      else { film.pause(); if (!film.muted){ film.muted = true; film.loop = true; setBtn(false); } }
    }), { threshold: .35 }).observe(band);
    btn.addEventListener('click', () => {
      if (film.muted || film.paused) {
        if (typeof hush === 'function') hush();
        document.querySelectorAll('video').forEach(v => { if (v !== film) v.pause(); });
        film.muted = false; film.loop = false; film.currentTime = 0; film.play().catch(()=>{}); setBtn(true);
      } else { film.muted = true; film.loop = true; setBtn(false); if (still) film.pause(); }
    });
    film.addEventListener('ended', () => { film.muted = true; film.loop = true; setBtn(false); if (!still) film.play().catch(()=>{}); });
  }

  /* ===== scene art ===== */
  const bulbs = pts => pts.map((p, k) => `<circle class="bulb" style="--k:${k % 9}" cx="${p[0]}" cy="${p[1]}" r="${p[2] || 4}"/>`).join('');
  const CAFE = `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <clipPath id="cWin"><rect x="60" y="48" width="360" height="232" rx="4"/></clipPath>
      <radialGradient id="gStreet" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#F7E0A8" stop-opacity=".55"/><stop offset="1" stop-color="#F7E0A8" stop-opacity="0"/></radialGradient>
      <radialGradient id="gCafe" cx="72%" cy="30%" r="85%"><stop offset="0" stop-color="#6A3A3F"/><stop offset="1" stop-color="#22121B"/></radialGradient>
    </defs>
    <rect width="640" height="360" fill="url(#gCafe)"/>
    <g clip-path="url(#cWin)">
      <rect x="60" y="48" width="360" height="232" fill="#101B2C"/>
      <path d="M60 280V190h46v-52h38v70h44v-96h52v120h40v-60h56v86h44v-42h40v60z" fill="#1A2940"/>
      <g fill="#E2BE7A" opacity=".55"><rect x="160" y="140" width="8" height="10"/><rect x="176" y="140" width="8" height="10"/><rect x="246" y="134" width="8" height="10"/><rect x="262" y="160" width="8" height="10"/><rect x="246" y="186" width="8" height="10"/><rect x="340" y="206" width="8" height="10"/><rect x="118" y="160" width="8" height="10"/></g>
      <circle cx="214" cy="120" r="64" fill="url(#gStreet)"/><rect x="212" y="120" width="4" height="160" fill="#0B1220"/><circle cx="214" cy="118" r="6" fill="#F7E0A8"/>
      <ellipse cx="214" cy="276" rx="90" ry="6" fill="#F7E0A8" opacity=".14"/>
      <g class="rain"><path class="rainl" d="M80 -20l-3 16M130 10l-3 16M175 -40l-3 16M220 30l-3 16M262 -10l-3 16M310 20l-3 16M355 -30l-3 16M400 5l-3 16M95 70l-3 16M150 100l-3 16M200 60l-3 16M245 120l-3 16M290 80l-3 16M335 110l-3 16M385 70l-3 16M70 150l-3 16M120 190l-3 16M170 160l-3 16M230 200l-3 16M280 170l-3 16M325 220l-3 16M375 180l-3 16M410 240l-3 16M100 240l-3 16M190 250l-3 16M260 260l-3 16M350 270l-3 16M140 40l-3 16M300 -45l-3 16M60 100l-3 16"/></g>
    </g>
    <rect x="60" y="48" width="360" height="232" rx="4" fill="none" stroke="#5B2232" stroke-width="10"/>
    <path d="M240 48v232M60 164h360" stroke="#5B2232" stroke-width="5"/>
    <rect x="490" y="40" width="120" height="262" rx="4" fill="#0F1A2A" stroke="#6A4C24" stroke-width="9"/>
    <path d="M510 70l-3 16M560 110l-3 16M590 60l-3 16M530 170l-3 16M580 200l-3 16M520 240l-3 16" class="rainl"/>
    <rect x="500" y="160" width="6" height="34" rx="3" fill="#E2BE7A"/>
    <path d="M0 22 Q160 46 320 22 T640 22" fill="none" stroke="rgba(244,233,228,.35)" stroke-width="1.5"/>
    ${bulbs([[40,27],[100,35],[160,37],[220,33],[280,26],[340,24],[400,30],[460,35],[520,34],[580,27]])}
    <rect y="300" width="640" height="60" fill="#1A0D14"/>
    <rect x="440" y="262" width="34" height="40" rx="4" fill="#3A1F2C" stroke="#A57C3C" stroke-width="1.5"/>
    <path d="M457 196v70" stroke="#2A1620" stroke-width="3"/>
    <path d="M457 196q0-9-7-9q-6 0-6 6" fill="none" stroke="#E2BE7A" stroke-width="3" stroke-linecap="round"/>
    <path d="M450 214 Q457 204 464 214 L461 262 L453 262 Z" fill="#B8564F"/>
    <g fill="#EE9A90"><circle cx="404" cy="170" r="12"/><path d="M396 184h16l12 66h-40z"/></g>
    <path d="M410 197 L444 194" stroke="#EE9A90" stroke-width="5" stroke-linecap="round"/>
    <path d="M398 250v46M410 250v46" stroke="#EE9A90" stroke-width="5" stroke-linecap="round"/>
    <g fill="#E2BE7A"><circle cx="530" cy="160" r="13"/><rect x="518" y="175" width="24" height="76" rx="8"/></g>
    <path d="M520 192 L462 195" stroke="#E2BE7A" stroke-width="5.5" stroke-linecap="round"/>
    <path d="M524 250v46M536 250v46" stroke="#E2BE7A" stroke-width="5.5" stroke-linecap="round"/>
    <path class="glow-pulse" d="M455 176c-4-3-6-5-6-7a3 3 0 0 1 6-1 3 3 0 0 1 6 1c0 2-2 4-6 7z" fill="#F7E0A8"/>
    <rect x="0" y="312" width="300" height="48" fill="#3A1F2C"/><rect x="0" y="308" width="300" height="6" fill="#A57C3C"/>
    <path d="M90 286h34v18a8 8 0 0 1-8 8h-18a8 8 0 0 1-8-8z" fill="#F2E6DE"/><path d="M124 292h6a5 5 0 0 1 0 10h-6" fill="none" stroke="#F2E6DE" stroke-width="3"/>
    <path class="steam" d="M100 280c-4-8 4-12 0-20M112 280c-4-8 4-12 0-20"/>
  </svg>`;

  const PORCH = `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="gDuskSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A1530"/><stop offset=".55" stop-color="#8E3A4A"/><stop offset="1" stop-color="#E2A76A"/></linearGradient></defs>
    <rect width="640" height="360" fill="url(#gDuskSky)"/>
    <circle cx="104" cy="262" r="46" fill="#F7E0A8" opacity=".85"/>
    <path d="M40 330V200" stroke="#1A0D14" stroke-width="12"/>
    <circle cx="40" cy="170" r="52" fill="#1A0D14"/><circle cx="84" cy="204" r="40" fill="#1A0D14"/><circle cx="8" cy="212" r="36" fill="#1A0D14"/>
    <path d="M150 120 L360 40 L570 120 Z" fill="#261520"/>
    <rect x="170" y="118" width="380" height="182" fill="#3B2230"/>
    <rect x="200" y="140" width="46" height="56" rx="3" fill="#E2BE7A" opacity=".85"/><rect x="474" y="140" width="46" height="56" rx="3" fill="#E2BE7A" opacity=".85"/>
    <path d="M223 140v56M200 168h46M497 140v56M474 168h46" stroke="#3B2230" stroke-width="3"/>
    <rect x="338" y="150" width="44" height="118" rx="3" fill="#5B2232"/><circle cx="374" cy="214" r="3" fill="#E2BE7A"/>
    <rect x="150" y="204" width="420" height="12" fill="#261520"/>
    <path d="M160 216v84M260 216v84M460 216v84M560 216v84" stroke="#F2E6DE" stroke-width="6"/>
    <path d="M160 222 Q210 238 260 222 Q310 238 360 222 Q410 238 460 222 Q510 238 560 222" fill="none" stroke="rgba(244,233,228,.4)" stroke-width="1.2"/>
    ${bulbs([[185,229,3.5],[210,231,3.5],[235,229,3.5],[285,229,3.5],[310,231,3.5],[335,229,3.5],[385,229,3.5],[410,231,3.5],[435,229,3.5],[485,229,3.5],[510,231,3.5],[535,229,3.5]])}
    <path d="M160 268h100M460 268h100M175 268v28M190 268v28M205 268v28M220 268v28M235 268v28M250 268v28M475 268v28M490 268v28M505 268v28M520 268v28M535 268v28M550 268v28" stroke="#F2E6DE" stroke-width="3"/>
    <rect x="140" y="296" width="440" height="12" fill="#261520"/>
    <g class="rock">
      <path d="M286 296 q24 8 48 0" stroke="#6A4C24" stroke-width="4" fill="none"/>
      <rect x="290" y="232" width="8" height="62" fill="#6A4C24"/><rect x="290" y="268" width="40" height="6" fill="#6A4C24"/>
      <circle cx="314" cy="238" r="10" fill="#EE9A90"/><rect x="302" y="248" width="22" height="24" rx="8" fill="#EE9A90"/>
      <path d="M318 272 L330 292" stroke="#EE9A90" stroke-width="5" stroke-linecap="round"/>
    </g>
    <g class="rock r2">
      <path d="M386 296 q24 8 48 0" stroke="#6A4C24" stroke-width="4" fill="none"/>
      <rect x="422" y="232" width="8" height="62" fill="#6A4C24"/><rect x="390" y="268" width="40" height="6" fill="#6A4C24"/>
      <circle cx="406" cy="236" r="11" fill="#E2BE7A"/><rect x="396" y="247" width="22" height="26" rx="8" fill="#E2BE7A"/>
      <path d="M402 273 L390 292" stroke="#E2BE7A" stroke-width="5" stroke-linecap="round"/>
    </g>
    <path d="M322 258 L358 264" stroke="#EE9A90" stroke-width="4.5" stroke-linecap="round"/><path d="M398 258 L362 264" stroke="#E2BE7A" stroke-width="4.5" stroke-linecap="round"/>
    <path class="glow-pulse" d="M360 248c-4-3-6-5-6-7a3 3 0 0 1 6-1 3 3 0 0 1 6 1c0 2-2 4-6 7z" fill="#F7E0A8"/>
    <g class="balloon"><path d="M462 236 Q470 200 476 174" stroke="rgba(244,233,228,.6)" fill="none"/><ellipse cx="476" cy="160" rx="13" ry="16" fill="#EE9A90"/></g>
    <g class="balloon" style="animation-delay:-2s"><path d="M462 236 Q456 204 452 180" stroke="rgba(244,233,228,.6)" fill="none"/><ellipse cx="450" cy="166" rx="13" ry="16" fill="#E2BE7A"/></g>
    <rect y="306" width="640" height="54" fill="#1E0F18"/>
    <g>${[[70,300],[130,284],[210,322],[596,292],[612,252],[540,334],[120,336],[604,326],[250,292],[30,280]].map((p, k) => `<circle class="ffly" style="--k:${k}" cx="${p[0]}" cy="${p[1]}" r="2.4"/>`).join('')}</g>
  </svg>`;

  /* ===== sample films + stories ===== */
  const FILMS = {
    rink: { tpl: 'rink', slate: 'Scene 3 · The Roller Rink · 1966', shots: [
      { w: 'n', k: 'kb1', t: 'Summer, nineteen sixty-six. The Starlight Rink, on a Saturday night.' },
      { w: 'a', who: 'Ruth', k: 'kb2', t: 'He was wearing his cousin’s skates, a size too small. I noticed him before he noticed the floor.' },
      { w: 'b', who: 'Walter', k: 'kb3', t: 'I skated right up to her and asked. Smooth as anything.' },
      { w: 'a', who: 'Ruth', k: 'kb4', t: 'He fell. Twice. Then he asked me.' },
      { w: 'n', k: 'kb1', t: 'Sixty years later, they still argue about it. Lovingly.' }] },
    umbrella: { tpl: 'cafe', slate: 'Scene 1 · The Last Umbrella · 2014', shots: [
      { w: 'n', k: 'kb1', t: 'Autumn, twenty fourteen. A coffee shop, and rain that would not stop.' },
      { w: 'a', who: 'Elena', k: 'kb3', t: 'There was one umbrella left by the door. Mine. Black, with a broken spoke.' },
      { w: 'b', who: 'Marcus', k: 'kb2', t: 'We grabbed it at the same time. Neither of us let go.' },
      { w: 'a', who: 'Elena', k: 'kb4', t: 'So he walked me home. Four blocks out of his way. I pretended not to notice.' },
      { w: 'n', k: 'kb1', t: 'Five years later, he proposed under that same umbrella. She still says it was hers.' }] },
    linden: { tpl: 'porch', slate: 'Scene 7 · Linden Street · 1975', shots: [
      { w: 'n', k: 'kb1', t: 'Linden Street, spring of nineteen seventy-five. A borrowed truck, and a piano nobody could lift.' },
      { w: 'b', who: 'Earl', k: 'kb2', t: 'I told her I could lift it. I could not.' },
      { w: 'a', who: 'Dolores', k: 'kb3', t: 'So I played him a song to say thank you. He came back the next Saturday to hear another.' },
      { w: 'b', who: 'Earl', k: 'kb4', t: 'Fifty-one Saturdays. Then I asked her.' },
      { w: 'a', who: 'Dolores', k: 'kb2', t: 'Fifty-two. He missed one for the Super Bowl.' },
      { w: 'n', k: 'kb1', t: 'Fifty years later, they still sit on that porch most evenings.' }] }
  };
  const STORIES = {
    rink: { ed: 'Legacy Edition · sample', names: 'Ruth & Walter', meta: 'Met at the Starlight Rink · Married 1968 · A gift from their granddaughter', ch: 'Chapter Three · The Roller Rink',
      ex: 'Ruth noticed him before he noticed the floor. Walter had borrowed his cousin’s skates, a size too small, and was halfway through his second lap when he decided to ask the girl in the yellow cardigan for the couples’ skate.',
      more: ['He made it four feet. Then six. Then the floor came up to meet him, and the whole rink heard it.', '“He fell,” Ruth says, still laughing sixty years later. “Twice. Then he asked me.” Walter, beside her, shakes his head slowly. “I skated right up and asked her,” he says. “Smooth as anything. Ask anyone.”', 'Nobody who was there is around to settle it. The yellow cardigan is in a box in the hall closet. Ruth has kept it for sixty years.'],
      a: ['Ruth’s side', 'He fell. Twice. Then he asked me to skate, like nothing happened.'], b: ['Walter’s side', 'I skated right up to her and asked. Smooth as anything. That’s my story.'] },
    umbrella: { ed: 'The Feature · sample', names: 'Marcus & Elena', meta: 'Met in a coffee shop doorway · Engaged 2019 · Film premiered at their wedding', ch: 'Chapter One · The Last Umbrella',
      ex: 'It had been raining since noon, and by six the café had one umbrella left in the stand by the door. Marcus reached for it at the exact moment Elena did.',
      more: ['“It was mine,” Elena says. “Black, with a broken spoke. I’d know it anywhere.” Marcus disagrees. “It was the café’s. Lost and found. Fair game.”', 'They walked out under it together because neither would let go. He walked her four blocks out of his way. She let him think she didn’t notice.', 'Five years later he proposed under the same umbrella. She still says it was hers.'],
      a: ['Elena’s side', 'It was my umbrella. Black, with a broken spoke. He knew it, too.'], b: ['Marcus’s side', 'Lost and found is fair game. Best thing I ever found.'] },
    linden: { ed: 'Legacy Edition · sample', names: 'Earl & Dolores', meta: 'Neighbors on Linden Street · Married 1976 · Fifty years this June · A gift from their five grandkids', ch: 'Chapter Seven · The Piano',
      ex: 'Dolores moved onto Linden Street in the spring of 1975 with a borrowed truck and a piano nobody could lift. Earl, next door, said he could. He could not.',
      more: ['It took four neighbors, a door off its hinges, and most of a Saturday. When it was done, Dolores played him one song as a thank-you. He came back the next Saturday to hear another.', '“Fifty-one Saturdays,” Earl says. “Then I asked her.” Dolores corrects him without looking up: “Fifty-two. You missed one for the Super Bowl.”', 'They still sit on that porch most evenings. The piano is still in the front room. Nobody has tried to move it since.'],
      a: ['Dolores’s side', 'Fifty-two Saturdays. He missed one for the Super Bowl, and I never let him forget it.'], b: ['Earl’s side', 'I said I could lift that piano. I could not. Best mistake I ever made.'] }
  };

  const inside = $('#inside');
  if (inside && !$('#samples')) {
    inside.insertAdjacentHTML('beforebegin', `
<section class="section room" id="samples">
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow">The screening room</p>
      <h2>Three sample stories. <em>Press play.</em></h2>
      <p class="sec-lead">Each one is a short trailer cut from a sample interview, with the book page and both voices beside it. Pick a couple.</p>
    </div>
    <div class="reels" role="tablist" aria-label="Sample stories">
      <button class="reel" role="tab" type="button" data-film="rink" aria-selected="true">Ruth &amp; Walter<small>The Roller Rink · 1966</small></button>
      <button class="reel" role="tab" type="button" data-film="umbrella" aria-selected="false">Marcus &amp; Elena<small>The Last Umbrella · 2014</small></button>
      <button class="reel" role="tab" type="button" data-film="linden" aria-selected="false">Earl &amp; Dolores<small>Fifty Summers · 1976</small></button>
    </div>
    <div class="room-grid">
      <div class="tv">
        <div class="tv-scr" id="tvScr" role="region" aria-label="Sample film trailer">
          <div class="cam" id="tvCam"></div>
          <span class="tv-slate" id="tvSlate"></span>
          <p class="tv-cap" id="tvCap" aria-live="polite"></p>
          <button class="bigplay" id="tvBig" type="button"><span class="ic">${playIc}</span><span id="tvBigL">Play the trailer</span></button>
        </div>
        <div class="tv-bar"><div class="tv-dots" id="tvDots" aria-hidden="true"></div><button class="snd" id="tvSnd" type="button" aria-pressed="true"${HAS_AUDIO ? '' : ' hidden'}>Sound on</button></div>
      </div>
      <article class="story-card" id="storyCard"></article>
    </div>
    <p class="tv-note">These couples are samples we wrote to show the format. Narrated sample voices are being recorded now; a real edition uses your actual recorded voices, never a copy of them.</p>
  </div>
</section>`);
  }

  const tvCam = $('#tvCam'), tvCap = $('#tvCap'), tvDots = $('#tvDots'), tvBig = $('#tvBig'), tvBigL = $('#tvBigL'), tvSnd = $('#tvSnd'), tvSlate = $('#tvSlate'), card = $('#storyCard');
  let film = 'rink', shot = 0, tvOn = false, sound = true, tvTimer = 0, tvTok = 0;
  function tvStop(label) { tvOn = false; tvTok++; clearTimeout(tvTimer); hush(); tvBig.hidden = false; tvBigL.textContent = label || 'Resume'; }
  function capSet(s) {
    tvCap.textContent = '';
    if (s.who) { const b = document.createElement('b'); b.className = s.w; b.textContent = s.who + '’s side'; tvCap.appendChild(b); }
    tvCap.appendChild(document.createTextNode(s.who ? '“' + s.t + '”' : s.t));
  }
  function dotsSet() { $$('i', tvDots).forEach((d, k) => { d.className = k < shot ? 'done' : (k === shot ? 'cur' : ''); }); }
  function playShot(i) {
    const f = FILMS[film];
    if (i >= f.shots.length) {
      tvStop('Watch again'); shot = 0;
      $$('i', tvDots).forEach(d => { d.className = 'done'; });
      tvCap.textContent = 'The end · a sample film by Condé Boys';
      return;
    }
    shot = i;
    const s = f.shots[i], my = ++tvTok;
    tvCam.className = 'cam'; void tvCam.offsetWidth; tvCam.className = 'cam ' + s.k;
    capSet(s); dotsSet();
    const next = () => { if (my === tvTok && tvOn) tvTimer = setTimeout(() => playShot(i + 1), 650); };
    if (sound && AUDIO[s.t]) say(s.t, s.w, next); else tvTimer = setTimeout(next, 2200 + s.t.length * 55);
  }
  function tvPlay() { pauseMain(); tvOn = true; tvBig.hidden = true; playShot(shot); }
  function renderCard(id) {
    const s = STORIES[id];
    card.innerHTML = `<p class="sc-k">${s.ed}</p><h3 class="sc-t">${s.names}</h3><p class="sc-meta">${s.meta}</p>
      <div class="sc-page"><p class="sc-ch">${s.ch}</p><p class="sc-ex">${s.ex}</p></div>
      <div class="hear"><button type="button" class="hear-btn a" data-r="a"><i>${playIc}</i>${HAS_AUDIO ? 'Hear ' : ''}${s.a[0]}</button><button type="button" class="hear-btn b" data-r="b"><i>${playIc}</i>${HAS_AUDIO ? 'Hear ' : ''}${s.b[0]}</button></div>
      <p class="hear-q" aria-live="polite"></p>
      <details class="sc-more"><summary>Read the rest of the chapter</summary>${s.more.map(p => `<p>${p}</p>`).join('')}</details>
      <a class="btn btn-foil btn-sm" href="#editions">Make one like this</a>`;
    const hq = $('.hear-q', card);
    $$('.hear-btn', card).forEach(b => b.addEventListener('click', () => {
      if (tvOn) tvStop('Resume');
      const r = b.dataset.r, q = s[r][1];
      $$('.hear-btn', card).forEach(x => x.classList.remove('talking'));
      b.classList.add('talking'); hq.className = 'hear-q ' + r; hq.textContent = '“' + q + '”';
      say(q, r, () => b.classList.remove('talking'));
    }));
  }
  function loadFilm(id) {
    tvStop('Play the trailer'); film = id; shot = 0;
    const f = FILMS[id];
    tvCam.className = 'cam'; tvCam.textContent = '';
    if (f.tpl === 'rink') { const t = $('#tpl-rink'); if (t) tvCam.appendChild(t.content.cloneNode(true)); }
    else tvCam.innerHTML = f.tpl === 'cafe' ? CAFE : PORCH;
    tvSlate.textContent = f.slate;
    tvDots.innerHTML = f.shots.map(() => '<i></i>').join('');
    tvCap.textContent = '';
    $$('.reel').forEach(r => r.setAttribute('aria-selected', String(r.dataset.film === id)));
    renderCard(id);
  }
  if (tvCam) {
    $('#tvScr').addEventListener('click', () => (tvOn ? tvStop('Resume') : tvPlay()));
    tvBig.addEventListener('click', e => { e.stopPropagation(); tvPlay(); });
    tvSnd.addEventListener('click', () => {
      sound = !sound; tvSnd.setAttribute('aria-pressed', String(sound)); tvSnd.textContent = sound ? 'Sound on' : 'Sound off';
      if (!sound) hush();
      if (tvOn) { clearTimeout(tvTimer); playShot(shot); }
    });
    const reels = $$('.reel');
    reels.forEach((r, k) => {
      r.addEventListener('click', () => loadFilm(r.dataset.film));
      r.addEventListener('keydown', e => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        const n = reels[(k + (e.key === 'ArrowRight' ? 1 : reels.length - 1)) % reels.length];
        n.focus(); loadFilm(n.dataset.film);
      });
    });
    loadFilm('rink');
  }

  /* ===== voice phone: hear it out loud ===== */
  const vp = $('#voicePhone'), sides = vp && $('.sides', vp);
  if (HAS_AUDIO && sides && !$('#vpSay')) {
    sides.insertAdjacentHTML('afterend', `<button type="button" class="hear-out" id="vpSay">${playIc}Hear it out loud</button>`);
    const vpSay = $('#vpSay');
    vpSay.addEventListener('click', () => {
      const on = $('.side-btn.on', vp); if (on) on.click();
      const side = vp.dataset.side === 'b' ? 'b' : 'a';
      const txt = ($('#karaoke') || {}).textContent || '';
      vpSay.classList.add('talking');
      say(txt.replace(/[“”]/g, ''), side, () => vpSay.classList.remove('talking'));
    });
  }

  /* ===== edition finder ===== */
  const tickets = $('.tickets');
  if (tickets && !$('#finder')) {
    const chip = (q, v, t) => `<button class="chip" type="button" data-q="${q}" data-v="${v}" aria-pressed="false">${t}</button>`;
    tickets.insertAdjacentHTML('beforebegin', `
<div class="finder" id="finder">
  <p class="finder-h">Not sure which one? <em>Answer two quick questions.</em></p>
  <div class="fq"><p>Who is the story for?</p><div class="chips">${chip('who','us','The two of us')}${chip('who','parents','My parents')}${chip('who','grand','My grandparents')}${chip('who','memory','Someone we’ve lost')}</div></div>
  <div class="fq"><p>What would they love most?</p><div class="chips">${chip('want','book','A beautiful book')}${chip('want','voices','Hearing their voices')}${chip('want','film','Seeing it on film')}${chip('want','family','All of it, for the whole family')}</div></div>
  <div class="fq"><p>When do you need it? <span class="opt">Optional</span></p><div class="chips">${chip('when','soon','Within 6 weeks')}${chip('when','later','No rush')}</div></div>
  <div class="f-result" id="fResult" hidden><p id="fText"></p><button class="btn btn-foil btn-sm" id="fPick" type="button">Choose this edition</button></div>
</div>`);
    const PKN = { first: ['First Chapter', 395], story: ['Our Story', 895], feature: ['The Feature', 1995], legacy: ['Legacy Edition', 3495] };
    const WHY = { first: 'A linen hardcover in their own words, with voice codes in every chapter.', story: 'The book plus a full audiobook in their own voices.', feature: 'The book, the voices, and a short film of how they met.', legacy: 'Everything, plus the whole family’s memories and copies for everyone.' };
    const MAP = { book: 'first', voices: 'story', film: 'feature', family: 'legacy' };
    const ans = {}; let rec = null;
    function recommend() {
      const res = $('#fResult');
      if (!ans.who || !ans.want) { res.hidden = true; rec = null; return; }
      rec = MAP[ans.want];
      const tips = [];
      if ((ans.who === 'parents' || ans.who === 'grand') && rec !== 'legacy') tips.push('add extra hardcover copies so every sibling gets one');
      if (ans.who === 'grand' && rec === 'first') tips.push('many families step up to Our Story so the grandkids can hear their voices');
      if (ans.who === 'memory') tips.push('we interview family and friends and work from letters, photos, and old recordings');
      if (ans.who === 'us' && (rec === 'feature' || rec === 'legacy')) tips.push('add Premiere night to screen your film at the party');
      if (ans.when === 'soon') tips.push('we’ll add Rush delivery');
      const t = $('#fText'); t.textContent = '';
      const b = document.createElement('b'); b.textContent = `${PKN[rec][0]} · from $${PKN[rec][1].toLocaleString('en-US')}`;
      t.append(b, document.createElement('br'), WHY[rec] + (tips.length ? ' Tip: ' + tips.join('; ') + '.' : ''));
      $('#fPick').textContent = 'Choose ' + PKN[rec][0];
      res.hidden = false;
    }
    $$('#finder .chip').forEach(c => c.addEventListener('click', () => {
      const q = c.dataset.q;
      $$(`#finder .chip[data-q="${q}"]`).forEach(x => x.setAttribute('aria-pressed', String(x === c)));
      ans[q] = c.dataset.v; recommend();
    }));
    $('#fPick').addEventListener('click', () => {
      if (!rec) return;
      const r = $('#pkg-' + rec); if (r) { r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); }
      const rush = $('#ad-rush');
      if (rush && ans.when === 'soon' && !rush.checked) { rush.checked = true; rush.dispatchEvent(new Event('change', { bubbles: true })); }
      const tk = $(`.ticket[data-pkg="${rec}"]`);
      if (tk) tk.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  /* ===== interview question deck ===== */
  const ways = $('.ways');
  if (ways && !$('.deck')) {
    ways.insertAdjacentHTML('afterend', `
<div class="deck">
  <div><p class="dk-k" id="dkK"></p><p class="dk-q" id="dkQ" aria-live="polite"></p></div>
  <div class="cta-row"><button class="btn btn-ink" id="dkNext" type="button">Draw another question</button>${HAS_AUDIO ? `<button class="btn btn-line" id="dkSay" type="button">${playIc}Hear it</button>` : ''}</div>
</div>`);
    const QS = [
      ['How it started', 'What was the very first thing you noticed about each other?'],
      ['How it started', 'Where were you both living back then, and what were you doing with your life?'],
      ['The first date', 'Who asked whom, and how nervous were you?'],
      ['The first date', 'What did you wear, and do you still remember what you ate?'],
      ['Falling', 'When did you know this was more than a crush?'],
      ['Falling', 'Who said “I love you” first, and how did the other one answer?'],
      ['Family', 'What did your parents really think of each other’s sweetheart?'],
      ['The question', 'Tell us about the proposal. Leave nothing out.'],
      ['The wedding', 'What went wrong on the wedding day that you laugh about now?'],
      ['Home', 'Describe your first home together, down to the furniture.'],
      ['Hard times', 'What was the hardest season you got through together?'],
      ['Hard times', 'How did you make up after your biggest fight?'],
      ['Everyday', 'What’s a small habit of theirs you secretly love?'],
      ['Everyday', 'What song still makes you think of each other?'],
      ['Two sides', 'What’s a story you two still tell differently?'],
      ['Legacy', 'What do you hope your grandchildren learn from your story?'],
      ['Looking back', 'If you could relive one ordinary day together, which would it be?'],
      ['Looking back', 'What would you tell yourselves on that very first day?']
    ];
    let qi = 0;
    const show = () => { $('#dkK').textContent = `A taste of the interview · ${QS[qi][0]} · ${qi + 1} of ${QS.length}`; $('#dkQ').textContent = QS[qi][1]; };
    $('#dkNext').addEventListener('click', () => { hush(); qi = (qi + 1) % QS.length; show(); });
    const dks = $('#dkSay'); if (dks) dks.addEventListener('click', () => say(QS[qi][1], 'n'));
    show();
  }

  /* ===== story booth ===== */
  const bc = $('.booth-copy');
  if (bc) {
    const link = BOOTH_URL
      ? `<div class="cta-row"><a class="btn btn-foil" href="${BOOTH_URL}" target="_blank" rel="noopener">Step inside the prototype</a></div>`
      : '';
    bc.innerHTML = `
      <span class="soon"><i></i>Coming soon</span>
      <h2>The Story Booth</h2>
      <p class="sub">A friendly host, a comfortable chair, and all the time in the world.</p>
      <p class="sec-lead">A cozy booth in the common room. Step in, sit down, and a warm on-screen host greets you by name, asks today’s question, listens, and asks the next good one. Over weeks and months a whole life story fills in, and families hear each new chapter as it’s told.</p>
      <div class="bfeats">
        <div><h4>A host who feels like a person</h4><p>She greets you by name, talks out loud, remembers where you left off, and never rushes you.</p></div>
        <div><h4>A new question every day</h4><p>Where did you live first? What did you wear on your wedding day? One question, one big button.</p></div>
        <div><h4>A private diary</h4><p>Some days you just want to talk about your day. Diary entries lock with your own PIN, and nobody else can open them.</p></div>
        <div><h4>Messages for family</h4><p>Record a hello for a grandchild. It lands on the family’s private page.</p></div>
        <div><h4>The story keeps growing</h4><p>Every visit adds detail. The more you share, the richer the book, and it can be printed anytime.</p></div>
        <div><h4>Or a real person</h4><p>Families can book an in-person interviewer whenever they like.</p></div>
        <div><h4>Built for older hands</h4><p>Large type, big buttons, room for a wheelchair, and sound that works with hearing aids.</p></div>
        <div><h4>Private by design</h4><p>Nothing is shared unless the storyteller chooses to share it.</p></div>
      </div>
      <p class="booth-note"><b>Made for</b></p>
      <div class="venues"><span>Senior living communities</span><span>Workplace wellbeing rooms</span><span>Libraries and museums</span><span>Weddings and reunions</span></div>
      ${link}
      <p class="booth-note"><b>Run a community or a workplace?</b> Pilot sign-ups open soon.</p>`;
  }

  /* ===== extra FAQ ===== */
  const faq = $('.faq');
  if (faq && !$('#faqSamples')) {
    faq.insertAdjacentHTML('beforeend', `
      <details id="faqSamples"><summary>Can I hear what it sounds like before I book?</summary><p>Yes. Play the sample films in the screening room above. In your own edition, every voice is your real recorded voice.</p></details>
      <details><summary>Who can see what’s said in the Story Booth?</summary><p>Story chapters go only to the family members the storyteller picks. Diary entries are locked to the storyteller’s own PIN: not staff, not family, not us.</p></details>`);
  }
}
