/* Kernel release and support lesson. */
addLesson("1.8", {
  blocks: [
    {type:"def", term:"Kernel release cycle", text:"The process by which the upstream Linux project develops, tests and publishes kernel versions. Distributions then select, configure and maintain kernels for their own releases."},
    {type:"heading", title:"Upstream releases and distribution support"},
    {type:"text", title:"Two related timelines", text:"Upstream development moves through merge windows, release candidates and stable releases. Mainline releases commonly arrive about every nine to ten weeks, but schedules can vary. Some versions are designated longterm (LTS) and receive maintenance from kernel maintainers for a published period.\n\nA distribution may ship an older-looking base version while backporting security and bug fixes. Its support policy is separate from the upstream kernel's schedule, so check the distribution's lifecycle documentation."},
    {type:"text", title:"How a change reaches users", text:"After a stable kernel release, maintainers may publish fixes for serious regressions or security issues. Distributions select patches, configure features and build packages for their supported hardware and user space. Vendors may maintain additional branches for their products. As a result, there is no single update path for every Linux machine.\n\nFor a managed server, prioritize the distribution's security notices and supported update process. For a development workstation, you may value newer hardware enablement, but still need a rollback plan. Embedded products can have a separate vendor lifecycle. Record the running kernel, package origin and distribution release when reporting a problem; the string from `uname -r` is only one part of that record."},
    {type:"table", title:"Which version are you seeing?", head:["Source","What it tells you","What it does not guarantee"], rows:[
      ["`uname -r`","Kernel currently running","That it is the newest upstream release"],
      ["Distribution package metadata","Available package version and origin","That it is installed or running"],
      ["Upstream kernel.org","Upstream release status","Your distribution's support end date"]
    ]},
    {type:"code", title:"Inspect the running kernel", lang:"bash", code:"uname -r\ncat /proc/version\ncat /etc/os-release"},
    {type:"terminal", title:"Example version string", text:"$ uname -r\n6.8.0-40-generic\n$ cat /proc/version\nLinux version 6.8.0-40-generic ..."},
    {type:"compare", title:"Upstream vs distribution kernel", left:{title:"Upstream", items:["Tracks the kernel project's release series.","Provides source, release notes and maintenance status.","Useful for understanding the development line."]}, right:{title:"Distribution build", items:["Configured and packaged for a distribution.","May include backports and vendor patches.","Supported according to the distribution's policy."]}},
    {type:"steps", title:"Check whether an update is supported", items:["Identify the distribution and release.","Read its kernel and security-support policy.","Check the package origin and installed version.","Use the supported update mechanism for that distribution.","Keep a known-good boot option when the platform provides one."]},
    {type:"points", title:"A sensible update policy", items:["Apply security updates through trusted repositories.","Read release notes for hardware or driver changes.","Test important workloads after a kernel upgrade.","Keep a recovery route before rebooting remote systems."]},
    {type:"note", kind:"warn", text:"Do not install an arbitrary kernel just because its version number is higher. Compatibility, security updates and recovery procedures matter."},
    {type:"faq", title:"Common questions", items:[
      ["Does LTS mean every distribution supports it for the same time?","No. Upstream maintenance and distribution support are separate commitments."],
      ["Why does my kernel version contain extra text?","Distributions add release, build and configuration identifiers to their package versions."]
    ]},
    {type:"resources", items:[{title:"Linux kernel releases", url:"https://www.kernel.org/"},{title:"Kernel development process", url:"https://docs.kernel.org/process/"}]},
    {type:"quiz", question:"A distribution kernel looks older than upstream. What should you check first?", options:["Assume it has no fixes","Check the distribution's package and security policy","Replace it immediately with mainline","Remove the version suffix"], answer:1, explain:"Distributions may backport fixes while maintaining a kernel based on an older upstream version."}
  ]
});
