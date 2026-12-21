/* Home-lab distribution selection lesson. */
addLesson("1.7", {
  blocks: [
    {type:"def", term:"Home-lab distribution", text:"A Linux distribution chosen to help you learn or run experiments on personal hardware. The best fit is the one whose lifecycle, documentation and hardware support match your goals."},
    {type:"heading", title:"Choose for the job, not the logo"},
    {type:"text", title:"Start with your learning goal", text:"If you want to practice server administration, prioritize predictable updates, clear documentation and easy access to a supported virtual machine image. If you want to test new desktop or development technologies, a faster-moving release may expose them sooner. If your main goal is learning Linux fundamentals, almost any maintained distribution with a working shell can teach the core concepts.\n\nWrite down constraints before comparing screenshots: available memory, disk space, wireless chipset, graphics hardware, required applications and how much time you can spend maintaining the system. Decide whether this is a disposable guest or a daily-use machine. That distinction changes the acceptable risk. A host should favor a support policy and recovery plan you can maintain; a throwaway VM can be used to explore less familiar release models."},
    {type:"compare", title:"Three common starting points", left:{title:"Ubuntu LTS / Debian Stable", items:["Predictable release lifecycle.","Large documentation and community footprint.","Useful for server and administration practice."]}, right:{title:"Fedora Workstation", items:["Newer platform packages arrive sooner.","Good desktop integration and developer tooling.","Useful for learning current Linux technologies."]}},
    {type:"table", title:"Questions to ask", head:["Need","What to verify"], rows:[
      ["Reliable host","Supported update window and recovery method"],
      ["Desktop use","Wi-Fi, graphics and suspend support on your hardware"],
      ["Containers","Kernel features and required container tools"],
      ["Small server","Memory use, security updates and remote administration"],
      ["Course material","Whether commands match the tutorials you plan to follow"]
    ]},
    {type:"steps", title:"Evaluate before committing", items:["Write down what the machine must do.","Check the official hardware and installation notes.","Run a live image or virtual-machine trial.","Test networking, audio, graphics and sleep if relevant.","Confirm how security and version upgrades are delivered.","Keep a recovery path and a backup before replacing an existing system."]},
    {type:"points", title:"Good selection signals", items:["The release is currently supported.","Your hardware works in the live test.","The project documents upgrades and security fixes.","The package ecosystem includes the tools you plan to learn."]},
    {type:"code", title:"Collect basic hardware facts", lang:"bash", code:"uname -m\nlscpu | head\nfree -h\nlsblk"},
    {type:"row", cols:2, blocks:[
      {type:"checklist", title:"A sensible first lab", items:["Use a supported release.","Keep experiments in a VM when possible.","Take a snapshot before risky changes.","Record commands and outcomes."]},
      {type:"note", kind:"info", text:"A VM is a safe place to learn many administration tasks, but it does not perfectly reproduce physical GPUs, Wi-Fi cards or firmware behavior."}
    ]},
    {type:"glossary", title:"Selection terms", items:[
      ["LTS","A release marked for an extended support period by its project or vendor."],
      ["Live image","A bootable environment that runs without first installing to disk."],
      ["Snapshot","A saved VM state that can help roll back a lab experiment."]
    ]},
    {type:"faq", title:"Common questions", items:[
      ["Should a beginner start with the hardest distribution?","No. Choose a system that lets you focus on the concepts you want to learn."],
      ["Can I change later?","Yes. Keep personal files backed up and document your setup so migration is manageable."]
    ]},
    {type:"resources", items:[{title:"Ubuntu downloads", url:"https://ubuntu.com/download"},{title:"Debian installation guide", url:"https://www.debian.org/releases/stable/installmanual"},{title:"Fedora documentation", url:"https://docs.fedoraproject.org/"}]},
    {type:"quiz", question:"Which factor is most useful when selecting a lab distribution?", options:["Which name appears most often online","Whether its support policy and hardware fit your goals","Whether it has the most packages","Whether every command matches every tutorial"], answer:1, explain:"A practical match for your hardware, learning goals and maintenance expectations matters most."}
  ]
});
