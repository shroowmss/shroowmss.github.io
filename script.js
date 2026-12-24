// hi — animations & stuff
(function () {
  'use strict';

  // ---- content: add new animations and songs here ----
  var ANIMS = {
    rev: {
      n: '01', title: 'REVENGE', artist: 'jmoe — revenge', meta: 'Crack visual · 2026 · 1:34',
      src: 'assets/revenge.mp4', poster: 'assets/revenge-poster.jpg', thumb: 'assets/revenge-poster.jpg',
      dl: 'REVENGE - jmoe crack visual.mp4', foot: 'jmoe · crack visual'
    },
    rain: {
      n: '02', title: 'no more rainy days', artist: 'jmoe ft. lifa — no more rainy days', meta: 'Emoticon animation · 2026 · 1:18',
      src: 'assets/no-more-rainy-days.mp4', poster: 'assets/no-more-rainy-days-cover.png', thumb: 'assets/no-more-rainy-days-cover.gif',
      dl: 'no more rainy days - jmoe ft lifa.mp4', foot: 'jmoe ft. lifa · emoticons'
    },
    wii: {
      n: '03', title: 'Wii sports', artist: 'rkky — Wii sports', meta: '3D bowling + disco animation · 2026 · 1:18',
      src: 'assets/wii-sports-rkky.mp4', poster: 'assets/wii-sports-rkky-poster.jpg', thumb: 'assets/wii-sports-rkky-cover.jpg',
      dl: 'Wii sports - rkky.mp4', foot: 'rkky · bowling night'
    },
    aimh: {
      n: '04', title: 'All In My Hands', artist: 'idkcap — All In My Hands', meta: 'Animated album cover flythrough · set to DC4L [500xoe] · 2026 · 2:02',
      src: 'assets/all-in-my-hands-idkcap.mp4', poster: 'assets/all-in-my-hands-idkcap-poster.jpg', thumb: 'assets/all-in-my-hands-idkcap-cover.jpg',
      dl: 'All In My Hands - idkcap.mp4', foot: 'idkcap · all in my hands'
    }
  };
  var SONGS = {
    rev: { n: '01', title: 'revenge', artist: 'jmoe', meta: 'Song · 1:30 · animated as REVENGE', cover: 'assets/revenge-poster.jpg', anim: 'rev' },
    rain: { n: '02', title: 'no more rainy days', artist: 'jmoe ft. lifa', meta: 'Song · 1:18 · animated with emoticons', cover: 'assets/no-more-rainy-days-cover.gif', anim: 'rain' },
    wii: { n: '03', title: 'Wii sports', artist: 'rkky', meta: 'Song · 1:20 · animated as a bowling night', cover: 'assets/wii-sports-rkky-cover.jpg', anim: 'wii' },
    aimh: { n: '04', type: 'album', title: 'All In My Hands', artist: 'idkcap', meta: 'Album · 22:35 · animated as a city in his hands', cover: 'assets/all-in-my-hands-idkcap-cover.jpg', anim: 'aimh' }
  };
  var ITEMS = [
    { id: 'rev', title: 'REVENGE', sub: 'crack visual · jmoe', tag: 'Animation', len: '1:34', kind: 'anim' },
    { id: 'rain', title: 'no more rainy days', sub: 'emoticons · jmoe ft. lifa', tag: 'Animation', len: '1:18', kind: 'anim' },
    { id: 'wii', title: 'Wii sports', sub: '3D bowling + disco · rkky', tag: 'Animation', len: '1:18', kind: 'anim' },
    { id: 'aimh', title: 'All In My Hands', sub: 'album cover flythrough · idkcap · DC4L', tag: 'Animation', len: '2:02', kind: 'anim' },
    { id: 'rev', title: 'revenge', sub: 'jmoe', tag: 'Song', len: '1:30', kind: 'song' },
    { id: 'rain', title: 'no more rainy days', sub: 'jmoe ft. lifa', tag: 'Song', len: '1:18', kind: 'song' },
    { id: 'wii', title: 'Wii sports', sub: 'rkky', tag: 'Song', len: '1:20', kind: 'song' },
    { id: 'aimh', title: 'All In My Hands', sub: 'idkcap', tag: 'Album', len: '22:35', kind: 'song' }
  ];

  var ICON_PLAY = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5l13 7.5-13 7.5z"/></svg>';
  var ICON_PAUSE = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
  var ICON_VOL = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 010 6"/><path d="M18.5 6.5a8 8 0 010 11"/></svg>';
  var ICON_MUTED = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9l5 6M21 9l-5 6"/></svg>';

  var $ = function (id) { return document.getElementById(id); };
  var vid = $('vid');
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  var st = { view: 'stuff', cur: 'aimh', song: 'aimh', q: '', vol: 0.8, muted: false };

  try {
    var saved = JSON.parse(localStorage.getItem('hi-vol') || 'null');
    if (saved) { st.vol = saved.vol; st.muted = saved.muted; }
  } catch (e) {}

  function fmt(x) { x = Math.max(0, x || 0); return Math.floor(x / 60) + ':' + String(Math.floor(x % 60)).padStart(2, '0'); }
  function esc(s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML; }

  // ---- title screen ----
  function enterSite(instant) {
    var t = $('title');
    var show = function () { t.hidden = true; $('site').hidden = false; };
    if (instant || (reduced && reduced.matches)) return show();
    t.classList.add('leaving');
    setTimeout(show, 620);
  }
  $('enter').addEventListener('click', function () { enterSite(false); });

  // ---- views (with #hash so links and back/forward work) ----
  function setView(v) {
    st.view = v;
    ['stuff', 'library', 'search'].forEach(function (k) { $('v-' + k).hidden = k !== v; });
    document.querySelectorAll('.nav').forEach(function (a) {
      if (a.dataset.view === v) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    renderLists();
  }
  function fromHash() {
    var h = location.hash.replace('#', '');
    var parts = h.split('/');
    var v = parts[0];
    if (v === 'stuff' || v === 'library' || v === 'search') {
      if (parts[1] && v === 'stuff' && ANIMS[parts[1]] && parts[1] !== st.cur) loadAnim(parts[1]);
      if (parts[1] && v === 'library' && SONGS[parts[1]]) st.song = parts[1];
      renderSong();
      setView(v);
      if (!$('title').hidden) enterSite(true);
    }
  }
  window.addEventListener('hashchange', fromHash);
  $('back').addEventListener('click', function () { history.back(); });
  $('fwd').addEventListener('click', function () { history.forward(); });

  // ---- the player ----
  function loadAnim(id) {
    st.cur = id;
    var a = ANIMS[id];
    vid.pause();
    vid.src = a.src; vid.poster = a.poster;
    vid.volume = st.vol; vid.muted = st.muted;
    $('aKicker').textContent = 'stuff · animation ' + a.n;
    $('aTitle').textContent = a.title;
    $('aArtist').textContent = a.artist;
    $('aMeta').textContent = a.meta;
    $('dl').href = a.src; $('dl').setAttribute('download', a.dl); $('dl').setAttribute('aria-label', 'Download ' + a.title);
    $('fThumb').src = a.thumb; $('fTitle').textContent = a.title; $('fSub').textContent = a.foot;
    document.title = a.title + ' — hi';
    syncTime(); renderLists();
  }
  function playAnim(id) {
    if (id !== st.cur) loadAnim(id);
    if (location.hash !== '#stuff/' + id) history.pushState(null, '', '#stuff/' + id);
    setView('stuff');
    var p = vid.play(); if (p && p.catch) p.catch(function () {});
  }
  function togglePlay() {
    if (st.view !== 'stuff') setView('stuff');
    if (vid.paused) { var p = vid.play(); if (p && p.catch) p.catch(function () {}); } else vid.pause();
  }
  function syncPlay() {
    var playing = !vid.paused;
    document.querySelectorAll('.playbtn').forEach(function (b) {
      b.querySelector('.pi').innerHTML = playing ? ICON_PAUSE : ICON_PLAY;
      var l = b.querySelector('.pl'); if (l) l.textContent = playing ? 'Pause' : 'Play'; else b.setAttribute('aria-label', playing ? 'Pause' : 'Play');
    });
    renderLists();
  }
  function syncTime() {
    var d = vid.duration || 0, t = vid.currentTime || 0;
    var s = $('seek');
    s.max = d ? d.toFixed(1) : 100;
    if (!s.matches(':active')) s.value = t.toFixed(1);
    s.style.setProperty('--p', (d ? Math.min(100, t / d * 100) : 0).toFixed(2) + '%');
    s.setAttribute('aria-valuetext', fmt(t) + ' of ' + fmt(d));
    $('cur').textContent = fmt(t);
    $('dur').textContent = fmt(Math.round(d));
  }
  function syncVol() {
    var v = st.muted ? 0 : st.vol, off = st.muted || st.vol === 0;
    $('volume').value = v; $('volume').style.setProperty('--p', Math.round(v * 100) + '%');
    $('mute').innerHTML = off ? ICON_MUTED : ICON_VOL;
    $('mute').setAttribute('aria-label', off ? 'Unmute' : 'Mute');
    try { localStorage.setItem('hi-vol', JSON.stringify({ vol: st.vol, muted: st.muted })); } catch (e) {}
  }
  function goFull() {
    if (st.view !== 'stuff') setView('stuff');
    if (vid.requestFullscreen) vid.requestFullscreen().catch(function () {});
    else if (vid.webkitRequestFullscreen) vid.webkitRequestFullscreen();
    else if (vid.webkitEnterFullscreen) vid.webkitEnterFullscreen();
  }

  vid.addEventListener('play', syncPlay);
  vid.addEventListener('pause', syncPlay);
  vid.addEventListener('timeupdate', syncTime);
  vid.addEventListener('loadedmetadata', syncTime);
  vid.addEventListener('dblclick', goFull);
  vid.addEventListener('volumechange', function () {
    if (Math.abs(vid.volume - st.vol) > 0.005 || vid.muted !== st.muted) { st.vol = vid.volume; st.muted = vid.muted; syncVol(); }
  });
  document.querySelectorAll('.playbtn').forEach(function (b) { b.addEventListener('click', togglePlay); });
  document.querySelectorAll('.fullbtn').forEach(function (b) { b.addEventListener('click', goFull); });
  $('b10').addEventListener('click', function () { vid.currentTime = Math.max(0, vid.currentTime - 10); });
  $('f10').addEventListener('click', function () { vid.currentTime = Math.min(vid.duration || 0, vid.currentTime + 10); });
  $('seek').addEventListener('input', function (e) { vid.currentTime = parseFloat(e.target.value); syncTime(); });
  $('volume').addEventListener('input', function (e) {
    st.vol = parseFloat(e.target.value); st.muted = st.vol === 0;
    vid.volume = st.vol; vid.muted = st.muted; syncVol();
  });
  $('mute').addEventListener('click', function () {
    var unmute = st.muted || st.vol === 0;
    st.muted = !unmute; if (unmute && st.vol === 0) st.vol = 0.6;
    vid.volume = st.vol; vid.muted = st.muted; syncVol();
  });

  // ---- library ----
  function renderSong() {
    var s = SONGS[st.song];
    $('sKicker').textContent = 'Library · ' + (s.type || 'song') + ' ' + s.n;
    $('sTitle').textContent = s.title;
    $('sArtist').textContent = s.artist;
    $('sMeta').textContent = s.meta;
    $('sCover').src = s.cover; $('sCover').alt = 'Cover art for ' + s.title;
  }
  $('watch').addEventListener('click', function () { playAnim(SONGS[st.song].anim); });

  // ---- lists ----
  function rowHTML(e, i) {
    var live = e.kind === 'anim' && e.id === st.cur && !vid.paused;
    var on = (e.kind === 'anim' && st.view === 'stuff' && e.id === st.cur) || (e.kind === 'song' && st.view === 'library' && e.id === st.song);
    var num = live
      ? '<span class="eq"><span class="bar" style="height:14px"></span><span class="bar" style="height:10px;animation-delay:.3s"></span><span class="bar" style="height:12px;animation-delay:.6s"></span></span>'
      : String(i + 1);
    return '<button class="row ease' + (on ? ' on' : '') + (live ? ' live' : '') + '" data-kind="' + e.kind + '" data-id="' + e.id + '" aria-label="Open ' + esc(e.title) + '">' +
      '<span class="num">' + num + '</span>' +
      '<span class="rt"><b>' + esc(e.title) + '</b><span>' + esc(e.sub) + '</span></span>' +
      '<span><span class="chip">' + esc(e.tag) + '</span></span>' +
      '<span class="len">' + e.len + '</span></button>';
  }
  function fill(el, list) { el.innerHTML = list.map(rowHTML).join(''); }
  function renderLists() {
    fill($('stuffRows'), ITEMS.filter(function (e) { return e.kind === 'anim'; }));
    fill($('libRows'), ITEMS.filter(function (e) { return e.kind === 'song'; }));
    var q = st.q.trim().toLowerCase();
    var found = ITEMS.filter(function (e) { return !q || (e.title + ' ' + e.sub + ' ' + e.tag).toLowerCase().indexOf(q) >= 0; });
    fill($('searchRows'), found);
    $('searchTitle').textContent = q ? 'Results for “' + st.q.trim() + '”' : 'Everything';
    $('searchNote').textContent = q ? found.length + (found.length === 1 ? ' match' : ' matches') + ' in stuff and Library' : 'Type above to search stuff and Library';
  }
  document.querySelector('main').addEventListener('click', function (ev) {
    var r = ev.target.closest('.row'); if (!r) return;
    if (r.dataset.kind === 'anim') playAnim(r.dataset.id);
    else { st.song = r.dataset.id; renderSong(); history.pushState(null, '', '#library/' + st.song); setView('library'); }
  });
  $('q').addEventListener('input', function (e) {
    st.q = e.target.value;
    if (st.view !== 'search') { history.replaceState(null, '', '#search'); setView('search'); } else renderLists();
  });

  // ---- tap ripples + bubbles ----
  var seq = 0;
  $('scene').addEventListener('pointerdown', function (e) {
    if (reduced && reduced.matches) return;
    var box = $('scene').getBoundingClientRect();
    var s = document.createElement('span');
    s.style.left = (e.clientX - box.left) + 'px'; s.style.top = (e.clientY - box.top) + 'px';
    s.innerHTML = '<span class="ring"></span><span class="bub" style="--dx:-16px;left:-5px;top:-5px;width:10px;height:10px"></span><span class="bub" style="--dx:14px;left:-7px;top:-7px;width:14px;height:14px;animation-delay:.07s"></span>';
    var fx = $('fx'); fx.appendChild(s);
    if (fx.children.length > 5) fx.removeChild(fx.firstChild);
    setTimeout(function () { if (s.parentNode) s.parentNode.removeChild(s); }, 1200);
    seq++;
  });

  // ---- start ----
  loadAnim(st.cur);
  renderSong();
  syncVol(); syncPlay();
  if (location.hash) fromHash(); else setView('stuff');
})();
