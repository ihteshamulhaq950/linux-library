/* BLOCK TEMPLATES. Each block type is a small function: data in, HTML out.
   To invent a new block, call registerBlock("name", function(b){ return "<html>"; })
   and then use { type:"name", ... } in any lesson. */
var LESSONS = {};
function addLesson(id, lesson){ LESSONS[id] = lesson; }

var BLOCKS = {};
function registerBlock(type, fn){ BLOCKS[type] = fn; }

function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
function inline(s){
  return esc(s).replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>")
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,'<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
}
function paras(s){ return String(s).split(/\n\n/).map(function(x){ return "<p>"+inline(x)+"</p>"; }).join(""); }
function title(t, tag){ return t ? "<"+(tag||"h3")+">"+esc(t)+"</"+(tag||"h3")+">" : ""; }
function list(items, tag){ return "<"+(tag||"ul")+">"+items.map(function(i){ return "<li>"+inline(i)+"</li>"; }).join("")+"</"+(tag||"ul")+">"; }
function codebox(label, code){
  return '<div class="codebox"><div class="codehead"><span>'+esc(label||"code")+'</span><button class="copy" type="button">Copy</button></div><pre><code>'+esc(code)+'</code></pre></div>';
}
function renderBlock(b){
  var f = BLOCKS[b.type];
  if (!f) return '<div class="note warn"><p>Unknown block type: <code>'+esc(b.type)+'</code></p></div>';
  try { return f(b); }
  catch (e) { return '<div class="note danger"><p>Block <code>'+esc(b.type)+'</code> is missing a field: '+esc(e.message)+'</p></div>'; }
}
function renderBlocks(arr){ return arr.map(renderBlock).join(""); }

/* ---- Text ---- */
registerBlock("heading", function(b){ return '<h2 class="sec" id="'+(b._id||"")+'">'+esc(b.title)+'</h2>'; });
registerBlock("text",    function(b){ return '<div class="blk">'+title(b.title)+paras(b.text)+'</div>'; });
registerBlock("def",     function(b){ return '<div class="blk def"><p class="term">'+esc(b.term)+'</p>'+paras(b.text)+'</div>'; });
registerBlock("points",  function(b){ return '<div class="blk">'+title(b.title)+list(b.items)+'</div>'; });
registerBlock("steps",   function(b){ return '<div class="blk">'+title(b.title)+list(b.items,"ol")+'</div>'; });
registerBlock("checklist", function(b){
  return '<div class="blk">'+title(b.title)+'<ul class="checks">'+b.items.map(function(i){ return '<li><label><input type="checkbox"> <span>'+inline(i)+'</span></label></li>'; }).join("")+'</ul></div>';
});
registerBlock("note", function(b){
  var k = b.kind || "tip", names = {tip:"Tip",info:"Note",warn:"Careful",danger:"Danger"};
  return '<div class="note '+k+'"><b>'+(b.title||names[k]||"Note")+'</b>'+paras(b.text)+'</div>';
});
registerBlock("glossary", function(b){
  return '<div class="blk">'+title(b.title)+'<dl>'+b.items.map(function(i){ return '<dt>'+esc(i[0])+'</dt><dd>'+inline(i[1])+'</dd>'; }).join("")+'</dl></div>';
});
registerBlock("resources", function(b){
  return '<div class="blk">'+title(b.title||"Keep reading")+'<ul>'+b.items.map(function(i){ return '<li><a href="'+esc(i.url)+'" target="_blank" rel="noopener noreferrer">'+esc(i.title)+'</a></li>'; }).join("")+'</ul></div>';
});

/* ---- Code and terminal ---- */
registerBlock("code", function(b){ return codebox(b.title||b.lang, b.code); });
registerBlock("tabs", function(b){
  return '<div class="blk tabs">'+title(b.title)+'<div class="tabbar" role="tablist">'+b.tabs.map(function(t,i){ return '<button type="button" role="tab" aria-selected="'+(i===0)+'" data-tab="'+i+'">'+esc(t.label)+'</button>'; }).join("")+'</div>'+
    b.tabs.map(function(t,i){ return '<div class="panel" role="tabpanel"'+(i?' hidden':'')+'>'+codebox(t.lang||t.label,t.code)+'</div>'; }).join("")+'</div>';
});
registerBlock("terminal", function(b){
  var lines = String(b.text).split("\n").map(function(l){
    return l.indexOf("$ ")===0 ? '<span class="cmd"><i>$</i> '+esc(l.slice(2))+'</span>' : '<span class="out">'+esc(l)+'</span>';
  }).join("\n");
  return '<div class="codebox term"><div class="codehead"><span>'+esc(b.title||"terminal")+'</span></div><pre>'+lines+'</pre></div>';
});
registerBlock("diagram", function(b){ return '<div class="blk">'+title(b.title)+'<pre class="art">'+esc(b.art)+'</pre>'+(b.caption?'<p class="cap">'+inline(b.caption)+'</p>':'')+'</div>'; });

/* ---- Data ---- */
registerBlock("table", function(b){
  return '<div class="blk tablebox">'+title(b.title)+'<table><thead><tr>'+b.head.map(function(h){ return '<th>'+esc(h)+'</th>'; }).join("")+'</tr></thead><tbody>'+
    b.rows.map(function(r){ return '<tr>'+r.map(function(c){ return '<td>'+inline(c)+'</td>'; }).join("")+'</tr>'; }).join("")+'</tbody></table></div>';
});
registerBlock("compare", function(b){
  function side(s,c){ return '<div class="side '+c+'"><h3>'+esc(s.title)+'</h3>'+list(s.items)+'</div>'; }
  return '<div class="blk">'+title(b.title)+'<div class="cmp">'+side(b.left,"l")+side(b.right,"r")+'</div></div>';
});

/* ---- Interactive ---- */
registerBlock("faq", function(b){
  return '<div class="blk">'+title(b.title||"Questions")+b.items.map(function(i){ return '<details><summary>'+esc(i[0])+'</summary>'+paras(i[1])+'</details>'; }).join("")+'</div>';
});
registerBlock("quiz", function(b){
  return '<div class="blk quiz" data-answer="'+b.answer+'"><h3>Quick check: '+esc(b.question)+'</h3><div class="opts">'+
    b.options.map(function(o,i){ return '<button type="button" class="opt" data-i="'+i+'">'+esc(o)+'</button>'; }).join("")+'</div><p class="explain" hidden>'+inline(b.explain||"")+'</p></div>';
});

/* ---- Layout: place blocks side by side ---- */
registerBlock("row", function(b){ return '<div class="cols" style="--cols:'+(b.cols||b.blocks.length)+'">'+renderBlocks(b.blocks)+'</div>'; });

/* ---- Images ----
   {type:"image", src:"images/<part-slug>/<topic-slug>/name.png", alt:"What the picture shows", caption:"Optional", size:"small|medium|full"}
   Put files in the matching slug-based part/topic folder under images/. alt is required (accessibility). https:// links also work. */
registerBlock("image", function(b){
  if (!b.alt) throw new Error("alt text is required");
  var src = String(b.src || "");
  if (!/^(images\/[\w\-.\/]+|https:\/\/\S+)$/i.test(src)) throw new Error("src must start with images/ or https://");
  return '<figure class="blk img '+esc(b.size || "full")+'"><a href="'+esc(src)+'" target="_blank" rel="noopener noreferrer"><img src="'+esc(src)+'" alt="'+esc(b.alt)+'" loading="lazy" decoding="async"></a>'+
    (b.caption ? '<figcaption>'+inline(b.caption)+'</figcaption>' : '')+'</figure>';
});
