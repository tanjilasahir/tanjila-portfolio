// Generated from public/app.js: the page template used by the server.
export const shell=(d,o={})=>{const h=v=>String(v||'').replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`),t=h(d.profile.name)+', '+h(d.profile.title),about=h(d.profile.meaning+'. '+d.profile.about1);return `<!DOCTYPE html>
<html lang="en"${o.origin?' data-live':''}>
<head>
<meta charset="utf-8">
<title>${t}</title>
${o.origin?`<meta name="description" content="${about}">
<link rel="canonical" href="${o.origin}/">${o.admin?'<meta name="robots" content="noindex">':''}
<meta property="og:type" content="website"><meta property="og:title" content="${t}"><meta property="og:description" content="${about}"><meta property="og:url" content="${o.origin}/"><meta property="og:image" content="${o.origin}/img/share.jpg"><meta name="twitter:card" content="summary_large_image">`
:`<meta name="claude:search" content="Personal 3D portfolio website of Tanjila Akther, Strategos, on a moving galaxy background in blue. Posters slide forward one by one, events circle a person in a VR headset, and there are organizations, a skill constellation, videos and contact details. The owner edits everything from an admin view.">`}
<meta name="theme-color" content="#0418b4">
<link rel="icon" href="img/icon.png">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="style.css">
</head>
<body>
<div id="sky"><img class="still" src="video/universe.jpg" alt=""><video src="video/universe.mp4" muted loop playsinline preload="auto" aria-hidden="true"></video><img id="girl" src="img/girl.webp" alt=""></div>
<nav><div class="wrap"><a href="#top"><b data-t="name"></b></a><button id="menu" aria-label="Menu" aria-expanded="false"><i></i><i></i></button><div class="links"><a href="#events">Events</a><a href="#orgs">Organizations</a><a href="#about">About</a><a href="#skills">Skills</a><a href="#videos">Videos</a><a class="cta" href="#contact">Contact me</a></div></div></nav>
<main>
<section id="top">
<div class="wrap head"><h1 data-t="title"></h1><p><b data-t="meaning"></b><span data-t="line"></span></p></div>
<div id="stage" role="group" aria-label="Achievement posters"></div>
<div class="wrap bar"><p id="now"></p><div class="ctl"><button id="prev" aria-label="Previous poster"><svg viewBox="0 0 20 20"><path d="M14 2v16L3 10z"/></svg></button><button id="play" aria-label="Pause"></button><button id="next" aria-label="Next poster"><svg viewBox="0 0 20 20"><path d="M6 2v16l11-8z"/></svg></button></div></div>
</section>
<section id="events"><div class="wrap grid">
<div><h2>Events I organized</h2><div id="evname" aria-hidden="true"></div><p id="evtag" class="soft"></p><button class="btn" id="evopen">See this event</button></div>
<div id="scene"><div id="world"><div id="orbit"><div id="spin"></div></div><img id="me" src="img/me-vr.webp" alt="Tanjila wearing a VR headset"></div></div>
</div><div class="wrap"><div id="names"></div></div></section>
<section id="orgs" class="band"><h2>Organizations</h2><div id="wall"></div></section>
<section id="about" class="band"><div class="wrap">
<div class="grid"><div class="txt"><h2>I lead with vision and execution</h2><p data-t="about1"></p><p data-t="about2"></p></div><div id="photos"></div></div>
<div id="nums"></div><div id="more"></div></div></section>
<section id="skills" class="band"><div class="wrap"><h2>Skills</h2><div id="map"></div></div></section>
<section id="videos" class="band"><div class="wrap"><h2>Ads and learning videos</h2><div id="vids"></div></div></section>
<section id="contact" class="band"><div class="wrap"><div><h2>Let us work together</h2><p class="soft" data-t="contact"></p></div><div id="links"></div></div></section>
</main>
<footer><div class="wrap"><p><b data-t="name"></b><span data-t="title"></span></p><a href="#top">Back to top</a></div></footer>
<div id="admin"></div>
<dialog id="dlg" aria-label="Details"><button id="x" aria-label="Close">×</button><div><img id="big" alt=""><div id="cap"></div></div></dialog>
<script type="application/json" id="data">${JSON.stringify(d).replace(/</g,'\\u003c')}</script>
<script src="app.js"></script>
</body>
</html>
`};
