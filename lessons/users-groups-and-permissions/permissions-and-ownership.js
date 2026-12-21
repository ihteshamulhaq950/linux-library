/* Permissions and ownership lesson. Title, summary, level and
   minutes live in data/parts.js. See lessons/examples/showcase.js for every block type. */
addLesson("5.6", {
  blocks: [
    {type:"def", term:"Permission", text:"A rule on each file saying who may **read** (r), **write** (w) or **execute** (x) it. Rules apply separately to the owner (user), the owner’s group, and everyone else (others)."},
    {type:"table", head:["Number","Symbol","Meaning"], rows:[["4","r--","Read"],["2","-w-","Write"],["1","--x","Execute"],["7","rwx","Read, write, execute"],["6","rw-","Read, write"],["5","r-x","Read, execute"]]},
    {type:"code", title:"Everyday commands", lang:"bash", code:"ls -l report.txt          # -rw-r--r-- 1 alice dev ...\nchmod 640 report.txt      # owner rw, group r, others none\nchmod u+x deploy.sh       # add execute for the owner\nsudo chown alice:dev report.txt\numask                     # default permission mask"},
    {type:"points", title:"Special bits", items:["**SetUID**: run a program as its owner.","**SetGID**: new files inherit the directory’s group.","**Sticky bit**: only a file’s owner can delete it (used on `/tmp`)."]},
    {type:"note", kind:"warn", text:"Avoid `chmod 777`. It gives every user write access. Fix the owner or group instead."}
  ]
});
