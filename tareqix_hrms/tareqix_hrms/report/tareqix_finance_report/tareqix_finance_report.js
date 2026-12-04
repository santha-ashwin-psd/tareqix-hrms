// // /* Project-wise Financial Report — Frappe Script Report (JS)
// //  * File: <app>/<module>/page/project_financial_report/tareqix_finance_report.js
// //  * Edit one SECTION at a time and share only that section when you need changes. */

// // // ==================================================================
// // // SECTION 1 — CONFIG  (edit API method path, colours)
// // // ==================================================================

// // const PFR_API_METHOD = "tareqix_hrms.tareqix_hrms.report.tareqix_finance_report.tareqix_finance_report.get_report";
// // const C = ["#6366f1","#06b6d4","#f59e0b","#ec4899","#10b981","#8b5cf6","#f43f5e","#0ea5e9","#84cc16","#f97316"]; // project colours
// // const F = n => n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});                         // number format
// // const sum = a => a.reduce((s,x)=>s+x[2],0);

// // // ==================================================================
// // // SECTION 2 — STYLES  (all CSS, scoped under .pfr so it never affects the rest of Frappe)
// // // ==================================================================
// // const PFR_CSS = `
// // .pfr *{box-sizing:border-box;margin:0;padding:0}
// // .pfr{width:100%;max-width:1600px;margin:0 auto;font-family:'Inter','Segoe UI',Arial,sans-serif;background:#f3f5fc;color:#1e293b;padding:0 0 36px}
// // .pfr .top{background:linear-gradient(120deg,#0b1030,#27227a 60%,#5b21b6);color:#fff;padding:30px 44px 90px;display:flex;justify-content:space-between;align-items:center}
// // .pfr .top h1{font-size:34px;font-weight:800}
// // .pfr .top p{opacity:.8;margin-top:6px;font-size:14px}
// // .pfr .rf{display:flex;align-items:center;gap:14px}
// // .pfr .rf small{opacity:.8;font-size:12.5px}
// // .pfr #pfr-rb{background:linear-gradient(135deg,#22d3ee,#6366f1);border:0;color:#fff;font-weight:700;font-size:14px;padding:12px 22px;border-radius:14px;cursor:pointer;box-shadow:0 8px 20px rgba(0,0,0,.3);display:flex;gap:8px;align-items:center}
// // .pfr #pfr-rb svg{width:16px;height:16px}
// // .pfr .spin svg{animation:pfr-spin 0.8s linear infinite}
// // .pfr .main{padding:0 44px;margin-top:-62px}
// // .pfr .hero{display:grid;grid-template-columns:1fr 40px 1fr 40px 1fr 1.15fr;gap:12px;align-items:stretch}
// // .pfr .hb{border-radius:22px;padding:22px 24px;color:#fff;box-shadow:0 14px 30px rgba(30,27,75,.22)}
// // .pfr .hb i{font-style:normal;font-size:12px;letter-spacing:1.3px;text-transform:uppercase;opacity:.9}
// // .pfr .hb b{display:block;font-size:31px;margin:8px 0 4px}
// // .pfr .hb small{opacity:.88;font-size:12.5px}
// // .pfr .b1{background:linear-gradient(135deg,#2563eb,#06b6d4)}
// // .pfr .b2{background:linear-gradient(135deg,#f97316,#f43f5e)}
// // .pfr .b3{background:linear-gradient(135deg,#059669,#34d399)}
// // .pfr .b3.loss{background:linear-gradient(135deg,#be123c,#f43f5e)}
// // .pfr .op{display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:800;color:#6366f1}
// // .pfr .mg{background:#fff;border-radius:22px;padding:22px 24px;box-shadow:0 10px 26px rgba(15,23,42,.08)}
// // .pfr .mg i{font-style:normal;font-size:12px;letter-spacing:1.3px;color:#64748b;text-transform:uppercase}
// // .pfr .mg b{display:block;font-size:31px;color:#6d28d9;margin:8px 0 8px}
// // .pfr .bar{height:10px;border-radius:8px;background:#e2e8f0;overflow:hidden}
// // .pfr .bar div{height:100%;background:linear-gradient(90deg,#10b981,#22d3ee)}
// // .pfr .pfr-row{display:grid;gap:20px;margin-top:20px;align-items:stretch}
// // .pfr .pn{background:#fff;border-radius:22px;padding:24px 26px;box-shadow:0 10px 26px rgba(15,23,42,.07);display:flex;flex-direction:column}
// // .pfr .hd{display:flex;align-items:center;gap:10px;font-size:17px;font-weight:800;margin-bottom:4px}
// // .pfr .hd i{width:12px;height:12px;border-radius:4px}
// // .pfr .hd em{margin-left:auto;font-style:normal;font-size:14px;font-weight:800}
// // .pfr .ds{font-size:12px;color:#94a3b8;margin-bottom:14px}
// // .pfr table{width:100%;border-collapse:collapse;font-size:12px}
// // .pfr th{text-align:left;color:#94a3b8;font-size:10.5px;letter-spacing:.8px;text-transform:uppercase;padding:7px 8px;border-bottom:2px solid #eef2f7}
// // .pfr td{padding:6.5px 8px;border-bottom:1px solid #f1f5f9;vertical-align:middle}
// // .pfr tr:nth-child(even) td{background:#fafbff}
// // .pfr .r{text-align:right}
// // .pfr th.r{text-align:right}
// // .pfr .id{font-weight:700;white-space:nowrap}
// // .pfr .m{color:#94a3b8}
// // .pfr .g{color:#059669;font-weight:700}
// // .pfr .rd{color:#e11d48;font-weight:700}
// // .pfr .tg{font-size:10.5px;font-weight:700;padding:3px 9px;border-radius:20px;white-space:nowrap;color:var(--c);background:color-mix(in srgb,var(--c) 13%,white)}
// // .pfr .ft{margin-top:auto;padding-top:12px}
// // .pfr .ft div{display:flex;justify-content:space-between;background:linear-gradient(90deg,#eef2ff,#f5f3ff);padding:11px 14px;border-radius:12px;font-weight:800;font-size:13.5px}
// // .pfr .cat{margin-bottom:15px}
// // .pfr .cat div:first-child{display:flex;justify-content:space-between;font-size:13px;font-weight:600;margin-bottom:6px}
// // .pfr .cat .t{height:11px;background:#f1f5f9;border-radius:8px}
// // .pfr .cat .t div{height:11px;border-radius:8px}
// // .pfr .stk{display:flex;height:16px;border-radius:10px;overflow:hidden;margin:6px 0 12px}
// // .pfr .lgd{display:flex;gap:18px;font-size:12px;color:#475569;margin-bottom:20px}
// // .pfr .lgd i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px}
// // .pfr .tot td{background:linear-gradient(90deg,#27227a,#6d28d9)!important;color:#fff;font-weight:800;border:0}
// // .pfr .sub td{background:#fff7ed!important;font-weight:700;color:#c2410c}
// // .pfr .fin td{background:#ecfdf5!important;font-weight:800;color:#047857;font-size:13px}
// // .pfr .fin.loss td{background:#fff1f2!important;color:#be123c}
// // .pfr .smp{background:#fef3c7;color:#b45309;font-size:10px;font-weight:800;padding:3px 9px;border-radius:20px}
// // .pfr td:nth-child(2){white-space:nowrap}
// // .pfr .cw{height:250px;display:flex;align-items:flex-end;justify-content:space-around;gap:8px}
// // .pfr .cw .pfr-col{position:relative;height:250px;width:20%}
// // .pfr .cw .bb{position:absolute;left:14%;right:14%;border-radius:8px}
// // .pfr .cw .vl{position:absolute;left:0;right:0;text-align:center;font-size:11.5px;font-weight:800}
// // .pfr .cw .nm{position:absolute;bottom:-24px;left:0;right:0;text-align:center;font-size:12px;font-weight:700;color:#475569}
// // .pfr .dn{display:flex;flex-direction:column;align-items:center;gap:16px}
// // .pfr .dd{width:180px;height:180px;border-radius:50%;position:relative}
// // .pfr .dd:after{content:"";position:absolute;inset:42px;background:#fff;border-radius:50%}
// // .pfr .dc{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:11px;color:#64748b}
// // .pfr .dc b{font-size:18px;color:#1e293b}
// // .pfr .lg{width:100%;font-size:12.5px}
// // .pfr .lg div{display:flex;align-items:center;gap:8px;margin-bottom:7px;color:#475569}
// // .pfr .lg i{width:11px;height:11px;border-radius:4px}
// // .pfr .lg b{margin-left:auto;color:#1e293b}
// // .pfr .pb{display:grid;grid-template-columns:230px 1fr 90px;gap:12px;align-items:center;margin-bottom:11px;font-size:12px}
// // .pfr .pb .tr{height:9px;background:#eef2ff;border-radius:6px;margin:2px 0}
// // .pfr .pb .tr div{height:9px;border-radius:6px}
// // .pfr .lb{display:grid;grid-template-columns:30px 1fr 90px;gap:12px;align-items:center;margin-bottom:14px}
// // .pfr .lb .rk{width:28px;height:28px;border-radius:50%;color:#fff;font-weight:800;font-size:12px;display:flex;align-items:center;justify-content:center}
// // .pfr .lb .t{height:9px;background:#eef2ff;border-radius:6px;margin-top:5px}
// // .pfr .lb .t div{height:9px;border-radius:6px}
// // .pfr .two{display:grid;grid-template-columns:1fr 1fr;gap:26px}
// // body[data-route*="Tareqix"] .layout-main-section > :not(#pfr-root){display:none!important}
// // @keyframes pfr-spin{to{transform:rotate(360deg)}}
// // `;

// // // ==================================================================
// // // SECTION 3 — PAGE SHELL  (title bar + Refresh button + content holder)
// // // ==================================================================
// // const PFR_SHELL = `<div class="pfr"><div class="top"><div><h1>Project-wise Financial Report</h1><p>Billing vs expenses vs salary — profit &amp; loss across all projects · Tareqix HRMS</p></div><div class="rf"><small id="pfr-lu"></small><button id="pfr-rb"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5"/></svg>Refresh</button></div></div><div class="main" id="pfr-app"></div></div>`;

// // // ==================================================================
// // // SECTION 4 — DATA FETCH  (calls the Python method; endpoint + token stay on the server)
// // // ==================================================================

// // function fetchData() {
// //   return new Promise((resolve, reject) => {
// //     frappe.call({
// //       method: PFR_API_METHOD,
// //       callback: r => (r.message ? resolve(r.message) : reject(new Error("Empty response"))),
// //       error: reject,
// //     });
// //   });   // returns { data: [projects...], sal: [salary slips...] }
// // }

// // // ==================================================================
// // // SECTION 5 — RENDER  (5A totals · 5B charts · 5C-5H layout blocks)
// // // ==================================================================
// // const tag=(p,i)=>`<span class="tg" style="--c:${C[i]}">${p.name}</span>`;
// // function render({data,sal}){

// //  // ----- 5A  TOTALS & CALCULATIONS (billed, expenses, journal, salary, profit) -----
// //  const billed=data.reduce((s,p)=>s+sum(p.inv),0),ex=data.reduce((s,p)=>s+sum(p.exp),0),jv=data.reduce((s,p)=>s+sum(p.jv),0);
// //  const sg=sal.reduce((s,x)=>s+x[3],0),sd=sal.reduce((s,x)=>s+x[4],0),cost=ex+jv+sg,profit=billed-cost,mgn=billed?profit/billed*100:0;
// //  const cnt=k=>data.reduce((s,p)=>s+p[k].length,0);
// //  const cats={};data.forEach(p=>p.exp.forEach(e=>{const c=e[3].split(' - ')[0];cats[c]=(cats[c]||0)+e[2]}));
// //  const catRows=Object.entries(cats).sort((a,b)=>b[1]-a[1]);const cc=["#f97316","#ec4899","#8b5cf6"];
// //  const pct=v=>(cost?v/cost*100:0).toFixed(1);
// //  let proj="";data.forEach((p,i)=>{const b=sum(p.inv),e=sum(p.exp),j=sum(p.jv),n=b-e-j;proj+=`<tr><td>${tag(p,i)}</td><td class="m">${p.id}</td><td class="r">${F(b)}</td><td class="r" style="color:#ea580c">${F(e)}</td><td class="r" style="color:#0e7490">${F(j)}</td><td class="r ${n<0?'rd':'g'}">${F(n)}</td><td class="r m">${b?(n/b*100).toFixed(1)+'%':'—'}</td></tr>`});
// //  const invs=[];data.forEach((p,i)=>p.inv.forEach(x=>invs.push([x,p,i])));const h=Math.ceil(invs.length/2);
// //  const it=a=>`<table><tr><th>Invoice</th><th>Date</th><th>Project</th><th>Customer</th><th class=r>Billing Amount</th></tr>${a.map(([x,p,i])=>`<tr><td class="id" style="color:#2563eb">${x[0]}</td><td>${x[1]}</td><td>${tag(p,i)}</td><td>${x[3]}</td><td class="r"><b>${F(x[2])}</b></td></tr>`).join('')}</table>`;
// //  const exr=[];data.forEach((p,i)=>p.exp.forEach(x=>exr.push([x,p,i])));const jvr=[];data.forEach((p,i)=>p.jv.forEach(x=>jvr.push([x,p,i])));


// //  // ----- 5B  CHART BUILDERS (waterfall, trend line, donut, project bars, customers) -----
// //  const mk={};data.forEach(p=>p.inv.forEach(x=>{const k=x[1].slice(0,7);mk[k]=(mk[k]||0)+x[2]}));
// //  const ks=Object.keys(mk).sort();const months=[];if(ks.length){let [y,m]=ks[0].split('-').map(Number);const [y2,m2]=ks[ks.length-1].split('-').map(Number);while(y<y2||(y==y2&&m<=m2)){months.push(y+'-'+String(m).padStart(2,'0'));m++;if(m>12){m=1;y++}}}
// //  const MN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
// //  const vals=months.map(k=>mk[k]||0),mxv=Math.max(...vals,1);
// //  const W=560,H=250,pl=30,pr=30,pt=34,pb=36,xs=i=>pl+i*(W-pl-pr)/Math.max(months.length-1,1),ys=v=>pt+(H-pt-pb)*(1-v/mxv);
// //  const pts=vals.map((v,i)=>[xs(i),ys(v)]);const ln=pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ');
// //  const area=ln+` L${pts[pts.length-1][0]} ${H-pb} L${pts[0][0]} ${H-pb} Z`;
// //  const trend=`<svg viewBox="0 0 ${W} ${H}" width="100%"><defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6366f1" stop-opacity=".45"/><stop offset="1" stop-color="#6366f1" stop-opacity="0"/></linearGradient><linearGradient id="gl" x1="0" x2="1"><stop offset="0" stop-color="#06b6d4"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient></defs>${[0,1,2,3].map(i=>`<line x1="${pl}" x2="${W-pr}" y1="${pt+(H-pt-pb)*i/3}" y2="${pt+(H-pt-pb)*i/3}" stroke="#eef2f7"/>`).join('')}<path d="${area}" fill="url(#ga)"/><path d="${ln}" fill="none" stroke="url(#gl)" stroke-width="4" stroke-linejoin="round"/>${pts.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#fff" stroke="#6366f1" stroke-width="3"/><text x="${p[0]}" y="${p[1]-13}" text-anchor="middle" font-size="12" font-weight="800" fill="#4338ca">${vals[i]?F(vals[i]):'—'}</text><text x="${p[0]}" y="${H-12}" text-anchor="middle" font-size="12" font-weight="700" fill="#64748b">${MN[+months[i].slice(5)-1]}</text>`).join('')}</svg>`;
// //  const sc=190/Math.max(billed,1);const st=[['Billed',0,billed,'#2563eb',billed],['Expenses',billed-ex,ex,'#f97316',-ex],['Journal',billed-ex-jv,jv,'#0891b2',-jv],['Salary',profit,sg,'#10b981',-sg],[profit<0?'Net Loss':'Net Profit',0,Math.abs(profit),profit<0?'#e11d48':'#059669',profit]];
// //  const wf=`<div class="cw">${st.map(([n,b,h,c,v])=>`<div class="pfr-col"><div class="vl" style="bottom:${Math.max(b,0)*sc+Math.max(h*sc,5)+6}px;color:${c}">${v<0?'−':''}${F(Math.abs(v))}</div><div class="bb" style="bottom:${Math.max(b,0)*sc}px;height:${Math.max(h*sc,5)}px;background:linear-gradient(180deg,${c},color-mix(in srgb,${c} 60%,#fff))"></div><div class="nm">${n}</div></div>`).join('')}</div>`;
// //  const parts=[['Expenses',ex,'#f97316'],['Journal',jv,'#0891b2'],['Salary',sg,'#10b981']];let ac=0;const cg=parts.map(([n,v,c])=>{const a=ac;ac+=cost?v/cost*100:0;return `${c} ${a}% ${ac}%`}).join(',');
// //  const don=`<div class="dn"><div style="position:relative"><div class="dd" style="background:conic-gradient(${cg})"></div><div class="dc"><span>Total Cost</span><b>${F(cost)}</b></div></div><div class="lg">${parts.map(([n,v,c])=>`<div><i style="background:${c}"></i>${n}<b>${F(v)} · ${pct(v)}%</b></div>`).join('')}</div></div>`;
// //  const mxb=Math.max(...data.map(p=>sum(p.inv)),1);
// //  const pbars=data.map((p,i)=>{const b=sum(p.inv),c=sum(p.exp)+sum(p.jv);return `<div class="pb"><div>${tag(p,i)}</div><div><div class="tr"><div style="width:${Math.max(b/mxb*100,.8)}%;background:linear-gradient(90deg,#2563eb,#06b6d4)"></div></div><div class="tr"><div style="width:${Math.max(c/mxb*100,.8)}%;background:linear-gradient(90deg,#f97316,#f43f5e)"></div></div></div><b class="${b-c<0?'rd':'g'}" style="text-align:right">${F(b-c)}</b></div>`}).join('');
// //  const ck=n=>{const l=n.toLowerCase();for(const [k,v] of [['jood','Al Jood Natural Resource LLC'],['jassar','Al Jassar LLC'],['rafaa','Al Rafaa Trading & Contracting'],['gpti','GPTI L.L.C'],['larsen','Larsen & Toubro (Oman)'],['tasnim','Al Tasnim Enterprises'],['aura','Aura Engineering LLC'],['yellow','Yellow Oasis Trading']])if(l.includes(k))return v;return n};
// //  const cu={};data.forEach(p=>p.inv.forEach(x=>{const k=ck(x[3]);cu[k]=(cu[k]||0)+x[2]}));const top=Object.entries(cu).sort((a,b)=>b[1]-a[1]).slice(0,6);
// //  const cust=top.map(([n,v],i)=>`<div class="lb"><div class="rk" style="background:${C[i]}">${i+1}</div><div><b style="font-size:13px">${n}</b><div class="t"><div style="width:${v/top[0][1]*100}%;background:${C[i]}"></div></div></div><b style="text-align:right;font-size:13px">${F(v)}</b></div>`).join('');
// //  const charts=`<div class="pfr-row" style="grid-template-columns:1.1fr 1.25fr .85fr"><div class="pn"><div class="hd"><i style="background:#2563eb"></i>Profit Waterfall</div><div class="ds">From billing to net ${profit<0?'loss':'profit'}</div>${wf}<div style="height:22px"></div></div><div class="pn"><div class="hd"><i style="background:#6366f1"></i>Monthly Billing Trend</div><div class="ds">Invoiced amount by month</div>${trend}</div><div class="pn"><div class="hd"><i style="background:#f97316"></i>Cost Composition</div><div class="ds">Share of total expenses</div>${don}</div></div>
// //  <div class="pfr-row" style="grid-template-columns:1.5fr 1fr"><div class="pn"><div class="hd"><i style="background:#06b6d4"></i>Billed vs Expenses by Project<em style="color:#64748b;font-size:12px"><span style="color:#2563eb">■ Billed</span> &nbsp; <span style="color:#f97316">■ Expenses + Journal</span> &nbsp; Profit</em></div><div class="ds">Profit / loss before salary shown on the right</div>${pbars}</div><div class="pn"><div class="hd"><i style="background:#ec4899"></i>Top Customers<em style="color:#be185d">by billing</em></div><div class="ds">Same customer spellings grouped</div>${cust}</div></div>`;

// //  // ----- 5C  PAGE LAYOUT (HTML blocks below, each marked with an HTML comment) -----
// //  document.getElementById('pfr-app').innerHTML=`

// //  <!-- ===== 5D HERO: Billed − Expenses = Profit + Margin ===== -->
// //  <div class="hero"><div class="hb b1"><i>Total Billed</i><b>${F(billed)}</b><small>${cnt('inv')} sales invoices</small></div><div class="op">−</div>
// //  <div class="hb b2"><i>Total Expenses</i><b>${F(cost)}</b><small>Expenses + Journal + Salary</small></div><div class="op">=</div>
// //  <div class="hb b3 ${profit<0?'loss':''}"><i>${profit<0?'Net Loss':'Net Profit'}</i><b>${F(Math.abs(profit))}</b><small>${profit<0?'Loss':'Profit'} after all costs</small></div>
// //  <div class="mg"><i>Profit Margin</i><b>${mgn.toFixed(1)}%</b><div class="bar"><div style="width:${Math.max(0,Math.min(100,mgn))}%"></div></div></div></div>

// //  <!-- ===== 5E CHART ROWS (see 5B) ===== -->
// //  ${charts}

// //  <!-- ===== 5F EXPENSE DETAILS + PROFIT & LOSS BY PROJECT ===== -->
// //  <div class="pfr-row" style="grid-template-columns:1fr 1.5fr">
// //  <div class="pn"><div class="hd"><i style="background:#f97316"></i>Expense Details<em style="color:#ea580c">${F(cost)}</em></div><div class="ds">Where the total expense comes from</div>
// //  <div class="stk"><div style="width:${pct(ex)}%;background:#f97316"></div><div style="width:${pct(jv)}%;background:#0891b2"></div><div style="width:${pct(sg)}%;background:#10b981"></div></div>
// //  <div class="lgd"><span><i style="background:#f97316"></i>Expenses ${F(ex)} (${pct(ex)}%)</span><span><i style="background:#0891b2"></i>Journal ${F(jv)}</span><span><i style="background:#10b981"></i>Salary ${F(sg)}</span></div>
// //  ${catRows.map(([k,v],i)=>`<div class="cat"><div><span>${k}</span><span>${F(v)}</span></div><div class="t"><div style="width:${v/catRows[0][1]*100}%;background:${cc[i]}"></div></div></div>`).join('')}
// //  <div class="ft"><div><span>Total Cost</span><span>${F(cost)}</span></div></div></div>
// //  <div class="pn"><div class="hd"><i style="background:#6d28d9"></i>Profit &amp; Loss by Project<em style="color:#6d28d9">${data.length} projects</em></div><div class="ds">Billing minus expenses and journal, per project</div>
// //  <table><tr><th>Project</th><th>ID</th><th class=r>Billed</th><th class=r>Expenses</th><th class=r>Journal</th><th class=r>Profit / Loss</th><th class=r>Margin</th></tr>${proj}
// //  <tr class="tot"><td colspan=2>TOTAL</td><td class="r">${F(billed)}</td><td class="r">${F(ex)}</td><td class="r">${F(jv)}</td><td class="r">${F(billed-ex-jv)}</td><td class="r">${billed?((billed-ex-jv)/billed*100).toFixed(1):0}%</td></tr>
// //  <tr class="sub"><td colspan=5>Less: Submitted salary slips (gross, company level)</td><td class="r">− ${F(sg)}</td><td></td></tr>
// //  <tr class="fin ${profit<0?'loss':''}"><td colspan=5>${profit<0?'NET LOSS':'NET PROFIT'}</td><td class="r">${F(profit)}</td><td class="r">${mgn.toFixed(1)}%</td></tr></table></div></div>

// //  <!-- ===== 5G BILLING · SALES INVOICES ===== -->
// //  <div class="pn" style="margin-top:20px"><div class="hd"><i style="background:#2563eb"></i>Billing · Sales Invoices<em style="color:#2563eb">${F(billed)}</em></div><div class="ds">${cnt('inv')} submitted invoices · billing amount, all outstanding</div><div class="two">${it(invs.slice(0,h))}${it(invs.slice(h))}</div></div>

// //  <!-- ===== 5H EXPENSES · JOURNAL · SALARY SLIPS TABLES ===== -->
// //  <div class="pfr-row" style="grid-template-columns:1.45fr 1fr 1.1fr">
// //  <div class="pn"><div class="hd"><i style="background:#f97316"></i>Expenses<em style="color:#ea580c">${F(ex)}</em></div><div class="ds">${cnt('exp')} submitted expense claims</div>
// //  <table><tr><th>Expense</th><th>Date</th><th>Project</th><th>Category</th><th class=r>Amount</th></tr>${exr.map(([x,p,i])=>`<tr><td class="id" style="color:#ea580c">${x[0]}</td><td>${x[1]}</td><td>${tag(p,i)}</td><td>${x[3].split(' - ')[0]}</td><td class="r"><b>${F(x[2])}</b></td></tr>`).join('')}</table><div class="ft"><div><span>Total Expenses</span><span>${F(ex)}</span></div></div></div>
// //  <div class="pn"><div class="hd"><i style="background:#0891b2"></i>Journal Entries<em style="color:#0e7490">${F(jv)}</em></div><div class="ds">${cnt('jv')} submitted vouchers</div>
// //  <table><tr><th>Voucher</th><th>Date</th><th>Project</th><th class=r>Amount</th></tr>${jvr.map(([x,p,i])=>`<tr><td class="id" style="color:#0891b2">${x[0]}</td><td>${x[1]}</td><td>${tag(p,i)}</td><td class="r"><b>${F(x[2])}</b></td></tr>`).join('')}</table><div class="ft"><div><span>Total Journal</span><span>${F(jv)}</span></div></div></div>
// //  <div class="pn"><div class="hd"><i style="background:#10b981"></i>Salary Slips (Submitted)<em style="color:#059669">${F(sg)}</em></div><div class="ds">${sal.length} slips · gross counted as expense</div>
// //  <table><tr><th>Slip</th><th>Employee</th><th class=r>Gross</th><th class=r>Deduct.</th><th class=r>Net</th></tr>${sal.map(x=>`<tr><td class="id" style="color:#059669">${x[0].slice(-4)}</td><td>${x[1]}</td><td class="r">${F(x[3])}</td><td class="r m">${F(x[4])}</td><td class="r"><b>${F(x[3]-x[4])}</b></td></tr>`).join('')}</table><div class="ft"><div><span>Total Gross / Net</span><span>${F(sg)} / ${F(sg-sd)}</span></div></div></div></div>`;
// //  document.getElementById('pfr-lu').textContent='Last refreshed: '+new Date().toLocaleString('en-GB',{dateStyle:'medium',timeStyle:'short'});
// // }

// // // ==================================================================
// // // SECTION 6 — REFRESH BUTTON + REPORT REGISTER
// // // ==================================================================

// // async function refresh() {
// //   const btn = document.getElementById('pfr-rb'), app = document.getElementById('pfr-app');
// //   if (!btn || !app) return;
// //   if (!app.innerHTML) app.innerHTML = '<div style="padding:60px;text-align:center;color:#64748b">Loading report…</div>';
// //   btn.classList.add('spin');
// //   try { render(await fetchData()); }
// //   catch (e) {
// //     console.error(e);
// //     app.innerHTML = '<div style="padding:40px;text-align:center;color:#be123c">Could not load data. ' + ((e && e.message) || 'See Error Log.') + '</div>';
// //   }
// //   finally { setTimeout(() => btn.classList.remove('spin'), 500); }
// // }

// // frappe.query_reports["tareqix finance report"] = {
// //   filters: [],
// //   onload: function (report) {
// //     if (!document.getElementById('pfr-style')) {
// //       const st = document.createElement('style'); st.id = 'pfr-style'; st.textContent = PFR_CSS; document.head.appendChild(st);
// //     }
// //     $('#pfr-root').remove();
// //     $(report.page.main).prepend('<div id="pfr-root" style="width:100%">' + PFR_SHELL + '</div>');
// //     document.getElementById('pfr-rb').onclick = refresh;
// //     const std_refresh = report.refresh.bind(report);          // the standard "Refresh" button also reloads the design
// //     report.refresh = function () { const r = std_refresh(); refresh(); return r; };
// //     refresh();
// //   },
// // };
























/* Project-wise Financial Report — Frappe Script Report (JS)
 * File: <app>/<module>/page/project_financial_report/tareqix_finance_report.js
 * Edit one SECTION at a time and share only that section when you need changes. */

// ==================================================================
// SECTION 1 — CONFIG  (edit API method path, colours, currency)
// ==================================================================

const PFR_API_METHOD = "tareqix_hrms.tareqix_hrms.report.tareqix_finance_report.tareqix_finance_report.get_report";
const PFR_CUR = "OMR";     // currency shown before every amount
const PFR_DEC = 3;         // Omani Rial = 3 decimals (set 2 if you prefer 2 decimals)
const C = ["#6366f1","#06b6d4","#f59e0b","#ec4899","#10b981","#8b5cf6","#f43f5e","#0ea5e9","#84cc16","#f97316"]; // project colours
const F = n => n.toLocaleString('en-US',{minimumFractionDigits:PFR_DEC,maximumFractionDigits:PFR_DEC});            // plain number (chart labels)
const M = n => `<span class="cu">${PFR_CUR}</span> ${F(n)}`;                                                       // amount with currency
const sum = a => a.reduce((s,x)=>s+x[2],0);

// customer name grouping (same spellings grouped into one customer)
const ck=n=>{const l=n.toLowerCase();for(const [k,v] of [['jood','Al Jood Natural Resource LLC'],['jassar','Al Jassar LLC'],['rafaa','Al Rafaa Trading & Contracting'],['gpti','GPTI L.L.C'],['larsen','Larsen & Toubro (Oman)'],['tasnim','Al Tasnim Enterprises'],['aura','Aura Engineering LLC'],['yellow','Yellow Oasis Trading']])if(l.includes(k))return v;return n};

// state + customer filter  (sites are matched by project NAME, ignoring case / extra spaces)
let PFR_RAW = null, PFR_CUST = '';
const pfrN = v => String(v || '').trim().toLowerCase();
function pfrFilter(raw, cust) {
  const deps = raw.deps || [];
  if (!cust) return { data: raw.data, sal: raw.sal, deps, cust: '' };

  // sites (projects) of the selected customer = projects that have this customer's invoices
  const data = raw.data
    .map(p => ({ ...p, inv: p.inv.filter(x => ck(x[3]) === cust) }))
    .filter(p => p.inv.length);
  const keys = new Set();
  data.forEach(p => { keys.add(pfrN(p.id)); keys.add(pfrN(p.name)); });
  const inSite = (...vals) => vals.some(v => v && keys.has(pfrN(v)));

  // employee -> his single deployed site (used only when a salary slip has no Site selected)
  const empSites = {};
  deps.forEach(d => {
    const s = pfrN(d[1] || d[0]);
    if (d[2] && s) (empSites[d[2]] = empSites[d[2]] || new Set()).add(s);
  });

  // index 8 = effective site of each slip (slip's own site, else the employee's only deployment site)
  const sal = raw.sal.map(s => {
    const one = empSites[s[5]] && empSites[s[5]].size === 1 ? [...empSites[s[5]]][0] : '';
    return [s[0], s[1], s[2], s[3], s[4], s[5], s[6], s[7] || '', s[7] || s[6] || one];
  }).filter(s => inSite(s[8]));

  return { data, sal, deps: deps.filter(d => inSite(d[0], d[1])), cust };
}

// ==================================================================
// SECTION 2 — STYLES  (all CSS, scoped under .pfr so it never affects the rest of Frappe)
// ==================================================================
const PFR_CSS = `
.pfr *{box-sizing:border-box;margin:0;padding:0}
.pfr{width:100%;max-width:1600px;margin:0 auto;font-family:'Inter','Segoe UI',Arial,sans-serif;background:#f3f5fc;color:#1e293b;padding:0 0 36px;container-type:inline-size}
.pfr .top{background:linear-gradient(120deg,#0b1030,#27227a 60%,#5b21b6);color:#fff;padding:30px 44px 90px;display:flex;justify-content:space-between;align-items:center;gap:16px}
.pfr .top h1{font-size:34px;font-weight:800}
.pfr .top p{opacity:.8;margin-top:6px;font-size:14px}
.pfr .rf{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
.pfr .rf small{opacity:.8;font-size:12.5px}
.pfr #pfr-cust{background:rgba(255,255,255,.15);color:#fff;border:1px solid rgba(255,255,255,.35);border-radius:12px;padding:10px 12px;font-size:13px;font-weight:600;max-width:260px;height:auto}
.pfr #pfr-cust option{color:#1e293b}
.pfr #pfr-rb{background:linear-gradient(135deg,#22d3ee,#6366f1);border:0;color:#fff;font-weight:700;font-size:14px;padding:12px 22px;border-radius:14px;cursor:pointer;box-shadow:0 8px 20px rgba(0,0,0,.3);display:flex;gap:8px;align-items:center}
.pfr #pfr-rb svg{width:16px;height:16px}
.pfr .spin svg{animation:pfr-spin 0.8s linear infinite}
.pfr .main{padding:0 44px;margin-top:-62px}
.pfr .cu{font-size:.68em;font-weight:700;opacity:.72;margin-right:1px;letter-spacing:.3px}
.pfr .hb b .cu,.pfr .mg b .cu{font-size:.46em;opacity:.85}
.pfr .hero{display:grid;grid-template-columns:1fr 40px 1fr 40px 1fr 1.15fr;gap:12px;align-items:stretch}
.pfr .hb{border-radius:22px;padding:22px 24px;color:#fff;box-shadow:0 14px 30px rgba(30,27,75,.22)}
.pfr .hb i{font-style:normal;font-size:12px;letter-spacing:1.3px;text-transform:uppercase;opacity:.9}
.pfr .hb b{display:block;font-size:29px;margin:8px 0 4px;white-space:nowrap}
.pfr .hb small{opacity:.88;font-size:12.5px}
.pfr .b1{background:linear-gradient(135deg,#2563eb,#06b6d4)}
.pfr .b2{background:linear-gradient(135deg,#f97316,#f43f5e)}
.pfr .b3{background:linear-gradient(135deg,#059669,#34d399)}
.pfr .b3.loss{background:linear-gradient(135deg,#be123c,#f43f5e)}
.pfr .op{display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:800;color:#6366f1}
.pfr .mg{background:#fff;border-radius:22px;padding:22px 24px;box-shadow:0 10px 26px rgba(15,23,42,.08)}
.pfr .mg i{font-style:normal;font-size:12px;letter-spacing:1.3px;color:#64748b;text-transform:uppercase}
.pfr .mg b{display:block;font-size:31px;color:#6d28d9;margin:8px 0 8px}
.pfr .bar{height:10px;border-radius:8px;background:#e2e8f0;overflow:hidden}
.pfr .bar div{height:100%;background:linear-gradient(90deg,#10b981,#22d3ee)}
.pfr .pfr-row{display:grid;gap:20px;margin-top:20px;align-items:stretch}
.pfr .pn{background:#fff;border-radius:22px;padding:24px 26px;box-shadow:0 10px 26px rgba(15,23,42,.07);display:flex;flex-direction:column;min-width:0;overflow-x:auto}
.pfr .hd{display:flex;align-items:center;gap:10px;font-size:17px;font-weight:800;margin-bottom:4px}
.pfr .hd i{width:12px;height:12px;border-radius:4px}
.pfr .hd em{margin-left:auto;font-style:normal;font-size:14px;font-weight:800}
.pfr .ds{font-size:12px;color:#94a3b8;margin-bottom:14px}
.pfr table{width:100%;border-collapse:collapse;font-size:12px}
.pfr th{text-align:left;color:#94a3b8;font-size:10.5px;letter-spacing:.8px;text-transform:uppercase;padding:7px 8px;border-bottom:2px solid #eef2f7}
.pfr td{padding:6.5px 8px;border-bottom:1px solid #f1f5f9;vertical-align:middle}
.pfr tr:nth-child(even) td{background:#fafbff}
.pfr .r{text-align:right}
.pfr th.r{text-align:right}
.pfr td.r{white-space:nowrap}
.pfr .id{font-weight:700;white-space:nowrap}
.pfr .m{color:#94a3b8}
.pfr .g{color:#059669;font-weight:700}
.pfr .rd{color:#e11d48;font-weight:700}
.pfr .tg{font-size:10.5px;font-weight:700;padding:3px 9px;border-radius:20px;white-space:nowrap;color:var(--c);background:color-mix(in srgb,var(--c) 13%,white)}
.pfr .ft{margin-top:auto;padding-top:12px}
.pfr .ft div{display:flex;justify-content:space-between;background:linear-gradient(90deg,#eef2ff,#f5f3ff);padding:11px 14px;border-radius:12px;font-weight:800;font-size:13.5px}
.pfr .cat{margin-bottom:15px}
.pfr .cat div:first-child{display:flex;justify-content:space-between;font-size:13px;font-weight:600;margin-bottom:6px}
.pfr .cat .t{height:11px;background:#f1f5f9;border-radius:8px}
.pfr .cat .t div{height:11px;border-radius:8px}
.pfr .stk{display:flex;height:16px;border-radius:10px;overflow:hidden;margin:6px 0 12px}
.pfr .lgd{display:flex;gap:18px;font-size:12px;color:#475569;margin-bottom:20px;flex-wrap:wrap}
.pfr .lgd i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px}
.pfr .tot td{background:linear-gradient(90deg,#27227a,#6d28d9)!important;color:#fff;font-weight:800;border:0}
.pfr .sub td{background:#fff7ed!important;font-weight:700;color:#c2410c}
.pfr .fin td{background:#ecfdf5!important;font-weight:800;color:#047857;font-size:13px}
.pfr .fin.loss td{background:#fff1f2!important;color:#be123c}
.pfr .smp{background:#fef3c7;color:#b45309;font-size:10px;font-weight:800;padding:3px 9px;border-radius:20px}
.pfr td:nth-child(2){white-space:nowrap}
.pfr .cw{height:250px;display:flex;align-items:flex-end;justify-content:space-around;gap:8px}
.pfr .cw .pfr-col{position:relative;height:250px;width:20%}
.pfr .cw .bb{position:absolute;left:14%;right:14%;border-radius:8px}
.pfr .cw .vl{position:absolute;left:0;right:0;text-align:center;font-size:11.5px;font-weight:800}
.pfr .cw .nm{position:absolute;bottom:-24px;left:0;right:0;text-align:center;font-size:12px;font-weight:700;color:#475569}
.pfr .dn{display:flex;flex-direction:column;align-items:center;gap:16px}
.pfr .dd{width:180px;height:180px;border-radius:50%;position:relative}
.pfr .dd:after{content:"";position:absolute;inset:42px;background:#fff;border-radius:50%}
.pfr .dc{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:11px;color:#64748b}
.pfr .dc b{font-size:15px;color:#1e293b}
.pfr .lg{width:100%;font-size:12.5px}
.pfr .lg div{display:flex;align-items:center;gap:8px;margin-bottom:7px;color:#475569}
.pfr .lg i{width:11px;height:11px;border-radius:4px}
.pfr .lg b{margin-left:auto;color:#1e293b}
.pfr .pb{display:grid;grid-template-columns:230px 1fr 130px;gap:12px;align-items:center;margin-bottom:11px;font-size:12px}
.pfr .pb .tr{height:9px;background:#eef2ff;border-radius:6px;margin:2px 0}
.pfr .pb .tr div{height:9px;border-radius:6px}
.pfr .lb{display:grid;grid-template-columns:30px 1fr 130px;gap:12px;align-items:center;margin-bottom:14px}
.pfr .lb .rk{width:28px;height:28px;border-radius:50%;color:#fff;font-weight:800;font-size:12px;display:flex;align-items:center;justify-content:center}
.pfr .lb .t{height:9px;background:#eef2ff;border-radius:6px;margin-top:5px}
.pfr .lb .t div{height:9px;border-radius:6px}
.pfr .two{display:grid;grid-template-columns:1fr 1fr;gap:26px}
.pfr .two>div{min-width:0;overflow-x:auto}

/* ---- Deployment, Billing & Cost by Site (customer view) ---- */
.pfr .ov{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:6px 0 4px}
.pfr .oc{border-radius:16px;padding:14px 16px;background:#faf9ff;border:1.5px solid #ede9fe;min-width:0}
.pfr .oc .t{display:flex;align-items:center;gap:8px;font-size:12px;font-weight:700}
.pfr .oc b{display:block;font-size:19px;margin-top:6px;white-space:nowrap}
.pfr .oc small{color:#94a3b8;font-size:11px}
.pfr .site{border:1.5px solid #ede9fe;border-radius:18px;padding:18px 20px;margin-top:12px}
.pfr .site .sh{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:4px;font-weight:800;font-size:14px;cursor:pointer}
.pfr .site .sh em{margin-left:auto;font-style:normal;font-size:12.5px;color:#6d28d9}
.pfr .site .tgl:before{content:'▾ '}
.pfr .site.clp .tgl:before{content:'▸ '}
.pfr .site .hint{display:none}
.pfr .site.clp .hint{display:inline}
.pfr .site.clp .sg2{display:none}
.pfr .loc{font-size:11.5px;color:#64748b;margin:0 0 8px}
.pfr .loc b{color:#475569}
.pfr .chips{display:flex;gap:8px;margin:2px 0 10px;flex-wrap:wrap}
.pfr .chip{font-size:11.5px;font-weight:700;padding:5px 11px;border-radius:20px;background:color-mix(in srgb,var(--c) 11%,white);color:var(--c)}
.pfr .sg2{display:grid;grid-template-columns:1.35fr 1fr;gap:18px 22px;margin-top:8px}
.pfr .cell{min-width:0;overflow-x:auto}
.pfr .cell h4{font-size:12px;letter-spacing:.8px;text-transform:uppercase;color:#64748b;margin-bottom:6px;display:flex;justify-content:space-between;gap:8px}
.pfr .cell td{padding:7px 8px}
.pfr .cell td .m{font-weight:400;font-size:11px}
.pfr .cell td.cu2{max-width:150px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pfr .sub2 td{background:#f1f5f9!important;font-weight:800}
.pfr .av{display:inline-flex;width:30px;height:30px;border-radius:50%;color:#fff;font-weight:800;font-size:11px;align-items:center;justify-content:center;margin-right:10px;vertical-align:middle}
.pfr .avs{margin-left:40px}
.pfr .eq{display:flex;align-items:center;gap:10px;margin-top:14px;background:linear-gradient(90deg,#eef2ff,#f5f3ff);border-radius:12px;padding:10px 16px;font-size:12.5px;font-weight:700;flex-wrap:wrap}
.pfr .eq span{color:#64748b;font-weight:600}
.pfr .eq .x{color:#6366f1;font-size:16px}
.pfr .eq.all{background:linear-gradient(90deg,#27227a,#6d28d9);color:#fff;margin-top:18px;font-size:13.5px}
.pfr .eq.all span{color:#c7d2fe}
.pfr .eq.all .x{color:#a5b4fc}
.pfr .none{padding:14px;text-align:center;color:#94a3b8;font-size:12.5px;background:#fafbff;border-radius:12px}
body[data-route*="Tareqix"] .layout-main-section > :not(#pfr-root){display:none!important}
@keyframes pfr-spin{to{transform:rotate(360deg)}}

/* responsive: follows the width of the report area (laptop, tablet, phone, sidebar open/closed) */
@container (max-width:1300px){
 .pfr .pfr-row{grid-template-columns:1fr 1fr!important}
 .pfr .hero{grid-template-columns:1fr 1fr 1fr}
 .pfr .hero .op{display:none}
 .pfr .hero .mg{grid-column:1/-1}
 .pfr .hb b,.pfr .mg b{font-size:25px}
 .pfr .sg2{grid-template-columns:1fr}
}
@container (max-width:900px){
 .pfr .pfr-row,.pfr .two{grid-template-columns:1fr!important}
 .pfr .hero{grid-template-columns:1fr 1fr}
 .pfr .top{flex-direction:column;align-items:flex-start;padding:24px 20px 80px}
 .pfr .top h1{font-size:26px}
 .pfr .main{padding:0 16px}
 .pfr .pn{padding:20px 18px}
 .pfr .pb{grid-template-columns:120px 1fr 110px}
 .pfr .ov{grid-template-columns:1fr}
 .pfr .site{padding:14px}
}
@container (max-width:560px){
 .pfr .hero{grid-template-columns:1fr}
 .pfr .rf{width:100%}
 .pfr #pfr-cust{max-width:100%;flex:1 1 100%}
 .pfr .pb{grid-template-columns:90px 1fr 100px}
 .pfr .cw .vl{font-size:10px}
}
`;

// ==================================================================
// SECTION 3 — PAGE SHELL  (title bar + Customer select + Refresh button + content holder)
// ==================================================================
const PFR_SHELL = `<div class="pfr"><div class="top"><div><h1>Project-wise Financial Report</h1><p>Billing vs expenses vs salary — profit &amp; loss across all projects · Tareqix HRMS · All amounts in ${PFR_CUR}</p></div><div class="rf"><select id="pfr-cust"><option value="">All Customers</option></select><small id="pfr-lu"></small><button id="pfr-rb"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5"/></svg>Refresh</button></div></div><div class="main" id="pfr-app"></div></div>`;

// ==================================================================
// SECTION 4 — DATA FETCH  (calls the Python method; endpoint + token stay on the server)
// ==================================================================

function fetchData() {
  return new Promise((resolve, reject) => {
    frappe.call({
      method: PFR_API_METHOD,
      callback: r => (r.message ? resolve(r.message) : reject(new Error("Empty response"))),
      error: reject,
    });
  });   // returns { data: [projects...], sal: [salary slips...], deps: [deployments...] }
}

// ==================================================================
// SECTION 5 — RENDER  (5A totals · 5B charts · 5C-5H layout blocks · 5I site card)
// ==================================================================
const tag=(p,i)=>`<span class="tg" style="--c:${C[i%C.length]}">${p.name}</span>`;
function render({data,sal,deps,cust}){

 // ----- 5A  TOTALS & CALCULATIONS (billed, expenses, journal, salary, profit) -----
 const billed=data.reduce((s,p)=>s+sum(p.inv),0),ex=data.reduce((s,p)=>s+sum(p.exp),0),jv=data.reduce((s,p)=>s+sum(p.jv),0);
 const sg=sal.reduce((s,x)=>s+x[3],0),sd=sal.reduce((s,x)=>s+x[4],0),cost=ex+jv+sg,profit=billed-cost,mgn=billed?profit/billed*100:0;
 const cnt=k=>data.reduce((s,p)=>s+p[k].length,0);
 const cats={};data.forEach(p=>p.exp.forEach(e=>{const c=e[3].split(' - ')[0];cats[c]=(cats[c]||0)+e[2]}));
 const catRows=Object.entries(cats).sort((a,b)=>b[1]-a[1]);const cc=["#f97316","#ec4899","#8b5cf6"];
 const pct=v=>(cost?v/cost*100:0).toFixed(1);
 let proj="";data.forEach((p,i)=>{const b=sum(p.inv),e=sum(p.exp),j=sum(p.jv),n=b-e-j;proj+=`<tr><td>${tag(p,i)}</td><td class="m">${p.id}</td><td class="r">${M(b)}</td><td class="r" style="color:#ea580c">${M(e)}</td><td class="r" style="color:#0e7490">${M(j)}</td><td class="r ${n<0?'rd':'g'}">${M(n)}</td><td class="r m">${b?(n/b*100).toFixed(1)+'%':'—'}</td></tr>`});
 const invs=[];data.forEach((p,i)=>p.inv.forEach(x=>invs.push([x,p,i])));const h=Math.ceil(invs.length/2);
 const it=a=>`<table><tr><th>Invoice</th><th>Date</th><th>Project</th><th>Customer</th><th class=r>Billing Amount</th></tr>${a.map(([x,p,i])=>`<tr><td class="id" style="color:#2563eb">${x[0]}</td><td>${x[1]}</td><td>${tag(p,i)}</td><td>${x[3]}</td><td class="r"><b>${M(x[2])}</b></td></tr>`).join('')}</table>`;
 const exr=[];data.forEach((p,i)=>p.exp.forEach(x=>exr.push([x,p,i])));const jvr=[];data.forEach((p,i)=>p.jv.forEach(x=>jvr.push([x,p,i])));


 // ----- 5B  CHART BUILDERS (waterfall, trend line, donut, project bars, customers) -----
 const mk={};data.forEach(p=>p.inv.forEach(x=>{const k=x[1].slice(0,7);mk[k]=(mk[k]||0)+x[2]}));
 const ks=Object.keys(mk).sort();const months=[];if(ks.length){let [y,m]=ks[0].split('-').map(Number);const [y2,m2]=ks[ks.length-1].split('-').map(Number);while(y<y2||(y==y2&&m<=m2)){months.push(y+'-'+String(m).padStart(2,'0'));m++;if(m>12){m=1;y++}}}
 const MN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
 const vals=months.map(k=>mk[k]||0),mxv=Math.max(...vals,1);
 const W=560,H=250,pl=30,pr=30,pt=34,pb=36,xs=i=>pl+i*(W-pl-pr)/Math.max(months.length-1,1),ys=v=>pt+(H-pt-pb)*(1-v/mxv);
 const pts=vals.map((v,i)=>[xs(i),ys(v)]);const ln=pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ');
 const area=pts.length?ln+` L${pts[pts.length-1][0]} ${H-pb} L${pts[0][0]} ${H-pb} Z`:'';
 const trend=`<svg viewBox="0 0 ${W} ${H}" width="100%"><defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6366f1" stop-opacity=".45"/><stop offset="1" stop-color="#6366f1" stop-opacity="0"/></linearGradient><linearGradient id="gl" x1="0" x2="1"><stop offset="0" stop-color="#06b6d4"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient></defs>${[0,1,2,3].map(i=>`<line x1="${pl}" x2="${W-pr}" y1="${pt+(H-pt-pb)*i/3}" y2="${pt+(H-pt-pb)*i/3}" stroke="#eef2f7"/>`).join('')}<path d="${area}" fill="url(#ga)"/><path d="${ln}" fill="none" stroke="url(#gl)" stroke-width="4" stroke-linejoin="round"/>${pts.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#fff" stroke="#6366f1" stroke-width="3"/><text x="${p[0]}" y="${p[1]-13}" text-anchor="middle" font-size="12" font-weight="800" fill="#4338ca">${vals[i]?F(vals[i]):'—'}</text><text x="${p[0]}" y="${H-12}" text-anchor="middle" font-size="12" font-weight="700" fill="#64748b">${MN[+months[i].slice(5)-1]}</text>`).join('')}</svg>`;
 const sc=190/Math.max(billed,1);const st=[['Billed',0,billed,'#2563eb',billed],['Expenses',billed-ex,ex,'#f97316',-ex],['Journal',billed-ex-jv,jv,'#0891b2',-jv],['Salary',profit,sg,'#10b981',-sg],[profit<0?'Net Loss':'Net Profit',0,Math.abs(profit),profit<0?'#e11d48':'#059669',profit]];
 const wf=`<div class="cw">${st.map(([n,b,h,c,v])=>`<div class="pfr-col"><div class="vl" style="bottom:${Math.max(b,0)*sc+Math.max(h*sc,5)+6}px;color:${c}">${v<0?'−':''}${F(Math.abs(v))}</div><div class="bb" style="bottom:${Math.max(b,0)*sc}px;height:${Math.max(h*sc,5)}px;background:linear-gradient(180deg,${c},color-mix(in srgb,${c} 60%,#fff))"></div><div class="nm">${n}</div></div>`).join('')}</div>`;
 const parts=[['Expenses',ex,'#f97316'],['Journal',jv,'#0891b2'],['Salary',sg,'#10b981']];let ac=0;const cg=parts.map(([n,v,c])=>{const a=ac;ac+=cost?v/cost*100:0;return `${c} ${a}% ${ac}%`}).join(',');
 const don=`<div class="dn"><div style="position:relative"><div class="dd" style="background:conic-gradient(${cg})"></div><div class="dc"><span>Total Cost</span><b>${M(cost)}</b></div></div><div class="lg">${parts.map(([n,v,c])=>`<div><i style="background:${c}"></i>${n}<b>${M(v)} · ${pct(v)}%</b></div>`).join('')}</div></div>`;
 const mxb=Math.max(...data.map(p=>sum(p.inv)),1);
 const pbars=data.map((p,i)=>{const b=sum(p.inv),c=sum(p.exp)+sum(p.jv);return `<div class="pb"><div>${tag(p,i)}</div><div><div class="tr"><div style="width:${Math.max(b/mxb*100,.8)}%;background:linear-gradient(90deg,#2563eb,#06b6d4)"></div></div><div class="tr"><div style="width:${Math.max(c/mxb*100,.8)}%;background:linear-gradient(90deg,#f97316,#f43f5e)"></div></div></div><b class="${b-c<0?'rd':'g'}" style="text-align:right;white-space:nowrap">${M(b-c)}</b></div>`}).join('');
 const cu={};data.forEach(p=>p.inv.forEach(x=>{const k=ck(x[3]);cu[k]=(cu[k]||0)+x[2]}));const top=Object.entries(cu).sort((a,b)=>b[1]-a[1]).slice(0,6);
 const custRows=top.map(([n,v],i)=>`<div class="lb"><div class="rk" style="background:${C[i]}">${i+1}</div><div><b style="font-size:13px">${n}</b><div class="t"><div style="width:${v/top[0][1]*100}%;background:${C[i]}"></div></div></div><b style="text-align:right;font-size:13px;white-space:nowrap">${M(v)}</b></div>`).join('');
 const charts=`<div class="pfr-row" style="grid-template-columns:1.1fr 1.25fr .85fr"><div class="pn"><div class="hd"><i style="background:#2563eb"></i>Profit Waterfall</div><div class="ds">From billing to net ${profit<0?'loss':'profit'} (${PFR_CUR})</div>${wf}<div style="height:22px"></div></div><div class="pn"><div class="hd"><i style="background:#6366f1"></i>Monthly Billing Trend</div><div class="ds">Invoiced amount by month (${PFR_CUR})</div>${trend}</div><div class="pn"><div class="hd"><i style="background:#f97316"></i>Cost Composition</div><div class="ds">Share of total expenses</div>${don}</div></div>
 <div class="pfr-row" style="grid-template-columns:1.5fr 1fr"><div class="pn"><div class="hd"><i style="background:#06b6d4"></i>Billed vs Expenses by Project<em style="color:#64748b;font-size:12px"><span style="color:#2563eb">■ Billed</span> &nbsp; <span style="color:#f97316">■ Expenses + Journal</span> &nbsp; Profit</em></div><div class="ds">Profit / loss before salary shown on the right</div>${pbars}</div><div class="pn"><div class="hd"><i style="background:#ec4899"></i>Top Customers<em style="color:#be185d">by billing</em></div><div class="ds">Same customer spellings grouped</div>${custRows}</div></div>`;

//  // ----- 5I  DEPLOYMENT, BILLING & COST BY SITE (shown only when a customer is selected) -----
//  const t5=v=>v&&v!=='0:00:00'?String(v).slice(0,5):'';
//  const ini=n=>(String(n||'?').trim().split(/\s+/).map(w=>w[0]).join('').slice(0,2)||'?').toUpperCase();
//  const eqs=(b,e,j,s,n,all)=>`<div class="eq${all?' all':''}"><span>${all?'ALL SITES · ':''}Billed</span> ${M(b)} <b class="x">−</b><span>Expenses</span> ${M(e)} <b class="x">−</b><span>Journal</span> ${M(j)} <b class="x">−</b><span>Salary</span> ${M(s)} <b class="x">=</b><span>${all?(n<0?'Net loss':'Net'):(n<0?'Site loss':'Site net')}</span><b class="${n<0?'rd':'g'}" style="font-size:14px">${M(n)}</b></div>`;
//  let dpl="";
//  if(cust){
//   const S=data.map((p,i)=>{
//    const match=v=>!!v&&(pfrN(v)===pfrN(p.id)||pfrN(v)===pfrN(p.name));
//    const E={};
//    deps.filter(d=>match(d[0])||match(d[1])).forEach(d=>{const k=d[2]||d[3];
//     E[k]=E[k]||{id:d[2],name:d[3],trade:d[4],type:d[5],act:d[6],sh:t5(d[7])?t5(d[7])+'–'+t5(d[8]):'',n:0,g:0,nt:0,per:[]}});
//    sal.filter(s=>match(s[8])).forEach(s=>{const k=s[5]||s[1];
//     const e=E[k]=E[k]||{id:s[5],name:s[1],trade:'',type:'',act:null,sh:'',n:0,g:0,nt:0,per:[]};
//     e.n++;e.g+=s[3];e.nt+=s[3]-s[4];e.per.push(s[2])});
//    const L=Object.values(E),tg=L.reduce((a,e)=>a+e.g,0),tn=L.reduce((a,e)=>a+e.nt,0);
//    const b=sum(p.inv),pex=sum(p.exp),pjv=sum(p.jv);
//    return {p,i,L,tg,tn,b,pex,pjv,net:b-pex-pjv-tg};
//   });
//   const nEmp=S.reduce((a,s)=>a+s.L.length,0);
//   const ov=S.map(s=>`<div class="oc"><div class="t">${tag(s.p,s.i)}</div><b class="${s.net<0?'rd':'g'}">${M(s.net)}</b><small>Site ${s.net<0?'loss':'net'} · ${s.L.length?s.L.length+' employee'+(s.L.length==1?'':'s'):'no deployment'} · ${s.p.inv.length} invoice${s.p.inv.length==1?'':'s'}</small></div>`).join('');
//   const blocks=S.map((s,k)=>{
//    const {p,i,L,tg,tn,b,pex,pjv,net}=s;
//    const chips=`<div class="chips"><span class="chip" style="--c:#2563eb">Billed ${M(b)}${s.L.length?'':' · '+p.inv.length+' invoice'+(p.inv.length==1?'':'s')}</span><span class="chip" style="--c:#ea580c">Expenses ${M(pex)}</span><span class="chip" style="--c:#0891b2">Journal ${M(pjv)}</span><span class="chip" style="--c:#059669">Salary ${M(tg)}${L.length?'':' · no deployment'}</span></div>`;
//    const empT=L.length?`<table><tr><th>Employee</th><th>Trade</th><th>Shift</th><th class=r>Slips</th><th class=r>Gross</th><th class=r>Net</th></tr>${L.map((e,q)=>`<tr><td class="id"><span class="av" style="background:${C[q%C.length]}">${ini(e.name)}</span>${e.name||'—'}${e.act===0?' <span class="tg" style="--c:#94a3b8">Inactive</span>':''}<div class="m avs">${e.id||''}${e.type?' · '+e.type:''}</div></td><td>${e.trade||'—'}</td><td>${e.sh||'—'}</td><td class="r">${e.n||'—'}<div class="m">${[...new Set(e.per)].join(', ')}</div></td><td class="r"><b>${M(e.g)}</b></td><td class="r g">${M(e.nt)}</td></tr>`).join('')}<tr class="sub"><td colspan=4>Site salary total</td><td class="r">${M(tg)}</td><td class="r">${M(tn)}</td></tr></table>`:'<div class="none">No employees deployed or salary slips found for this site</div>';
//    const invT=p.inv.length?`<table><tr><th>Invoice</th><th>Date</th><th>Customer</th><th class=r>Amount</th></tr>${p.inv.map(x=>`<tr><td class="id" style="color:#2563eb">${x[0]}</td><td>${x[1]}</td><td class="cu2" title="${x[3]}">${x[3]}</td><td class="r"><b>${M(x[2])}</b></td></tr>`).join('')}<tr class="sub2"><td colspan=3 style="color:#2563eb">Billed total · ${p.inv.length} invoice${p.inv.length==1?'':'s'}</td><td class="r" style="color:#2563eb">${M(b)}</td></tr></table>`:'<div class="none">No sales invoices on this site</div>';
//    const expT=p.exp.length?`<table><tr><th>Expense</th><th>Date</th><th>Category</th><th class=r>Amount</th></tr>${p.exp.map(x=>`<tr><td class="id" style="color:#ea580c">${x[0]}</td><td>${x[1]}</td><td>${x[3].split(' - ')[0]}</td><td class="r"><b>${M(x[2])}</b></td></tr>`).join('')}<tr class="sub"><td colspan=3>Expenses total · ${p.exp.length} claim${p.exp.length==1?'':'s'}</td><td class="r">${M(pex)}</td></tr></table>`:'<div class="none">No expenses booked on this site</div>';
//    const jvT=p.jv.length?`<table><tr><th>Voucher</th><th>Date</th><th>Type</th><th class=r>Amount</th></tr>${p.jv.map(x=>`<tr><td class="id" style="color:#0891b2">${x[0]}</td><td>${x[1]}</td><td>${x[3]||'Journal Entry'}</td><td class="r"><b>${M(x[2])}</b></td></tr>`).join('')}<tr class="sub2"><td colspan=3 style="color:#0e7490">Journal total · ${p.jv.length} voucher${p.jv.length==1?'':'s'}</td><td class="r" style="color:#0e7490">${M(pjv)}</td></tr></table>`:'<div class="none">No journal entries on this site</div>';
//    return `<div class="site${L.length?'':' clp'}"><div class="sh" onclick="this.parentNode.classList.toggle('clp')">${tag(p,i)}<span class="m" style="font-size:12px;font-weight:600">${p.id}</span><em><span class="tgl">Site ${k+1} of ${S.length}</span><span class="hint"> · tap to expand</span></em></div>
//    ${p.site?`<div class="loc"><b>Site:</b> ${p.site}</div>`:''}${chips}
//    <div class="sg2">
//     <div class="cell"><h4>Employees &amp; salary <span style="color:#059669">${M(tg)}</span></h4>${empT}</div>
//     <div class="cell"><h4>Sales invoices <span style="color:#2563eb">${M(b)}</span></h4>${invT}</div>
//     <div class="cell"><h4>Expenses <span style="color:#ea580c">${M(pex)}</span></h4>${expT}</div>
//     <div class="cell"><h4>Journal entries <span style="color:#0891b2">${M(pjv)}</span></h4>${jvT}</div>
//    </div>
//    ${eqs(b,pex,pjv,tg,net,false)}</div>`;
//   }).join('');
//   dpl=`<!-- ===== 5I DEPLOYMENT, BILLING & COST BY SITE ===== -->
//  <div class="pn" style="margin-top:20px"><div class="hd"><i style="background:#8b5cf6"></i>Deployment, Billing &amp; Cost by Site<em style="color:#6d28d9">${S.length} site${S.length==1?'':'s'} · ${nEmp} employee${nEmp==1?'':'s'}</em></div><div class="ds">${cust} · per site: employees &amp; salary, sales invoices, expenses and journal entries</div><div class="ov">${ov}</div>${blocks}${eqs(billed,ex,jv,sg,profit,true)}</div>`;
//  }


 // ----- 5I  INDIVIDUAL CUSTOMER: DEPLOYMENT, BILLING & COST BY SITE -----

 const t5 = v => v && v !== '0:00:00' ? String(v).slice(0, 5) : '';
 const ini = n => (String(n || '?').trim().split(/\s+/).map(w => w[0]).join('').slice(0, 2) || '?').toUpperCase();

 const eqs = (b, e, j, s, n, all) => `
   <div class="eq${all ? ' all' : ''}">
     <span>${all ? 'ALL SITES · ' : ''}Billed</span> ${M(b)}
     <b class="x">−</b><span>Expenses</span> ${M(e)}
     <b class="x">−</b><span>Journal</span> ${M(j)}
     <b class="x">−</b><span>Salary</span> ${M(s)}
     <b class="x">=</b>
     <span>${all ? (n < 0 ? 'Net loss' : 'Net') : (n < 0 ? 'Site loss' : 'Site net')}</span>
     <b class="${n < 0 ? 'rd' : 'g'}" style="font-size:14px">${M(n)}</b>
   </div>`;

 let dpl = '';

 if (cust) {

   // 1. BUILD SITE DATA FOR THE SELECTED CUSTOMER
   const S = data.map((p, i) => {

     const match = v =>
       !!v && (
         pfrN(v) === pfrN(p.id) ||
         pfrN(v) === pfrN(p.name)
       );

     const E = {};

     // Employees deployed at this project/site
     deps.filter(d => match(d[0]) || match(d[1])).forEach(d => {
       const k = d[2] || d[3];

       E[k] = E[k] || {
         id: d[2],
         name: d[3],
         trade: d[4],
         type: d[5],
         act: d[6],
         sh: t5(d[7]) && t5(d[8])
           ? t5(d[7]) + '–' + t5(d[8])
           : '',
         n: 0,
         g: 0,
         nt: 0,
         per: []
       };
     });

     // Salary slips belonging to this site
     sal.filter(s => match(s[8])).forEach(s => {

       const k = s[5] || s[1];

       const e = E[k] = E[k] || {
         id: s[5],
         name: s[1],
         trade: '',
         type: '',
         act: null,
         sh: '',
         n: 0,
         g: 0,
         nt: 0,
         per: []
       };

       e.n++;
       e.g += flt(s[3]);
       e.nt += flt(s[3]) - flt(s[4]);
       e.per.push(s[2]);
     });

     const L = Object.values(E);

     const tg = L.reduce((a, e) => a + e.g, 0);
     const tn = L.reduce((a, e) => a + e.nt, 0);

     const b = sum(p.inv);
     const pex = sum(p.exp);
     const pjv = sum(p.jv);

     return {
       p, i, L, tg, tn, b, pex, pjv,
       net: b - pex - pjv - tg
     };
   });

   const nEmp = S.reduce((a, s) => a + s.L.length, 0);

   // 2. TOP SITE SUMMARY CARDS
   const ov = S.map(s => `
     <div class="oc">
       <div class="t">${tag(s.p, s.i)}</div>
       <b class="${s.net < 0 ? 'rd' : 'g'}">${M(s.net)}</b>
       <small>
         Site ${s.net < 0 ? 'loss' : 'net'} ·
         ${s.L.length
           ? s.L.length + ' employee' + (s.L.length === 1 ? '' : 's')
           : 'no deployment'}
         · ${s.p.inv.length} invoice${s.p.inv.length === 1 ? '' : 's'}
       </small>
     </div>
   `).join('');

   // 3. FULL SITE CARDS
   const blocks = S.map((s, k) => {

     const { p, i, L, tg, tn, b, pex, pjv, net } = s;

     const chips = `
       <div class="chips">
         <span class="chip" style="--c:#2563eb">
           Billed ${M(b)}
         </span>
         <span class="chip" style="--c:#ea580c">
           Expenses ${M(pex)}
         </span>
         <span class="chip" style="--c:#0891b2">
           Journal ${M(pjv)}
         </span>
         <span class="chip" style="--c:#059669">
           Salary ${M(tg)}${L.length ? '' : ' · no deployment'}
         </span>
       </div>`;

     // EMPLOYEES AND SALARY
     const empT = L.length ? `
       <table>
         <tr>
           <th>Employee</th>
           <th>Trade</th>
           <th>Shift</th>
           <th class="r">Slips</th>
           <th class="r">Gross</th>
           <th class="r">Net</th>
         </tr>

         ${L.map((e, q) => `
           <tr>
             <td class="id">
               <span class="av" style="background:${C[q % C.length]}">
                 ${ini(e.name)}
               </span>
               ${e.name || '—'}
               ${e.act === 0
                 ? ' <span class="tg" style="--c:#94a3b8">Inactive</span>'
                 : ''}
               <div class="m avs">
                 ${e.id || ''}${e.type ? ' · ' + e.type : ''}
               </div>
             </td>
             <td>${e.trade || '—'}</td>
             <td>${e.sh || '—'}</td>
             <td class="r">
               ${e.n || '—'}
               <div class="m">${[...new Set(e.per)].join(', ')}</div>
             </td>
             <td class="r"><b>${M(e.g)}</b></td>
             <td class="r g">${M(e.nt)}</td>
           </tr>
         `).join('')}

         <tr class="sub">
           <td colspan="4">Site salary total</td>
           <td class="r">${M(tg)}</td>
           <td class="r">${M(tn)}</td>
         </tr>
       </table>
     ` : '<div class="none">No employees deployed or salary slips found for this site</div>';

     // SALES INVOICES
     const invT = p.inv.length ? `
       <table>
         <tr>
           <th>Invoice</th>
           <th>Date</th>
           <th>Customer</th>
           <th class="r">Amount</th>
         </tr>

         ${p.inv.map(x => `
           <tr>
             <td class="id" style="color:#2563eb">${x[0]}</td>
             <td>${x[1]}</td>
             <td class="cu2" title="${x[3]}">${x[3]}</td>
             <td class="r"><b>${M(x[2])}</b></td>
           </tr>
         `).join('')}

         <tr class="sub2">
           <td colspan="3" style="color:#2563eb">
             Billed total · ${p.inv.length} invoices
           </td>
           <td class="r" style="color:#2563eb">${M(b)}</td>
         </tr>
       </table>
     ` : '<div class="none">No sales invoices on this site</div>';

     // EXPENSES
     const expT = p.exp.length ? `
       <table>
         <tr>
           <th>Expense</th>
           <th>Date</th>
           <th>Category</th>
           <th class="r">Amount</th>
         </tr>

         ${p.exp.map(x => `
           <tr>
             <td class="id" style="color:#ea580c">${x[0]}</td>
             <td>${x[1]}</td>
             <td>${(x[3] || '').split(' - ')[0]}</td>
             <td class="r"><b>${M(x[2])}</b></td>
           </tr>
         `).join('')}

         <tr class="sub">
           <td colspan="3">Expenses total · ${p.exp.length} claims</td>
           <td class="r">${M(pex)}</td>
         </tr>
       </table>
     ` : '<div class="none">No expenses booked on this site</div>';

     // JOURNAL ENTRIES
     const jvT = p.jv.length ? `
       <table>
         <tr>
           <th>Voucher</th>
           <th>Date</th>
           <th>Type</th>
           <th class="r">Amount</th>
         </tr>

         ${p.jv.map(x => `
           <tr>
             <td class="id" style="color:#0891b2">${x[0]}</td>
             <td>${x[1]}</td>
             <td>${x[3] || 'Journal Entry'}</td>
             <td class="r"><b>${M(x[2])}</b></td>
           </tr>
         `).join('')}

         <tr class="sub2">
           <td colspan="3" style="color:#0e7490">
             Journal total · ${p.jv.length} vouchers
           </td>
           <td class="r" style="color:#0e7490">${M(pjv)}</td>
         </tr>
       </table>
     ` : '<div class="none">No journal entries on this site</div>';

     // COMPLETE SITE CARD
     return `
       <div class="site${L.length ? '' : ' clp'}">

         <div class="sh"
              onclick="this.parentNode.classList.toggle('clp')">

           ${tag(p, i)}

           <span class="m" style="font-size:12px;font-weight:600">
             ${p.id}
           </span>

           <em>
             <span class="tgl">Site ${k + 1} of ${S.length}</span>
             <span class="hint"> · tap to expand</span>
           </em>
         </div>

         ${p.site
           ? `<div class="loc"><b>Site:</b> ${p.site}</div>`
           : ''}

         ${chips}

         <div class="sg2">

           <div class="cell">
             <h4>Employees &amp; salary
               <span style="color:#059669">${M(tg)}</span>
             </h4>
             ${empT}
           </div>

           <div class="cell">
             <h4>Sales invoices
               <span style="color:#2563eb">${M(b)}</span>
             </h4>
             ${invT}
           </div>

           <div class="cell">
             <h4>Expenses
               <span style="color:#ea580c">${M(pex)}</span>
             </h4>
             ${expT}
           </div>

           <div class="cell">
             <h4>Journal entries
               <span style="color:#0891b2">${M(pjv)}</span>
             </h4>
             ${jvT}
           </div>

         </div>

         ${eqs(b, pex, pjv, tg, net, false)}

       </div>
     `;
   }).join('');

   // 4. CUSTOMER SITE REPORT
   dpl = `
     <div class="pn" style="margin-top:20px">

       <div class="hd">
         <i style="background:#8b5cf6"></i>
         Deployment, Billing &amp; Cost by Site

         <em style="color:#6d28d9">
           ${S.length} site${S.length === 1 ? '' : 's'} ·
           ${nEmp} employee${nEmp === 1 ? '' : 's'}
         </em>
       </div>

       <div class="ds">
         ${cust} · per site: employees &amp; salary, sales invoices,
         expenses and journal entries
       </div>

       <div class="ov">${ov}</div>

       ${blocks}

       ${eqs(billed, ex, jv, sg, profit, true)}

     </div>
   `;
 }




 // ----- 5C  PAGE LAYOUT (HTML blocks below, each marked with an HTML comment) -----
 document.getElementById('pfr-app').innerHTML=`

 <!-- ===== 5D HERO: Billed − Expenses = Profit + Margin ===== -->
 <div class="hero"><div class="hb b1"><i>Total Billed</i><b>${M(billed)}</b><small>${cnt('inv')} sales invoices</small></div><div class="op">−</div>
 <div class="hb b2"><i>Total Expenses</i><b>${M(cost)}</b><small>Expenses + Journal + Salary</small></div><div class="op">=</div>
 <div class="hb b3 ${profit<0?'loss':''}"><i>${profit<0?'Net Loss':'Net Profit'}</i><b>${M(Math.abs(profit))}</b><small>${profit<0?'Loss':'Profit'} after all costs</small></div>
 <div class="mg"><i>Profit Margin</i><b>${mgn.toFixed(1)}%</b><div class="bar"><div style="width:${Math.max(0,Math.min(100,mgn))}%"></div></div></div></div>

 ${dpl}

 ${cust ? '' : `

 <!-- ===== 5E CHART ROWS (see 5B) -->
 ${charts}

 <!-- ===== 5F EXPENSE DETAILS + PROFIT & LOSS BY PROJECT ===== -->
 <div class="pfr-row" style="grid-template-columns:1fr 1.5fr">
 <div class="pn"><div class="hd"><i style="background:#f97316"></i>Expense Details<em style="color:#ea580c">${M(cost)}</em></div><div class="ds">Where the total expense comes from</div>
 <div class="stk"><div style="width:${pct(ex)}%;background:#f97316"></div><div style="width:${pct(jv)}%;background:#0891b2"></div><div style="width:${pct(sg)}%;background:#10b981"></div></div>
 <div class="lgd"><span><i style="background:#f97316"></i>Expenses ${M(ex)} (${pct(ex)}%)</span><span><i style="background:#0891b2"></i>Journal ${M(jv)}</span><span><i style="background:#10b981"></i>Salary ${M(sg)}</span></div>
 ${catRows.map(([k,v],i)=>`<div class="cat"><div><span>${k}</span><span>${M(v)}</span></div><div class="t"><div style="width:${v/catRows[0][1]*100}%;background:${cc[i%cc.length]}"></div></div></div>`).join('')}
 <div class="ft"><div><span>Total Cost</span><span>${M(cost)}</span></div></div></div>
 <div class="pn"><div class="hd"><i style="background:#6d28d9"></i>Profit &amp; Loss by Project<em style="color:#6d28d9">${data.length} projects</em></div><div class="ds">Billing minus expenses and journal, per project</div>
 <table><tr><th>Project</th><th>ID</th><th class=r>Billed</th><th class=r>Expenses</th><th class=r>Journal</th><th class=r>Profit / Loss</th><th class=r>Margin</th></tr>${proj}
 <tr class="tot"><td colspan=2>TOTAL</td><td class="r">${M(billed)}</td><td class="r">${M(ex)}</td><td class="r">${M(jv)}</td><td class="r">${M(billed-ex-jv)}</td><td class="r">${billed?((billed-ex-jv)/billed*100).toFixed(1):0}%</td></tr>
 <tr class="sub"><td colspan=5>Less: Submitted salary slips (gross, ${cust?'selected customer sites':'company level'})</td><td class="r">− ${M(sg)}</td><td></td></tr>
 <tr class="fin ${profit<0?'loss':''}"><td colspan=5>${profit<0?'NET LOSS':'NET PROFIT'}</td><td class="r">${M(profit)}</td><td class="r">${mgn.toFixed(1)}%</td></tr></table></div></div>

 <!-- ===== 5G BILLING · SALES INVOICES ===== -->
 <div class="pn" style="margin-top:20px"><div class="hd"><i style="background:#2563eb"></i>Billing · Sales Invoices<em style="color:#2563eb">${M(billed)}</em></div><div class="ds">${cnt('inv')} submitted invoices · billing amount, all outstanding</div><div class="two">${it(invs.slice(0,h))}${it(invs.slice(h))}</div></div>

 <!-- ===== 5H EXPENSES · JOURNAL · SALARY SLIPS TABLES ===== -->
 <div class="pfr-row" style="grid-template-columns:1.45fr 1fr 1.1fr">
 <div class="pn"><div class="hd"><i style="background:#f97316"></i>Expenses<em style="color:#ea580c">${M(ex)}</em></div><div class="ds">${cnt('exp')} submitted expense claims</div>
 <table><tr><th>Expense</th><th>Date</th><th>Project</th><th>Category</th><th class=r>Amount</th></tr>${exr.map(([x,p,i])=>`<tr><td class="id" style="color:#ea580c">${x[0]}</td><td>${x[1]}</td><td>${tag(p,i)}</td><td>${x[3].split(' - ')[0]}</td><td class="r"><b>${M(x[2])}</b></td></tr>`).join('')}</table><div class="ft"><div><span>Total Expenses</span><span>${M(ex)}</span></div></div></div>
 <div class="pn"><div class="hd"><i style="background:#0891b2"></i>Journal Entries<em style="color:#0e7490">${M(jv)}</em></div><div class="ds">${cnt('jv')} submitted vouchers</div>
 <table><tr><th>Voucher</th><th>Date</th><th>Project</th><th class=r>Amount</th></tr>${jvr.map(([x,p,i])=>`<tr><td class="id" style="color:#0891b2">${x[0]}</td><td>${x[1]}</td><td>${tag(p,i)}</td><td class="r"><b>${M(x[2])}</b></td></tr>`).join('')}</table><div class="ft"><div><span>Total Journal</span><span>${M(jv)}</span></div></div></div>
 <div class="pn"><div class="hd"><i style="background:#10b981"></i>Salary Slips (Submitted)<em style="color:#059669">${M(sg)}</em></div><div class="ds">${sal.length} slips · gross counted as expense</div>
 <table><tr><th>Slip</th><th>Employee</th><th class=r>Gross</th><th class=r>Deduct.</th><th class=r>Net</th></tr>${sal.map(x=>`<tr><td class="id" style="color:#059669">${x[0].slice(-4)}</td><td>${x[1]}</td><td class="r">${M(x[3])}</td><td class="r m">${M(x[4])}</td><td class="r"><b>${M(x[3]-x[4])}</b></td></tr>`).join('')}</table><div class="ft"><div><span>Total Gross / Net</span><span>${M(sg)} / ${M(sg-sd)}</span></div></div></div></div>
 `}
`;
}

// ==================================================================
// SECTION 6 — CUSTOMER SELECT + REFRESH BUTTON + REPORT REGISTER
// ==================================================================

function fillCustomers() {
  const sel = document.getElementById('pfr-cust');
  if (!sel || !PFR_RAW) return;
  const list = [...new Set(PFR_RAW.data.flatMap(p => p.inv.map(x => ck(x[3]))))].sort();
  if (!list.includes(PFR_CUST)) PFR_CUST = '';
  sel.innerHTML = '<option value="">All Customers</option>' +
    list.map(c => `<option value="${c.replace(/"/g, '&quot;')}">${c}</option>`).join('');
  sel.value = PFR_CUST;
}

function draw() {
  if (PFR_RAW) render(pfrFilter(PFR_RAW, PFR_CUST));
}

async function refresh() {
  const btn = document.getElementById('pfr-rb'), app = document.getElementById('pfr-app');
  if (!btn || !app) return;
  if (!app.innerHTML) app.innerHTML = '<div style="padding:60px;text-align:center;color:#64748b">Loading report…</div>';
  btn.classList.add('spin');
  try { PFR_RAW = await fetchData(); fillCustomers(); draw(); }
  catch (e) {
    console.error(e);
    app.innerHTML = '<div style="padding:40px;text-align:center;color:#be123c">Could not load data. ' + ((e && e.message) || 'See Error Log.') + '</div>';
  }
  finally { setTimeout(() => btn.classList.remove('spin'), 500); }
}

frappe.query_reports["tareqix finance report"] = {
  filters: [],
  onload: function (report) {
    if (!document.getElementById('pfr-style')) {
      const st = document.createElement('style'); st.id = 'pfr-style'; st.textContent = PFR_CSS; document.head.appendChild(st);
    }
    $('#pfr-root').remove();
    $(report.page.main).prepend('<div id="pfr-root" style="width:100%">' + PFR_SHELL + '</div>');
    PFR_CUST = '';
    document.getElementById('pfr-rb').onclick = refresh;
    document.getElementById('pfr-cust').onchange = e => { PFR_CUST = e.target.value; draw(); };
    const std_refresh = report.refresh.bind(report);          // the standard "Refresh" button also reloads the design
    report.refresh = function () { const r = std_refresh(); refresh(); return r; };
    refresh();
  },
};