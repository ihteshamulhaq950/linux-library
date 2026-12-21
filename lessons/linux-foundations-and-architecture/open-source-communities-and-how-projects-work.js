/* Open-source community collaboration lesson. */
addLesson("1.5", {
  blocks: [
    {type:"def", term:"Open-source project", text:"A project that publishes software under a license granting users rights to use, study, modify and redistribute it. Each project also has its own governance, communication channels and contribution process."},
    {type:"heading", title:"How a healthy project works"},
    {type:"text", title:"People and responsibilities", text:"Projects may have maintainers who review changes, contributors who write code or documentation, and users who report problems or test releases. Some projects use elected committees; others are led by a small team or company. The license grants rights, while governance describes how decisions are made.\n\nA useful first contribution can be a clear bug report, a documentation correction, a translation or a test. Contributions should follow the project's stated guidelines."},
    {type:"text", title:"Communication is part of the engineering", text:"Good collaboration makes technical work easier to review and maintain. Before opening an issue, search existing reports and check whether the project supports that version. Include the smallest reproduction you can, what you expected, what happened, and relevant environment details. Remove secrets and personal data from logs before posting them publicly.\n\nFor a code change, explain the problem rather than only describing the edit. Keep unrelated cleanup separate so reviewers can understand the behavior change. Tests provide evidence, but they do not replace discussion of design, compatibility or documentation. Maintainers may ask for revisions, defer the change or close it; respond to the project's process rather than treating review as a personal judgment. Projects vary in response time because maintainers have different workloads, so patience and clear follow-up are valuable."},
    {type:"diagram", title:"A typical contribution path", art:"Need or bug\n    |\n    v\nIssue / discussion\n    |\n    v\nSmall proposed change\n    |\n    v\nReview and tests\n    |\n    v\nMerge -> release notes -> users", caption:"Real projects vary: some discuss changes before a patch, while others use mailing lists or code review tools."},
    {type:"table", title:"Ways to contribute", head:["Contribution","Helpful first step","What makes it useful"], rows:[
      ["Bug report","Search existing issues first","Minimal reproduction and exact version"],
      ["Documentation","Check the style guide","Small, verifiable correction"],
      ["Code","Read CONTRIBUTING.md","Focused change with tests"],
      ["Testing","Try a release candidate or fix","Report environment and result"]
    ]},
    {type:"steps", title:"Prepare a respectful contribution", items:["Read the README, code of conduct and contribution guide.","Search existing discussions to avoid duplicate work.","Describe one problem with enough detail to reproduce it.","Keep a proposed change focused and explain why it helps.","Respond constructively to review and update the change."]},
    {type:"code", title:"Check a local contribution branch", lang:"bash", code:"git status --short\ngit switch -c docs/clarify-install-step\ngit diff --check"},
    {type:"row", cols:2, blocks:[
      {type:"checklist", title:"Before opening a change", items:["The change is limited to one clear purpose.","Tests or documentation checks are described.","No secrets, generated files or unrelated edits are included."]},
      {type:"note", kind:"tip", text:"A concise report with exact steps is more actionable than a long report that says only “it does not work.”"}
    ]},
    {type:"faq", title:"Common questions", items:[
      ["Do I need to be an expert?","No. Start with a small task, ask clear questions and follow the project's contribution guide."],
      ["Does open source mean volunteers only?","No. Projects may be maintained by volunteers, companies, foundations or a mix."]
    ]},
    {type:"resources", items:[{title:"GitHub: contributing to open source", url:"https://docs.github.com/en/get-started/exploring-projects-on-github/contributing-to-open-source"},{title:"Contributor Covenant", url:"https://www.contributor-covenant.org/"}]},
    {type:"quiz", question:"What is a strong first bug report?", options:["A vague complaint with no context","A duplicate of an existing report","A minimal reproduction, version and observed result","A demand for an immediate fix"], answer:2, explain:"Specific, reproducible details help maintainers confirm and investigate a problem."}
  ]
});
