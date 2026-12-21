/* Open-source licensing lesson. */
addLesson("1.4", {
  blocks: [
    {type:"def", term:"Software license", text:"A license states what recipients may do with software and what conditions apply. “Open source” means the license grants defined freedoms; it does not mean that every reuse is obligation-free."},
    {type:"heading", title:"Permissive and copyleft approaches"},
    {type:"table", title:"Common license families", head:["License","Style","Important features"], rows:[
      ["MIT","Permissive","Keep copyright and license notices when redistributing."],
      ["BSD-2-Clause","Permissive","Retain notices; does not include the BSD-3-Clause endorsement restriction."],
      ["BSD-3-Clause","Permissive","Also restricts using contributors' names to endorse derived products without permission."],
      ["Apache-2.0","Permissive","Includes express patent grants and conditions for redistribution."],
      ["GPL-2.0-or-later","Copyleft","Covered derivative distributions must meet the GPL's source and license conditions."]
    ]},
    {type:"compare", title:"Permissive vs copyleft", left:{title:"Permissive", items:["Allows broad reuse, including in proprietary products.","Requires preserving specified notices and disclaimers.","MIT, BSD and Apache-2.0 are common examples."]}, right:{title:"Copyleft", items:["Requires conditions when distributing covered modified or combined works.","Preserves recipient freedoms through downstream distribution.","GPL licenses are common examples."]}},
    {type:"text", title:"Read the exact license", text:"A short name is not enough to settle every compatibility question. Check the actual license text, copyright notices, dependency licenses and how components are combined or distributed. A project's `LICENSE` file and source headers are useful starting points.\n\nThis lesson is an educational overview, not legal advice. Organizations should ask qualified counsel about obligations for a particular product."},
    {type:"text", title:"What redistribution can involve", text:"When you distribute a program, obligations can apply to the software itself, notices, modified source and the way components are combined. For example, permissive licenses commonly require preserving copyright and license text. Apache-2.0 also has specific patent and notice provisions. Copyleft licenses can require recipients of a covered distributed work to receive corresponding source under the license's terms.\n\nWhether two components form one covered work depends on facts and applicable law; a package manifest alone cannot answer every question. Keep an inventory of direct and transitive dependencies, their exact versions and their license files. If you modify a dependency, record the change and preserve required notices. If your organization has a compliance process, use it before shipping binaries or source bundles."},
    {type:"points", title:"A quick comparison", items:["Permissive licenses generally allow broad reuse subject to conditions.","Copyleft licenses preserve specified freedoms in covered distributions.","Apache-2.0 includes express patent terms.","Exact versions and notices matter more than shorthand labels."]},
    {type:"steps", title:"Review a dependency", items:["Locate its `LICENSE` or `COPYING` file.","Record the exact license identifier and version.","Check notices and attribution requirements.","Review dependency licenses and distribution plans.","Ask a qualified reviewer if obligations are unclear."]},
    {type:"code", title:"Find SPDX identifiers in a repository", lang:"bash", code:"git grep -n 'SPDX-License-Identifier' -- '*.c' '*.h'"},
    {type:"row", cols:2, blocks:[
      {type:"checklist", title:"Before redistribution", items:["I know which exact license applies.","I preserved required notices.","I checked bundled dependencies.","I escalated unclear compatibility questions."]},
      {type:"note", kind:"warn", text:"Do not assume that “free” means public domain or that adding a copyright notice changes another author's license."}
    ]},
    {type:"resources", items:[{title:"Choose an open-source license", url:"https://choosealicense.com/"},{title:"SPDX license list", url:"https://spdx.org/licenses/"}]},
    {type:"quiz", question:"Which license is well known for an explicit patent grant?", options:["MIT","BSD-2-Clause","Apache-2.0","GPL-2.0-only"], answer:2, explain:"Apache-2.0 includes express patent-license terms alongside its other conditions."}
  ]
});
