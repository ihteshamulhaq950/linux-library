/* Linux distributions lesson. */
addLesson("1.6", {
  blocks: [
    {type:"def", term:"Linux distribution", text:"An installable operating-system release that combines a Linux kernel with user-space software, package management, repositories, configuration defaults and a release or support policy."},
    {type:"heading", title:"Families and release choices"},
    {type:"text", title:"A distribution is an integrated system", text:"Distributions select and test packages together, publish updates, and provide installation and support tools. Some build on another distribution; others maintain their own package ecosystem. A familiar desktop can run on very different release and administration models."},
    {type:"text", title:"Packages and repositories", text:"A **package manager** resolves dependencies, downloads signed package metadata and records installed software. Repositories are curated sources of packages; their trust settings and update cadence are part of the distribution's security model. A package from an unofficial repository may be newer, but it may have different maintenance and provenance guarantees.\n\nPackage formats are not the same as distribution families. A distribution can support more than one packaging format, and tools such as Flatpak or Snap may provide applications across multiple systems. For system administration, learn the native package manager first because it integrates with the operating system's updates and dependency database. Before adding a repository, check who operates it, how signing keys are managed and whether it supports your exact release."},
    {type:"table", title:"Common ecosystem patterns", head:["Example","Package tools","Typical emphasis"], rows:[
      ["Debian","`apt`, `dpkg`","Stable releases and a broad package archive"],
      ["Ubuntu","`apt`, `dpkg`","Regular releases, with selected LTS releases"],
      ["Fedora","`dnf`, `rpm`","Frequent delivery of newer platform technologies"],
      ["RHEL family","`dnf`, `rpm`","Enterprise lifecycle and vendor support options"],
      ["Arch Linux","`pacman`","Rolling release and user-managed configuration"]
    ]},
    {type:"compare", title:"Fixed release vs rolling release", left:{title:"Fixed release", items:["Packages are grouped into a named release.","Updates are delivered within that release's policy.","Upgrades between major releases are planned events."]}, right:{title:"Rolling release", items:["The installed system receives continuous package updates.","There are no equivalent periodic major-release upgrades.","Users should follow project update guidance closely."]}},
    {type:"tabs", title:"Identify a package without installing it", tabs:[
      {label:"Ubuntu / Debian", lang:"bash", code:"cat /etc/os-release\napt-cache policy curl"},
      {label:"Fedora / RHEL", lang:"bash", code:"cat /etc/os-release\ndnf info curl"},
      {label:"Arch Linux", lang:"bash", code:"cat /etc/os-release\npacman -Si curl"}
    ]},
    {type:"terminal", title:"Example system identity", text:"$ . /etc/os-release; printf '%s\\n' \"$ID $VERSION_ID\"\nfedora 40"},
    {type:"points", title:"How to compare releases", items:["Check the lifecycle and security-update policy.","Check whether packages are curated, rolling or fixed to a release.","Check official upgrade and rollback guidance.","Choose the model your maintenance habits can support."]},
    {type:"steps", title:"Compare two distributions fairly", items:["Check the release and security-update policy.","Confirm required software is available in supported repositories.","Compare documentation and hardware support.","Try each system in a disposable virtual machine before installing it on a host."]},
    {type:"note", kind:"warn", text:"A package name or command may differ between distributions. Prefer the distribution's official documentation over copying an installation command blindly."},
    {type:"faq", title:"Common questions", items:[
      ["Can two distributions use the same desktop?","Yes. Desktop environments are software packages that can be installed on many distributions."],
      ["Is one family always more secure?","Security depends on updates, configuration, threat model and maintenance, not a family label alone."]
    ]},
    {type:"text", title:"Do not compare by version numbers alone", text:"A distribution's version number is meaningful only within its own release scheme. One project's major release may happen every few years, while another uses dates or rolling package versions. Compare support dates, security advisories, upgrade steps and the versions of the applications you need.\n\nAlso distinguish upstream software from the packaged build. A distribution can backport a fix without adopting the newest upstream version number. Package metadata and official changelogs help explain what is installed. When learning commands from another distribution's tutorial, verify the package name and configuration path for your own release rather than assuming they match."},
    {type:"resources", items:[{title:"Debian releases", url:"https://www.debian.org/releases/"},{title:"Ubuntu release cycle", url:"https://ubuntu.com/about/release-cycle"},{title:"Fedora documentation", url:"https://docs.fedoraproject.org/"}]},
    {type:"quiz", question:"What most directly distinguishes one distribution from another?", options:["The kernel is always a different operating system","Package selection, integration and release policy","Whether it can run command-line programs","Whether it supports user accounts"], answer:1, explain:"Distributions assemble and maintain different combinations of packages, tools and release policies."}
  ]
});
