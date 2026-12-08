const appsDef = {
  start:['◈','Start here','links',[['About','The purpose of this workspace','#about'],['Learning log','What you’ve added so far','#work'],['Add an entry','Start with a small idea','#new-entry']]],
  learn:['✦','Learning log','campus',[['All entries','Your portfolio at a glance','#work','all'],['Notes','Keep what you learn','#work','note'],['Projects','Save something you made','#work','project'],['Reflections','Write what you’d do differently','#work','reflection']]],
  notes:['▤','Notes','files',[['Your notes','Browse saved takeaways','#work','note'],['New note','Write a short takeaway','#new-entry','note']]],
  projects:['□','Projects','research',[['Your projects','Browse things you’ve made','#work','project'],['New project','Record a small experiment','#new-entry','project']]],
  reflections:['✎','Reflections','assignments',[['Your reflections','Browse the journal','#work','reflection'],['New reflection','Write what changed','#new-entry','reflection']]],
  prompts:['✳','Study prompts','arabic',[['Prompt cards','Find a starting point','#prompts'],['Record an insight','Save it as a note','#new-entry','note']]],
  palettes:['◉','Appearance','gallery',[['Palette cards','Try a color','#palette']]],
  info:['ⓘ','Workspace info','contact',[['About','How this workspace works','#about'],['Storage','Where entries are saved','#storage']]]
};
const dockIcons=Object.entries(appsDef).map(([id,[glyph,label,icon]])=>'<button class="app '+icon+'" type="button" aria-label="'+label+'" title="'+label+'" data-app="'+id+'" aria-pressed="'+(id==='learn')+'">'+glyph+'</button>').join('');
const decks=Object.entries(appsDef).map(([id,[,, ,items]])=>'<div class="deck" data-deck="'+id+'" '+(id==='learn'?'':'hidden')+'>'+items.map(([title,desc,href,kind],i)=>'<a class="preview'+(i===0?' lead':'')+'" href="'+href+'" '+(href==='#new-entry'?'data-open="new" ':'')+(kind?'data-kind="'+kind+'"':'')+'><b>'+title+'</b><small>'+desc+'</small></a>').join('')+'</div>').join('');
const markup = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="A desktop for learning notes, projects, and reflections."><title>Learning Portfolio</title><link rel="canonical" href="/"><link rel="stylesheet" href="/desktop.css"><script src="/desktop.js" defer></script></head>
<body><a class="skip" href="#work">Skip to learning log</a><header class="top"><nav aria-label="Learning portfolio"><span class="nav-glass" aria-hidden="true"></span><a href="#home" aria-current="location">Home</a><a href="#about">About</a><a href="#work"><i></i>Learn</a><a href="#prompts">Prompts</a></nav></header>
<main id="home"><p class="hint"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 2l9 7-5 .4L5.5 14z" fill="currentColor"/></svg> Look around…</p>
<div class="board">
<section class="panel manifesto" id="about" aria-labelledby="intro"><h1 id="intro">My <b>learning portfolio</b>.</h1><div class="copy"><p>a place for what i’m learning and what i make along the way.</p><p>notes for the ideas i want to remember.</p><p>projects for the things i actually try.</p><p>reflections for the parts i’d do differently next time.</p><p>nothing in the log yet. that’s the point.</p><p>pick something small and start there.</p></div><a class="note-link" href="#new-entry" data-open="new">Add the first entry</a></section>
<section class="panel switcher" data-reveal aria-labelledby="dock-title"><div class="switch-inner"><div class="mini-label"><span>◈</span> <span id="dock-title" aria-live="polite">Learning log</span></div><div class="previews">${decks}</div><div class="dock" aria-label="Switch workspace app">${dockIcons}</div></div><a class="round" href="#work" aria-label="Open the learning log"><span aria-hidden="true">⤢</span></a></section>
<article class="panel phone-card" data-reveal><div class="tile-title"><h2>Learning log</h2><p>A pocket view of your workspace</p></div><div class="phone" aria-hidden="true"><div class="phone-head"><span>9:41</span><span>•••</span></div><div class="phone-content"><small>MY WORKSPACE</small><strong>Learning<br>log</strong><div class="phone-list"><span>Notes <b data-phone-count="note">0</b></span><span>Projects <b data-phone-count="project">0</b></span><span>Reflections <b data-phone-count="reflection">0</b></span></div></div></div><button class="round" type="button" data-open="new" aria-label="Create a learning entry"><span aria-hidden="true">⤢</span></button><span class="tile-reveal" aria-hidden="true">Create a learning entry</span></article>
<article class="panel profile"><div class="identity"><span class="avatar" aria-hidden="true">r.</span><div><h2>Reid Harris</h2><p>Learning workspace</p></div><span class="profile-icon" aria-hidden="true">✳</span></div><p class="profile-copy">One note, one small project, or one thing I’d do differently.</p><a href="#new-entry" data-open="new">New entry</a></article>
<section class="panel fan" id="palette" aria-labelledby="palette-title" data-reveal><div class="fan-intro"><h2 id="palette-title">Interface palettes</h2><p>Try a color.</p></div><div class="swatches" aria-label="Preview an interface palette">
<button class="swatch mint" aria-pressed="false" type="button">Mint</button><button class="swatch rose" aria-pressed="false" type="button">Rose</button><button class="swatch peach" aria-pressed="false" type="button">Peach</button><button class="swatch violet" aria-pressed="true" type="button">Violet</button><button class="swatch blue" aria-pressed="false" type="button">Blue</button>
</div><p class="palette-read" role="status">Violet palette</p></section>
<section class="panel gallery study" id="prompts" aria-label="Study prompts" data-reveal><span class="gallery-badge" aria-hidden="true">✳</span><h2>Study prompts</h2><p class="prompt-text" role="status">What can I explain in my own words now?</p><button class="round gallery-next" type="button" aria-label="Next study prompt"><span aria-hidden="true">›</span></button><span class="gallery-status">1 / 3</span></section>
<section id="work" class="panel library" aria-labelledby="library-heading"><div class="tile-title"><h2 id="library-heading">Learning log</h2><p>Notes, projects, and reflections you’ve added.</p></div><div class="mini-window log-window"><div class="mini-window-title"><span aria-hidden="true">● ● ●</span> My entries</div><div class="log-filters" aria-label="Filter entries"><button type="button" data-filter="all" aria-pressed="true">All</button><button type="button" data-filter="note" aria-pressed="false">Notes</button><button type="button" data-filter="project" aria-pressed="false">Projects</button><button type="button" data-filter="reflection" aria-pressed="false">Reflections</button></div><p class="log-empty" role="status">No entries yet.</p><ul class="log-entries"></ul><a class="new-entry" href="#new-entry" data-open="new">Add an entry</a></div></section>
<section id="storage" class="panel notes" aria-labelledby="storage-title"><div class="tile-title"><h2 id="storage-title">About your entries</h2><p>Entries stay in this browser. They aren’t synced or published.</p></div></section>
</div>
<section class="panel fallback" id="new-entry"><h2>Add an entry</h2><p>Turn on JavaScript to save entries in this browser.</p></section>
<footer><a href="#home">Back to top</a></footer></main>
<dialog id="window-new" aria-labelledby="entry-title"><div class="chrome"><span class="lights" aria-hidden="true"><i></i><i></i><i></i></span><span>Learning workspace</span><form method="dialog"><button aria-label="Close window">×</button></form></div><form id="entry-form" class="window-body"><h2 id="entry-title">New entry</h2><label>Type<select name="kind"><option value="note">Note</option><option value="project">Project</option><option value="reflection">Reflection</option></select></label><label>Title<input name="title" type="text" maxlength="100" required></label><label>What did you learn?<textarea name="body" rows="4" maxlength="1500" required></textarea></label><button class="window-link" type="submit">Save entry</button><p class="form-status" role="status"></p></form></dialog></body></html>`;
const css = `
*{box-sizing:border-box} :root{font-family:Arial,Helvetica,sans-serif;color:#242428;background:#fff;font-synthesis:none;scroll-behavior:smooth}
body{margin:0} a{color:inherit} button,summary{font:inherit;cursor:pointer} button{color:inherit} :focus-visible{outline:2px solid #5149d7;outline-offset:4px} [id]{scroll-margin-top:100px}
.skip{position:fixed;z-index:8;left:12px;top:12px;transform:translateY(-200%);padding:12px;background:#fff}.skip:focus{transform:none}
.top{position:fixed;z-index:4;left:0;right:0;top:clamp(14px,2.8vw,33px);display:flex;justify-content:center;pointer-events:none}.top nav{pointer-events:auto;display:flex;align-items:center;gap:4px;padding:4px;border:1px solid #e7e7e9;border-radius:100px;background:#fffffff0;box-shadow:0 3px 9px #17172213;backdrop-filter:blur(12px)}.top a{text-decoration:none;font-size:.875rem;color:#626268;padding:10px clamp(10px,2.1vw,25px);border-radius:99px;white-space:nowrap}.top a:hover,.top a[aria-current]{background:#efeff1;color:#171719}.top i{display:inline-block;width:5px;height:5px;border-radius:50%;background:#c93a3b;margin:0 7px 2px 0}
main{width:min(100% - 64px,1440px);margin:0 auto;padding-top:112px}.hint{text-align:right;color:#65656e;font-size:.875rem;margin:0 8px 8px}.hint svg{width:12px;height:12px;vertical-align:-1px}
.board{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;grid-template-rows:auto 1fr 1fr auto;grid-template-areas:'intro intro dock dock' 'intro intro phone profile' 'intro intro phone language' 'library library notes notes' 'library library contact contact'}
.panel{position:relative;min-width:0;isolation:isolate;background:#f5f5f7;border-radius:clamp(18px,2.2vw,30px);overflow:hidden}.manifesto{grid-area:intro;padding:clamp(25px,3vw,44px);min-height:570px}.manifesto h1{font-size:clamp(1.65rem,2.35vw,2.15rem);font-weight:400;letter-spacing:-.055em;line-height:1.2;border-bottom:1px solid #e7e7ea;margin:0;padding-bottom:22px;color:#62626a}.manifesto h1 b,.manifesto h1 a{color:#202023;font-weight:700}.manifesto h1 a{text-underline-offset:.13em}.copy{font-size:clamp(1.03rem,1.55vw,1.24rem);line-height:1.55;color:#606069;padding-top:7px;max-width:32rem}.copy p{margin:16px 0}.note-link{display:inline-block;margin-top:12px;font-size:.875rem;color:#666672;text-underline-offset:3px}
.switcher{grid-area:dock;min-height:235px;padding:28px 24px 49px;display:flex;align-items:center}.switch-inner{width:100%}.mini-label,.mini-window-title{font-size:.8125rem;color:#62626a;letter-spacing:.055em}.mini-label{padding-left:8px;margin-bottom:9px}.mini-label span:first-child{color:#5149d7;margin-right:5px}.previews,.dock{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.preview{border:1px solid #dfdfe3;min-width:0;border-radius:9px;text-align:left;padding:9px;background:#fff;line-height:1.3;box-shadow:0 2px 4px #2525380b}.preview b{display:block;font-size:.875rem;margin:4px 0 3px}.preview small{display:block;color:#5e5e69;font-size:.8125rem}.preview span{color:#5346bf}.preview:hover,.preview.active{border-color:#7770df;background:#f0eeff;box-shadow:0 0 0 1px #7770df}.dock{width:max-content;max-width:100%;margin:14px auto 0;display:flex;gap:10px;background:#fffd;border:1px solid #eee;border-radius:16px;box-shadow:0 10px 26px #2323311c;padding:7px}
.app{border:1px solid #0002;display:grid;place-items:center;width:47px;height:47px;border-radius:12px;font-size:1.55rem;line-height:1;font-weight:bold;color:#fff;box-shadow:inset 0 1px 2px #fff4,0 2px 3px #20202525;transition:transform .17s ease}.app:hover{transform:translateY(-4px)}.app[aria-pressed=true]{outline:2px solid #6a59e8;outline-offset:2px}.campus{background:#262735;color:#f9da98}.files{background:linear-gradient(#6485ff,#2f4dd1)}.research{background:linear-gradient(#ff846c,#db4268)}.arabic{background:linear-gradient(#246f65,#123d36)}
.round{position:absolute;z-index:1;bottom:12px;left:13px;width:42px;height:42px;display:grid;place-items:center;border:1px solid #e2e2e8;border-radius:100%;background:#ffffffed;font-size:1.18rem}.round:hover{background:#eceaff;color:#4637b2}
.phone-card{grid-area:phone;min-height:365px;background:radial-gradient(ellipse at 56% 74%,#e4e3ea,transparent 70%),#f5f5f7}.tile-title{padding:22px 24px 0}.tile-title h2,.identity h2{font-size:1rem;letter-spacing:-.025em;margin:0 0 5px}.tile-title p,.identity p{font-size:.875rem;line-height:1.4;color:#656570;margin:0}.phone{max-width:232px;width:83%;position:absolute;top:93px;left:13%;background:#fff;border:8px solid #222329;box-shadow:0 0 0 2px #121318,0 10px 30px #25252c42;border-radius:30px;min-height:300px;transform:rotate(-12deg);overflow:hidden}.phone-head{display:flex;justify-content:space-between;padding:8px 13px;font-size:.8125rem;font-weight:700}.phone-content{padding:18px 13px;background:#151d2d;color:#f9f0df}.phone-content small,.phone-content span{display:block;font-size:.8125rem}.phone-content strong{font-size:1.5rem;line-height:1;display:block;margin:12px 0}.phone-content img{width:100%;height:auto;display:block;border-radius:5px;margin-bottom:12px}
.profile{grid-area:profile;padding:20px;display:flex;flex-direction:column;gap:11px}.identity{display:flex;align-items:center;gap:9px}.identity h2{margin:0}.identity p{font-size:.8125rem}.avatar,.profile-icon{display:grid;place-items:center;border-radius:10px;flex:none;width:36px;height:36px;background:#23242b;color:#fff;font-size:1.15rem}.avatar{border-radius:50%}.profile-icon{margin-left:auto;background:#4f61d1}.profile-copy{font-size:1rem;line-height:1.4;margin:0}.profile a,.contact button{margin-top:auto;padding:9px 12px;border:1px solid #d8d8df;border-radius:99px;text-align:center;text-decoration:none;font-size:.875rem;background:transparent}.profile a:hover,.contact button:hover{background:white}
.language{grid-area:language;background:#e5eee9;min-height:165px;display:flex;flex-direction:column}.language-type{order:2;display:flex;justify-content:center;gap:14px;font-size:clamp(2.25rem,5.4vw,4.7rem);font-weight:bold;letter-spacing:-.07em;color:#235b4a;line-height:1.1;padding-bottom:12px}.language-type span+span{color:#4d7763}.language .round{left:auto;right:12px}.language .tile-title{padding-bottom:5px}
.library{grid-area:library;min-height:335px;padding-bottom:59px;background:radial-gradient(ellipse at 55% 82%,#ded8fb,transparent 75%),#f5f5f7}.mini-window{margin:24px auto 0;width:min(82%,475px);background:#fff;border:1px solid #dddde5;border-radius:16px;box-shadow:0 14px 27px #3b2d7021;overflow:hidden}.mini-window-title{padding:12px;border-bottom:1px solid #ececf2}.mini-window-title span{color:#8982b0;margin-right:8px}.mini-window nav{padding:7px}.mini-window a{display:flex;align-items:center;gap:11px;text-decoration:none;padding:8px;border-radius:8px}.mini-window a:hover,.mini-window a:focus-visible{background:#efebff}.mini-window a span{color:#5e49c0;width:19px;text-align:center}
.notes{grid-area:notes;padding:0 24px 20px}.notes .tile-title{padding-left:0;padding-right:0;padding-bottom:12px}.notes details{border-top:1px solid #dedee6;padding:10px 0;line-height:1.5}.notes details p{margin:7px 0;color:#656570}.notes summary{font-size:.95rem}.contact{grid-area:contact;padding:0 24px 14px}.contact .tile-title{padding-left:0;padding-right:0}.contact button{margin-top:12px;min-height:42px}.copy-status{margin:6px 0;font-size:.875rem;color:#565663}.copy-status:empty{display:none}
footer{display:flex;justify-content:space-between;gap:20px;padding:30px 4px;color:#666675;font-size:.875rem}
dialog{border:none;border-radius:18px;box-shadow:0 20px 85px #1919324d;padding:0;width:min(92vw,540px);color:#292934;max-height:90vh;max-height:90dvh}dialog::backdrop{background:#1a1c3459;backdrop-filter:blur(4px)}.chrome{display:flex;justify-content:space-between;align-items:center;padding:8px 13px;background:#f1f1f5;border-bottom:1px solid #e1e1e8;font-size:.875rem;color:#565663}.chrome button{border:none;background:transparent;font-size:1.6rem;width:42px;height:42px}.chrome button:hover{background:#e4e4ec;border-radius:10px}.lights{display:flex;gap:5px}.lights i{width:9px;height:9px;border-radius:100%;background:#d36060}.lights i:nth-child(2){background:#c99a37}.lights i:nth-child(3){background:#519c65}.window-body{padding:27px}.window-body p{line-height:1.5;color:#5f5f6a}.window-link{display:inline-block;margin-top:5px;padding:11px 15px;border-radius:99px;background:#edeaff;text-decoration:none;color:#37298c}
@media(max-width:1000px){main{width:calc(100% - 36px)}.board{gap:12px}.switcher{padding-inline:15px}.preview small{display:none}.profile{padding:15px}.profile-icon{display:none}.tile-title{padding-inline:16px}}
@media(max-width:700px){main{width:calc(100% - 24px);padding-top:83px}.board{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:none;grid-template-areas:'intro intro' 'dock dock' 'phone profile' 'phone language' 'library library' 'notes notes' 'contact contact'}.manifesto{min-height:auto;padding:24px}.phone{left:9%}.phone-card{min-height:305px}.hint{margin-bottom:6px}}
@media(max-width:365px){.board{grid-template-columns:minmax(0,1fr);grid-template-areas:'intro' 'dock' 'phone' 'profile' 'language' 'library' 'notes' 'contact'}.phone{left:19%}.top a{padding-inline:8px}.previews{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important;transition:none!important}}

/* Desktop motion: shared easing, short travel, no scroll hijacking. */
:root{--glide:cubic-bezier(.22,.82,.22,1);--snap:cubic-bezier(.18,.9,.3,1.16)}
.top{top:clamp(15px,3vw,39px)}.top nav{position:relative;gap:6px;padding:5px}
.top a{position:relative;z-index:1;font-size:1rem;padding:11px clamp(12px,2.15vw,30px);transition:color .2s,background-color .2s}
.nav-glass{display:none;position:absolute;left:0;top:5px;bottom:5px;background:#efeff1;border-radius:99px;pointer-events:none}
.top.motion-nav .nav-glass{display:block;transition:transform 360ms var(--glide),width 360ms var(--glide)}
.top.motion-nav a[aria-current]{background:none}.top.motion-nav a:hover:not([aria-current]){background:#f5f5f6}
main{width:min(100% - 32px,1440px);padding-top:138px}
.board{grid-template-rows:auto 1fr 1fr auto}
.manifesto{padding:clamp(23px,2.1vw,33px)}.manifesto h1{margin-top:2px}.copy p{margin:24px 0}
.switcher{padding-inline:clamp(17px,3vw,42px);min-height:302px}
.mini-label{margin:0 0 9px;padding:0;text-transform:uppercase;letter-spacing:.02em}
.previews{display:block;position:relative;background:#ededf1;padding:8px;border:1px solid #e0e0e5;border-radius:14px}
.previews:after{content:'';position:absolute;bottom:-6px;left:var(--notch,50%);width:11px;height:11px;background:#ededf1;border-right:1px solid #e0e0e5;border-bottom:1px solid #e0e0e5;transform:translateX(-50%) rotate(45deg);transition:left 310ms var(--glide);z-index:-1}
.deck{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(130px,1fr);gap:9px;overflow:auto;scrollbar-width:thin;padding:2px;min-height:81px}.deck[hidden]{display:none}
.preview{display:block;text-decoration:none;min-height:66px;transition:background-color 190ms,border-color 190ms,box-shadow 190ms,transform 190ms var(--glide)}
.preview b,.preview small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.preview.lead{border-color:#7770df;background:#f0eeff;box-shadow:0 0 0 1px #7770df}
.dock{margin:14px auto 0;min-width:min(100%,300px);justify-content:space-around;padding:8px 13px;gap:10px}
.dock .app{width:clamp(43px,4.45vw,62px);height:clamp(43px,4.45vw,62px);border-radius:14px;transition:transform 260ms var(--snap),outline-offset 200ms,box-shadow 200ms;transform:translateY(0) scale(1)}
.dock .app:active{transform:translateY(1px) scale(.94)}.dock .app[aria-pressed=true]{outline-offset:3px}
.panel{transition:opacity 260ms var(--glide),background-color 260ms}
.phone{transition:transform 520ms var(--glide),box-shadow 400ms ease;transform-origin:center 37%;will-change:transform}
.tile-reveal{position:absolute;left:63px;bottom:13px;max-width:calc(100% - 78px);padding:8px 10px;background:#fff;border-radius:11px;box-shadow:0 3px 12px #15151c17;font-size:.8125rem;white-space:normal;pointer-events:none;opacity:0;transform:translateX(-8px);transition:opacity 190ms,transform 250ms var(--glide);z-index:2}
.language .tile-reveal{left:auto;right:62px}.round{transition:transform 230ms var(--snap),background-color 180ms,color 180ms}
[data-reveal]:focus-within .tile-reveal{opacity:1;transform:none}
.phone-card:focus-within .phone{transform:translateY(-7px) rotate(0deg) scale(1.035)}
@media (hover:hover) and (pointer:fine){
  .board:has(>[data-reveal]:hover)>[data-reveal]:not(:hover){opacity:.78}
  .dock .app:hover,.dock .app:focus-visible{transform:translateY(-5px) scale(1.09)}
  .dock .app:has(+ .app:hover),.dock .app:hover+.app{transform:translateY(-2px) scale(1.03)}
  .phone-card:hover .phone{transform:translateY(-7px) rotate(0deg) scale(1.035);box-shadow:0 0 0 2px #121318,0 18px 42px #25252c4a}
  [data-reveal]:hover .tile-reveal{opacity:1;transform:none}
  [data-reveal]:hover .round{transform:scale(1.055)}
}
dialog::backdrop{opacity:0;transition:opacity 240ms var(--glide)}
dialog[open]::backdrop{opacity:1}dialog.leaving::backdrop{opacity:0}
@starting-style{dialog[open]::backdrop{opacity:0}}
@media(max-width:1000px){main{width:calc(100% - 28px)}.dock{min-width:0}.switcher{min-height:236px}.preview small{display:block}}
@media(max-width:700px){main{width:calc(100% - 24px);padding-top:90px}.top a{font-size:.875rem}.copy p{margin:15px 0}.deck{grid-auto-columns:minmax(125px,43%)}}
@media(max-width:365px){.top a{padding-inline:9px}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}

/* Reference geometry: two equal halves, each with its own nested rhythm. */
.links{background:#faf9ff;color:#6b58dc}.assignments{background:#fcfcff;color:#3754c2}.gallery.app{background:#f5e6ce;color:#6c4b21}.contact.app{background:#2377cb;color:#fff;padding:0;margin:0}
.profile .profile-copy{font-size:clamp(1rem,1.75vw,1.42rem);line-height:1.36;letter-spacing:-.025em}
.profile a{min-height:44px;display:grid;place-items:center}
.profile-icon{width:52px;height:52px;background:#3987d0}
.identity .avatar{width:45px;height:45px}
.manifesto h1{padding-bottom:25px}.manifesto .copy{max-width:none}
.fan{grid-area:fan;min-height:245px;background:#f5f5f7;--card-w:63%;--card-h:135px}
.fan-intro{position:absolute;left:23px;top:18px;z-index:3}
.fan h2,.gallery h2{font-size:1rem;letter-spacing:-.02em;margin:0 0 4px}.fan-intro p{margin:0;color:#666675;font-size:.875rem}
.swatches{height:210px;display:flex;justify-content:center;align-items:flex-end;position:relative}
.swatch{position:absolute;text-align:left;width:var(--card-w);height:var(--card-h);border:1px solid #ffffffad;border-radius:15px;box-shadow:0 6px 25px #20203523;background:var(--paper);font-size:.875rem;font-weight:650;padding:14px;transform-origin:24% 100%;transform:translate(var(--x),var(--y)) rotate(var(--r));transition:transform .42s var(--glide),box-shadow .42s var(--glide);clip-path:inset(0 round 15px)}
.swatch:before{content:'';position:absolute;right:12px;left:12px;bottom:17px;top:47px;border-radius:9px;background:#fff8;border:1px solid #fff}
.swatch[aria-pressed=true]{z-index:2;transform:translate(var(--x),calc(var(--y) - 17px)) rotate(var(--r))}
.swatch:hover,.swatch:focus-visible{z-index:4;transform:translate(var(--x),calc(var(--y) - 22px)) rotate(calc(var(--r) * .8))}
.mint{--paper:#d8f2e5;--x:-36%;--y:3px;--r:-16deg}.rose{--paper:#f8dfdf;--x:-18%;--y:5px;--r:-11deg}.peach{--paper:#ffebd6;--x:-1%;--y:7px;--r:-7deg}.violet{--paper:#e9e3fc;--x:16%;--y:11px;--r:-3deg}.blue{--paper:#e1edff;--x:33%;--y:20px;--r:2deg}
.palette-read{position:relative;z-index:4;margin:0 23px 14px;width:max-content;max-width:90%;padding:5px 10px;border-radius:99px;background:#ffffffdf;color:#4d4a56;font-size:.8125rem}
.gallery.panel{grid-area:gallery;min-height:245px;background:#121928;color:#fff}
.gallery img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 50%;transform:scale(1);transition:transform .65s var(--glide),object-position .65s var(--glide)}
.gallery[data-frame="1"] img{transform:scale(1.65);object-position:47% 33%;transform-origin:47% 31%}.gallery[data-frame="2"] img{transform:scale(1.8);object-position:73% 78%;transform-origin:73% 78%}
.gallery h2,.gallery-status{position:absolute;left:16px;background:#151822cf;border-radius:12px;padding:7px 10px;line-height:1}
.gallery h2{top:14px}.gallery-status{bottom:15px;font-size:.8125rem}.gallery-badge{position:absolute;top:14px;right:13px;display:grid;place-items:center;width:38px;height:38px;border-radius:11px;background:#fffe;color:#c08b36;font-size:1.3rem}
.gallery .round{left:auto;right:13px;color:#242428}
.deck{scrollbar-width:none;scroll-snap-type:x proximity}.deck::-webkit-scrollbar,.dock::-webkit-scrollbar{display:none}.deck .preview{scroll-snap-align:start}
.dock{width:100%;justify-content:flex-start;overflow:auto;scrollbar-width:none;padding:8px 11px;gap:clamp(8px,1vw,15px);min-width:0}.dock .app{flex:0 0 auto}
.previews{isolation:isolate}.previews:after{z-index:0}.deck{position:relative;z-index:1}
@media(min-width:1100px){
 main{width:min(100%,1440px);padding-top:139px}
 .board{gap:16px;grid-template-rows:322px 323px 245px auto auto;grid-template-areas:'intro intro dock dock' 'intro intro phone profile' 'fan fan phone gallery' 'library library language notes' 'library library contact contact'}
 .manifesto{min-height:0;padding:30px 29px}.manifesto .copy{padding-top:0}.copy p{margin:22px 0}.note-link{margin-top:12px}
 .switcher{min-height:0;padding-bottom:36px;padding-top:20px;padding-right:0}
 .switch-inner{width:100%}.deck{grid-auto-columns:minmax(156px,1fr);min-height:78px}.preview{min-height:65px}
 .previews,.dock{border-top-right-radius:0;border-bottom-right-radius:0}.dock{margin-left:0;box-shadow:0 14px 28px #23233124}
 .profile{padding:21px 24px 24px}
 .phone{width:85%;max-width:270px;left:11%;top:53px;border-width:8px;min-height:420px;border-radius:34px}
 .phone-card .tile-title{position:absolute;top:auto;bottom:71px;left:12px;z-index:1;background:#fafafaf2;border-radius:10px;padding:9px 12px;opacity:0;transition:opacity .19s}
 .phone-card:hover .tile-title,.phone-card:focus-within .tile-title{opacity:1}
 .phone-content{padding:17px}.phone-content strong{font-size:2rem}.phone-content img{aspect-ratio:1.19;object-fit:cover}
}
@media(max-width:1099px){
 .board{grid-template-areas:'intro intro dock dock' 'intro intro phone profile' 'intro intro phone gallery' 'fan fan language notes' 'library library contact contact'}
 .dock .app{width:46px;height:46px}.gallery.panel{min-height:175px}
}
@media(max-width:700px){
 .board{grid-template-areas:'intro intro' 'dock dock' 'phone profile' 'phone gallery' 'fan fan' 'library library' 'language language' 'notes notes' 'contact contact'}
 .phone{max-width:none;min-height:270px}.phone-card{min-height:365px}.swatch{--card-h:116px}
}
@media(max-width:365px){
 .board{grid-template-areas:'intro' 'dock' 'phone' 'profile' 'gallery' 'fan' 'library' 'language' 'notes' 'contact'}
}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
.board{grid-template-areas:'intro intro dock dock' 'intro intro phone profile' 'fan fan phone gallery' 'library library notes notes'}
.phone-content{background:#f7f5ff;color:#26213c}.phone-list{margin-top:24px;display:grid;gap:8px}.phone-list span{display:flex;justify-content:space-between;background:#fff;border:1px solid #e5e0f3;padding:10px;border-radius:9px;font-size:.875rem}.round{text-decoration:none}
.study.panel{display:grid;place-items:center;background:#24213d;color:#fff;transition:background-color .5s var(--glide)}
.study[data-frame="1"]{background:#223a57}.study[data-frame="2"]{background:#364e47}.prompt-text{font-size:clamp(1.15rem,2vw,1.7rem);font-weight:650;line-height:1.24;margin:37px 23px 46px;text-wrap:balance}
.log-window{width:min(87%,500px)}.log-filters{display:flex;flex-wrap:wrap;gap:6px;padding:9px 10px}.log-filters button,.log-entries button{border:1px solid #e5e0ef;border-radius:16px;background:#fff;font-size:.875rem;padding:6px 10px}.log-filters button[aria-pressed=true]{color:#392a8e;background:#efebff;border-color:#bfb3ec}.log-empty{margin:12px;color:#625e6c;font-size:.875rem}.log-entries{margin:0;padding:0 12px;list-style:none}.log-entries li{border-top:1px solid #eee;padding:8px 0}.log-entries p{white-space:pre-wrap;overflow-wrap:anywhere}.log-entries summary{overflow-wrap:anywhere}.log-entries button{margin-right:6px}.log-entries small{display:block;color:#625e6c;margin-top:5px}.new-entry{display:block;width:max-content;margin:14px 12px;padding:8px 12px;background:#edeaff;color:#382b88;border-radius:99px;text-decoration:none;font-weight:650;font-size:.875rem}.fallback{padding:20px;margin-top:14px}
#entry-form{display:grid;gap:13px}#entry-form h2{margin:0 0 6px}#entry-form label{display:grid;gap:4px;font-size:.875rem;font-weight:650}#entry-form input,#entry-form textarea,#entry-form select{font:inherit;padding:9px;border:1px solid #d6d3e6;border-radius:8px;background:white;color:#242428}#entry-form textarea{resize:vertical}#entry-form .window-link{border:0;width:max-content}.form-status{margin:0}.form-status:empty{display:none}
@media(min-width:1100px){.board{grid-template-rows:322px 323px 245px auto}.phone-content{padding:19px}}
@media(max-width:1099px){.board{grid-template-areas:'intro intro dock dock' 'intro intro phone profile' 'fan fan phone gallery' 'library library notes notes'}}
@media(max-width:700px){.board{grid-template-areas:'intro intro' 'dock dock' 'phone profile' 'phone gallery' 'fan fan' 'library library' 'notes notes'}}
@media(max-width:365px){.board{grid-template-areas:'intro' 'dock' 'phone' 'profile' 'gallery' 'fan' 'library' 'notes'}}
`;
const js = `
const apps=[...document.querySelectorAll('[data-app]')];
const dock=document.querySelector('.dock');
const strip=document.querySelector('.previews');
const headline=document.getElementById('dock-title');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const glide='cubic-bezier(.22,.82,.22,1)';
let active='learn', deckAnimation;
function notch(){
  const a=apps.find(b=>b.dataset.app===active).getBoundingClientRect(),s=strip.getBoundingClientRect();
  strip.style.setProperty('--notch',Math.max(12,Math.min(s.width-12,a.left+a.width/2-s.left))+'px');
}
function select(id, animate=true){
  const next=apps.find(b=>b.dataset.app===id);
  if(!next||(id===active&&animate))return;
  const direction=apps.indexOf(next)>=apps.findIndex(b=>b.dataset.app===active)?1:-1;
  active=id;
  for(const b of apps)b.setAttribute('aria-pressed',String(b===next));
  headline.textContent=next.getAttribute('aria-label');
  for(const d of strip.querySelectorAll('[data-deck]'))d.hidden=d.dataset.deck!==id;
  deckAnimation?.cancel();
  if(animate&&!reduce.matches)deckAnimation=strip.querySelector('[data-deck="'+id+'"]').animate([{opacity:0,transform:'translateX('+direction*16+'px)'},{opacity:1,transform:'translateX(0)'}],{duration:290,easing:glide});
  notch();
}
select('learn',false);
for(const b of apps)b.addEventListener('click',()=>select(b.dataset.app));
dock.addEventListener('scroll',notch,{passive:true});
dock.addEventListener('keydown',e=>{
  const index=apps.indexOf(e.target);if(index<0)return;
  const to=({ArrowRight:(index+1)%apps.length,ArrowLeft:(index+apps.length-1)%apps.length,Home:0,End:apps.length-1})[e.key];
  if(to===undefined)return;
  e.preventDefault();apps[to].focus();select(apps[to].dataset.app);
});
const kinds={note:'Note',project:'Project',reflection:'Reflection'};
const key='learning-portfolio.entries.v1';
let entries=[];
try{const saved=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(saved))entries=saved.filter(e=>e&&Object.hasOwn(kinds,e.kind)&&typeof e.title==='string'&&typeof e.body==='string'&&typeof e.id==='string');}catch{}
let filter='all';
const list=document.querySelector('.log-entries'), message=document.querySelector('.log-empty');
const filters=[...document.querySelectorAll('[data-filter]')];
function show(kind=filter){
  filter=kind==='all'||Object.hasOwn(kinds,kind)?kind:'all';
  const current=entries.filter(e=>filter==='all'||e.kind===filter);
  list.replaceChildren();
  for(const e of current){
    const li=document.createElement('li'), details=document.createElement('details'), summary=document.createElement('summary'), tag=document.createElement('small'), body=document.createElement('p');
    summary.textContent=e.title;tag.textContent=kinds[e.kind];body.textContent=e.body;
    const edit=document.createElement('button');edit.type='button';edit.textContent='Edit';
    edit.addEventListener('click',()=>openEntry(edit,e.kind,e));
    const remove=document.createElement('button');remove.type='button';remove.textContent='Delete';
    remove.addEventListener('click',()=>{
      if(!window.confirm('Delete this entry from this browser?'))return;
      if(persist(entries.filter(x=>x.id!==e.id)))show();else message.textContent='Could not delete the entry in this browser.';
    });
    details.append(summary,tag,body,edit,remove);li.append(details);list.append(li);
  }
  message.textContent=current.length===0?(filter==='all'?'No entries yet.':'No '+(filter==='reflection'?'reflections':filter+'s')+' yet.'):current.length+(current.length===1?' entry':' entries');
  for(const b of filters)b.setAttribute('aria-pressed',String(b.dataset.filter===filter));
  for(const b of document.querySelectorAll('[data-phone-count]'))b.textContent=String(entries.filter(e=>e.kind===b.dataset.phoneCount).length);
}
function persist(next){
  try{localStorage.setItem(key,JSON.stringify(next));entries=next;return true;}catch{return false;}
}
for(const b of filters)b.addEventListener('click',()=>show(b.dataset.filter));
for(const a of strip.querySelectorAll('[href="#work"][data-kind]'))a.addEventListener('click',()=>show(a.dataset.kind));
const d=document.getElementById('window-new');
const form=document.getElementById('entry-form');
const fallback=document.getElementById('new-entry');
fallback.hidden=true;
const error=form.querySelector('.form-status');
let opener, editing, animation;
function openEntry(b,kind,entry=null){
  if(d.open)return;
  opener=b;editing=entry;
  form.reset();error.textContent='';
  document.getElementById('entry-title').textContent=entry?'Edit entry':'New entry';
  if(Object.hasOwn(kinds,kind))form.elements.kind.value=kind;
  if(entry){form.elements.title.value=entry.title;form.elements.body.value=entry.body;}
  d.showModal();form.elements.title.focus({preventScroll:true});
  if(!reduce.matches){
    const from=b.getBoundingClientRect(),to=d.getBoundingClientRect();
    const x=Math.max(-90,Math.min(90,from.left+from.width/2-to.left-to.width/2)),y=Math.max(-75,Math.min(75,from.top+from.height/2-to.top-to.height/2));
    animation=d.animate([{opacity:0,transform:'translate('+x+'px,'+y+'px) scale(.91)'},{opacity:1,transform:'none'}],{duration:350,easing:glide});
  }
}
function closeEntry(){
  if(!d.open||d.classList.contains('leaving'))return;
  animation?.cancel();
  if(reduce.matches){d.close();return;}
  d.classList.add('leaving');
  animation=d.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(12px) scale(.96)'}],{duration:190,easing:'ease-in',fill:'forwards'});
  const current=animation;current.finished.then(()=>{d.close();current.cancel();}).catch(()=>{});
}
for(const b of document.querySelectorAll('[data-open="new"]'))b.addEventListener('click',e=>{e.preventDefault();openEntry(b,b.dataset.kind);});
d.querySelector('form[method=dialog]').addEventListener('submit',e=>{e.preventDefault();closeEntry();});
d.addEventListener('cancel',e=>{e.preventDefault();closeEntry();});
d.addEventListener('close',()=>{d.classList.remove('leaving');(opener?.isConnected?opener:filters[0])?.focus({preventScroll:true});});
d.addEventListener('click',e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeEntry();});
form.addEventListener('submit',e=>{
  e.preventDefault();const fields=new FormData(form);
  const kind=String(fields.get('kind')),title=String(fields.get('title')).trim(),body=String(fields.get('body')).trim();
  if(!Object.hasOwn(kinds,kind)||!title||!body){error.textContent='Add a title and a takeaway.';return;}
  const record={id:editing?.id||crypto.randomUUID(),kind,title,body};
  if(!persist(editing?entries.map(o=>o.id===editing.id?record:o):[record,...entries])){error.textContent='This browser wouldn’t save the entry. Copy your text before closing.';return;}
  show(kind);closeEntry();location.hash='work';
});
show();
const topbar=document.querySelector('.top');
const topLinks=[...topbar.querySelectorAll('a')];
const glass=topbar.querySelector('.nav-glass');
function nav(){
  const selected=topLinks.find(a=>a.hash===location.hash)??topLinks[0];
  for(const a of topLinks)if(a===selected)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
  glass.style.width=selected.offsetWidth+'px';
  glass.style.transform='translateX('+selected.offsetLeft+'px)';
  topbar.classList.add('motion-nav');
}
window.addEventListener('hashchange',nav);
window.addEventListener('resize',()=>{nav();notch();},{passive:true});nav();
if(!reduce.matches&&'IntersectionObserver' in window){
  const tiles=[...document.querySelectorAll('.panel')];
  const observer=new IntersectionObserver(items=>{
    for(const {target,isIntersecting} of items)if(isIntersecting){observer.unobserve(target);if(!reduce.matches)target.animate([{opacity:.55,translate:'0 13px'},{opacity:1,translate:'0 0'}],{duration:450,delay:Math.min(150,tiles.indexOf(target)*31),easing:glide,fill:'backwards'});}
  },{threshold:.07});
  tiles.forEach(t=>observer.observe(t));
  reduce.addEventListener('change',()=>{if(reduce.matches){observer.disconnect();for(const t of tiles)for(const a of t.getAnimations())a.cancel();}});
}
const swatches=[...document.querySelectorAll('.swatch')];
for(const swatch of swatches)swatch.addEventListener('click',()=>{
  for(const b of swatches)b.setAttribute('aria-pressed',String(b===swatch));
  document.querySelector('.palette-read').textContent=swatch.textContent+' palette';
});
const prompts=['What can I explain in my own words now?','What could I make to test what I learned?','What surprised me, and what would I try next?'];
let frame=0, promptAnimation;
const study=document.querySelector('.study'), promptText=study.querySelector('.prompt-text');
study.querySelector('.gallery-next').addEventListener('click',()=>{
  frame=(frame+1)%prompts.length;study.dataset.frame=String(frame);
  promptText.textContent=prompts[frame];study.querySelector('.gallery-status').textContent=(frame+1)+' / '+prompts.length;
  promptAnimation?.cancel();
  if(!reduce.matches)promptAnimation=promptText.animate([{opacity:0,translate:'12px 0'},{opacity:1,translate:'0 0'}],{duration:300,easing:glide});
});
`;
const files = new Map([['/',['text/html',markup]],['/desktop',['text/html',markup]],['/desktop.css',['text/css',css]],['/desktop.js',['text/javascript',js]]]);
export function desktop(request,url){
  const route=files.get(url.pathname);
  if(!route)return null;
  const allowed=request.method==='GET'||request.method==='HEAD';
  return new Response(request.method==='GET'?route[1]:null,{status:allowed?200:405,headers:{
    'Content-Type':route[0]+'; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff',
    'Referrer-Policy':'no-referrer','X-Frame-Options':'DENY','Allow':'GET, HEAD',
    'Content-Security-Policy':"default-src 'none'; img-src 'self'; style-src 'self'; script-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'"
  }});
}
