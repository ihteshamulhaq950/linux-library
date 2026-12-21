/* Introduction to Linux lesson. Title, summary, level and
   minutes live in data/parts.js. See lessons/examples/showcase.js for every block type. */
addLesson("1.1", {
  blocks: [
    {type:"def", term:"Linux", text:"Linux is an open-source operating-system kernel: the privileged core that manages hardware and provides services to programs. In everyday speech, “Linux” often means a complete operating system built around that kernel."},
    {type:"heading", title:"Kernel, tools and distribution"},
    {type:"text", title:"What you install", text:"A **distribution** combines the Linux kernel with user-space programs, libraries, an installer, package repositories and default settings. Ubuntu, Debian, Fedora and Arch are different distributions, not different kernels by definition.\n\nGNU provides many foundational tools, but distributions can include software from many projects. Android also uses the Linux kernel while providing a different user-space platform."},
    {type:"text", title:"Why the distinction matters", text:"When someone says a system is “Linux,” ask which layer they mean. A kernel update changes the core that schedules work and talks to hardware. A distribution upgrade may also change libraries, desktop applications, configuration defaults and package versions. The same kernel can support many user spaces, and a single distribution can offer several kernels or desktop sessions.\n\nThis vocabulary also makes troubleshooting more precise. If a device fails, check whether the kernel detects it; if a command is missing, check the user-space package set; if a feature behaves differently, compare distribution configuration and release versions. Commands such as `uname` identify the running kernel, while `/etc/os-release` describes the distribution. Neither command alone explains every installed component, but together they provide useful first evidence."},
    {type:"compare", title:"Kernel vs distribution", left:{title:"Kernel", items:["Schedules processes and handles interrupts.","Provides memory, device and filesystem interfaces.","Runs in privileged mode."]}, right:{title:"Distribution", items:["Packages a kernel with programs and libraries.","Chooses defaults, release policy and repositories.","Provides a complete installable system."]}},
    {type:"diagram", title:"A simplified Linux system", art:"Applications and shells\n          |\nLibraries and system tools\n          |\n     Linux kernel\n          |\n   Hardware devices", caption:"A program usually reaches hardware through libraries and kernel interfaces, not by controlling a device directly."},
    {type:"row", cols:2, blocks:[
      {type:"points", title:"Why people use Linux", items:["Runs on servers, desktops, phones, routers and embedded devices.","Can be inspected, modified and redistributed under its component licenses.","Offers strong automation and remote administration tools."]},
      {type:"checklist", title:"Remember", items:["Linux names the kernel, not one single product.","A distribution supplies the surrounding system.","Different distributions can share the same upstream kernel."]}
    ]},
    {type:"code", title:"Identify your running system", lang:"bash", code:"uname -r\ncat /etc/os-release\nps -p 1 -o comm="},
    {type:"terminal", title:"Example output", text:"$ uname -r\n6.8.0-example\n$ . /etc/os-release; printf '%s\\n' \"$PRETTY_NAME\"\nExample Linux distribution"},
    {type:"note", kind:"info", text:"The Linux kernel is released under GPL-2.0-only. A distribution contains many components with their own licenses, so do not assume every package uses the kernel's license."},
    {type:"resources", items:[{title:"Linux kernel documentation", url:"https://docs.kernel.org/"},{title:"Linux kernel source and releases", url:"https://www.kernel.org/"}]},
    {type:"quiz", question:"Which statement is most accurate?", options:["Linux is one complete desktop product.","Linux is the kernel used by many complete systems.","Every Linux distribution uses identical packages.","The Linux kernel is a package manager."], answer:1, explain:"The kernel is shared by many distributions, each of which assembles its own user-space system."}
  ]
});
