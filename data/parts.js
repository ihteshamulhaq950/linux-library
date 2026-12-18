/* THE ROADMAP AND LIGHT METADATA. This is all the home page and part pages load.
   Topic numbers are counted automatically in order (1, 2, 3 ...), so keep the order.
   A topic is either a plain title (lesson not written yet) or an object:
     {title:"...", ready:true, summary:"One line", level:"Beginner", minutes:5, tags:["x"]}
   ready:true means the file lessons/tNN.js exists (NN = topic number, two digits). */
var PARTS = [
 {title:"Linux Foundations and Architecture", topics:[{title:"Introduction to Linux", ready:true, summary:"What Linux is, where it runs, and how the kernel differs from a distribution.", level:"Beginner", minutes:4, tags:["basics"]},"Linux Distributions","Linux System Architecture"]},
 {title:"Boot Process and System Initialization", topics:["Computer Startup Process","Linux Boot Management"]},
 {title:"Shell and Command-Line Mastery", topics:["Linux Shell","Linux Commands","Input, Output and Redirection","Text Processing"]},
 {title:"Linux Filesystem and Storage", topics:[{title:"Linux Directory Structure", ready:true, summary:"Where everything lives on a Linux system, and what each top-level directory is for.", level:"Beginner", minutes:4, tags:["filesystem"]},"Linux File Types","Disk and Block Device Management","Filesystems","Mount Management","Storage Management","Logical Volume Management (LVM)","RAID and Advanced Storage","Swap and Memory-backed Storage"]},
 {title:"Users, Groups and Permissions", topics:["User Administration",{title:"Permissions and Ownership", ready:true, summary:"Read, write and execute rights for users, groups and others, and how to change them.", level:"Beginner", minutes:5, tags:["permissions","security"]},"Privilege Management"]},
 {title:"Process and Service Management", topics:["Process Management","Linux Services and systemd","Scheduling and Automation"]},
 {title:"Linux Networking", topics:["Networking Fundamentals","Linux Network Configuration","Network Troubleshooting","Linux Network Services"]},
 {title:"Linux Security", topics:["System Security","Linux Firewalls","Mandatory Access Control","Security Auditing"]},
 {title:"Linux Kernel and Hardware", topics:["Linux Kernel Internals","Hardware Management","Linux Memory Management"]},
 {title:"Package and Software Management", topics:["Package Management","Software Compilation"]},
 {title:"Logs, Monitoring and Troubleshooting", topics:["Linux Logging","System Monitoring","Troubleshooting Methodology"]},
 {title:"Backup and Disaster Recovery", topics:["Backup Management","Disaster Recovery"]},
 {title:"Shell Scripting and Programming", topics:["Bash Scripting","Advanced Scripting"]},
 {title:"Linux Virtualization", topics:["Virtualization Fundamentals","KVM and QEMU","Virtual Networking","Virtual Storage"]},
 {title:"Containers and Cloud-Native Linux", topics:["Container Fundamentals","Docker and Containerd","Kubernetes and Linux"]},
 {title:"Infrastructure Automation and DevOps", topics:["Configuration Management","Infrastructure as Code","CI/CD and DevOps"]},
 {title:"Advanced Linux Infrastructure", topics:["High Availability and Clustering","Distributed Storage","Linux Enterprise Infrastructure"]},
 {title:"Advanced Linux Engineering", topics:["Performance Engineering","Kernel Development","Advanced Networking and Security Engineering"]},
 {title:"Linux in Modern AI Infrastructure", topics:["AI Infrastructure Operating Systems","Modern Data Center Engineering"]}
];
