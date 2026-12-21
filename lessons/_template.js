/* LESSON TEMPLATE. Not loaded by the site. Copy this file to
   lessons/<part-slug>/<topic-slug>.js, set the topic ID below, and fill in the blocks.
   Title, summary, level and minutes go in data/parts.js, not here.
   Every block type is demonstrated in lessons/examples/showcase.js. */
addLesson("1.1", {
  blocks: [
    {type:"def", term:"The main concept", text:"One to three sentences that define it."},
    {type:"heading", title:"How it works"},
    {type:"points", title:"Key points", items:["First idea.","Second idea.","Third idea."]},
    {type:"code", title:"Try it", lang:"bash", code:"command --option\nsecond-command"},
    {type:"table", head:["Item","Meaning"], rows:[["`one`","First"],["`two`","Second"]]},
    {type:"note", kind:"tip", text:"One useful takeaway."},
    {type:"quiz", question:"A question to check understanding?", options:["Wrong","Right","Wrong","Wrong"], answer:1, explain:"Why the answer is right."}
  ]
});
