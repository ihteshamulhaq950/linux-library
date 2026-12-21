# Prompt template: write a lesson with AI

Copy everything between the lines, fill in the three [BRACKETS], and paste it to any AI.
It returns two small pieces:
  A. the lesson file: save it under `lessons/<part-slug>/<topic-slug>.js` (for example, `lessons/linux-filesystem-and-storage/linux-directory-structure.js`)
  B. one manifest line: it replaces (or is added as) that topic's line in `data/parts.js`
Reload the page. Only that lesson file is fetched when someone opens the topic.

------------------------------------------------------------

You are writing one short technical lesson for a Linux learning site.
Return TWO code blocks and nothing else (no explanation).

TOPIC ID: [part.topic, e.g. 4.3]
TOPIC TITLE: [e.g. Disk and Block Device Management]
SUBTOPICS TO COVER: [paste the bullet list from my roadmap]

OUTPUT FORMAT (exactly this shape):

BLOCK A, the full lesson file (blocks only):
addLesson("4.3", {
  blocks: [ ...blocks... ]
});

BLOCK B, one manifest entry to paste into data/parts.js:
{id:"4.3", title:"Disk and Block Device Management", ready:true, summary:"One sentence, under 110 characters.", level:"Beginner", minutes:5, tags:["storage"]},
(keep the topic ID consistent in both places. level is Beginner, Intermediate or Advanced; minutes is an honest reading time from 3 to 7)

AVAILABLE BLOCKS (use only these, in this exact shape):
{type:"heading",   title:"Section name"}
{type:"def",       term:"Term", text:"Definition in 1 to 3 sentences."}
{type:"text",      title:"Heading", text:"Short paragraph.\n\nSecond paragraph."}
{type:"points",    title:"Key points", items:["...","..."]}
{type:"steps",     title:"Do this", items:["...","..."]}
{type:"checklist", title:"Before you move on", items:["...","..."]}
{type:"glossary",  title:"Glossary", items:[["Term","Meaning"],["Term","Meaning"]]}
{type:"code",      title:"Label", lang:"bash", code:"line1\nline2"}
{type:"tabs",      title:"Per distro", tabs:[{label:"Ubuntu / Debian", lang:"bash", code:"..."},{label:"RHEL / Fedora", lang:"bash", code:"..."}]}
{type:"terminal",  title:"Example output", text:"$ command\noutput line"}
{type:"table",     title:"Title", head:["A","B"], rows:[["x","y"]]}
{type:"compare",   title:"A vs B", left:{title:"A", items:["..."]}, right:{title:"B", items:["..."]}}
{type:"diagram",   title:"Flow", art:"ASCII art with \n line breaks", caption:"One line."}
{type:"note",      kind:"tip|info|warn|danger", text:"One or two sentences."}
{type:"quiz",      question:"...", options:["a","b","c","d"], answer:1, explain:"Why."}   // answer = index, starting at 0
{type:"faq",       title:"Common questions", items:[["Question?","Answer."]]}
{type:"image",     src:"images/linux-filesystem-and-storage/disk-and-block-device-management/name.png", alt:"What the picture shows", caption:"Optional.", size:"medium"}   // only if I provide the image file name
{type:"row",       cols:2, blocks:[ ...two blocks side by side... ]}

STRUCTURE TO FOLLOW:
1. Start with one "def" block for the main concept.
2. Add 1 or 2 "heading" blocks, then the lesson body in sections.
3. Include at least: one "points", one "code" or "terminal", one "table" or "compare", one "note", and ends with one "quiz".
4. Cover the subtopics above, but stay short: 8 to 14 blocks, about 600 to 900 words in total.

RULES:
- Be technically accurate. If you are not sure of a fact, command or flag, leave it out.
- Prefer commands that are safe to run. Put destructive commands only in a "note" with kind "danger" and say what they destroy.
- Use `backticks` for commands and file paths inside text, and **bold** for key terms.
- Inside strings, write line breaks as \n and escape double quotes as \".
- No markdown outside the strings. No HTML. No images. No emojis.
- Plain, friendly English. Short sentences. Explain why before how.
------------------------------------------------------------
