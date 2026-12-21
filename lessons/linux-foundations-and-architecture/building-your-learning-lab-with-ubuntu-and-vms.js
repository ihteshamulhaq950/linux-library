/* Ubuntu virtual-machine lab lesson. */
addLesson("1.10", {
  blocks: [
    {type:"def", term:"Virtual machine (VM)", text:"A software-defined computer whose guest operating system runs with virtual CPUs, memory, storage and devices provided by a hypervisor. A VM lets you practice system administration without installing every experiment directly on your main system."},
    {type:"heading", title:"Plan a small Ubuntu lab"},
    {type:"text", title:"Host, hypervisor and guest", text:"The **host** is your existing computer. A **hypervisor** runs virtual machines; the **guest** is Ubuntu and its virtual hardware. The guest sees its own disk and network adapter, while the hypervisor maps those resources onto the host.\n\nStart modestly: one guest with two virtual CPUs, a few gigabytes of RAM and a dynamically allocated virtual disk is enough for command-line learning. Leave resources for the host and verify current Ubuntu requirements before choosing sizes."},
    {type:"text", title:"Snapshots, images and lab safety", text:"An installation image is a source for creating a guest; it is not the same thing as a VM disk. The virtual disk stores the guest's installed system and data. A snapshot records a point-in-time VM state, but it is not a substitute for an independent backup: snapshots can depend on their original disk files and consume storage as the guest changes.\n\nKeep downloaded images from official sources and verify their published checksums. Give the guest only the memory and CPU it needs; over-allocation can make both the host and guest sluggish. Avoid sharing host folders or devices until you understand the security implications. For network exercises, record whether the VM uses NAT, bridged or host-only networking so you know which machines can reach it."},
    {type:"diagram", title:"A VM lab layout", art:"Physical computer (host)\n+--------------------------------+\n| Hypervisor                     |\n|  +--------------------------+  |\n|  | Ubuntu guest             |  |\n|  | virtual CPU / RAM / disk |  |\n|  +--------------------------+  |\n+--------------------------------+\n          | NAT or bridged network"},
    {type:"steps", title:"Build the first guest", items:["Check that hardware virtualization is enabled and supported.","Download an Ubuntu image from the official Ubuntu site.","Verify the image checksum against the published value.","Create a VM with a modest CPU, memory and disk allocation.","Attach the installer image and complete the guest installation.","Update the guest, take a clean snapshot and record its network mode."]},
    {type:"points", title:"A beginner-friendly layout", items:["Use one Ubuntu guest for command-line practice.","Keep a written note of guest memory, disk and network settings.","Take snapshots before changing boot or networking.","Store backups outside the VM's virtual disk."]},
    {type:"tabs", title:"Inspect existing VM environments", tabs:[
      {label:"VirtualBox", lang:"bash", code:"VBoxManage list vms\nVBoxManage list ostypes"},
      {label:"KVM with libvirt", lang:"bash", code:"virsh list --all\nvirsh net-list --all"}
    ]},
    {type:"code", title:"Check host virtualization flags", lang:"bash", code:"lscpu | grep -i virtualization\ngrep -E -c '(vmx|svm)' /proc/cpuinfo"},
    {type:"table", title:"Network modes", head:["Mode","Typical behavior","Useful for"], rows:[
      ["NAT","Guest shares outbound host connectivity","Safer default for a beginner lab"],
      ["Bridged","Guest appears as a peer on the LAN","Testing services from other LAN devices"],
      ["Host-only","Guest communicates with host or lab peers","Isolated exercises"]
    ]},
    {type:"checklist", title:"Before experimenting", items:["Keep important host data backed up.","Know where VM disks and snapshots are stored.","Use NAT or an isolated network unless exposure is needed.","Take a snapshot before changing boot, storage or network settings."]},
    {type:"note", kind:"warn", text:"A VM is not a security boundary against every host or hypervisor vulnerability. Do not run untrusted images on a computer containing data you cannot risk."},
    {type:"resources", items:[{title:"Ubuntu downloads", url:"https://ubuntu.com/download/desktop"},{title:"Ubuntu installation tutorial", url:"https://ubuntu.com/tutorials/install-ubuntu-desktop"}]},
    {type:"quiz", question:"What is the guest in a VM lab?", options:["The computer running the hypervisor","The virtual operating system inside the VM","The Ubuntu download checksum","The host network adapter"], answer:1, explain:"The guest is the operating system running inside the virtual machine."}
  ]
});
