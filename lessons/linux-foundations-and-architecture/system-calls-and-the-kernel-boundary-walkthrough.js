/* System-call walkthrough lesson. */
addLesson("1.12", {
  blocks: [
    {type:"def", term:"System call", text:"A defined entry point through which a user-space program requests a service from the kernel, such as reading a file, creating a process or sending data through a socket."},
    {type:"heading", title:"Follow a file read"},
    {type:"text", title:"From library call to kernel result", text:"A program may call a library function such as `open()` or `read()`. The library wrapper follows the platform's system-call ABI, placing a syscall number and arguments where the kernel expects them, then entering privileged mode.\n\nThe kernel validates the request, checks permissions and performs or rejects the operation. It returns a result; failures are commonly reported to user space through an error value such as `EACCES`. A library wrapper often translates that result into a familiar return value and `errno`."},
    {type:"text", title:"Descriptors and errors", text:"A file descriptor is a small integer in a process table that refers to an open file, pipe, socket or another I/O object. The descriptor itself is not a pathname. Opening a path asks the filesystem layer to resolve names and permissions; after a successful open, later reads use the returned descriptor. This is why a trace shows the path in `openat()` and a number in `read()`.\n\nSystem calls are part of a stable interface, but their low-level ABI differs by architecture. Most application developers use a language runtime or C library rather than issuing raw syscall instructions. This keeps code portable and lets the library provide consistent error handling. `strace` is valuable because it observes the calls made by one process without requiring you to write assembly or kernel code."},
    {type:"diagram", title:"System-call path", art:"Application calls read()\n          |\nLibrary wrapper prepares ABI arguments\n          |\nCPU enters kernel mode\n          |\nKernel validates fd, buffer and access\n          |\nDriver / filesystem performs the read\n          |\nReturn byte count or error to user space"},
    {type:"code", title:"Trace a harmless file read", lang:"bash", code:"strace -e trace=openat,read,close cat /etc/hostname"},
    {type:"terminal", title:"Illustrative trace", text:"openat(AT_FDCWD, \"/etc/hostname\", O_RDONLY) = 3\nread(3, \"lab-host\\n\", 4096) = 9\nclose(3) = 0"},
    {type:"table", title:"What a trace shows", head:["Trace detail","Meaning"], rows:[
      ["`openat(...) = 3`","The kernel returned file descriptor 3."],
      ["`read(3, ..., 4096) = 9`","Nine bytes were copied to the program."],
      ["`close(3) = 0`","The descriptor was closed successfully."],
      ["`= -1 EACCES`","The operation failed with a permission error."]
    ]},
    {type:"compare", title:"Library function vs system call", left:{title:"Library function", items:["Convenient user-space API.","May validate or transform arguments.","Can perform work without entering the kernel."]}, right:{title:"System call", items:["Kernel ABI entry point.","Runs a requested privileged operation.","Versioned and maintained for compatibility."]}},
    {type:"points", title:"Read a trace carefully", items:["The syscall name describes the requested operation.","Arguments show what the process asked the kernel to use.","The return value indicates success or failure.","Trace output is specific to that run and environment."]},
    {type:"note", kind:"warn", text:"Traces can reveal filenames, arguments and environment details. Review output before sharing it, and do not trace sensitive workloads casually."},
    {type:"faq", title:"Common questions", items:[
      ["Is every C library function a system call?","No. Many functions are implemented entirely in user space or call other functions."],
      ["Why can `strace` output differ?","Kernel versions, libraries, filesystems, permissions and program behavior all affect the calls observed."]
    ]},
    {type:"resources", items:[{title:"strace manual", url:"https://strace.io/"},{title:"Linux man-pages project", url:"https://www.kernel.org/doc/man-pages/"}]},
    {type:"quiz", question:"What does a system call provide?", options:["A way to bypass permission checks","A controlled request from user space to the kernel","A package installation format","A desktop graphics protocol"], answer:1, explain:"System calls form a controlled boundary through which programs request kernel services."}
  ]
});
