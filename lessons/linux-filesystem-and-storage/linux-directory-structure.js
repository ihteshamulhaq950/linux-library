/* Linux directory structure lesson. Title, summary, level and
   minutes live in data/parts.js. See lessons/examples/showcase.js for every block type. */
addLesson("4.1", {
  blocks: [
    {type:"def", term:"Filesystem Hierarchy Standard (FHS)", text:"A convention that defines what goes where, so every distribution lays out `/` in a familiar way. Everything starts at the root directory `/`."},
    {type:"table", head:["Directory","Purpose"], rows:[["`/etc`","System-wide configuration files"],["`/home`","Personal files of regular users"],["`/var`","Changing data: logs, caches, spools"],["`/usr`","Installed programs and libraries"],["`/tmp`","Temporary files, often cleared on reboot"],["`/proc`, `/sys`","Virtual files exposing kernel and hardware state"],["`/dev`","Device files such as disks and terminals"]]},
    {type:"text", title:"Everything is a file", text:"Disks, terminals and even running-process details appear as files. That is why the same tools (`cat`, `grep`, `ls`) work almost everywhere."},
    {type:"code", title:"Look around", lang:"bash", code:"ls /\nls /etc | head\ndu -sh /var/log        # how big are the logs?\ncat /proc/cpuinfo | head -n 5"},
    {type:"note", kind:"tip", text:"Rule of thumb when troubleshooting: configuration is in `/etc`, logs are in `/var/log`."}
  ]
});
