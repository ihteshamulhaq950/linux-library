/* THE TEMPLATE SHOWCASE: one short blog that uses every block type.
   Copy any block from here into a real lesson. */
addLesson("showcase", {
  title: "How Linux Boots: a template showcase",
  summary: "One short blog that uses every block type, so you can see what each one looks like.",
  level: "Beginner", minutes: 6, tags: ["boot","template"],
  blocks: [
    {type:"heading", title:"1. The big picture"},
    {type:"def", term:"Boot process", text:"The chain of steps from pressing the power button to a working login prompt. Each stage loads the next one, until the kernel and `systemd` are in charge."},
    {type:"text", title:"A short blog paragraph", text:"Think of booting as a relay race. The **firmware** wakes up the hardware, the **bootloader** finds the kernel, and the **kernel** starts the first process.\n\nLinks work too: see the [Linux kernel archive](https://www.kernel.org) for releases."},
    {type:"diagram", title:"Boot chain", art:"Power on\n   |\n   v\nFirmware (BIOS / UEFI)  -- POST, finds boot device\n   |\n   v\nBootloader (GRUB)       -- loads kernel + initramfs\n   |\n   v\nKernel                  -- mounts root filesystem\n   |\n   v\nsystemd (PID 1)         -- starts services, then login", caption:"Each arrow is a hand-off. If one stage fails, later stages never run."},
    {type:"image", src:"images/examples/boot-chain.svg", alt:"Five boxes in a row: firmware, bootloader, kernel, systemd and login, joined by arrows.", caption:"An image block. Topic images belong in their matching part/topic folder; size can be small, medium or full.", size:"medium"},

    {type:"heading", title:"2. Key ideas"},
    {type:"row", cols:2, blocks:[
      {type:"points", title:"Remember these", items:["UEFI replaced legacy BIOS on modern machines.","GRUB is the most common bootloader.","`initramfs` is a tiny temporary root filesystem.","`systemd` always runs as **PID 1**."]},
      {type:"checklist", title:"Before you move on", items:["I can name the four boot stages.","I know what PID 1 is.","I can find boot logs with `journalctl -b`."]}
    ]},
    {type:"glossary", title:"Glossary", items:[["POST","Power-on self-test run by the firmware."],["GPT","Modern partition table used with UEFI."],["initramfs","Temporary root filesystem used early in boot."]]},
    {type:"compare", title:"BIOS vs UEFI", left:{title:"UEFI (modern)", items:["Boots from GPT disks over 2 TB","Fast, with Secure Boot support","Graphical setup menus"]}, right:{title:"Legacy BIOS", items:["Limited to MBR disks of 2 TB","Slower and older design","Text-only setup"]}},

    {type:"heading", title:"3. Hands-on"},
    {type:"steps", title:"Inspect your own boot", items:["Open a terminal.","Run the commands below.","Look for the kernel line and the first service that started."]},
    {type:"tabs", title:"Same task, different distributions", tabs:[
      {label:"Ubuntu / Debian", lang:"bash", code:"sudo update-grub\nls /boot"},
      {label:"RHEL / Fedora", lang:"bash", code:"sudo grub2-mkconfig -o /boot/grub2/grub.cfg\nls /boot"}
    ]},
    {type:"code", title:"Boot timing", lang:"bash", code:"systemd-analyze          # total boot time\nsystemd-analyze blame    # slowest services first"},
    {type:"terminal", title:"Example output", text:"$ systemd-analyze\nStartup finished in 3.2s (kernel) + 9.8s (userspace) = 13.0s\n$ uname -r\n6.8.0-generic"},
    {type:"table", title:"Where to look when boot fails", head:["Symptom","Check","Tool"], rows:[["Black screen after logo","Kernel or driver issue","`dmesg`, rescue mode"],["Drops to `grub>` prompt","Missing GRUB config","`grub-install`"],["Hangs on a service","Slow or failed unit","`systemctl status`"]]},

    {type:"heading", title:"4. Watch out"},
    {type:"note", kind:"tip", text:"Press `Esc` or `Shift` at boot to open the GRUB menu and pick an older kernel."},
    {type:"note", kind:"info", text:"Cloud images often skip the GRUB menu entirely to boot faster."},
    {type:"note", kind:"warn", text:"Editing `/boot/grub/grub.cfg` by hand is overwritten on the next update. Change `/etc/default/grub` instead."},
    {type:"note", kind:"danger", title:"Danger", text:"Running `grub-install` on the wrong disk can leave a machine unbootable. Check `lsblk` first."},

    {type:"heading", title:"5. Test yourself"},
    {type:"quiz", question:"Which program is PID 1 on a modern Linux system?", options:["bash","systemd","GRUB","initramfs"], answer:1, explain:"`systemd` is started by the kernel and manages all other services."},
    {type:"faq", title:"Common questions", items:[["Do I need GRUB on a VM?","Often not. Many cloud and KVM setups load the kernel directly.\n\nYou only need it when the guest boots like a physical PC."],["What is a kernel panic?","The kernel hit an error it cannot recover from and stopped. Check the last log lines and the kernel version."]]},
    {type:"resources", items:[{title:"systemd documentation", url:"https://systemd.io"},{title:"Linux kernel archive", url:"https://www.kernel.org"}]}
  ]
});
