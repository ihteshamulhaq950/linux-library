/* Operating-system fundamentals lesson. */
addLesson("1.3", {
  blocks: [
    {type:"def", term:"Operating system", text:"Software that manages a computer's resources and provides controlled services to applications. Linux supplies the kernel part of that system: process scheduling, memory management, device access and core interfaces."},
    {type:"heading", title:"Four jobs of the kernel"},
    {type:"text", title:"From a program to a device", text:"Applications normally run with limited privileges. When they need a protected operation, they request a service through a **system call**. The kernel checks the request, coordinates access and returns a result. This boundary helps isolate programs and keep shared hardware manageable."},
    {type:"text", title:"Processes, memory and I/O in practice", text:"A **process** is a running program with its own execution state, credentials and virtual address space. The scheduler chooses which runnable process gets CPU time; it does not promise that every process runs continuously. The kernel maps virtual memory to physical pages and enforces access rules, so one ordinary process cannot simply read another process's private memory.\n\nI/O has several stages. A filesystem interprets a path, checks permissions and maps it to storage operations; a driver communicates with the relevant device. Data may be cached, queued or buffered, so a command returning does not always mean every byte has reached physical media. Network devices follow a similar pattern through sockets and network protocols. When investigating performance, separate the symptom—high CPU, low available memory or slow storage—from the layer that may be responsible."},
    {type:"image", src:"images/linux-foundations-and-architecture/operating-system-fundamentals-kernel-processes-memory-and-i-o/kernel-boundary.svg", alt:"Applications above a system-call boundary, kernel subsystems in the middle, and hardware below.", caption:"User programs request kernel services; the kernel mediates access to hardware.", size:"full"},
    {type:"diagram", title:"A process uses the system", art:"Process A ----\\\n              +--> scheduler --> CPU\nProcess B ----/\n     |\n     +--> virtual memory --> RAM\n     |\n     +--> system call --> kernel driver --> device", caption:"The kernel arbitrates shared resources so processes do not need to control hardware directly."},
    {type:"row", cols:2, blocks:[
      {type:"points", title:"Kernel responsibilities", items:["Schedule runnable processes on available CPUs.","Give each process a virtual address space.","Provide filesystems and device-driver interfaces."]},
      {type:"checklist", title:"Observe safely", items:["Use read-only commands for inspection.","Treat process IDs as temporary values.","Remember that tools show a snapshot, not permanent state."]}
    ]},
    {type:"table", title:"Core concepts", head:["Concept","Kernel role","Useful observation"], rows:[
      ["Process","Schedules execution and handles signals","`ps`"],
      ["Memory","Maps virtual addresses to physical pages","`free -h`"],
      ["I/O","Moves data through filesystems and drivers","`findmnt`, `lsblk`"],
      ["CPU","Shares processor time among runnable tasks","`top`"]
    ]},
    {type:"code", title:"Inspect a Linux system", lang:"bash", code:"ps -p 1 -o pid,comm=\nfree -h\nfindmnt -T /etc/hostname\nlsblk"},
    {type:"terminal", title:"Illustrative process output", text:"$ ps -p 1 -o pid,comm=\n    1 systemd\n$ findmnt -T /etc/hostname\nTARGET SOURCE FSTYPE OPTIONS\n/      /dev/vda2 ext4   rw,relatime"},
    {type:"glossary", title:"Key terms", items:[
      ["Process","A running instance of a program with its own execution state."],
      ["Virtual memory","Per-process address space translated and managed by the kernel."],
      ["Driver","Kernel code that communicates with a device or device class."],
      ["Scheduler","Kernel component that selects which runnable task uses a CPU."]
    ]},
    {type:"resources", items:[{title:"Linux process documentation", url:"https://docs.kernel.org/scheduler/"},{title:"Linux memory management documentation", url:"https://docs.kernel.org/admin-guide/mm/"}]},
    {type:"note", kind:"info", text:"The output above is illustrative. Device names, process 1 and filesystem details differ between machines and containers."},
    {type:"quiz", question:"Why does an application use a system call for protected I/O?", options:["To bypass the kernel","To ask the kernel to validate and perform a controlled operation","To turn a process into a device driver","To make virtual memory physical"], answer:1, explain:"System calls provide a controlled boundary between unprivileged programs and kernel-managed resources."}
  ]
});
