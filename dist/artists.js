/*
  ANHAD ARTISTS — ek hi jagah har artist ka portfolio.

  Naya artist jodna (Events page par card aur uska portfolio page apne aap ban jayega):
    1. Photos ko dist/artists/<id>/ folder mein rakho (webp ya jpg).
       Agar video file hai (mp4) toh woh bhi wahi rakho, saath mein ek poster photo.
    2. Neeche ANHAD_ARTISTS list mein ek naya { ... } block jodo, Kamal wale block jaisa.
       - id: chhota naam, sirf a-z, 0-9 aur "-"  (jaise "pratik-sati")
       - videos: Instagram reel ka code (instagram.com/reel/<YAHI_CODE>/),
                 YouTube video ka code (youtube.com/watch?v=<YAHI_CODE>),
                 ya apni mp4 file.
       - photos: photo ka raasta (src) aur ek line ka description (alt).
    3. Portfolio link apne aap artist.html?id=<id> banta hai.
       (Kamal ka purana page artist-kamal-negi.html bhi isi list se photos aur videos leta hai.)
*/
window.ANHAD_ARTISTS = [
  {
    id: 'kamal-negi',
    name: 'Kamal Negi',
    role: 'Bansuri · teacher & live performer',
    page: 'artist-kamal-negi.html',
    intro: [
      'Kamal Negi is the founder of Anhad Flute, a bansuri teacher and live performer based in Rishikesh.',
      'He plays live bansuri shows — solo sets, sound healing evenings, and music with singers — for cafés, retreats, yoga shalas and private events, and teaches at Artshala, Rishikesh Pottery Studio, near Tapovan and Laxman Jhula.'
    ],
    whatsapp: '919711964456',
    videos: [
      { type: 'instagram', id: 'DdOIbFYxwbV', title: 'Solo bansuri — Kamal Negi' },
      { type: 'instagram', id: 'DcI8OvzzRdK', title: 'Live bansuri with a singer at Rumi Café, Rishikesh' }
    ],
    photos: [
      { src: 'dist/gallery/thumb/gallery-25.webp?v=2', full: 'dist/gallery/full/gallery-25.webp?v=2', alt: 'Kamal Negi guiding a student on bansuri embouchure on the Artshala balcony, Rishikesh hills behind' },
      { src: 'dist/gallery/thumb/gallery-32.webp?v=2', full: 'dist/gallery/full/gallery-32.webp?v=2', alt: 'Kamal Negi playing bansuri at Artshala, Rishikesh Pottery Studio' }
    ]
  }
];

(function () {
  'use strict';

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'text') node.textContent = attrs[k];
      else node.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }

  function portfolioUrl(a) { return a.page || ('artist.html?id=' + encodeURIComponent(a.id)); }

  function bookUrl(a) {
    var msg = 'Hi, I would like to book ' + a.name + ' for an event.';
    return 'https://wa.me/' + a.whatsapp + '?text=' + encodeURIComponent(msg);
  }

  function video(v) {
    var fig = el('figure', { 'class': 'artist-video' });
    if (v.type === 'instagram') {
      fig.appendChild(el('iframe', {
        src: 'https://www.instagram.com/reel/' + v.id + '/embed', title: v.title || 'Performance video',
        loading: 'lazy', allowfullscreen: '', scrolling: 'no', frameborder: '0', 'class': 'is-instagram'
      }));
      fig.appendChild(el('figcaption', {}, [
        el('span', { text: v.title || '' }),
        el('a', { href: 'https://www.instagram.com/reel/' + v.id + '/', target: '_blank', rel: 'noopener', text: 'Open on Instagram' })
      ]));
    } else if (v.type === 'youtube') {
      fig.appendChild(el('iframe', {
        src: 'https://www.youtube-nocookie.com/embed/' + v.id, title: v.title || 'Performance video',
        loading: 'lazy', allowfullscreen: '', frameborder: '0', 'class': 'is-youtube',
        allow: 'accelerometer; encrypted-media; gyroscope; picture-in-picture'
      }));
      if (v.title) fig.appendChild(el('figcaption', {}, [el('span', { text: v.title })]));
    } else {
      fig.appendChild(el('video', {
        src: v.src, poster: v.poster || '', controls: '', playsinline: '', preload: 'metadata', 'class': 'is-file'
      }));
      if (v.title) fig.appendChild(el('figcaption', {}, [el('span', { text: v.title })]));
    }
    return fig;
  }

  function photoGrid(a, limit) {
    var list = limit ? a.photos.slice(0, limit) : a.photos;
    return el('div', { 'class': 'artist-photo-grid' }, list.map(function (p) {
      return el('a', { href: p.full || p.src, target: '_blank', rel: 'noopener' }, [
        el('img', { src: p.src, alt: p.alt || a.name, loading: 'lazy', decoding: 'async' })
      ]);
    }));
  }

  function actions(a, withPortfolio) {
    return el('div', { 'class': 'artist-actions' }, [
      el('a', { href: bookUrl(a), target: '_blank', rel: 'noopener', 'class': 'book-btn book-btn-warm', text: 'Book ' + a.name.split(' ')[0] + ' for your event' }),
      withPortfolio ? el('a', { href: portfolioUrl(a), 'class': 'book-link', text: 'View full portfolio' }) : null
    ]);
  }

  // Events page: one card per artist — first video, photos, intro, booking.
  function renderEventsList(root) {
    window.ANHAD_ARTISTS.forEach(function (a) {
      var media = el('div', { 'class': 'artist-card-media' }, a.videos.length ? [video(a.videos[0])] : []);
      var body = el('div', { 'class': 'artist-card-body' }, [
        el('p', { 'class': 'kicker mb-1', text: a.role }),
        el('h3', {}, [el('a', { href: portfolioUrl(a), text: a.name })])
      ].concat(a.intro.map(function (t) { return el('p', { text: t }); }))
        .concat([a.photos.length ? photoGrid(a, 2) : null, actions(a, true)]));
      root.appendChild(el('article', { 'class': 'artist-card' + (a.videos.length ? '' : ' no-video') }, [media, body]));
    });
  }

  // Portfolio page: all videos and photos (and, on artist.html, the header too).
  function renderPortfolio(root, a, full) {
    if (full) {
      document.title = a.name + ' — Book for Events | Anhad Flute';
      var crumb = document.getElementById('artist-crumb');
      if (crumb) crumb.textContent = a.name;
      root.appendChild(el('div', { 'class': 'artist-page-head' }, [
        el('p', { 'class': 'kicker mb-2', text: a.role }),
        el('h1', { 'class': 'font-serif text-4xl font-bold leading-tight text-ink sm:text-6xl', text: a.name })
      ].concat(a.intro.map(function (t) { return el('p', { 'class': 'artist-page-intro', text: t }); }))
        .concat([actions(a, false)])));
    }
    if (a.videos.length) {
      root.appendChild(el('p', { 'class': 'kicker mb-2 mt-12', text: 'Watch' }));
      root.appendChild(el('h2', { 'class': 'font-serif text-3xl font-bold text-ink sm:text-4xl', text: 'Live performances' }));
      root.appendChild(el('div', { 'class': 'artist-video-grid' }, a.videos.map(video)));
    }
    if (a.photos.length) {
      root.appendChild(el('p', { 'class': 'kicker mb-2 mt-12', text: 'Photos' }));
      root.appendChild(el('h2', { 'class': 'font-serif text-3xl font-bold text-ink sm:text-4xl', text: a.name.split(' ')[0] + ' at Anhad Flute' }));
      root.appendChild(photoGrid(a));
    }
    root.appendChild(actions(a, false));
  }

  function find(id) {
    return window.ANHAD_ARTISTS.filter(function (a) { return a.id === id; })[0];
  }

  document.addEventListener('DOMContentLoaded', function () {
    var list = document.getElementById('artist-list');
    if (list) renderEventsList(list);

    var port = document.getElementById('artist-portfolio');
    if (port) {
      var full = port.hasAttribute('data-full');
      var id = port.getAttribute('data-artist') || new URLSearchParams(location.search).get('id');
      var a = find(id);
      if (a) renderPortfolio(port, a, full);
      else port.appendChild(el('p', { 'class': 'text-ink-soft', text: 'Artist not found. ' }, [el('a', { href: 'events.html', 'class': 'book-link', text: 'See all artists' })]));
    }
  });
})();
