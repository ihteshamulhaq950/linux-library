/* ENGINE. Three layers, each fetching only what it shows:
   Home        -> data/parts.js only (titles and light metadata)
   Part page   -> nothing extra (summaries come from the same manifest)
   Lesson page -> exactly one file: lessons/tNN.js                      */
var PER_PAGE = 8, TOPICS = [], BYID = {}, maxId = 0;
PARTS.forEach(function(p){ p.topics.forEach(function(t){ if (t && t.id > maxId) maxId = t.id; }); });
PARTS.forEach(function(p, i){
  p.no = i + 1;
  p.topics = p.topics.map(function(t){
    if (typeof t === "string") t = {title: t};
    if (t.id == null) t.id = ++maxId;   /* temporary id: write a permanent one in data/parts.js */
    t.part = p; TOPICS.push(t); BYID[t.id] = t; return t;
  });
});
(function(){ var seen = {}; TOPICS.forEach(function(t){ if (seen[t.id]) console.warn("Duplicate topic id " + t.id + ": " + t.title); seen[t.id] = 1; }); console.info("Next free topic id: " + (maxId + 1) + " (" + TOPICS.length + " topics, " + PARTS.length + " parts)"); })();
var app = document.getElementById("app"), q = document.getElementById("q");
var done = {}; try { done = JSON.parse(localStorage.getItem("linux-done") || "{}") || {}; } catch (e) {}
function save(){ try { localStorage.setItem("linux-done", JSON.stringify(done)); } catch (e) {} }
function hue(i){ return (i * 18 + 200) % 360; }
function pad(n){ return ("0" + n).slice(-2); }
function lessonSrc(no){ return "lessons/t" + pad(no) + ".js"; }
function partDone(p){ return p.topics.filter(function(t){ return done[t.id]; }).length; }
function partReady(p){ return p.topics.filter(function(t){ return t.ready; }).length; }
function notFound(){ app.innerHTML = '<p class="empty">That page does not exist. <a href="#/">Back to all parts</a>.</p>'; }

/* Lazy loading with a guard so a slow file never paints over a newer page. */
var loaded = {}, navId = 0;
function loadScript(src, cb){
  if (loaded[src] === true) return cb();
  if (loaded[src]) return loaded[src].push(cb);
  loaded[src] = [cb];
  var s = document.createElement("script"); s.src = src;
  s.onload = s.onerror = function(){ var cbs = loaded[src]; loaded[src] = true; cbs.forEach(function(f){ f(); }); };
  document.head.appendChild(s);
}
function later(src, fn){
  var id = navId;
  app.innerHTML = '<p class="empty">Loading…</p>';
  loadScript(src, function(){ if (id === navId) fn(); });
}

function home(){
  document.title = "Linux Master Roadmap";
  app.innerHTML = '<h1>From first command to cloud infrastructure</h1><p class="lede">'+PARTS.length+' parts, '+TOPICS.length+' topics. Each topic is a short lesson with definitions, key points and code.</p>'+
   '<a class="banner" href="#/showcase"><b>See the lesson template</b><span>One sample blog that uses every content block, from code tabs to quizzes.</span></a>'+
   '<ul class="grid">'+PARTS.map(function(p){
     var d = partDone(p), pct = Math.round(d / p.topics.length * 100);
     return '<li><a class="card" style="--h:'+hue(p.no)+'" href="#/part/'+p.no+'"><div class="spine" aria-hidden="true">'+p.no+'</div><div class="cb"><h2 class="ct">'+esc(p.title)+'</h2><div><div class="meta">'+p.topics.length+' topics, '+partReady(p)+' written, '+d+' done</div><div class="bar"><i style="width:'+pct+'%"></i></div></div></div></a></li>';
   }).join("")+'</ul>';
}

function topicRow(t, showPart){
  var sub = showPart ? "Part "+t.part.no+": "+esc(t.part.title) : esc(t.summary || "Lesson not written yet");
  var meta = t.ready && t.minutes ? ' <span class="rs">· '+t.minutes+' min</span>' : '';
  return '<li><a class="row" style="--h:'+hue(t.part.no)+'" href="#/t/'+t.id+'"><span class="no">'+t.id+'</span><span class="rt">'+esc(t.title)+meta+'<br><span class="rs">'+sub+'</span></span><span class="tag '+(done[t.id]?'done">Done':(t.ready?'ok">Ready':'">Soon'))+'</span></a></li>';
}

function partPage(no, page){
  var p = PARTS[no - 1]; if (!p) return notFound();
  var pages = Math.ceil(p.topics.length / PER_PAGE);
  page = Math.min(Math.max(1, parseInt(page, 10) || 1), pages);
  document.title = "Part " + p.no + ": " + p.title;
  var nav = pages > 1 ? '<nav class="pages" aria-label="Pages">'+Array.apply(null, Array(pages)).map(function(_, i){ return '<a class="pg'+(i+1===page?' cur" aria-current="page':'')+'" href="#/part/'+p.no+'/'+(i+1)+'">'+(i+1)+'</a>'; }).join("")+'</nav>' : '';
  app.innerHTML = '<div class="crumbs"><a href="#/">All parts</a> / Part '+p.no+'</div><h1 style="--h:'+hue(p.no)+'">'+esc(p.title)+'</h1><p class="lede">'+p.topics.length+' topics, '+partReady(p)+' written, '+partDone(p)+' done.</p><ul class="list">'+p.topics.slice((page-1)*PER_PAGE, page*PER_PAGE).map(function(t){ return topicRow(t); }).join("")+'</ul>'+nav;
}

/* Shared renderer for a lesson body: meta chips + table of contents + blocks. */
function lessonBody(meta, L, h){
  var toc = [];
  L.blocks.forEach(function(b, i){ if (b.type === "heading"){ b._id = "s" + i; toc.push(b); } });
  var chips = [meta.level, meta.minutes ? meta.minutes + " min read" : ""].concat(meta.tags || []).filter(Boolean).map(function(c){ return '<span class="chip">'+esc(c)+'</span>'; }).join("");
  return (chips ? '<div class="chips">'+chips+'</div>' : '') +
    (toc.length > 1 ? '<nav class="toc" aria-label="On this page"><b>On this page</b>'+toc.map(function(b){ return '<button type="button" data-jump="'+b._id+'">'+esc(b.title)+'</button>'; }).join("")+'</nav>' : '') +
    '<div class="lesson" style="--h:'+h+'">'+renderBlocks(L.blocks)+'</div>';
}

function lesson(no){
  var t = BYID[no]; if (!t) return notFound();
  if (t.ready && loaded[lessonSrc(no)] !== true) return later(lessonSrc(no), function(){ lesson(no); });
  var L = t.ready ? LESSONS[no] : null, ix = TOPICS.indexOf(t), prev = TOPICS[ix - 1], next = TOPICS[ix + 1];
  document.title = t.title + " | Linux Master Roadmap";
  var body = L ? lessonBody(t, L, hue(t.part.no)) : '<div class="blk"><p>This lesson is not written yet. Create <code>'+lessonSrc(no)+'</code> with <code>addLesson('+no+', { blocks: [...] })</code>, then set <code>ready:true</code> and a summary for this topic in <code>data/parts.js</code>.</p></div>';
  app.innerHTML = '<div class="crumbs"><a href="#/">All parts</a> / <a href="#/part/'+t.part.no+'">Part '+t.part.no+'</a> / Topic '+no+'</div><h1>'+esc(t.title)+'</h1>'+(t.summary?'<p class="lede">'+esc(t.summary)+'</p>':'')+body+
   '<div class="pager"><a class="btn" href="'+(prev?'#/t/'+prev.id:'#/')+'"'+(prev?'':' aria-disabled="true"')+'>Previous: '+(prev?esc(prev.title):'none')+'</a><button class="btn'+(done[no]?'':' primary')+'" id="mark" type="button">'+(done[no]?'Marked done. Undo':'Mark as done')+'</button><a class="btn" href="'+(next?'#/t/'+next.id:'#/')+'"'+(next?'':' aria-disabled="true"')+'>Next: '+(next?esc(next.title):'none')+'</a></div>';
  document.getElementById("mark").onclick = function(){ if (done[no]) delete done[no]; else done[no] = 1; save(); lesson(no); };
}

function showcase(){
  if (loaded["lessons/showcase.js"] !== true) return later("lessons/showcase.js", showcase);
  var L = LESSONS.showcase; if (!L) return notFound();
  document.title = L.title + " | Linux Master Roadmap";
  app.innerHTML = '<div class="crumbs"><a href="#/">All parts</a> / Template</div><h1>'+esc(L.title)+'</h1><p class="lede">'+esc(L.summary)+'</p>'+lessonBody(L, L, 210)+'<div class="pager"><a class="btn" href="#/">Back to all parts</a></div>';
}

function search(term){
  var hits = TOPICS.filter(function(t){ return (t.title + " part " + t.part.title).toLowerCase().indexOf(term) >= 0; });
  app.innerHTML = '<h2>'+hits.length+' result'+(hits.length===1?'':'s')+' for “'+esc(term)+'”</h2>'+(hits.length?'<ul class="list">'+hits.map(function(t){ return topicRow(t, true); }).join("")+'</ul>':'<p class="empty">No topics match. Try a shorter word.</p>');
}

function route(){
  var h = location.hash.replace(/^#\/?/, "").split("/");
  navId++;
  window.scrollTo(0, 0);
  if (q.value.trim()) return search(q.value.trim().toLowerCase());
  if (h[0] === "part") return partPage(h[1], h[2]);
  if (h[0] === "t") return lesson(+h[1]);
  if (h[0] === "showcase") return showcase();
  home();
}
window.addEventListener("hashchange", function(){ q.value = ""; route(); });
q.addEventListener("input", route);

/* Interactions, handled once for the whole page */
app.addEventListener("click", function(e){
  var t = e.target, el;
  if ((el = t.closest(".copy"))){
    var txt = el.closest(".codebox").querySelector("code").textContent;
    try { navigator.clipboard.writeText(txt).then(function(){ el.textContent = "Copied"; setTimeout(function(){ el.textContent = "Copy"; }, 1400); }, function(){}); } catch (err) {}
  } else if ((el = t.closest("[data-tab]"))){
    var box = el.closest(".tabs"), i = +el.getAttribute("data-tab");
    [].forEach.call(box.querySelectorAll("[data-tab]"), function(b){ b.setAttribute("aria-selected", b === el); });
    [].forEach.call(box.querySelectorAll(".panel"), function(p, k){ p.hidden = k !== i; });
  } else if ((el = t.closest(".opt"))){
    var qz = el.closest(".quiz"); if (qz.getAttribute("data-done")) return;
    qz.setAttribute("data-done", "1");
    var ans = +qz.getAttribute("data-answer");
    [].forEach.call(qz.querySelectorAll(".opt"), function(o, k){ if (k === ans) o.classList.add("right"); else if (o === el) o.classList.add("wrong"); });
    var ex = qz.querySelector(".explain"); ex.hidden = false;
    ex.innerHTML = '<b>' + (+el.getAttribute("data-i") === ans ? "Correct. " : "Not quite. ") + '</b>' + ex.innerHTML;
  } else if ((el = t.closest("[data-jump]"))){
    var target = document.getElementById(el.getAttribute("data-jump")); if (target) target.scrollIntoView({behavior:"smooth", block:"start"});
  }
});
route();
