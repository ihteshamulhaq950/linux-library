/* Linux system architecture lesson. */
addLesson("1.11", {
  blocks: [
    {type:"def", term:"Linux system architecture", text:"The arrangement of hardware, kernel services, system processes, libraries and applications that work together to provide a usable computer. The kernel is central, but it is only one part of a complete Linux system."},
    {type:"heading", title:"From power-on to user programs"},
    {type:"diagram", title:"A simplified system stack", art:"Applications and user sessions\n              |\nLibraries, shell and system tools\n              |\nInit system and background services\n              |\nLinux kernel: processes, memory, VFS, drivers\n              |\nCPU, RAM, storage and devices", caption:"The layers are a useful model; real systems also include firmware, boot components and container or compatibility layers."},
    {type:"text", title:"Startup and steady state", text:"A computer begins with firmware that initializes hardware and selects a boot path. A bootloader or firmware interface loads a kernel and, commonly, an initial RAM filesystem. The kernel initializes memory and devices, mounts the real root filesystem, then starts the first user-space process. On many distributions this is `systemd`, but Linux systems can use other init implementations.\n\nAfter startup, services run in user space and communicate through kernel interfaces. A web server may accept a socket, read configuration from a filesystem and use memory managed by the kernel. This layered model helps narrow troubleshooting: firmware problems occur before the kernel starts; a missing service is usually a user-space or configuration issue; a driver problem sits closer to the kernel and hardware."},
    {type:"table", title:"Layers at a glance", head:["Layer","Examples","Responsibility"], rows:[
      ["Hardware","CPU, RAM, SSD, NIC","Physical computation and I/O"],
      ["Kernel","Scheduler, VFS, drivers","Protected resource management"],
      ["System services","systemd units, logging","Long-running system functions"],
      ["User space","Shell, libraries, applications","Interactive work and application logic"]
    ]},
    {type:"points", title:"Three architecture principles", items:["Processes normally run in user space with restricted privileges.","The kernel mediates access to shared hardware and kernel objects.","User-space services can be replaced without replacing the kernel design."]},
    {type:"glossary", title:"Architecture vocabulary", items:[
      ["User space","Memory and execution context for ordinary programs."],
      ["Kernel space","Privileged context where the Linux kernel executes."],
      ["VFS","Virtual filesystem layer that gives applications a common file interface."],
      ["PID 1","The first user-space process, commonly an init system such as systemd."]
    ]},
    {type:"code", title:"Inspect important layers", lang:"bash", code:"uname -r\nps -p 1 -o pid,comm=\nfindmnt /\nls -l /dev/null"},
    {type:"row", cols:2, blocks:[
      {type:"steps", title:"Trace one question", items:["Name the resource involved.","Find the user-space command or service.","Identify the kernel interface it relies on.","Check logs or status at the layer that owns the failure."]},
      {type:"checklist", title:"Keep the model useful", items:["Do not confuse a shell with the kernel.","Treat systemd as common, not mandatory on every Linux system.","Use observations from the current host, not assumptions."]}
    ]},
    {type:"note", kind:"info", text:"Containers share the host kernel while isolating selected resources. A virtual machine normally boots its own guest kernel."},
    {type:"resources", items:[{title:"Linux kernel documentation", url:"https://docs.kernel.org/"},{title:"systemd documentation", url:"https://www.freedesktop.org/wiki/Software/systemd/"}]},
    {type:"quiz", question:"Which layer normally schedules processes onto CPU cores?", options:["A desktop theme","The Linux kernel scheduler","The package repository","The bootloader after startup"], answer:1, explain:"The kernel scheduler chooses among runnable tasks while the system is operating."}
  ]
});
