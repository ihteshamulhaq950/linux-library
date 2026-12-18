/* Lesson 1: only the content blocks live here. Title, summary, level and
   minutes live in data/parts.js. See lessons/showcase.js for every block type. */
addLesson(1, {
  blocks: [
    {type:"def", term:"Linux", text:"A free, open-source, Unix-like operating system built around the **Linux kernel**, first released by Linus Torvalds in 1991."},
    {type:"points", title:"Why Linux runs most servers", items:["Free to use, with source code anyone can inspect and fix.","Stable enough for machines that run for years.","Fully scriptable and easy to manage remotely over SSH.","Strong support for containers, virtualization and the cloud."]},
    {type:"text", title:"Kernel or distribution?", text:"Strictly, Linux is only the kernel: the part that talks to hardware. A **distribution** such as Ubuntu or Fedora adds the GNU tools, a package manager, an installer and defaults.\n\nThe kernel is licensed under the **GPL**, which lets you run, study, modify and share it, as long as modified versions you distribute stay open too."},
    {type:"table", head:["","Linux","Windows"], rows:[["Cost","Free, open source","Paid, proprietary"],["Main interface","Shell, optional GUI","GUI, PowerShell"],["Filesystem","One tree from `/`","Drive letters like `C:`"]]},
    {type:"code", title:"Inspect your own system", lang:"bash", code:"uname -r            # kernel version\ncat /etc/os-release # which distribution\nhostnamectl         # host and OS summary"},
    {type:"note", kind:"tip", text:"Kernel versions look like 6.x.y. Mainline releases arrive roughly every 9 to 10 weeks; longterm (LTS) kernels get fixes for years."}
  ]
});
