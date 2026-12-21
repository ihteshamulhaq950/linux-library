/* Linux desktop environments lesson. */
addLesson("1.9", {
  blocks: [
    {type:"def", term:"Desktop environment", text:"A coordinated set of graphical applications and services that provides a desktop shell, settings, panels, menus and common workflows. It runs above the Linux kernel and usually within a user session."},
    {type:"heading", title:"GNOME, KDE Plasma and Xfce"},
    {type:"text", title:"The desktop is a layer, not the operating system", text:"A distribution can package several desktop environments. The **display manager** presents a graphical login; after login, a session starts a shell, compositor and services. Applications can be shared across desktops even when their toolkits or settings differ.\n\nWayland and X11 are display protocols, not desktop environments. A desktop may support one or both depending on its version, distribution and hardware."},
    {type:"text", title:"What happens after graphical login", text:"The display manager authenticates the user and starts the chosen session. The session launches a compositor, desktop shell, settings services and often an application launcher. The compositor combines application surfaces and presents frames to the display through the active graphics stack. Login services and session settings can be managed differently by each distribution.\n\nA desktop environment is not required on a Linux server. A machine can boot to a text console and still run network services, scheduled jobs and remote administration. Installing multiple graphical sessions is possible, but it can add duplicate applications and configuration tools. If you are comparing desktops, try them in a live session or VM and evaluate accessibility, keyboard navigation, multi-monitor behavior and the applications you need—not only default appearance."},
    {type:"compare", title:"A practical comparison", left:{title:"GNOME", items:["Focused default workflow and integrated settings.","Uses GTK-based applications and GNOME Shell.","Common on Ubuntu and Fedora editions."]}, right:{title:"KDE Plasma / Xfce", items:["Plasma offers extensive configuration and Qt applications.","Xfce aims for a traditional, relatively lightweight desktop.","Both are available on many distributions."]}},
    {type:"row", cols:2, blocks:[
      {type:"points", title:"Choose by experience", items:["Try the live session before installing.","Check support for displays, graphics and accessibility features.","Consider the applications and workflow you prefer."]},
      {type:"faq", title:"Quick answers", items:[
        ["Can I install more than one desktop?","Often yes, but extra sessions can add packages and overlapping settings."],
        ["Does the desktop replace the kernel?","No. It is user-space software running on top of the operating system."]
      ]}
    ]},
    {type:"code", title:"Identify your current session", lang:"bash", code:"printf 'Desktop: %s\\n' \"$XDG_CURRENT_DESKTOP\"\nprintf 'Session: %s\\n' \"$XDG_SESSION_TYPE\"\nloginctl show-session \"$XDG_SESSION_ID\" -p Type -p Name"},
    {type:"terminal", title:"Example session details", text:"$ printf '%s\\n' \"$XDG_CURRENT_DESKTOP\"\nGNOME\n$ printf '%s\\n' \"$XDG_SESSION_TYPE\"\nwayland"},
    {type:"table", title:"Related components", head:["Component","Purpose","Example"], rows:[
      ["Desktop shell","Panels, launcher and overview","GNOME Shell"],
      ["Display manager","Graphical login and session startup","GDM, SDDM, LightDM"],
      ["Display protocol","Communication between applications and compositor","Wayland, X11"],
      ["Toolkit","Widgets used by many applications","GTK, Qt"]
    ]},
    {type:"note", kind:"tip", text:"Environment variables describe the current session when launched from that session. A remote shell or text console may show different or empty values."},
    {type:"resources", items:[{title:"GNOME Help", url:"https://help.gnome.org/"},{title:"KDE documentation", url:"https://docs.kde.org/"},{title:"Xfce documentation", url:"https://docs.xfce.org/"}]},
    {type:"quiz", question:"Which statement about Wayland is correct?", options:["It is a Linux distribution.","It is a display protocol used by graphical sessions.","It is the GNOME package manager.","It replaces the Linux kernel."], answer:1, explain:"Wayland describes a display protocol; desktop environments and compositors use it to present graphical sessions."}
  ]
});
