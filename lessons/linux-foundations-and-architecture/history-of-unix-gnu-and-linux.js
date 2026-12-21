/* History of Unix, GNU and Linux lesson. */
addLesson("1.2", {
  blocks: [
    {type:"def", term:"Unix-like system", text:"A system designed around ideas associated with Unix, such as processes, files, permissions and composable command-line tools. “Unix-like” describes a family resemblance; it does not automatically mean certified UNIX."},
    {type:"heading", title:"How the family developed"},
    {type:"table", title:"A short timeline", head:["Period","Milestone","Why it matters"], rows:[
      ["1969","Unix begins at Bell Labs","A compact, multiuser system grows into a family of influential systems."],
      ["1973","Unix is rewritten largely in C","Porting the system to different hardware becomes more practical."],
      ["1983","GNU project is announced","The goal is a complete free Unix-like operating system."],
      ["1991","Linus Torvalds announces Linux","A new kernel begins development and attracts contributors."],
      ["1992","Linux adopts the GPL","The kernel's collaborative development gains a clear copyleft license."]
    ]},
    {type:"text", title:"GNU and Linux fit different parts", text:"The GNU project developed many tools used in Unix-like environments, including compilers and core utilities. Linux began as a kernel. Combining a Linux kernel with GNU programs produced a practical free operating system; modern distributions also include software from many other projects.\n\nThe phrase **GNU/Linux** emphasizes the GNU user-space contribution. People commonly say **Linux** as shorthand for the whole system. Both conventions describe real parts of its history."},
    {type:"text", title:"Why the history is still relevant", text:"The story explains why a modern system is assembled from separately developed projects. The kernel has its own maintainers and release process; GNU tools, system libraries, desktop environments and distribution packages each have different histories and governance. When a command or component changes, its own project is often the best place to find release notes and documentation.\n\nUnix also influenced interfaces and habits that remain useful: small tools that work together, a hierarchical filesystem, multiuser permissions and portable interfaces such as POSIX. Linux shares many of those ideas, but it is not simply a renamed historical Unix. It was independently developed as a Unix-like kernel and grew through public collaboration. Keeping the terms distinct helps describe both technical lineage and the people and projects behind a working system."},
    {type:"compare", title:"Unix, GNU and Linux", left:{title:"Unix", items:["Originated at Bell Labs.","Influenced later operating systems and standards.","UNIX is also a certification and trademark."]}, right:{title:"GNU and Linux", items:["GNU set out to build a free Unix-like system.","Linux is a kernel first announced in 1991.","Distributions combine kernels and user-space projects."]}},
    {type:"points", title:"Keep the timeline straight", items:["Unix predates both GNU and Linux.","GNU began as a project to build a free Unix-like system.","Linux began as a kernel project, not as the GNU project.","A distribution integrates work from many independent communities."]},
    {type:"glossary", title:"Names to know", items:[
      ["Bell Labs","Research organization where the original Unix work began."],
      ["POSIX","A family of standards for compatible operating-system interfaces."],
      ["GNU","A free-software project and collection of system tools."],
      ["Linux","The kernel created by Linus Torvalds and a worldwide community."]
    ]},
    {type:"steps", title:"Trace a project's history", items:["Find the project's official history or release notes.","Check dates against primary project sources.","Separate the kernel, user-space tools and distribution milestones.","Note which claims are facts and which are naming preferences."]},
    {type:"code", title:"Inspect a project's local history", lang:"bash", code:"git log --oneline --decorate -5\ngit show -s --format='%h %ad %s' --date=short HEAD"},
    {type:"note", kind:"tip", text:"Linux is Unix-like, but most Linux distributions are not certified UNIX systems. Similar design does not imply shared code or certification."},
    {type:"resources", items:[{title:"GNU project history", url:"https://www.gnu.org/gnu/gnu-history.html"},{title:"Linux kernel documentation", url:"https://docs.kernel.org/"}]},
    {type:"quiz", question:"What did Linus Torvalds announce in 1991?", options:["The GNU project","The first Linux kernel development announcement","The POSIX standard","The first Bell Labs Unix release"], answer:1, explain:"The Linux kernel project began in 1991; GNU and Unix have earlier, separate histories."}
  ]
});
