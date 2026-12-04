// /* Project-wise Financial Report — Frappe Page (JS)
//  * File: apps/tareqix_hrms/tareqix_hrms/tareqix_hrms/page/tareqix_finance_repo/tareqix_finance_repo.js
//  * Edit one SECTION at a time and share only that section when you need changes. */

// // ==================================================================
// // SECTION 1 — CONFIG  (edit API method path, colours)
// // ==================================================================

// const PFR_API_METHOD = "tareqix_hrms.tareqix_hrms.page.tareqix_finance_repo.tareqix_finance_repo.get_report";
// const C = ["#6366f1","#06b6d4","#f59e0b","#ec4899","#10b981","#8b5cf6","#f43f5e","#0ea5e9","#84cc16","#f97316"]; // project colours
// const F = n => n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});                         // number format
// const sum = a => a.reduce((s,x)=>s+x[2],0);

// // ==================================================================
// // SECTION 2 — STYLES  (all CSS, scoped under .pfr so it never affects the rest of Frappe)
// // ==================================================================
// const PFR_CSS = `
// .pfr *{box-sizing:border-box;margin:0;padding:0}
// .pfr{width:100%;max-width:1600px;margin:0 auto;font-family:'Inter','Segoe UI',Arial,sans-serif;background:#f3f5fc;color:#1e293b;padding:0 0 36px}
// .pfr .top{background:linear-gradient(120deg,#0b1030,#27227a 60%,#5b21b6);color:#fff;padding:30px 44px 90px;display:flex;justify-content:space-between;align-items:center}
// .pfr .top h1{font-size:34px;font-weight:800;color:#fff!important;background:linear-gradient(90deg,#ffffff,#a5f3fc 45%,#f5d0fe);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
// .pfr .top p{color:#c7d2fe!important;margin-top:6px;font-size:14px}
// .pfr .rf{display:flex;align-items:center;gap:14px}
// .pfr .rf small{opacity:.8;font-size:12.5px}
// .pfr #pfr-rb{background:linear-gradient(135deg,#22d3ee,#6366f1);border:0;color:#fff;font-weight:700;font-size:14px;padding:12px 22px;border-radius:14px;cursor:pointer;box-shadow:0 8px 20px rgba(0,0,0,.3);display:flex;gap:8px;align-items:center}
// .pfr #pfr-rb svg{width:16px;height:16px}
// .pfr .spin svg{animation:pfr-spin 0.8s linear infinite}
// .pfr .main{padding:0 44px;margin-top:-62px}
// .pfr .hero{display:grid;grid-template-columns:1fr 40px 1fr 40px 1fr 1.15fr;gap:12px;align-items:stretch}
// .pfr .hb{border-radius:22px;padding:22px 24px;color:#fff;box-shadow:0 14px 30px rgba(30,27,75,.22)}
// .pfr .hb i{font-style:normal;font-size:12px;letter-spacing:1.3px;text-transform:uppercase;opacity:.9}
// .pfr .hb b{display:block;font-size:31px;margin:8px 0 4px}
// .pfr .hb small{opacity:.88;font-size:12.5px}
// .pfr .b1{background:linear-gradient(135deg,#2563eb,#06b6d4)}
// .pfr .b2{background:linear-gradient(135deg,#f97316,#f43f5e)}
// .pfr .b3{background:linear-gradient(135deg,#059669,#34d399)}
// .pfr .b3.loss{background:linear-gradient(135deg,#be123c,#f43f5e)}
// .pfr .op{display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:800;color:#6366f1}
// .pfr .mg{background:#fff;border-radius:22px;padding:22px 24px;box-shadow:0 10px 26px rgba(15,23,42,.08)}
// .pfr .mg i{font-style:normal;font-size:12px;letter-spacing:1.3px;color:#64748b;text-transform:uppercase}
// .pfr .mg b{display:block;font-size:31px;color:#6d28d9;margin:8px 0 8px}
// .pfr .bar{height:10px;border-radius:8px;background:#e2e8f0;overflow:hidden}
// .pfr .bar div{height:100%;background:linear-gradient(90deg,#10b981,#22d3ee)}
// .pfr .pfr-row{display:grid;gap:20px;margin-top:20px;align-items:stretch}
// .pfr .pn{background:#fff;border-radius:22px;padding:24px 26px;box-shadow:0 10px 26px rgba(15,23,42,.07);display:flex;flex-direction:column}
// .pfr .hd{display:flex;align-items:center;gap:10px;font-size:17px;font-weight:800;margin-bottom:4px}
// .pfr .hd i{width:12px;height:12px;border-radius:4px}
// .pfr .hd em{margin-left:auto;font-style:normal;font-size:14px;font-weight:800}
// .pfr .ds{font-size:12px;color:#94a3b8;margin-bottom:14px}
// .pfr table{width:100%;border-collapse:collapse;font-size:12px}
// .pfr th{text-align:left;color:#94a3b8;font-size:10.5px;letter-spacing:.8px;text-transform:uppercase;padding:7px 8px;border-bottom:2px solid #eef2f7}
// .pfr td{padding:6.5px 8px;border-bottom:1px solid #f1f5f9;vertical-align:middle}
// .pfr tr:nth-child(even) td{background:#fafbff}
// .pfr .r{text-align:right}
// .pfr th.r{text-align:right}
// .pfr .id{font-weight:700;white-space:nowrap}
// .pfr .m{color:#94a3b8}
// .pfr .g{color:#059669;font-weight:700}
// .pfr .rd{color:#e11d48;font-weight:700}
// .pfr .tg{font-size:10.5px;font-weight:700;padding:3px 9px;border-radius:20px;white-space:nowrap;color:var(--c);background:color-mix(in srgb,var(--c) 13%,white)}
// .pfr .ft{margin-top:auto;padding-top:12px}
// .pfr .ft div{display:flex;justify-content:space-between;background:linear-gradient(90deg,#eef2ff,#f5f3ff);padding:11px 14px;border-radius:12px;font-weight:800;font-size:13.5px}
// .pfr .cat{margin-bottom:15px}
// .pfr .cat div:first-child{display:flex;justify-content:space-between;font-size:13px;font-weight:600;margin-bottom:6px}
// .pfr .cat .t{height:11px;background:#f1f5f9;border-radius:8px}
// .pfr .cat .t div{height:11px;border-radius:8px}
// .pfr .stk{display:flex;height:16px;border-radius:10px;overflow:hidden;margin:6px 0 12px}
// .pfr .lgd{display:flex;gap:18px;font-size:12px;color:#475569;margin-bottom:20px}
// .pfr .lgd i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px}
// .pfr .tot td{background:linear-gradient(90deg,#27227a,#6d28d9)!important;color:#fff;font-weight:800;border:0}
// .pfr .sub td{background:#fff7ed!important;font-weight:700;color:#c2410c}
// .pfr .fin td{background:#ecfdf5!important;font-weight:800;color:#047857;font-size:13px}
// .pfr .fin.loss td{background:#fff1f2!important;color:#be123c}
// .pfr .smp{background:#fef3c7;color:#b45309;font-size:10px;font-weight:800;padding:3px 9px;border-radius:20px}
// .pfr td:nth-child(2){white-space:nowrap}
// .pfr .cw{height:250px;display:flex;align-items:flex-end;justify-content:space-around;gap:8px}
// .pfr .cw .pfr-col{position:relative;height:250px;width:20%}
// .pfr .cw .bb{position:absolute;left:14%;right:14%;border-radius:8px}
// .pfr .cw .vl{position:absolute;left:0;right:0;text-align:center;font-size:11.5px;font-weight:800}
// .pfr .cw .nm{position:absolute;bottom:-24px;left:0;right:0;text-align:center;font-size:12px;font-weight:700;color:#475569}
// .pfr .dn{display:flex;flex-direction:column;align-items:center;gap:16px}
// .pfr .dd{width:180px;height:180px;border-radius:50%;position:relative}
// .pfr .dd:after{content:"";position:absolute;inset:42px;background:#fff;border-radius:50%}
// .pfr .dc{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:11px;color:#64748b}
// .pfr .dc b{font-size:18px;color:#1e293b}
// .pfr .lg{width:100%;font-size:12.5px}
// .pfr .lg div{display:flex;align-items:center;gap:8px;margin-bottom:7px;color:#475569}
// .pfr .lg i{width:11px;height:11px;border-radius:4px}
// .pfr .lg b{margin-left:auto;color:#1e293b}
// .pfr .pb{display:grid;grid-template-columns:230px 1fr 90px;gap:12px;align-items:center;margin-bottom:11px;font-size:12px}
// .pfr .pb .tr{height:9px;background:#eef2ff;border-radius:6px;margin:2px 0}
// .pfr .pb .tr div{height:9px;border-radius:6px}
// .pfr .lb{display:grid;grid-template-columns:30px 1fr 90px;gap:12px;align-items:center;margin-bottom:14px}
// .pfr .lb .rk{width:28px;height:28px;border-radius:50%;color:#fff;font-weight:800;font-size:12px;display:flex;align-items:center;justify-content:center}
// .pfr .lb .t{height:9px;background:#eef2ff;border-radius:6px;margin-top:5px}
// .pfr .lb .t div{height:9px;border-radius:6px}
// .pfr .two{display:grid;grid-template-columns:1fr 1fr;gap:26px}
// /* ---- animations ---- */
// .pfr .top{background-size:200% 200%;animation:pfr-shift 12s ease infinite}
// .pfr .hb,.pfr .mg,.pfr .pn{animation:pfr-up .7s cubic-bezier(.2,.8,.2,1) both;transition:transform .25s,box-shadow .25s}
// .pfr .hb:hover,.pfr .mg:hover,.pfr .pn:hover{transform:translateY(-4px);box-shadow:0 18px 36px rgba(49,46,129,.22)}
// .pfr .hero>:nth-child(1){animation-delay:.05s}.pfr .hero>:nth-child(3){animation-delay:.15s}.pfr .hero>:nth-child(5){animation-delay:.25s}.pfr .hero>:nth-child(6){animation-delay:.35s}
// .pfr .pfr-row>:nth-child(1){animation-delay:.2s}.pfr .pfr-row>:nth-child(2){animation-delay:.35s}.pfr .pfr-row>:nth-child(3){animation-delay:.5s}
// .pfr .op{animation:pfr-pulse 2s ease-in-out infinite}
// .pfr .bar div,.pfr .cat .t div,.pfr .pb .tr div,.pfr .lb .t div,.pfr .stk div{transform-origin:left;animation:pfr-grow 1.1s .4s cubic-bezier(.2,.8,.2,1) both}
// .pfr .cw .bb{transform-origin:bottom;animation:pfr-rise 1s .4s cubic-bezier(.2,.8,.2,1) both}
// .pfr .dd{animation:pfr-pop 1.1s .3s cubic-bezier(.2,.8,.2,1) both}
// .pfr svg path[stroke]{stroke-dasharray:1400;stroke-dashoffset:1400;animation:pfr-draw 1.8s .4s ease forwards}
// .pfr svg path[fill^="url"]{animation:pfr-fade 1.6s .6s both}
// .pfr svg circle{animation:pfr-fade .6s 1.4s both}
// .pfr tr:hover td{background:#eef2ff}
// .pfr .loading{padding:80px;text-align:center;color:#6366f1;font-weight:700}
// .pfr .loading i{display:inline-block;width:12px;height:12px;margin:0 5px;border-radius:50%;background:linear-gradient(135deg,#22d3ee,#6366f1);animation:pfr-bounce 1s infinite}
// .pfr .loading i:nth-child(2){animation-delay:.15s}.pfr .loading i:nth-child(3){animation-delay:.3s}
// @keyframes pfr-up{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
// @keyframes pfr-grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}
// @keyframes pfr-rise{from{transform:scaleY(0)}to{transform:scaleY(1)}}
// @keyframes pfr-pop{from{opacity:0;transform:rotate(-120deg) scale(.5)}to{opacity:1;transform:none}}
// @keyframes pfr-draw{to{stroke-dashoffset:0}}
// @keyframes pfr-fade{from{opacity:0}to{opacity:1}}
// @keyframes pfr-shift{0%,100%{background-position:0 50%}50%{background-position:100% 50%}}
// @keyframes pfr-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.25)}}
// @keyframes pfr-bounce{0%,80%,100%{transform:scale(.5);opacity:.5}40%{transform:scale(1.1);opacity:1}}
// @keyframes pfr-spin{to{transform:rotate(360deg)}}
// `;

// // ==================================================================
// // SECTION 3 — PAGE SHELL  (title bar + Refresh button + content holder)
// // ==================================================================
// const PFR_SHELL = `<div class="pfr"><div class="top"><div><h1>Project-wise Financial Report</h1><p>Billing vs expenses vs salary — profit &amp; loss across all projects · Tareqix HRMS</p></div><div class="rf"><small id="pfr-lu"></small><button id="pfr-rb"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5"/></svg>Refresh</button></div></div><div class="main" id="pfr-app"></div></div>`;

// // ==================================================================
// // SECTION 4 — DATA FETCH  (calls the Python method; endpoint + token stay on the server)
// // ==================================================================

// function fetchData() {
//   return new Promise((resolve, reject) => {
//     frappe.call({
//       method: PFR_API_METHOD,
//       callback: r => (r.message ? resolve(r.message) : reject(new Error("Empty response"))),
//       error: reject,
//     });
//   });   // returns { data: [projects...], sal: [salary slips...] }
// }

// // ==================================================================
// // SECTION 5 — RENDER  (5A totals · 5B charts · 5C-5H layout blocks)
// // ==================================================================
// const tag=(p,i)=>`<span class="tg" style="--c:${C[i]}">${p.name}</span>`;
// function render({data,sal}){

//  // ----- 5A  TOTALS & CALCULATIONS (billed, expenses, journal, salary, profit) -----
//  const billed=data.reduce((s,p)=>s+sum(p.inv),0),ex=data.reduce((s,p)=>s+sum(p.exp),0),jv=data.reduce((s,p)=>s+sum(p.jv),0);
//  const sg=sal.reduce((s,x)=>s+x[3],0),sd=sal.reduce((s,x)=>s+x[4],0),cost=ex+jv+sg,profit=billed-cost,mgn=billed?profit/billed*100:0;
//  const cnt=k=>data.reduce((s,p)=>s+p[k].length,0);
//  const cats={};data.forEach(p=>p.exp.forEach(e=>{const c=e[3].split(' - ')[0];cats[c]=(cats[c]||0)+e[2]}));
//  const catRows=Object.entries(cats).sort((a,b)=>b[1]-a[1]);const cc=["#f97316","#ec4899","#8b5cf6"];
//  const pct=v=>(cost?v/cost*100:0).toFixed(1);
//  let proj="";data.forEach((p,i)=>{const b=sum(p.inv),e=sum(p.exp),j=sum(p.jv),n=b-e-j;proj+=`<tr><td>${tag(p,i)}</td><td class="m">${p.id}</td><td class="r">${F(b)}</td><td class="r" style="color:#ea580c">${F(e)}</td><td class="r" style="color:#0e7490">${F(j)}</td><td class="r ${n<0?'rd':'g'}">${F(n)}</td><td class="r m">${b?(n/b*100).toFixed(1)+'%':'—'}</td></tr>`});
//  const invs=[];data.forEach((p,i)=>p.inv.forEach(x=>invs.push([x,p,i])));const h=Math.ceil(invs.length/2);
//  const it=a=>`<table><tr><th>Invoice</th><th>Date</th><th>Project</th><th>Customer</th><th class=r>Billing Amount</th></tr>${a.map(([x,p,i])=>`<tr><td class="id" style="color:#2563eb">${x[0]}</td><td>${x[1]}</td><td>${tag(p,i)}</td><td>${x[3]}</td><td class="r"><b>${F(x[2])}</b></td></tr>`).join('')}</table>`;
//  const exr=[];data.forEach((p,i)=>p.exp.forEach(x=>exr.push([x,p,i])));const jvr=[];data.forEach((p,i)=>p.jv.forEach(x=>jvr.push([x,p,i])));


//  // ----- 5B  CHART BUILDERS (waterfall, trend line, donut, project bars, customers) -----
//  const mk={};data.forEach(p=>p.inv.forEach(x=>{const k=x[1].slice(0,7);mk[k]=(mk[k]||0)+x[2]}));
//  const ks=Object.keys(mk).sort();const months=[];if(ks.length){let [y,m]=ks[0].split('-').map(Number);const [y2,m2]=ks[ks.length-1].split('-').map(Number);while(y<y2||(y==y2&&m<=m2)){months.push(y+'-'+String(m).padStart(2,'0'));m++;if(m>12){m=1;y++}}}
//  const MN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
//  const vals=months.map(k=>mk[k]||0),mxv=Math.max(...vals,1);
//  const W=560,H=250,pl=30,pr=30,pt=34,pb=36,xs=i=>pl+i*(W-pl-pr)/Math.max(months.length-1,1),ys=v=>pt+(H-pt-pb)*(1-v/mxv);
//  const pts=vals.map((v,i)=>[xs(i),ys(v)]);const ln=pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ');
//  const area=ln+` L${pts[pts.length-1][0]} ${H-pb} L${pts[0][0]} ${H-pb} Z`;
//  const trend=`<svg viewBox="0 0 ${W} ${H}" width="100%"><defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6366f1" stop-opacity=".45"/><stop offset="1" stop-color="#6366f1" stop-opacity="0"/></linearGradient><linearGradient id="gl" x1="0" x2="1"><stop offset="0" stop-color="#06b6d4"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient></defs>${[0,1,2,3].map(i=>`<line x1="${pl}" x2="${W-pr}" y1="${pt+(H-pt-pb)*i/3}" y2="${pt+(H-pt-pb)*i/3}" stroke="#eef2f7"/>`).join('')}<path d="${area}" fill="url(#ga)"/><path d="${ln}" fill="none" stroke="url(#gl)" stroke-width="4" stroke-linejoin="round"/>${pts.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#fff" stroke="#6366f1" stroke-width="3"/><text x="${p[0]}" y="${p[1]-13}" text-anchor="middle" font-size="12" font-weight="800" fill="#4338ca">${vals[i]?F(vals[i]):'—'}</text><text x="${p[0]}" y="${H-12}" text-anchor="middle" font-size="12" font-weight="700" fill="#64748b">${MN[+months[i].slice(5)-1]}</text>`).join('')}</svg>`;
//  const sc=190/Math.max(billed,1);const st=[['Billed',0,billed,'#2563eb',billed],['Expenses',billed-ex,ex,'#f97316',-ex],['Journal',billed-ex-jv,jv,'#0891b2',-jv],['Salary',profit,sg,'#10b981',-sg],[profit<0?'Net Loss':'Net Profit',0,Math.abs(profit),profit<0?'#e11d48':'#059669',profit]];
//  const wf=`<div class="cw">${st.map(([n,b,h,c,v])=>`<div class="pfr-col"><div class="vl" style="bottom:${Math.max(b,0)*sc+Math.max(h*sc,5)+6}px;color:${c}">${v<0?'−':''}${F(Math.abs(v))}</div><div class="bb" style="bottom:${Math.max(b,0)*sc}px;height:${Math.max(h*sc,5)}px;background:linear-gradient(180deg,${c},color-mix(in srgb,${c} 60%,#fff))"></div><div class="nm">${n}</div></div>`).join('')}</div>`;
//  const parts=[['Expenses',ex,'#f97316'],['Journal',jv,'#0891b2'],['Salary',sg,'#10b981']];let ac=0;const cg=parts.map(([n,v,c])=>{const a=ac;ac+=cost?v/cost*100:0;return `${c} ${a}% ${ac}%`}).join(',');
//  const don=`<div class="dn"><div style="position:relative"><div class="dd" style="background:conic-gradient(${cg})"></div><div class="dc"><span>Total Cost</span><b>${F(cost)}</b></div></div><div class="lg">${parts.map(([n,v,c])=>`<div><i style="background:${c}"></i>${n}<b>${F(v)} · ${pct(v)}%</b></div>`).join('')}</div></div>`;
//  const mxb=Math.max(...data.map(p=>sum(p.inv)),1);
//  const pbars=data.map((p,i)=>{const b=sum(p.inv),c=sum(p.exp)+sum(p.jv);return `<div class="pb"><div>${tag(p,i)}</div><div><div class="tr"><div style="width:${Math.max(b/mxb*100,.8)}%;background:linear-gradient(90deg,#2563eb,#06b6d4)"></div></div><div class="tr"><div style="width:${Math.max(c/mxb*100,.8)}%;background:linear-gradient(90deg,#f97316,#f43f5e)"></div></div></div><b class="${b-c<0?'rd':'g'}" style="text-align:right">${F(b-c)}</b></div>`}).join('');
//  const ck=n=>{const l=n.toLowerCase();for(const [k,v] of [['jood','Al Jood Natural Resource LLC'],['jassar','Al Jassar LLC'],['rafaa','Al Rafaa Trading & Contracting'],['gpti','GPTI L.L.C'],['larsen','Larsen & Toubro (Oman)'],['tasnim','Al Tasnim Enterprises'],['aura','Aura Engineering LLC'],['yellow','Yellow Oasis Trading']])if(l.includes(k))return v;return n};
//  const cu={};data.forEach(p=>p.inv.forEach(x=>{const k=ck(x[3]);cu[k]=(cu[k]||0)+x[2]}));const top=Object.entries(cu).sort((a,b)=>b[1]-a[1]).slice(0,6);
//  const cust=top.map(([n,v],i)=>`<div class="lb"><div class="rk" style="background:${C[i]}">${i+1}</div><div><b style="font-size:13px">${n}</b><div class="t"><div style="width:${v/top[0][1]*100}%;background:${C[i]}"></div></div></div><b style="text-align:right;font-size:13px">${F(v)}</b></div>`).join('');
//  const charts=`<div class="pfr-row" style="grid-template-columns:1.1fr 1.25fr .85fr"><div class="pn"><div class="hd"><i style="background:#2563eb"></i>Profit Waterfall</div><div class="ds">From billing to net ${profit<0?'loss':'profit'}</div>${wf}<div style="height:22px"></div></div><div class="pn"><div class="hd"><i style="background:#6366f1"></i>Monthly Billing Trend</div><div class="ds">Invoiced amount by month</div>${trend}</div><div class="pn"><div class="hd"><i style="background:#f97316"></i>Cost Composition</div><div class="ds">Share of total expenses</div>${don}</div></div>
//  <div class="pfr-row" style="grid-template-columns:1.5fr 1fr"><div class="pn"><div class="hd"><i style="background:#06b6d4"></i>Billed vs Expenses by Project<em style="color:#64748b;font-size:12px"><span style="color:#2563eb">■ Billed</span> &nbsp; <span style="color:#f97316">■ Expenses + Journal</span> &nbsp; Profit</em></div><div class="ds">Profit / loss before salary shown on the right</div>${pbars}</div><div class="pn"><div class="hd"><i style="background:#ec4899"></i>Top Customers<em style="color:#be185d">by billing</em></div><div class="ds">Same customer spellings grouped</div>${cust}</div></div>`;

//  // ----- 5C  PAGE LAYOUT (HTML blocks below, each marked with an HTML comment) -----
//  document.getElementById('pfr-app').innerHTML=`

//  <!-- ===== 5D HERO: Billed − Expenses = Profit + Margin ===== -->
//  <div class="hero"><div class="hb b1"><i>Total Billed</i><b>${F(billed)}</b><small>${cnt('inv')} sales invoices</small></div><div class="op">−</div>
//  <div class="hb b2"><i>Total Expenses</i><b>${F(cost)}</b><small>Expenses + Journal + Salary</small></div><div class="op">=</div>
//  <div class="hb b3 ${profit<0?'loss':''}"><i>${profit<0?'Net Loss':'Net Profit'}</i><b>${F(Math.abs(profit))}</b><small>${profit<0?'Loss':'Profit'} after all costs</small></div>
//  <div class="mg"><i>Profit Margin</i><b>${mgn.toFixed(1)}%</b><div class="bar"><div style="width:${Math.max(0,Math.min(100,mgn))}%"></div></div></div></div>

//  <!-- ===== 5E CHART ROWS (see 5B) ===== -->
//  ${charts}

//  <!-- ===== 5F EXPENSE DETAILS + PROFIT & LOSS BY PROJECT ===== -->
//  <div class="pfr-row" style="grid-template-columns:1fr 1.5fr">
//  <div class="pn"><div class="hd"><i style="background:#f97316"></i>Expense Details<em style="color:#ea580c">${F(cost)}</em></div><div class="ds">Where the total expense comes from</div>
//  <div class="stk"><div style="width:${pct(ex)}%;background:#f97316"></div><div style="width:${pct(jv)}%;background:#0891b2"></div><div style="width:${pct(sg)}%;background:#10b981"></div></div>
//  <div class="lgd"><span><i style="background:#f97316"></i>Expenses ${F(ex)} (${pct(ex)}%)</span><span><i style="background:#0891b2"></i>Journal ${F(jv)}</span><span><i style="background:#10b981"></i>Salary ${F(sg)}</span></div>
//  ${catRows.map(([k,v],i)=>`<div class="cat"><div><span>${k}</span><span>${F(v)}</span></div><div class="t"><div style="width:${v/catRows[0][1]*100}%;background:${cc[i]}"></div></div></div>`).join('')}
//  <div class="ft"><div><span>Total Cost</span><span>${F(cost)}</span></div></div></div>
//  <div class="pn"><div class="hd"><i style="background:#6d28d9"></i>Profit &amp; Loss by Project<em style="color:#6d28d9">${data.length} projects</em></div><div class="ds">Billing minus expenses and journal, per project</div>
//  <table><tr><th>Project</th><th>ID</th><th class=r>Billed</th><th class=r>Expenses</th><th class=r>Journal</th><th class=r>Profit / Loss</th><th class=r>Margin</th></tr>${proj}
//  <tr class="tot"><td colspan=2>TOTAL</td><td class="r">${F(billed)}</td><td class="r">${F(ex)}</td><td class="r">${F(jv)}</td><td class="r">${F(billed-ex-jv)}</td><td class="r">${billed?((billed-ex-jv)/billed*100).toFixed(1):0}%</td></tr>
//  <tr class="sub"><td colspan=5>Less: Submitted salary slips (gross, company level)</td><td class="r">− ${F(sg)}</td><td></td></tr>
//  <tr class="fin ${profit<0?'loss':''}"><td colspan=5>${profit<0?'NET LOSS':'NET PROFIT'}</td><td class="r">${F(profit)}</td><td class="r">${mgn.toFixed(1)}%</td></tr></table></div></div>

//  <!-- ===== 5G BILLING · SALES INVOICES ===== -->
//  <div class="pn" style="margin-top:20px"><div class="hd"><i style="background:#2563eb"></i>Billing · Sales Invoices<em style="color:#2563eb">${F(billed)}</em></div><div class="ds">${cnt('inv')} submitted invoices · billing amount, all outstanding</div><div class="two">${it(invs.slice(0,h))}${it(invs.slice(h))}</div></div>

//  <!-- ===== 5H EXPENSES · JOURNAL · SALARY SLIPS TABLES ===== -->
//  <div class="pfr-row" style="grid-template-columns:1.45fr 1fr 1.1fr">
//  <div class="pn"><div class="hd"><i style="background:#f97316"></i>Expenses<em style="color:#ea580c">${F(ex)}</em></div><div class="ds">${cnt('exp')} submitted expense claims</div>
//  <table><tr><th>Expense</th><th>Date</th><th>Project</th><th>Category</th><th class=r>Amount</th></tr>${exr.map(([x,p,i])=>`<tr><td class="id" style="color:#ea580c">${x[0]}</td><td>${x[1]}</td><td>${tag(p,i)}</td><td>${x[3].split(' - ')[0]}</td><td class="r"><b>${F(x[2])}</b></td></tr>`).join('')}</table><div class="ft"><div><span>Total Expenses</span><span>${F(ex)}</span></div></div></div>
//  <div class="pn"><div class="hd"><i style="background:#0891b2"></i>Journal Entries<em style="color:#0e7490">${F(jv)}</em></div><div class="ds">${cnt('jv')} submitted vouchers</div>
//  <table><tr><th>Voucher</th><th>Date</th><th>Project</th><th class=r>Amount</th></tr>${jvr.map(([x,p,i])=>`<tr><td class="id" style="color:#0891b2">${x[0]}</td><td>${x[1]}</td><td>${tag(p,i)}</td><td class="r"><b>${F(x[2])}</b></td></tr>`).join('')}</table><div class="ft"><div><span>Total Journal</span><span>${F(jv)}</span></div></div></div>
//  <div class="pn"><div class="hd"><i style="background:#10b981"></i>Salary Slips (Submitted)<em style="color:#059669">${F(sg)}</em></div><div class="ds">${sal.length} slips · gross counted as expense</div>
//  <table><tr><th>Slip</th><th>Employee</th><th class=r>Gross</th><th class=r>Deduct.</th><th class=r>Net</th></tr>${sal.map(x=>`<tr><td class="id" style="color:#059669">${x[0].slice(-4)}</td><td>${x[1]}</td><td class="r">${F(x[3])}</td><td class="r m">${F(x[4])}</td><td class="r"><b>${F(x[3]-x[4])}</b></td></tr>`).join('')}</table><div class="ft"><div><span>Total Gross / Net</span><span>${F(sg)} / ${F(sg-sd)}</span></div></div></div></div>`;
//  document.getElementById('pfr-lu').textContent='Last refreshed: '+new Date().toLocaleString('en-GB',{dateStyle:'medium',timeStyle:'short'});
// }

// // ==================================================================
// // SECTION 6 — REFRESH BUTTON + PAGE REGISTER
// // ==================================================================

// function animateNumbers() {          // count-up effect on the big numbers
//   document.querySelectorAll('#pfr-app .hb b, #pfr-app .mg b').forEach(el => {
//     const txt = el.textContent, n = parseFloat(txt.replace(/,/g, ''));
//     if (isNaN(n)) return;
//     const pctSign = txt.endsWith('%'), t0 = performance.now();
//     (function step(now) {
//       const k = Math.min((now - t0) / 1100, 1), e = 1 - Math.pow(1 - k, 3);
//       el.textContent = k < 1 ? (pctSign ? (n * e).toFixed(1) + '%' : F(n * e)) : txt;
//       if (k < 1) requestAnimationFrame(step);
//     })(t0);
//   });
// }

// async function refresh() {
//   const btn = document.getElementById('pfr-rb'), app = document.getElementById('pfr-app');
//   if (!btn || !app) return;
//   btn.classList.add('spin');
//   app.innerHTML = '<div class="loading"><i></i><i></i><i></i><div style="margin-top:14px">Loading report…</div></div>';   // page "reloads" from scratch
//   try { render(await fetchData()); animateNumbers(); }
//   catch (e) {
//     console.error(e);
//     app.innerHTML = '<div style="padding:40px;text-align:center;color:#be123c">Could not load data. ' + ((e && e.message) || 'See Error Log.') + '</div>';
//   }
//   finally { setTimeout(() => btn.classList.remove('spin'), 500); }
// }

// frappe.pages['tareqix-finance-repo'].on_page_load = function (wrapper) {
//   const page = frappe.ui.make_app_page({parent: wrapper, title: __('Project-wise Financial Report'), single_column: true});
//   if (!document.getElementById('pfr-style')) {
//     const st = document.createElement('style'); st.id = 'pfr-style'; st.textContent = PFR_CSS; document.head.appendChild(st);
//   }
//   page.main.html(PFR_SHELL);
//   document.getElementById('pfr-rb').onclick = refresh;     // for a hard browser reload instead, use: () => window.location.reload()
//   refresh();
// };



































// /* Project-wise Financial Report — Frappe Page (JS)
//  * File: apps/tareqix_hrms/tareqix_hrms/tareqix_hrms/page/tareqix_finance_repo/tareqix_finance_repo.js
//  * Edit one SECTION at a time and share only that section when you need changes. */

// // ==================================================================
// // SECTION 1 — CONFIG  (edit API method path, colours)
// // ==================================================================

// const PFR_API_METHOD = "tareqix_hrms.tareqix_hrms.page.tareqix_finance_repo.tareqix_finance_repo.get_report";
// const C = ["#6366f1","#06b6d4","#f59e0b","#ec4899","#10b981","#8b5cf6","#f43f5e","#0ea5e9","#84cc16","#f97316"]; // project colours
// const F = n => n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});                         // number format
// const sum = a => a.reduce((s,x)=>s+x[2],0);

// // customer helpers: the same customer written differently (LLC / L.L.C / "(Ibri Project)") is grouped as ONE customer
// const PFR_STATE = {customer: 'ALL'};      // 'ALL' = overall report, otherwise a customer key
// let PFR_RAW = null, PFR_LIST = [];
// function pfrKey(n) {
//   return (n || '').toLowerCase().replace(/\(.*?\)/g, ' ').replace(/[^a-z0-9 ]/g, ' ').split(/\s+/)
//     .filter(w => w && !['llc','l','c','co','ltd','the'].includes(w)).map(w => w === 'resources' ? 'resource' : w).join(' ');
// }
// function pfrName(n) { return (n || '').replace(/\s*\([^)]*project[^)]*\)/i, '').replace(/\.$/, '').trim(); }

// // ==================================================================
// // SECTION 2 — STYLES  (all CSS, scoped under .pfr so it never affects the rest of Frappe)
// // ==================================================================
// const PFR_CSS = `
// .pfr *{box-sizing:border-box;margin:0;padding:0}
// .pfr{width:100%;max-width:1600px;margin:0 auto;font-family:'Inter','Segoe UI',Arial,sans-serif;background:#f3f5fc;color:#1e293b;padding:0 0 36px}
// .pfr .top{background:linear-gradient(120deg,#0b1030,#27227a 60%,#5b21b6);color:#fff;padding:30px 44px 90px;display:flex;justify-content:space-between;align-items:center}
// .pfr .top h1{font-size:34px;font-weight:800;color:#fff!important;background:linear-gradient(90deg,#ffffff,#a5f3fc 45%,#f5d0fe);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
// .pfr .top p{color:#c7d2fe!important;margin-top:6px;font-size:14px}
// .pfr .rf{display:flex;align-items:center;gap:14px}
// .pfr .rf small{opacity:.8;font-size:12.5px}
// .pfr #pfr-rb{background:linear-gradient(135deg,#22d3ee,#6366f1);border:0;color:#fff;font-weight:700;font-size:14px;padding:12px 22px;border-radius:14px;cursor:pointer;box-shadow:0 8px 20px rgba(0,0,0,.3);display:flex;gap:8px;align-items:center}
// .pfr #pfr-rb svg{width:16px;height:16px}
// .pfr .spin svg{animation:pfr-spin 0.8s linear infinite}
// .pfr .main{padding:0 44px;margin-top:-62px}
// .pfr .hero{display:grid;grid-template-columns:1fr 40px 1fr 40px 1fr 1.15fr;gap:12px;align-items:stretch}
// .pfr .hb{border-radius:22px;padding:22px 24px;color:#fff;box-shadow:0 14px 30px rgba(30,27,75,.22)}
// .pfr .hb i{font-style:normal;font-size:12px;letter-spacing:1.3px;text-transform:uppercase;opacity:.9}
// .pfr .hb b{display:block;font-size:31px;margin:8px 0 4px}
// .pfr .hb small{opacity:.88;font-size:12.5px}
// .pfr .b1{background:linear-gradient(135deg,#2563eb,#06b6d4)}
// .pfr .b2{background:linear-gradient(135deg,#f97316,#f43f5e)}
// .pfr .b3{background:linear-gradient(135deg,#059669,#34d399)}
// .pfr .b3.loss{background:linear-gradient(135deg,#be123c,#f43f5e)}
// .pfr .op{display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:800;color:#6366f1}
// .pfr .mg{background:#fff;border-radius:22px;padding:22px 24px;box-shadow:0 10px 26px rgba(15,23,42,.08)}
// .pfr .mg i{font-style:normal;font-size:12px;letter-spacing:1.3px;color:#64748b;text-transform:uppercase}
// .pfr .mg b{display:block;font-size:31px;color:#6d28d9;margin:8px 0 8px}
// .pfr .bar{height:10px;border-radius:8px;background:#e2e8f0;overflow:hidden}
// .pfr .bar div{height:100%;background:linear-gradient(90deg,#10b981,#22d3ee)}
// .pfr .pfr-row{display:grid;gap:20px;margin-top:20px;align-items:stretch}
// .pfr .pn{background:#fff;border-radius:22px;padding:24px 26px;box-shadow:0 10px 26px rgba(15,23,42,.07);display:flex;flex-direction:column}
// .pfr .hd{display:flex;align-items:center;gap:10px;font-size:17px;font-weight:800;margin-bottom:4px}
// .pfr .hd i{width:12px;height:12px;border-radius:4px}
// .pfr .hd em{margin-left:auto;font-style:normal;font-size:14px;font-weight:800}
// .pfr .ds{font-size:12px;color:#94a3b8;margin-bottom:14px}
// .pfr table{width:100%;border-collapse:collapse;font-size:12px}
// .pfr th{text-align:left;color:#94a3b8;font-size:10.5px;letter-spacing:.8px;text-transform:uppercase;padding:7px 8px;border-bottom:2px solid #eef2f7}
// .pfr td{padding:6.5px 8px;border-bottom:1px solid #f1f5f9;vertical-align:middle}
// .pfr tr:nth-child(even) td{background:#fafbff}
// .pfr .r{text-align:right}
// .pfr th.r{text-align:right}
// .pfr .id{font-weight:700;white-space:nowrap}
// .pfr .m{color:#94a3b8}
// .pfr .g{color:#059669;font-weight:700}
// .pfr .rd{color:#e11d48;font-weight:700}
// .pfr .tg{font-size:10.5px;font-weight:700;padding:3px 9px;border-radius:20px;white-space:nowrap;color:var(--c);background:color-mix(in srgb,var(--c) 13%,white)}
// .pfr .ft{margin-top:auto;padding-top:12px}
// .pfr .ft div{display:flex;justify-content:space-between;background:linear-gradient(90deg,#eef2ff,#f5f3ff);padding:11px 14px;border-radius:12px;font-weight:800;font-size:13.5px}
// .pfr .cat{margin-bottom:15px}
// .pfr .cat div:first-child{display:flex;justify-content:space-between;font-size:13px;font-weight:600;margin-bottom:6px}
// .pfr .cat .t{height:11px;background:#f1f5f9;border-radius:8px}
// .pfr .cat .t div{height:11px;border-radius:8px}
// .pfr .stk{display:flex;height:16px;border-radius:10px;overflow:hidden;margin:6px 0 12px}
// .pfr .lgd{display:flex;gap:18px;font-size:12px;color:#475569;margin-bottom:20px}
// .pfr .lgd i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px}
// .pfr .tot td{background:linear-gradient(90deg,#27227a,#6d28d9)!important;color:#fff;font-weight:800;border:0}
// .pfr .sub td{background:#fff7ed!important;font-weight:700;color:#c2410c}
// .pfr .fin td{background:#ecfdf5!important;font-weight:800;color:#047857;font-size:13px}
// .pfr .fin.loss td{background:#fff1f2!important;color:#be123c}
// .pfr .smp{background:#fef3c7;color:#b45309;font-size:10px;font-weight:800;padding:3px 9px;border-radius:20px}
// .pfr td:nth-child(2){white-space:nowrap}
// .pfr .cw{height:250px;display:flex;align-items:flex-end;justify-content:space-around;gap:8px}
// .pfr .cw .pfr-col{position:relative;height:250px;width:20%}
// .pfr .cw .bb{position:absolute;left:14%;right:14%;border-radius:8px}
// .pfr .cw .vl{position:absolute;left:0;right:0;text-align:center;font-size:11.5px;font-weight:800}
// .pfr .cw .nm{position:absolute;bottom:-24px;left:0;right:0;text-align:center;font-size:12px;font-weight:700;color:#475569}
// .pfr .dn{display:flex;flex-direction:column;align-items:center;gap:16px}
// .pfr .dd{width:180px;height:180px;border-radius:50%;position:relative}
// .pfr .dd:after{content:"";position:absolute;inset:42px;background:#fff;border-radius:50%}
// .pfr .dc{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:11px;color:#64748b}
// .pfr .dc b{font-size:18px;color:#1e293b}
// .pfr .lg{width:100%;font-size:12.5px}
// .pfr .lg div{display:flex;align-items:center;gap:8px;margin-bottom:7px;color:#475569}
// .pfr .lg i{width:11px;height:11px;border-radius:4px}
// .pfr .lg b{margin-left:auto;color:#1e293b}
// .pfr .pb{display:grid;grid-template-columns:230px 1fr 90px;gap:12px;align-items:center;margin-bottom:11px;font-size:12px}
// .pfr .pb .tr{height:9px;background:#eef2ff;border-radius:6px;margin:2px 0}
// .pfr .pb .tr div{height:9px;border-radius:6px}
// .pfr .lb{display:grid;grid-template-columns:30px 1fr 90px;gap:12px;align-items:center;margin-bottom:14px}
// .pfr .lb .rk{width:28px;height:28px;border-radius:50%;color:#fff;font-weight:800;font-size:12px;display:flex;align-items:center;justify-content:center}
// .pfr .lb .t{height:9px;background:#eef2ff;border-radius:6px;margin-top:5px}
// .pfr .lb .t div{height:9px;border-radius:6px}
// .pfr .two{display:grid;grid-template-columns:1fr 1fr;gap:26px}
// /* ---- animations ---- */
// .pfr .top{background-size:200% 200%;animation:pfr-shift 12s ease infinite}
// .pfr .hb,.pfr .mg,.pfr .pn{animation:pfr-up .7s cubic-bezier(.2,.8,.2,1) both;transition:transform .25s,box-shadow .25s}
// .pfr .hb:hover,.pfr .mg:hover,.pfr .pn:hover{transform:translateY(-4px);box-shadow:0 18px 36px rgba(49,46,129,.22)}
// .pfr .hero>:nth-child(1){animation-delay:.05s}.pfr .hero>:nth-child(3){animation-delay:.15s}.pfr .hero>:nth-child(5){animation-delay:.25s}.pfr .hero>:nth-child(6){animation-delay:.35s}
// .pfr .pfr-row>:nth-child(1){animation-delay:.2s}.pfr .pfr-row>:nth-child(2){animation-delay:.35s}.pfr .pfr-row>:nth-child(3){animation-delay:.5s}
// .pfr .op{animation:pfr-pulse 2s ease-in-out infinite}
// .pfr .bar div,.pfr .cat .t div,.pfr .pb .tr div,.pfr .lb .t div,.pfr .stk div{transform-origin:left;animation:pfr-grow 1.1s .4s cubic-bezier(.2,.8,.2,1) both}
// .pfr .cw .bb{transform-origin:bottom;animation:pfr-rise 1s .4s cubic-bezier(.2,.8,.2,1) both}
// .pfr .dd{animation:pfr-pop 1.1s .3s cubic-bezier(.2,.8,.2,1) both}
// .pfr svg path[stroke]{stroke-dasharray:1400;stroke-dashoffset:1400;animation:pfr-draw 1.8s .4s ease forwards}
// .pfr svg path[fill^="url"]{animation:pfr-fade 1.6s .6s both}
// .pfr svg circle{animation:pfr-fade .6s 1.4s both}
// .pfr tr:hover td{background:#eef2ff}
// .pfr .loading{padding:80px;text-align:center;color:#6366f1;font-weight:700}
// .pfr .loading i{display:inline-block;width:12px;height:12px;margin:0 5px;border-radius:50%;background:linear-gradient(135deg,#22d3ee,#6366f1);animation:pfr-bounce 1s infinite}
// .pfr .loading i:nth-child(2){animation-delay:.15s}.pfr .loading i:nth-child(3){animation-delay:.3s}
// @keyframes pfr-up{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
// @keyframes pfr-grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}
// @keyframes pfr-rise{from{transform:scaleY(0)}to{transform:scaleY(1)}}
// @keyframes pfr-pop{from{opacity:0;transform:rotate(-120deg) scale(.5)}to{opacity:1;transform:none}}
// @keyframes pfr-draw{to{stroke-dashoffset:0}}
// @keyframes pfr-fade{from{opacity:0}to{opacity:1}}
// @keyframes pfr-shift{0%,100%{background-position:0 50%}50%{background-position:100% 50%}}
// @keyframes pfr-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.25)}}
// @keyframes pfr-bounce{0%,80%,100%{transform:scale(.5);opacity:.5}40%{transform:scale(1.1);opacity:1}}
// .pfr .selbox{display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.3);border-radius:14px;padding:6px 14px;color:#e0e7ff;font-size:12px}
// .pfr .selbox select{background:transparent;color:#fff;border:0;font-weight:700;font-size:14px;outline:0;min-width:280px;cursor:pointer;height:auto;box-shadow:none;appearance:auto}
// .pfr .selbox select option{color:#1e293b}
// .pfr .chips{background:#fff;border-radius:20px;padding:14px 16px;display:flex;gap:10px;flex-wrap:wrap;box-shadow:0 14px 30px rgba(30,27,75,.18);margin-bottom:20px;animation:pfr-up .6s both}
// .pfr .chip{padding:9px 16px;border-radius:30px;font-size:12.5px;font-weight:700;background:#f1f5f9;color:#475569;white-space:nowrap;cursor:pointer;transition:all .2s}
// .pfr .chip:hover{transform:translateY(-2px);background:#e0e7ff}.pfr .chip em{font-style:normal;font-weight:600;opacity:.65;margin-left:6px;font-size:11px}
// .pfr .chip.all{background:linear-gradient(135deg,#0ea5e9,#22d3ee);color:#fff}
// .pfr .chip.on{background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff;box-shadow:0 6px 16px rgba(99,102,241,.4)}
// .pfr .ban{display:flex;align-items:center;gap:20px;background:#fff;border-radius:22px;padding:22px 26px;box-shadow:0 10px 26px rgba(15,23,42,.08);margin-bottom:20px;animation:pfr-up .6s both}
// .pfr .av{width:64px;height:64px;border-radius:20px;background:linear-gradient(135deg,#6366f1,#ec4899);color:#fff;font-size:24px;font-weight:800;display:flex;align-items:center;justify-content:center;flex:none}
// .pfr .ban h2{font-size:24px;font-weight:800;color:#1e293b!important}.pfr .ban p{color:#94a3b8;font-size:13px;margin-top:4px}
// .pfr .bst{margin-left:auto;display:flex;gap:28px}.pfr .bst div{text-align:center}.pfr .bst b{display:block;font-size:22px;color:#4338ca}.pfr .bst small{font-size:11px;color:#94a3b8;text-transform:uppercase;letter-spacing:1px}
// .pfr .note{background:#fffbeb;border:1px dashed #f59e0b;color:#92400e;border-radius:14px;padding:12px 16px;font-size:12px;margin-top:20px}
// @keyframes pfr-spin{to{transform:rotate(360deg)}}
// `;

// // ==================================================================
// // SECTION 3 — PAGE SHELL  (title bar + Refresh button + content holder)
// // ==================================================================
// const PFR_SHELL = `<div class="pfr"><div class="top"><div><h1>Project-wise Financial Report</h1><p>Billing vs expenses vs salary — profit &amp; loss across all projects · Tareqix HRMS</p></div><div class="rf"><div class="selbox"><span>Customer</span><select id="pfr-cust"></select></div><small id="pfr-lu"></small><button id="pfr-rb"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5"/></svg>Refresh</button></div></div><div class="main"><div class="chips" id="pfr-chips"></div><div id="pfr-app"></div></div></div>`;

// // ==================================================================
// // SECTION 4 — DATA FETCH  (calls the Python method; endpoint + token stay on the server)
// // ==================================================================

// function fetchData() {
//   return new Promise((resolve, reject) => {
//     frappe.call({
//       method: PFR_API_METHOD,
//       callback: r => (r.message ? resolve(r.message) : reject(new Error("Empty response"))),
//       error: reject,
//     });
//   });   // returns { data: [projects...], sal: [salary slips...] }
// }

// // ==================================================================
// // SECTION 5 — RENDER  (5A totals · 5B charts · 5C-5H layout blocks)
// // ==================================================================
// const tag=(p,i)=>`<span class="tg" style="--c:${C[i]}">${p.name}</span>`;
// function render({data,sal}){

//  // ----- 5A  TOTALS & CALCULATIONS (billed, expenses, journal, salary, profit) -----
//  const billed=data.reduce((s,p)=>s+sum(p.inv),0),ex=data.reduce((s,p)=>s+sum(p.exp),0),jv=data.reduce((s,p)=>s+sum(p.jv),0);
//  const sg=sal.reduce((s,x)=>s+x[3],0),sd=sal.reduce((s,x)=>s+x[4],0),cost=ex+jv+sg,profit=billed-cost,mgn=billed?profit/billed*100:0;
//  const cnt=k=>data.reduce((s,p)=>s+p[k].length,0);
//  const cats={};data.forEach(p=>p.exp.forEach(e=>{const c=e[3].split(' - ')[0];cats[c]=(cats[c]||0)+e[2]}));
//  const catRows=Object.entries(cats).sort((a,b)=>b[1]-a[1]);const cc=["#f97316","#ec4899","#8b5cf6"];
//  const pct=v=>(cost?v/cost*100:0).toFixed(1);
//  let proj="";data.forEach((p,i)=>{const b=sum(p.inv),e=sum(p.exp),j=sum(p.jv),n=b-e-j;proj+=`<tr><td>${tag(p,i)}</td><td class="m">${p.id}</td><td class="r">${F(b)}</td><td class="r" style="color:#ea580c">${F(e)}</td><td class="r" style="color:#0e7490">${F(j)}</td><td class="r ${n<0?'rd':'g'}">${F(n)}</td><td class="r m">${b?(n/b*100).toFixed(1)+'%':'—'}</td></tr>`});
//  const invs=[];data.forEach((p,i)=>p.inv.forEach(x=>invs.push([x,p,i])));const h=Math.ceil(invs.length/2);
//  const it=a=>`<table><tr><th>Invoice</th><th>Date</th><th>Project</th><th>Customer</th><th class=r>Billing Amount</th></tr>${a.map(([x,p,i])=>`<tr><td class="id" style="color:#2563eb">${x[0]}</td><td>${x[1]}</td><td>${tag(p,i)}</td><td>${x[3]}</td><td class="r"><b>${F(x[2])}</b></td></tr>`).join('')}</table>`;
//  const exr=[];data.forEach((p,i)=>p.exp.forEach(x=>exr.push([x,p,i])));const jvr=[];data.forEach((p,i)=>p.jv.forEach(x=>jvr.push([x,p,i])));


//  // ----- 5B  CHART BUILDERS (waterfall, trend line, donut, project bars, customers) -----
//  const mk={};data.forEach(p=>p.inv.forEach(x=>{const k=x[1].slice(0,7);mk[k]=(mk[k]||0)+x[2]}));
//  const ks=Object.keys(mk).sort();const months=[];if(ks.length){let [y,m]=ks[0].split('-').map(Number);const [y2,m2]=ks[ks.length-1].split('-').map(Number);while(y<y2||(y==y2&&m<=m2)){months.push(y+'-'+String(m).padStart(2,'0'));m++;if(m>12){m=1;y++}}}
//  const MN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
//  const vals=months.map(k=>mk[k]||0),mxv=Math.max(...vals,1);
//  const W=560,H=250,pl=30,pr=30,pt=34,pb=36,xs=i=>pl+i*(W-pl-pr)/Math.max(months.length-1,1),ys=v=>pt+(H-pt-pb)*(1-v/mxv);
//  const pts=vals.map((v,i)=>[xs(i),ys(v)]);const ln=pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ');
//  const area=ln+` L${pts[pts.length-1][0]} ${H-pb} L${pts[0][0]} ${H-pb} Z`;
//  const trend=`<svg viewBox="0 0 ${W} ${H}" width="100%"><defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6366f1" stop-opacity=".45"/><stop offset="1" stop-color="#6366f1" stop-opacity="0"/></linearGradient><linearGradient id="gl" x1="0" x2="1"><stop offset="0" stop-color="#06b6d4"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient></defs>${[0,1,2,3].map(i=>`<line x1="${pl}" x2="${W-pr}" y1="${pt+(H-pt-pb)*i/3}" y2="${pt+(H-pt-pb)*i/3}" stroke="#eef2f7"/>`).join('')}<path d="${area}" fill="url(#ga)"/><path d="${ln}" fill="none" stroke="url(#gl)" stroke-width="4" stroke-linejoin="round"/>${pts.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#fff" stroke="#6366f1" stroke-width="3"/><text x="${p[0]}" y="${p[1]-13}" text-anchor="middle" font-size="12" font-weight="800" fill="#4338ca">${vals[i]?F(vals[i]):'—'}</text><text x="${p[0]}" y="${H-12}" text-anchor="middle" font-size="12" font-weight="700" fill="#64748b">${MN[+months[i].slice(5)-1]}</text>`).join('')}</svg>`;
//  const sc=190/Math.max(billed,1);const st=[['Billed',0,billed,'#2563eb',billed],['Expenses',billed-ex,ex,'#f97316',-ex],['Journal',billed-ex-jv,jv,'#0891b2',-jv],['Salary',profit,sg,'#10b981',-sg],[profit<0?'Net Loss':'Net Profit',0,Math.abs(profit),profit<0?'#e11d48':'#059669',profit]];
//  const wf=`<div class="cw">${st.map(([n,b,h,c,v])=>`<div class="pfr-col"><div class="vl" style="bottom:${Math.max(b,0)*sc+Math.max(h*sc,5)+6}px;color:${c}">${v<0?'−':''}${F(Math.abs(v))}</div><div class="bb" style="bottom:${Math.max(b,0)*sc}px;height:${Math.max(h*sc,5)}px;background:linear-gradient(180deg,${c},color-mix(in srgb,${c} 60%,#fff))"></div><div class="nm">${n}</div></div>`).join('')}</div>`;
//  const parts=[['Expenses',ex,'#f97316'],['Journal',jv,'#0891b2'],['Salary',sg,'#10b981']];let ac=0;const cg=parts.map(([n,v,c])=>{const a=ac;ac+=cost?v/cost*100:0;return `${c} ${a}% ${ac}%`}).join(',');
//  const don=`<div class="dn"><div style="position:relative"><div class="dd" style="background:conic-gradient(${cg})"></div><div class="dc"><span>Total Cost</span><b>${F(cost)}</b></div></div><div class="lg">${parts.map(([n,v,c])=>`<div><i style="background:${c}"></i>${n}<b>${F(v)} · ${pct(v)}%</b></div>`).join('')}</div></div>`;
//  const mxb=Math.max(...data.map(p=>sum(p.inv)),1);
//  const pbars=data.map((p,i)=>{const b=sum(p.inv),c=sum(p.exp)+sum(p.jv);return `<div class="pb"><div>${tag(p,i)}</div><div><div class="tr"><div style="width:${Math.max(b/mxb*100,.8)}%;background:linear-gradient(90deg,#2563eb,#06b6d4)"></div></div><div class="tr"><div style="width:${Math.max(c/mxb*100,.8)}%;background:linear-gradient(90deg,#f97316,#f43f5e)"></div></div></div><b class="${b-c<0?'rd':'g'}" style="text-align:right">${F(b-c)}</b></div>`}).join('');
//  const ck=n=>{const l=n.toLowerCase();for(const [k,v] of [['jood','Al Jood Natural Resource LLC'],['jassar','Al Jassar LLC'],['rafaa','Al Rafaa Trading & Contracting'],['gpti','GPTI L.L.C'],['larsen','Larsen & Toubro (Oman)'],['tasnim','Al Tasnim Enterprises'],['aura','Aura Engineering LLC'],['yellow','Yellow Oasis Trading']])if(l.includes(k))return v;return n};
//  const cu={};data.forEach(p=>p.inv.forEach(x=>{const k=ck(x[3]);cu[k]=(cu[k]||0)+x[2]}));const top=Object.entries(cu).sort((a,b)=>b[1]-a[1]).slice(0,6);
//  const cust=top.map(([n,v],i)=>`<div class="lb"><div class="rk" style="background:${C[i]}">${i+1}</div><div><b style="font-size:13px">${n}</b><div class="t"><div style="width:${v/top[0][1]*100}%;background:${C[i]}"></div></div></div><b style="text-align:right;font-size:13px">${F(v)}</b></div>`).join('');
//  const charts=`<div class="pfr-row" style="grid-template-columns:1.1fr 1.25fr .85fr"><div class="pn"><div class="hd"><i style="background:#2563eb"></i>Profit Waterfall</div><div class="ds">From billing to net ${profit<0?'loss':'profit'}</div>${wf}<div style="height:22px"></div></div><div class="pn"><div class="hd"><i style="background:#6366f1"></i>Monthly Billing Trend</div><div class="ds">Invoiced amount by month</div>${trend}</div><div class="pn"><div class="hd"><i style="background:#f97316"></i>Cost Composition</div><div class="ds">Share of total expenses</div>${don}</div></div>
// `+(PFR_STATE.customer==='ALL'?`
//  <div class="pfr-row" style="grid-template-columns:1.5fr 1fr"><div class="pn"><div class="hd"><i style="background:#06b6d4"></i>Billed vs Expenses by Project<em style="color:#64748b;font-size:12px"><span style="color:#2563eb">■ Billed</span> &nbsp; <span style="color:#f97316">■ Expenses + Journal</span> &nbsp; Profit</em></div><div class="ds">Profit / loss before salary shown on the right</div>${pbars}</div><div class="pn"><div class="hd"><i style="background:#ec4899"></i>Top Customers<em style="color:#be185d">by billing</em></div><div class="ds">Same customer spellings grouped</div>${cust}</div></div>`:'');

//  // ----- 5C  PAGE LAYOUT (HTML blocks below, each marked with an HTML comment) -----
//  document.getElementById('pfr-app').innerHTML=`

//  <!-- ===== 5D HERO: Billed − Expenses = Profit + Margin ===== -->
//  <div class="hero"><div class="hb b1"><i>Total Billed</i><b>${F(billed)}</b><small>${cnt('inv')} sales invoices</small></div><div class="op">−</div>
//  <div class="hb b2"><i>Total Expenses</i><b>${F(cost)}</b><small>Expenses + Journal + Salary</small></div><div class="op">=</div>
//  <div class="hb b3 ${profit<0?'loss':''}"><i>${profit<0?'Net Loss':'Net Profit'}</i><b>${F(Math.abs(profit))}</b><small>${profit<0?'Loss':'Profit'} after all costs</small></div>
//  <div class="mg"><i>Profit Margin</i><b>${mgn.toFixed(1)}%</b><div class="bar"><div style="width:${Math.max(0,Math.min(100,mgn))}%"></div></div></div></div>

//  <!-- ===== 5E CHART ROWS (see 5B) ===== -->
//  ${charts}

//  <!-- ===== 5F EXPENSE DETAILS + PROFIT & LOSS BY PROJECT ===== -->
//  <div class="pfr-row" style="grid-template-columns:1fr 1.5fr">
//  <div class="pn"><div class="hd"><i style="background:#f97316"></i>Expense Details<em style="color:#ea580c">${F(cost)}</em></div><div class="ds">Where the total expense comes from</div>
//  <div class="stk"><div style="width:${pct(ex)}%;background:#f97316"></div><div style="width:${pct(jv)}%;background:#0891b2"></div><div style="width:${pct(sg)}%;background:#10b981"></div></div>
//  <div class="lgd"><span><i style="background:#f97316"></i>Expenses ${F(ex)} (${pct(ex)}%)</span><span><i style="background:#0891b2"></i>Journal ${F(jv)}</span><span><i style="background:#10b981"></i>Salary ${F(sg)}</span></div>
//  ${catRows.map(([k,v],i)=>`<div class="cat"><div><span>${k}</span><span>${F(v)}</span></div><div class="t"><div style="width:${v/catRows[0][1]*100}%;background:${cc[i]}"></div></div></div>`).join('')}
//  <div class="ft"><div><span>Total Cost</span><span>${F(cost)}</span></div></div></div>
//  <div class="pn"><div class="hd"><i style="background:#6d28d9"></i>Profit &amp; Loss by Project<em style="color:#6d28d9">${data.length} project${data.length>1?'s':''}</em></div><div class="ds">Billing minus expenses and journal, per project</div>
//  <table><tr><th>Project</th><th>ID</th><th class=r>Billed</th><th class=r>Expenses</th><th class=r>Journal</th><th class=r>Profit / Loss</th><th class=r>Margin</th></tr>${proj}
//  <tr class="tot"><td colspan=2>TOTAL</td><td class="r">${F(billed)}</td><td class="r">${F(ex)}</td><td class="r">${F(jv)}</td><td class="r">${F(billed-ex-jv)}</td><td class="r">${billed?((billed-ex-jv)/billed*100).toFixed(1):0}%</td></tr>
//  <tr class="sub"><td colspan=5>Less: Submitted salary slips (gross, ${PFR_STATE.customer==='ALL'?'company level':'this customer only'})</td><td class="r">− ${F(sg)}</td><td></td></tr>
//  <tr class="fin ${profit<0?'loss':''}"><td colspan=5>${profit<0?'NET LOSS':'NET PROFIT'}</td><td class="r">${F(profit)}</td><td class="r">${mgn.toFixed(1)}%</td></tr></table></div></div>

//  <!-- ===== 5G BILLING · SALES INVOICES ===== -->
//  <div class="pn" style="margin-top:20px"><div class="hd"><i style="background:#2563eb"></i>Billing · Sales Invoices<em style="color:#2563eb">${F(billed)}</em></div><div class="ds">${cnt('inv')} submitted invoices · billing amount, all outstanding</div><div class="two">${it(invs.slice(0,h))}${it(invs.slice(h))}</div></div>

//  <!-- ===== 5H EXPENSES · JOURNAL · SALARY SLIPS TABLES ===== -->
//  <div class="pfr-row" style="grid-template-columns:1.45fr 1fr 1.1fr">
//  <div class="pn"><div class="hd"><i style="background:#f97316"></i>Expenses<em style="color:#ea580c">${F(ex)}</em></div><div class="ds">${cnt('exp')} submitted expense claims</div>
//  <table><tr><th>Expense</th><th>Date</th><th>Project</th><th>Category</th><th class=r>Amount</th></tr>${exr.map(([x,p,i])=>`<tr><td class="id" style="color:#ea580c">${x[0]}</td><td>${x[1]}</td><td>${tag(p,i)}</td><td>${x[3].split(' - ')[0]}${x[4]?`<br><small class="m">${x[4]}</small>`:''}</td><td class="r"><b>${F(x[2])}</b></td></tr>`).join('')}</table><div class="ft"><div><span>Total Expenses</span><span>${F(ex)}</span></div></div></div>
//  <div class="pn"><div class="hd"><i style="background:#0891b2"></i>Journal Entries<em style="color:#0e7490">${F(jv)}</em></div><div class="ds">${cnt('jv')} submitted vouchers</div>
//  <table><tr><th>Voucher</th><th>Date</th><th>Project</th><th class=r>Amount</th></tr>${jvr.map(([x,p,i])=>`<tr><td class="id" style="color:#0891b2">${x[0]}</td><td>${x[1]}</td><td>${tag(p,i)}</td><td class="r"><b>${F(x[2])}</b></td></tr>`).join('')}</table><div class="ft"><div><span>Total Journal</span><span>${F(jv)}</span></div></div></div>
//  <div class="pn"><div class="hd"><i style="background:#10b981"></i>Salary Slips (Submitted)<em style="color:#059669">${F(sg)}</em></div><div class="ds">${sal.length} slips · gross counted as expense</div>
//  <table><tr><th>Slip</th><th>Employee</th><th class=r>Gross</th><th class=r>Deduct.</th><th class=r>Net</th></tr>${sal.map(x=>`<tr><td class="id" style="color:#059669">${x[0].slice(-4)}</td><td>${x[1]}</td><td class="r">${F(x[3])}</td><td class="r m">${F(x[4])}</td><td class="r"><b>${F(x[3]-x[4])}</b></td></tr>`).join('')}</table><div class="ft"><div><span>Total Gross / Net</span><span>${F(sg)} / ${F(sg-sd)}</span></div></div></div></div>`;
//  document.getElementById('pfr-lu').textContent='Last refreshed: '+new Date().toLocaleString('en-GB',{dateStyle:'medium',timeStyle:'short'});
// }

// // ==================================================================
// // SECTION 6 — CUSTOMER REPORT  (individual customer view; overall report is untouched)
// //   Billing  = that customer's invoices
// //   Cost     = project expenses/journal x customer's share of that project's billing
// //              + salary slips whose Customer field is this customer
// // ==================================================================

// function pfrBuildCustomers(raw) {
//   const m = {};
//   raw.data.forEach(p => p.inv.forEach(x => {
//     const k = pfrKey(x[3]), c = m[k] || (m[k] = {key: k, names: {}, billed: 0, count: 0});
//     c.names[x[3]] = (c.names[x[3]] || 0) + 1; c.billed += x[2]; c.count++;
//   }));
//   return Object.values(m).map(c => ({...c, name: pfrName(Object.entries(c.names).sort((a, b) => b[1] - a[1])[0][0])}))
//     .sort((a, b) => b.billed - a.billed);
// }

// function pfrCustomerView(raw, cust) {          // returns the same {data, sal} shape the overall render() uses
//   const data = [];
//   raw.data.forEach(p => {
//     const mine = p.inv.filter(x => pfrKey(x[3]) === cust.key);
//     if (!mine.length) return;
//     const sh = sum(mine) / sum(p.inv);
//     data.push({
//       id: p.id, name: p.name, inv: mine,
//       exp: p.exp.map(x => [x[0], x[1], x[2] * sh, x[3], `${(sh * 100).toFixed(1)}% of ${F(x[2])}`]),
//       jv: p.jv.map(x => [x[0], x[1], x[2] * sh]),
//     });
//   });
//   return {data, sal: raw.sal.filter(s => s[5] && pfrKey(s[5]) === cust.key)};
// }

// function pfrBanner(cust, view) {
//   const total = PFR_LIST.reduce((s, c) => s + c.billed, 0), rank = PFR_LIST.findIndex(c => c.key === cust.key) + 1;
//   const dates = view.data.flatMap(p => p.inv.map(x => x[1])).sort();
//   const ini = cust.name.split(' ').filter(w => /^[A-Za-z]/.test(w)).slice(0, 2).map(w => w[0]).join('').toUpperCase();
//   return `<div class="ban"><div class="av">${ini}</div><div><h2>${cust.name}</h2>
//   <p>${view.data.length} project(s) · ${cust.count} invoices · ${dates[0]} to ${dates[dates.length - 1]} · ${view.sal.length} salary slip(s)</p>
//   <div style="margin-top:8px">${view.data.map((p, i) => tag(p, i)).join(' ')}</div></div>
//   <div class="bst"><div><b>#${rank}</b><small>Rank of ${PFR_LIST.length}</small></div><div><b>${(cust.billed / total * 100).toFixed(1)}%</b><small>Of total billing</small></div><div><b>${F(cust.billed / cust.count)}</b><small>Avg invoice</small></div></div></div>`;
// }

// const PFR_NOTE = `<div class="note"><b>How cost is calculated:</b> expenses and journal entries belong to a project, so each customer carries a share equal to their share of that project's billing (shown under each expense). Salary slips are added only when the slip is linked to this customer. Choose <b>All Customers</b> for the full company report.</div>`;

// function pfrFillSelector() {
//   PFR_LIST = pfrBuildCustomers(PFR_RAW);
//   const sel = document.getElementById('pfr-cust');
//   sel.innerHTML = '<option value="ALL">◉ All Customers (Overall report)</option>' + PFR_LIST.map(c => `<option value="${c.key}">${c.name} — ${F(c.billed)}</option>`).join('');
//   sel.onchange = () => { PFR_STATE.customer = sel.value; pfrShow(); };
// }

// function pfrDrawChips() {                      // overall: All + top customers | customer view: Back + the selected customer only
//   const cust = PFR_LIST.find(c => c.key === PFR_STATE.customer);
//   document.getElementById('pfr-chips').innerHTML = cust
//     ? `<div class="chip all" data-k="ALL">← Back to All Customers</div><div class="chip on" data-k="${cust.key}">${cust.name}<em>${F(cust.billed)}</em></div>`
//     : '<div class="chip all on" data-k="ALL">◉ All Customers</div>' + PFR_LIST.slice(0, 8).map(c => `<div class="chip" data-k="${c.key}">${c.name}<em>${F(c.billed)}</em></div>`).join('');
//   document.querySelectorAll('#pfr-chips .chip').forEach(ch => ch.onclick = () => { PFR_STATE.customer = ch.dataset.k; pfrShow(); });
// }

// function pfrShow() {                           // draws overall or individual customer report
//   const app = document.getElementById('pfr-app');
//   let cust = PFR_LIST.find(c => c.key === PFR_STATE.customer);
//   if (!cust) PFR_STATE.customer = 'ALL';
//   if (PFR_STATE.customer === 'ALL') render(PFR_RAW);
//   else {
//     const view = pfrCustomerView(PFR_RAW, cust);
//     render(view);
//     app.insertAdjacentHTML('afterbegin', pfrBanner(cust, view));
//     app.insertAdjacentHTML('beforeend', PFR_NOTE);
//   }
//   document.getElementById('pfr-cust').value = PFR_STATE.customer;
//   pfrDrawChips();
//   animateNumbers();
// }

// // ==================================================================
// // SECTION 7 — REFRESH BUTTON + PAGE REGISTER
// // ==================================================================

// function animateNumbers() {          // count-up effect on the big numbers
//   document.querySelectorAll('#pfr-app .hb b, #pfr-app .mg b').forEach(el => {
//     const txt = el.textContent, n = parseFloat(txt.replace(/,/g, ''));
//     if (isNaN(n)) return;
//     const pctSign = txt.endsWith('%'), t0 = performance.now();
//     (function step(now) {
//       const k = Math.min((now - t0) / 1100, 1), e = 1 - Math.pow(1 - k, 3);
//       el.textContent = k < 1 ? (pctSign ? (n * e).toFixed(1) + '%' : F(n * e)) : txt;
//       if (k < 1) requestAnimationFrame(step);
//     })(t0);
//   });
// }

// async function refresh() {
//   const btn = document.getElementById('pfr-rb'), app = document.getElementById('pfr-app');
//   if (!btn || !app) return;
//   btn.classList.add('spin');
//   app.innerHTML = '<div class="loading"><i></i><i></i><i></i><div style="margin-top:14px">Loading report…</div></div>';   // page "reloads" from scratch
//   try { PFR_RAW = await fetchData(); pfrFillSelector(); pfrShow(); }
//   catch (e) {
//     console.error(e);
//     app.innerHTML = '<div style="padding:40px;text-align:center;color:#be123c">Could not load data. ' + ((e && e.message) || 'See Error Log.') + '</div>';
//   }
//   finally { setTimeout(() => btn.classList.remove('spin'), 500); }
// }

// frappe.pages['tareqix-finance-repo'].on_page_load = function (wrapper) {
//   const page = frappe.ui.make_app_page({parent: wrapper, title: __('Project-wise Financial Report'), single_column: true});
//   if (!document.getElementById('pfr-style')) {
//     const st = document.createElement('style'); st.id = 'pfr-style'; st.textContent = PFR_CSS; document.head.appendChild(st);
//   }
//   page.main.html(PFR_SHELL);
//   document.getElementById('pfr-rb').onclick = refresh;     // for a hard browser reload instead, use: () => window.location.reload()
//   refresh();
// };





































// /* Project-wise Financial Report — Frappe Page (JS)
//  * File: apps/tareqix_hrms/tareqix_hrms/tareqix_hrms/page/tareqix_finance_repo/tareqix_finance_repo.js
//  * Edit one SECTION at a time and share only that section when you need changes. */

// // ==================================================================
// // SECTION 1 — CONFIG  (edit API method path, colours)
// // ==================================================================

// const PFR_API_METHOD = "tareqix_hrms.tareqix_hrms.page.tareqix_finance_repo.tareqix_finance_repo.get_report";
// const C = ["#6366f1","#06b6d4","#f59e0b","#ec4899","#10b981","#8b5cf6","#f43f5e","#0ea5e9","#84cc16","#f97316"]; // project colours
// const F = n => n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});                         // number format
// const sum = a => a.reduce((s,x)=>s+x[2],0);

// // customer helpers: the same customer written differently (LLC / L.L.C / "(Ibri Project)") is grouped as ONE customer
// const PFR_STATE = {customer: 'ALL'};      // 'ALL' = overall report, otherwise a customer key
// let PFR_RAW = null, PFR_LIST = [];
// function pfrKey(n) {
//   return (n || '').toLowerCase().replace(/\(.*?\)/g, ' ').replace(/[^a-z0-9 ]/g, ' ').split(/\s+/)
//     .filter(w => w && !['llc','l','c','co','ltd','the'].includes(w)).map(w => w === 'resources' ? 'resource' : w).join(' ');
// }
// function pfrName(n) { return (n || '').replace(/\s*\([^)]*project[^)]*\)/i, '').replace(/\.$/, '').trim(); }

// // ==================================================================
// // SECTION 2 — STYLES  (all CSS, scoped under .pfr so it never affects the rest of Frappe)
// // ==================================================================
// const PFR_CSS = `
// .pfr *{box-sizing:border-box;margin:0;padding:0}
// .pfr{width:100%;max-width:1600px;margin:0 auto;font-family:'Inter','Segoe UI',Arial,sans-serif;background:#f3f5fc;color:#1e293b;padding:0 0 36px}
// .pfr .top{background:linear-gradient(120deg,#0b1030,#27227a 60%,#5b21b6);color:#fff;padding:30px 44px 90px;display:flex;justify-content:space-between;align-items:center}
// .pfr .top h1{font-size:34px;font-weight:800;color:#fff!important;background:linear-gradient(90deg,#ffffff,#a5f3fc 45%,#f5d0fe);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
// .pfr .top p{color:#c7d2fe!important;margin-top:6px;font-size:14px}
// .pfr .rf{display:flex;align-items:center;gap:14px}
// .pfr .rf small{opacity:.8;font-size:12.5px}
// .pfr #pfr-rb{background:linear-gradient(135deg,#22d3ee,#6366f1);border:0;color:#fff;font-weight:700;font-size:14px;padding:12px 22px;border-radius:14px;cursor:pointer;box-shadow:0 8px 20px rgba(0,0,0,.3);display:flex;gap:8px;align-items:center}
// .pfr #pfr-rb svg{width:16px;height:16px}
// .pfr .spin svg{animation:pfr-spin 0.8s linear infinite}
// .pfr .main{padding:0 44px;margin-top:-62px}
// .pfr .hero{display:grid;grid-template-columns:1fr 40px 1fr 40px 1fr 1.15fr;gap:12px;align-items:stretch}
// .pfr .hb{border-radius:22px;padding:22px 24px;color:#fff;box-shadow:0 14px 30px rgba(30,27,75,.22)}
// .pfr .hb i{font-style:normal;font-size:12px;letter-spacing:1.3px;text-transform:uppercase;opacity:.9}
// .pfr .hb b{display:block;font-size:31px;margin:8px 0 4px}
// .pfr .hb small{opacity:.88;font-size:12.5px}
// .pfr .b1{background:linear-gradient(135deg,#2563eb,#06b6d4)}
// .pfr .b2{background:linear-gradient(135deg,#f97316,#f43f5e)}
// .pfr .b3{background:linear-gradient(135deg,#059669,#34d399)}
// .pfr .b3.loss{background:linear-gradient(135deg,#be123c,#f43f5e)}
// .pfr .op{display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:800;color:#6366f1}
// .pfr .mg{background:#fff;border-radius:22px;padding:22px 24px;box-shadow:0 10px 26px rgba(15,23,42,.08)}
// .pfr .mg i{font-style:normal;font-size:12px;letter-spacing:1.3px;color:#64748b;text-transform:uppercase}
// .pfr .mg b{display:block;font-size:31px;color:#6d28d9;margin:8px 0 8px}
// .pfr .bar{height:10px;border-radius:8px;background:#e2e8f0;overflow:hidden}
// .pfr .bar div{height:100%;background:linear-gradient(90deg,#10b981,#22d3ee)}
// .pfr .pfr-row{display:grid;gap:20px;margin-top:20px;align-items:stretch}
// .pfr .pn{background:#fff;border-radius:22px;padding:24px 26px;box-shadow:0 10px 26px rgba(15,23,42,.07);display:flex;flex-direction:column}
// .pfr .hd{display:flex;align-items:center;gap:10px;font-size:17px;font-weight:800;margin-bottom:4px}
// .pfr .hd i{width:12px;height:12px;border-radius:4px}
// .pfr .hd em{margin-left:auto;font-style:normal;font-size:14px;font-weight:800}
// .pfr .ds{font-size:12px;color:#94a3b8;margin-bottom:14px}
// .pfr table{width:100%;border-collapse:collapse;font-size:12px}
// .pfr th{text-align:left;color:#94a3b8;font-size:10.5px;letter-spacing:.8px;text-transform:uppercase;padding:7px 8px;border-bottom:2px solid #eef2f7}
// .pfr td{padding:6.5px 8px;border-bottom:1px solid #f1f5f9;vertical-align:middle}
// .pfr tr:nth-child(even) td{background:#fafbff}
// .pfr .r{text-align:right}
// .pfr th.r{text-align:right}
// .pfr .id{font-weight:700;white-space:nowrap}
// .pfr .m{color:#94a3b8}
// .pfr .g{color:#059669;font-weight:700}
// .pfr .rd{color:#e11d48;font-weight:700}
// .pfr .tg{font-size:10.5px;font-weight:700;padding:3px 9px;border-radius:20px;white-space:nowrap;color:var(--c);background:color-mix(in srgb,var(--c) 13%,white)}
// .pfr .ft{margin-top:auto;padding-top:12px}
// .pfr .ft div{display:flex;justify-content:space-between;background:linear-gradient(90deg,#eef2ff,#f5f3ff);padding:11px 14px;border-radius:12px;font-weight:800;font-size:13.5px}
// .pfr .cat{margin-bottom:15px}
// .pfr .cat div:first-child{display:flex;justify-content:space-between;font-size:13px;font-weight:600;margin-bottom:6px}
// .pfr .cat .t{height:11px;background:#f1f5f9;border-radius:8px}
// .pfr .cat .t div{height:11px;border-radius:8px}
// .pfr .stk{display:flex;height:16px;border-radius:10px;overflow:hidden;margin:6px 0 12px}
// .pfr .lgd{display:flex;gap:18px;font-size:12px;color:#475569;margin-bottom:20px}
// .pfr .lgd i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px}
// .pfr .tot td{background:linear-gradient(90deg,#27227a,#6d28d9)!important;color:#fff;font-weight:800;border:0}
// .pfr .sub td{background:#fff7ed!important;font-weight:700;color:#c2410c}
// .pfr .fin td{background:#ecfdf5!important;font-weight:800;color:#047857;font-size:13px}
// .pfr .fin.loss td{background:#fff1f2!important;color:#be123c}
// .pfr .smp{background:#fef3c7;color:#b45309;font-size:10px;font-weight:800;padding:3px 9px;border-radius:20px}
// .pfr td:nth-child(2){white-space:nowrap}
// .pfr .cw{height:250px;display:flex;align-items:flex-end;justify-content:space-around;gap:8px}
// .pfr .cw .pfr-col{position:relative;height:250px;width:20%}
// .pfr .cw .bb{position:absolute;left:14%;right:14%;border-radius:8px}
// .pfr .cw .vl{position:absolute;left:0;right:0;text-align:center;font-size:11.5px;font-weight:800}
// .pfr .cw .nm{position:absolute;bottom:-24px;left:0;right:0;text-align:center;font-size:12px;font-weight:700;color:#475569}
// .pfr .dn{display:flex;flex-direction:column;align-items:center;gap:16px}
// .pfr .dd{width:180px;height:180px;border-radius:50%;position:relative}
// .pfr .dd:after{content:"";position:absolute;inset:42px;background:#fff;border-radius:50%}
// .pfr .dc{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:11px;color:#64748b}
// .pfr .dc b{font-size:18px;color:#1e293b}
// .pfr .lg{width:100%;font-size:12.5px}
// .pfr .lg div{display:flex;align-items:center;gap:8px;margin-bottom:7px;color:#475569}
// .pfr .lg i{width:11px;height:11px;border-radius:4px}
// .pfr .lg b{margin-left:auto;color:#1e293b}
// .pfr .pb{display:grid;grid-template-columns:230px 1fr 90px;gap:12px;align-items:center;margin-bottom:11px;font-size:12px}
// .pfr .pb .tr{height:9px;background:#eef2ff;border-radius:6px;margin:2px 0}
// .pfr .pb .tr div{height:9px;border-radius:6px}
// .pfr .lb{display:grid;grid-template-columns:30px 1fr 90px;gap:12px;align-items:center;margin-bottom:14px}
// .pfr .lb .rk{width:28px;height:28px;border-radius:50%;color:#fff;font-weight:800;font-size:12px;display:flex;align-items:center;justify-content:center}
// .pfr .lb .t{height:9px;background:#eef2ff;border-radius:6px;margin-top:5px}
// .pfr .lb .t div{height:9px;border-radius:6px}
// .pfr .two{display:grid;grid-template-columns:1fr 1fr;gap:26px}
// /* ---- animations ---- */
// .pfr .top{background-size:200% 200%;animation:pfr-shift 12s ease infinite}
// .pfr .hb,.pfr .mg,.pfr .pn{animation:pfr-up .7s cubic-bezier(.2,.8,.2,1) both;transition:transform .25s,box-shadow .25s}
// .pfr .hb:hover,.pfr .mg:hover,.pfr .pn:hover{transform:translateY(-4px);box-shadow:0 18px 36px rgba(49,46,129,.22)}
// .pfr .hero>:nth-child(1){animation-delay:.05s}.pfr .hero>:nth-child(3){animation-delay:.15s}.pfr .hero>:nth-child(5){animation-delay:.25s}.pfr .hero>:nth-child(6){animation-delay:.35s}
// .pfr .pfr-row>:nth-child(1){animation-delay:.2s}.pfr .pfr-row>:nth-child(2){animation-delay:.35s}.pfr .pfr-row>:nth-child(3){animation-delay:.5s}
// .pfr .op{animation:pfr-pulse 2s ease-in-out infinite}
// .pfr .bar div,.pfr .cat .t div,.pfr .pb .tr div,.pfr .lb .t div,.pfr .stk div{transform-origin:left;animation:pfr-grow 1.1s .4s cubic-bezier(.2,.8,.2,1) both}
// .pfr .cw .bb{transform-origin:bottom;animation:pfr-rise 1s .4s cubic-bezier(.2,.8,.2,1) both}
// .pfr .dd{animation:pfr-pop 1.1s .3s cubic-bezier(.2,.8,.2,1) both}
// .pfr svg path[stroke]{stroke-dasharray:1400;stroke-dashoffset:1400;animation:pfr-draw 1.8s .4s ease forwards}
// .pfr svg path[fill^="url"]{animation:pfr-fade 1.6s .6s both}
// .pfr svg circle{animation:pfr-fade .6s 1.4s both}
// .pfr tr:hover td{background:#eef2ff}
// .pfr .loading{padding:80px;text-align:center;color:#6366f1;font-weight:700}
// .pfr .loading i{display:inline-block;width:12px;height:12px;margin:0 5px;border-radius:50%;background:linear-gradient(135deg,#22d3ee,#6366f1);animation:pfr-bounce 1s infinite}
// .pfr .loading i:nth-child(2){animation-delay:.15s}.pfr .loading i:nth-child(3){animation-delay:.3s}
// @keyframes pfr-up{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
// @keyframes pfr-grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}
// @keyframes pfr-rise{from{transform:scaleY(0)}to{transform:scaleY(1)}}
// @keyframes pfr-pop{from{opacity:0;transform:rotate(-120deg) scale(.5)}to{opacity:1;transform:none}}
// @keyframes pfr-draw{to{stroke-dashoffset:0}}
// @keyframes pfr-fade{from{opacity:0}to{opacity:1}}
// @keyframes pfr-shift{0%,100%{background-position:0 50%}50%{background-position:100% 50%}}
// @keyframes pfr-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.25)}}
// @keyframes pfr-bounce{0%,80%,100%{transform:scale(.5);opacity:.5}40%{transform:scale(1.1);opacity:1}}
// .pfr .selbox{display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.3);border-radius:14px;padding:6px 14px;color:#e0e7ff;font-size:12px}
// .pfr .selbox select{background:transparent;color:#fff;border:0;font-weight:700;font-size:14px;outline:0;min-width:280px;cursor:pointer;height:auto;box-shadow:none;appearance:auto}
// .pfr .selbox select option{color:#1e293b}
// .pfr .chips{background:#fff;border-radius:20px;padding:14px 16px;display:flex;gap:10px;flex-wrap:wrap;box-shadow:0 14px 30px rgba(30,27,75,.18);margin-bottom:20px;animation:pfr-up .6s both}
// .pfr .chip{padding:9px 16px;border-radius:30px;font-size:12.5px;font-weight:700;background:#f1f5f9;color:#475569;white-space:nowrap;cursor:pointer;transition:all .2s}
// .pfr .chip:hover{transform:translateY(-2px);background:#e0e7ff}.pfr .chip em{font-style:normal;font-weight:600;opacity:.65;margin-left:6px;font-size:11px}
// .pfr .chip.all{background:linear-gradient(135deg,#0ea5e9,#22d3ee);color:#fff}
// .pfr .chip.on{background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff;box-shadow:0 6px 16px rgba(99,102,241,.4)}
// .pfr .ban{display:flex;align-items:center;gap:20px;background:#fff;border-radius:22px;padding:22px 26px;box-shadow:0 10px 26px rgba(15,23,42,.08);margin-bottom:20px;animation:pfr-up .6s both}
// .pfr .av{width:64px;height:64px;border-radius:20px;background:linear-gradient(135deg,#6366f1,#ec4899);color:#fff;font-size:24px;font-weight:800;display:flex;align-items:center;justify-content:center;flex:none}
// .pfr .ban h2{font-size:24px;font-weight:800;color:#1e293b!important}.pfr .ban p{color:#94a3b8;font-size:13px;margin-top:4px}
// .pfr .bst{margin-left:auto;display:flex;gap:28px}.pfr .bst div{text-align:center}.pfr .bst b{display:block;font-size:22px;color:#4338ca}.pfr .bst small{font-size:11px;color:#94a3b8;text-transform:uppercase;letter-spacing:1px}
// .pfr .note{background:#fffbeb;border:1px dashed #f59e0b;color:#92400e;border-radius:14px;padding:12px 16px;font-size:12px;margin-top:20px}
// @keyframes pfr-spin{to{transform:rotate(360deg)}}

// /* ---- styled customer dropdown (original hidden <select> is kept) + profit chip colours ---- */
// .pfr .selbox{padding:6px 12px 6px 14px;background:linear-gradient(135deg,rgba(255,255,255,.2),rgba(255,255,255,.08));border-color:rgba(255,255,255,.38);box-shadow:0 8px 22px rgba(0,0,0,.22);transition:all .25s}
// .pfr .selbox:hover{border-color:rgba(165,243,252,.85);background:linear-gradient(135deg,rgba(255,255,255,.28),rgba(255,255,255,.12))}
// .pfr .selbox select{display:none}
// .pfr .cd{position:relative}
// .pfr .cd-btn{display:flex;align-items:center;gap:12px;min-width:260px;cursor:pointer;color:#fff;user-select:none}
// .pfr .cd-ic{width:30px;height:30px;border-radius:10px;background:linear-gradient(135deg,#22d3ee,#6366f1);display:flex;align-items:center;justify-content:center;flex:none}
// .pfr .cd-ic svg{width:16px;height:16px}
// .pfr .cd-lb{flex:1;font-size:14px;font-weight:800;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:230px}
// .pfr .cd-ch{width:16px;height:16px;flex:none;transition:transform .25s}
// .pfr .cd.open .cd-ch{transform:rotate(180deg)}
// .pfr .cd-pn{display:none;position:absolute;right:-12px;top:calc(100% + 16px);width:390px;background:#fff;border-radius:20px;padding:12px;z-index:999;box-shadow:0 24px 50px rgba(30,27,75,.35);border:1px solid #e0e7ff;color:#1e293b}
// .pfr .cd.open .cd-pn{display:block;animation:pfr-up .25s both}
// .pfr .cd-sr{width:100%;border:1px solid #e0e7ff;background:#f8faff;border-radius:12px;padding:10px 14px;font-size:13px;font-family:inherit;outline:0;color:#1e293b;margin-bottom:10px;height:auto;box-shadow:none}
// .pfr .cd-sr:focus{border-color:#6366f1;box-shadow:0 0 0 3px rgba(99,102,241,.18)}
// .pfr .cd-ls{max-height:340px;overflow-y:auto;padding-right:2px}
// .pfr .cd-ls::-webkit-scrollbar{width:6px}.pfr .cd-ls::-webkit-scrollbar-thumb{background:#c7d2fe;border-radius:6px}
// .pfr .cd-it{display:flex;align-items:center;gap:12px;padding:9px 10px;border-radius:14px;cursor:pointer;transition:all .15s;margin-bottom:3px}
// .pfr .cd-it:hover{background:#eef2ff;transform:translateX(3px)}
// .pfr .cd-it.on{background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff;box-shadow:0 6px 16px rgba(99,102,241,.35)}
// .pfr .cd-av{width:32px;height:32px;border-radius:10px;color:#fff;font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:center;flex:none;background:var(--c)}
// .pfr .cd-it.all .cd-av{background:linear-gradient(135deg,#0ea5e9,#22d3ee)}
// .pfr .cd-nm{flex:1;font-size:13px;font-weight:700;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
// .pfr .cd-am{font-size:12px;font-weight:800;color:#6d28d9;white-space:nowrap}
// .pfr .cd-it.on .cd-am{color:#fff}
// .pfr .cd-em{padding:18px;text-align:center;color:#94a3b8;font-size:12.5px}
// .pfr .chip.pl em{font-weight:800;opacity:1;color:#059669}
// .pfr .chip.pl.ls em{color:#e11d48}
// `;

// // ==================================================================
// // SECTION 3 — PAGE SHELL  (title bar + Refresh button + content holder)
// // ==================================================================
// const PFR_SHELL = `<div class="pfr"><div class="top"><div><h1>Project-wise Financial Report</h1><p>Billing vs expenses vs salary — profit &amp; loss across all projects · Tareqix HRMS</p></div><div class="rf"><div class="selbox"><span>Customer</span><select id="pfr-cust"></select><div class="cd" id="pfr-cd"></div></div><small id="pfr-lu"></small><button id="pfr-rb"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5"/></svg>Refresh</button></div></div><div class="main"><div class="chips" id="pfr-chips"></div><div id="pfr-app"></div></div></div>`;

// // ==================================================================
// // SECTION 4 — DATA FETCH  (calls the Python method; endpoint + token stay on the server)
// // ==================================================================

// function fetchData() {
//   return new Promise((resolve, reject) => {
//     frappe.call({
//       method: PFR_API_METHOD,
//       callback: r => (r.message ? resolve(r.message) : reject(new Error("Empty response"))),
//       error: reject,
//     });
//   });   // returns { data: [projects...], sal: [salary slips...] }
// }

// // ==================================================================
// // SECTION 5 — RENDER  (5A totals · 5B charts · 5C-5H layout blocks)
// // ==================================================================
// const tag=(p,i)=>`<span class="tg" style="--c:${C[i]}">${p.name}</span>`;
// function render({data,sal}){

//  // ----- 5A  TOTALS & CALCULATIONS (billed, expenses, journal, salary, profit) -----
//  const billed=data.reduce((s,p)=>s+sum(p.inv),0),ex=data.reduce((s,p)=>s+sum(p.exp),0),jv=data.reduce((s,p)=>s+sum(p.jv),0);
//  const sg=sal.reduce((s,x)=>s+x[3],0),sd=sal.reduce((s,x)=>s+x[4],0),cost=ex+jv+sg,profit=billed-cost,mgn=billed?profit/billed*100:0;
//  const cnt=k=>data.reduce((s,p)=>s+p[k].length,0);
//  const cats={};data.forEach(p=>p.exp.forEach(e=>{const c=e[3].split(' - ')[0];cats[c]=(cats[c]||0)+e[2]}));
//  const catRows=Object.entries(cats).sort((a,b)=>b[1]-a[1]);const cc=["#f97316","#ec4899","#8b5cf6"];
//  const pct=v=>(cost?v/cost*100:0).toFixed(1);
//  let proj="";data.forEach((p,i)=>{const b=sum(p.inv),e=sum(p.exp),j=sum(p.jv),n=b-e-j;proj+=`<tr><td>${tag(p,i)}</td><td class="m">${p.id}</td><td class="r">${F(b)}</td><td class="r" style="color:#ea580c">${F(e)}</td><td class="r" style="color:#0e7490">${F(j)}</td><td class="r ${n<0?'rd':'g'}">${F(n)}</td><td class="r m">${b?(n/b*100).toFixed(1)+'%':'—'}</td></tr>`});
//  const invs=[];data.forEach((p,i)=>p.inv.forEach(x=>invs.push([x,p,i])));const h=Math.ceil(invs.length/2);
//  const it=a=>`<table><tr><th>Invoice</th><th>Date</th><th>Project</th><th>Customer</th><th class=r>Billing Amount</th></tr>${a.map(([x,p,i])=>`<tr><td class="id" style="color:#2563eb">${x[0]}</td><td>${x[1]}</td><td>${tag(p,i)}</td><td>${x[3]}</td><td class="r"><b>${F(x[2])}</b></td></tr>`).join('')}</table>`;
//  const exr=[];data.forEach((p,i)=>p.exp.forEach(x=>exr.push([x,p,i])));const jvr=[];data.forEach((p,i)=>p.jv.forEach(x=>jvr.push([x,p,i])));


//  // ----- 5B  CHART BUILDERS (waterfall, trend line, donut, project bars, customers) -----
//  const mk={};data.forEach(p=>p.inv.forEach(x=>{const k=x[1].slice(0,7);mk[k]=(mk[k]||0)+x[2]}));
//  const ks=Object.keys(mk).sort();const months=[];if(ks.length){let [y,m]=ks[0].split('-').map(Number);const [y2,m2]=ks[ks.length-1].split('-').map(Number);while(y<y2||(y==y2&&m<=m2)){months.push(y+'-'+String(m).padStart(2,'0'));m++;if(m>12){m=1;y++}}}
//  const MN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
//  const vals=months.map(k=>mk[k]||0),mxv=Math.max(...vals,1);
//  const W=560,H=250,pl=30,pr=30,pt=34,pb=36,xs=i=>pl+i*(W-pl-pr)/Math.max(months.length-1,1),ys=v=>pt+(H-pt-pb)*(1-v/mxv);
//  const pts=vals.map((v,i)=>[xs(i),ys(v)]);const ln=pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ');
//  const area=ln+` L${pts[pts.length-1][0]} ${H-pb} L${pts[0][0]} ${H-pb} Z`;
//  const trend=`<svg viewBox="0 0 ${W} ${H}" width="100%"><defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6366f1" stop-opacity=".45"/><stop offset="1" stop-color="#6366f1" stop-opacity="0"/></linearGradient><linearGradient id="gl" x1="0" x2="1"><stop offset="0" stop-color="#06b6d4"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient></defs>${[0,1,2,3].map(i=>`<line x1="${pl}" x2="${W-pr}" y1="${pt+(H-pt-pb)*i/3}" y2="${pt+(H-pt-pb)*i/3}" stroke="#eef2f7"/>`).join('')}<path d="${area}" fill="url(#ga)"/><path d="${ln}" fill="none" stroke="url(#gl)" stroke-width="4" stroke-linejoin="round"/>${pts.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#fff" stroke="#6366f1" stroke-width="3"/><text x="${p[0]}" y="${p[1]-13}" text-anchor="middle" font-size="12" font-weight="800" fill="#4338ca">${vals[i]?F(vals[i]):'—'}</text><text x="${p[0]}" y="${H-12}" text-anchor="middle" font-size="12" font-weight="700" fill="#64748b">${MN[+months[i].slice(5)-1]}</text>`).join('')}</svg>`;
//  const sc=190/Math.max(billed,1);const st=[['Billed',0,billed,'#2563eb',billed],['Expenses',billed-ex,ex,'#f97316',-ex],['Journal',billed-ex-jv,jv,'#0891b2',-jv],['Salary',profit,sg,'#10b981',-sg],[profit<0?'Net Loss':'Net Profit',0,Math.abs(profit),profit<0?'#e11d48':'#059669',profit]];
//  const wf=`<div class="cw">${st.map(([n,b,h,c,v])=>`<div class="pfr-col"><div class="vl" style="bottom:${Math.max(b,0)*sc+Math.max(h*sc,5)+6}px;color:${c}">${v<0?'−':''}${F(Math.abs(v))}</div><div class="bb" style="bottom:${Math.max(b,0)*sc}px;height:${Math.max(h*sc,5)}px;background:linear-gradient(180deg,${c},color-mix(in srgb,${c} 60%,#fff))"></div><div class="nm">${n}</div></div>`).join('')}</div>`;
//  const parts=[['Expenses',ex,'#f97316'],['Journal',jv,'#0891b2'],['Salary',sg,'#10b981']];let ac=0;const cg=parts.map(([n,v,c])=>{const a=ac;ac+=cost?v/cost*100:0;return `${c} ${a}% ${ac}%`}).join(',');
//  const don=`<div class="dn"><div style="position:relative"><div class="dd" style="background:conic-gradient(${cg})"></div><div class="dc"><span>Total Cost</span><b>${F(cost)}</b></div></div><div class="lg">${parts.map(([n,v,c])=>`<div><i style="background:${c}"></i>${n}<b>${F(v)} · ${pct(v)}%</b></div>`).join('')}</div></div>`;
//  const mxb=Math.max(...data.map(p=>sum(p.inv)),1);
//  const pbars=data.map((p,i)=>{const b=sum(p.inv),c=sum(p.exp)+sum(p.jv);return `<div class="pb"><div>${tag(p,i)}</div><div><div class="tr"><div style="width:${Math.max(b/mxb*100,.8)}%;background:linear-gradient(90deg,#2563eb,#06b6d4)"></div></div><div class="tr"><div style="width:${Math.max(c/mxb*100,.8)}%;background:linear-gradient(90deg,#f97316,#f43f5e)"></div></div></div><b class="${b-c<0?'rd':'g'}" style="text-align:right">${F(b-c)}</b></div>`}).join('');
//  const ck=n=>{const l=n.toLowerCase();for(const [k,v] of [['jood','Al Jood Natural Resource LLC'],['jassar','Al Jassar LLC'],['rafaa','Al Rafaa Trading & Contracting'],['gpti','GPTI L.L.C'],['larsen','Larsen & Toubro (Oman)'],['tasnim','Al Tasnim Enterprises'],['aura','Aura Engineering LLC'],['yellow','Yellow Oasis Trading']])if(l.includes(k))return v;return n};
//  const cu={};data.forEach(p=>p.inv.forEach(x=>{const k=ck(x[3]);cu[k]=(cu[k]||0)+x[2]}));const top=Object.entries(cu).sort((a,b)=>b[1]-a[1]).slice(0,6);
//  const cust=top.map(([n,v],i)=>`<div class="lb"><div class="rk" style="background:${C[i]}">${i+1}</div><div><b style="font-size:13px">${n}</b><div class="t"><div style="width:${v/top[0][1]*100}%;background:${C[i]}"></div></div></div><b style="text-align:right;font-size:13px">${F(v)}</b></div>`).join('');
//  const charts=`<div class="pfr-row" style="grid-template-columns:1.1fr 1.25fr .85fr"><div class="pn"><div class="hd"><i style="background:#2563eb"></i>Profit Waterfall</div><div class="ds">From billing to net ${profit<0?'loss':'profit'}</div>${wf}<div style="height:22px"></div></div><div class="pn"><div class="hd"><i style="background:#6366f1"></i>Monthly Billing Trend</div><div class="ds">Invoiced amount by month</div>${trend}</div><div class="pn"><div class="hd"><i style="background:#f97316"></i>Cost Composition</div><div class="ds">Share of total expenses</div>${don}</div></div>
// `+(PFR_STATE.customer==='ALL'?`
//  <div class="pfr-row" style="grid-template-columns:1.5fr 1fr"><div class="pn"><div class="hd"><i style="background:#06b6d4"></i>Billed vs Expenses by Project<em style="color:#64748b;font-size:12px"><span style="color:#2563eb">■ Billed</span> &nbsp; <span style="color:#f97316">■ Expenses + Journal</span> &nbsp; Profit</em></div><div class="ds">Profit / loss before salary shown on the right</div>${pbars}</div><div class="pn"><div class="hd"><i style="background:#ec4899"></i>Top Customers<em style="color:#be185d">by billing</em></div><div class="ds">Same customer spellings grouped</div>${cust}</div></div>`:'');

//  // ----- 5C  PAGE LAYOUT (HTML blocks below, each marked with an HTML comment) -----
//  document.getElementById('pfr-app').innerHTML=`

//  <!-- ===== 5D HERO: Billed − Expenses = Profit + Margin ===== -->
//  <div class="hero"><div class="hb b1"><i>Total Billed</i><b>${F(billed)}</b><small>${cnt('inv')} sales invoices</small></div><div class="op">−</div>
//  <div class="hb b2"><i>Total Expenses</i><b>${F(cost)}</b><small>Expenses + Journal + Salary</small></div><div class="op">=</div>
//  <div class="hb b3 ${profit<0?'loss':''}"><i>${profit<0?'Net Loss':'Net Profit'}</i><b>${F(Math.abs(profit))}</b><small>${profit<0?'Loss':'Profit'} after all costs</small></div>
//  <div class="mg"><i>Profit Margin</i><b>${mgn.toFixed(1)}%</b><div class="bar"><div style="width:${Math.max(0,Math.min(100,mgn))}%"></div></div></div></div>

//  <!-- ===== 5E CHART ROWS (see 5B) ===== -->
//  ${charts}

//  <!-- ===== 5F EXPENSE DETAILS + PROFIT & LOSS BY PROJECT ===== -->
//  <div class="pfr-row" style="grid-template-columns:1fr 1.5fr">
//  <div class="pn"><div class="hd"><i style="background:#f97316"></i>Expense Details<em style="color:#ea580c">${F(cost)}</em></div><div class="ds">Where the total expense comes from</div>
//  <div class="stk"><div style="width:${pct(ex)}%;background:#f97316"></div><div style="width:${pct(jv)}%;background:#0891b2"></div><div style="width:${pct(sg)}%;background:#10b981"></div></div>
//  <div class="lgd"><span><i style="background:#f97316"></i>Expenses ${F(ex)} (${pct(ex)}%)</span><span><i style="background:#0891b2"></i>Journal ${F(jv)}</span><span><i style="background:#10b981"></i>Salary ${F(sg)}</span></div>
//  ${catRows.map(([k,v],i)=>`<div class="cat"><div><span>${k}</span><span>${F(v)}</span></div><div class="t"><div style="width:${v/catRows[0][1]*100}%;background:${cc[i]}"></div></div></div>`).join('')}
//  <div class="ft"><div><span>Total Cost</span><span>${F(cost)}</span></div></div></div>
//  <div class="pn"><div class="hd"><i style="background:#6d28d9"></i>Profit &amp; Loss by Project<em style="color:#6d28d9">${data.length} project${data.length>1?'s':''}</em></div><div class="ds">Billing minus expenses and journal, per project</div>
//  <table><tr><th>Project</th><th>ID</th><th class=r>Billed</th><th class=r>Expenses</th><th class=r>Journal</th><th class=r>Profit / Loss</th><th class=r>Margin</th></tr>${proj}
//  <tr class="tot"><td colspan=2>TOTAL</td><td class="r">${F(billed)}</td><td class="r">${F(ex)}</td><td class="r">${F(jv)}</td><td class="r">${F(billed-ex-jv)}</td><td class="r">${billed?((billed-ex-jv)/billed*100).toFixed(1):0}%</td></tr>
//  <tr class="sub"><td colspan=5>Less: Submitted salary slips (gross, ${PFR_STATE.customer==='ALL'?'company level':'this customer only'})</td><td class="r">− ${F(sg)}</td><td></td></tr>
//  <tr class="fin ${profit<0?'loss':''}"><td colspan=5>${profit<0?'NET LOSS':'NET PROFIT'}</td><td class="r">${F(profit)}</td><td class="r">${mgn.toFixed(1)}%</td></tr></table></div></div>

//  <!-- ===== 5G BILLING · SALES INVOICES ===== -->
//  <div class="pn" style="margin-top:20px"><div class="hd"><i style="background:#2563eb"></i>Billing · Sales Invoices<em style="color:#2563eb">${F(billed)}</em></div><div class="ds">${cnt('inv')} submitted invoices · billing amount, all outstanding</div><div class="two">${it(invs.slice(0,h))}${it(invs.slice(h))}</div></div>

//  <!-- ===== 5H EXPENSES · JOURNAL · SALARY SLIPS TABLES ===== -->
//  <div class="pfr-row" style="grid-template-columns:1.45fr 1fr 1.1fr">
//  <div class="pn"><div class="hd"><i style="background:#f97316"></i>Expenses<em style="color:#ea580c">${F(ex)}</em></div><div class="ds">${cnt('exp')} submitted expense claims</div>
//  <table><tr><th>Expense</th><th>Date</th><th>Project</th><th>Category</th><th class=r>Amount</th></tr>${exr.map(([x,p,i])=>`<tr><td class="id" style="color:#ea580c">${x[0]}</td><td>${x[1]}</td><td>${tag(p,i)}</td><td>${x[3].split(' - ')[0]}${x[4]?`<br><small class="m">${x[4]}</small>`:''}</td><td class="r"><b>${F(x[2])}</b></td></tr>`).join('')}</table><div class="ft"><div><span>Total Expenses</span><span>${F(ex)}</span></div></div></div>
//  <div class="pn"><div class="hd"><i style="background:#0891b2"></i>Journal Entries<em style="color:#0e7490">${F(jv)}</em></div><div class="ds">${cnt('jv')} submitted vouchers</div>
//  <table><tr><th>Voucher</th><th>Date</th><th>Project</th><th class=r>Amount</th></tr>${jvr.map(([x,p,i])=>`<tr><td class="id" style="color:#0891b2">${x[0]}</td><td>${x[1]}</td><td>${tag(p,i)}</td><td class="r"><b>${F(x[2])}</b></td></tr>`).join('')}</table><div class="ft"><div><span>Total Journal</span><span>${F(jv)}</span></div></div></div>
//  <div class="pn"><div class="hd"><i style="background:#10b981"></i>Salary Slips (Submitted)<em style="color:#059669">${F(sg)}</em></div><div class="ds">${sal.length} slips · gross counted as expense</div>
//  <table><tr><th>Slip</th><th>Employee</th><th class=r>Gross</th><th class=r>Deduct.</th><th class=r>Net</th></tr>${sal.map(x=>`<tr><td class="id" style="color:#059669">${x[0].slice(-4)}</td><td>${x[1]}</td><td class="r">${F(x[3])}</td><td class="r m">${F(x[4])}</td><td class="r"><b>${F(x[3]-x[4])}</b></td></tr>`).join('')}</table><div class="ft"><div><span>Total Gross / Net</span><span>${F(sg)} / ${F(sg-sd)}</span></div></div></div></div>`;
//  document.getElementById('pfr-lu').textContent='Last refreshed: '+new Date().toLocaleString('en-GB',{dateStyle:'medium',timeStyle:'short'});
// }

// // ==================================================================
// // SECTION 6 — CUSTOMER REPORT  (individual customer view; overall report is untouched)
// //   Billing  = that customer's invoices
// //   Cost     = project expenses/journal x customer's share of that project's billing
// //              + salary slips whose Customer field is this customer
// // ==================================================================

// function pfrBuildCustomers(raw) {
//   const m = {};
//   raw.data.forEach(p => p.inv.forEach(x => {
//     const k = pfrKey(x[3]), c = m[k] || (m[k] = {key: k, names: {}, billed: 0, count: 0});
//     c.names[x[3]] = (c.names[x[3]] || 0) + 1; c.billed += x[2]; c.count++;
//   }));
//   return Object.values(m).map(c => ({...c, name: pfrName(Object.entries(c.names).sort((a, b) => b[1] - a[1])[0][0])}))
//     .sort((a, b) => b.billed - a.billed);
// }

// function pfrCustomerView(raw, cust) {          // returns the same {data, sal} shape the overall render() uses
//   const data = [];
//   raw.data.forEach(p => {
//     const mine = p.inv.filter(x => pfrKey(x[3]) === cust.key);
//     if (!mine.length) return;
//     const sh = sum(mine) / sum(p.inv);
//     data.push({
//       id: p.id, name: p.name, inv: mine,
//       exp: p.exp.map(x => [x[0], x[1], x[2] * sh, x[3], `${(sh * 100).toFixed(1)}% of ${F(x[2])}`]),
//       jv: p.jv.map(x => [x[0], x[1], x[2] * sh]),
//     });
//   });
//   return {data, sal: raw.sal.filter(s => s[5] && pfrKey(s[5]) === cust.key)};
// }

// function pfrBanner(cust, view) {
//   const total = PFR_LIST.reduce((s, c) => s + c.billed, 0), rank = PFR_LIST.findIndex(c => c.key === cust.key) + 1;
//   const dates = view.data.flatMap(p => p.inv.map(x => x[1])).sort();
//   const ini = cust.name.split(' ').filter(w => /^[A-Za-z]/.test(w)).slice(0, 2).map(w => w[0]).join('').toUpperCase();
//   return `<div class="ban"><div class="av">${ini}</div><div><h2>${cust.name}</h2>
//   <p>${view.data.length} project(s) · ${cust.count} invoices · ${dates[0]} to ${dates[dates.length - 1]} · ${view.sal.length} salary slip(s)</p>
//   <div style="margin-top:8px">${view.data.map((p, i) => tag(p, i)).join(' ')}</div></div>
//   <div class="bst"><div><b>#${rank}</b><small>Rank of ${PFR_LIST.length}</small></div><div><b>${(cust.billed / total * 100).toFixed(1)}%</b><small>Of total billing</small></div><div><b>${F(cust.billed / cust.count)}</b><small>Avg invoice</small></div></div></div>`;
// }

// const PFR_NOTE = `<div class="note"><b>How cost is calculated:</b> expenses and journal entries belong to a project, so each customer carries a share equal to their share of that project's billing (shown under each expense). Salary slips are added only when the slip is linked to this customer. Choose <b>All Customers</b> for the full company report.</div>`;

// function pfrFillSelector() {
//   PFR_LIST = pfrBuildCustomers(PFR_RAW);
//   const sel = document.getElementById('pfr-cust');
//   sel.innerHTML = '<option value="ALL">◉ All Customers (Overall report)</option>' + PFR_LIST.map(c => `<option value="${c.key}">${c.name} — ${F(c.billed)}</option>`).join('');
//   sel.onchange = () => { PFR_STATE.customer = sel.value; pfrShow(); };
//   pfrBuildDD();                                // builds the styled dropdown on top of the hidden select
// }

// // ---- styled dropdown (reads PFR_LIST, drives the hidden <select> above) ----
// function pfrBuildDD() {
//   const sel = document.getElementById('pfr-cust'), box = document.getElementById('pfr-cd');
//   const ini = n => n.split(' ').filter(w => /^[A-Za-z]/.test(w)).slice(0, 2).map(w => w[0]).join('').toUpperCase();
//   box.innerHTML =
//     `<div class="cd-btn"><div class="cd-ic"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M21 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></svg></div>
//       <div class="cd-lb" id="pfr-cd-lb">All Customers</div>
//       <svg class="cd-ch" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></div>
//     <div class="cd-pn"><input class="cd-sr" type="text" placeholder="Search customer…" autocomplete="off">
//       <div class="cd-ls">
//         <div class="cd-it all" data-k="ALL"><div class="cd-av">◉</div><div class="cd-nm">All Customers (Overall report)</div></div>
//         ${PFR_LIST.map((c, i) => `<div class="cd-it" data-k="${c.key}" data-n="${c.name.toLowerCase()}"><div class="cd-av" style="--c:${C[i % C.length]}">${ini(c.name)}</div><div class="cd-nm">${c.name}</div><div class="cd-am">${F(c.billed)}</div></div>`).join('')}
//         <div class="cd-em" style="display:none">No customer found</div>
//       </div></div>`;
//   const btn = box.querySelector('.cd-btn'), sr = box.querySelector('.cd-sr');
//   sr.oninput = () => {
//     const q = sr.value.trim().toLowerCase(); let n = 0;
//     box.querySelectorAll('.cd-it').forEach(it => { const ok = it.dataset.k === 'ALL' ? !q : (it.dataset.n || '').includes(q); it.style.display = ok ? '' : 'none'; if (ok) n++; });
//     box.querySelector('.cd-em').style.display = n ? 'none' : '';
//   };
//   btn.onclick = e => { e.stopPropagation(); box.classList.toggle('open'); if (box.classList.contains('open')) { sr.value = ''; sr.oninput(); sr.focus(); } };
//   box.querySelector('.cd-pn').onclick = e => e.stopPropagation();
//   box.querySelectorAll('.cd-it').forEach(it => it.onclick = () => { box.classList.remove('open'); sel.value = it.dataset.k; sel.onchange(); });
//   if (!window.__pfrDocBound) { window.__pfrDocBound = true; document.addEventListener('click', () => { const b = document.getElementById('pfr-cd'); if (b) b.classList.remove('open'); }); }
// }

// function pfrSyncDD() {                         // keeps dropdown label + highlighted item in step with the selection
//   const lb = document.getElementById('pfr-cd-lb'); if (!lb) return;
//   const cust = PFR_LIST.find(c => c.key === PFR_STATE.customer);
//   lb.textContent = cust ? cust.name : 'All Customers';
//   document.querySelectorAll('#pfr-cd .cd-it').forEach(it => it.classList.toggle('on', it.dataset.k === PFR_STATE.customer));
// }

// function pfrDrawChips() {                      // overall: All + top 10 customers by PROFIT (max → min) | customer view: Back + the selected customer only
//   const cust = PFR_LIST.find(c => c.key === PFR_STATE.customer);
//   const prof = c => {                          // same formula as the customer report: billed − expenses − journal − linked salary
//     const v = pfrCustomerView(PFR_RAW, c);
//     return v.data.reduce((s, p) => s + sum(p.inv) - sum(p.exp) - sum(p.jv), 0) - v.sal.reduce((s, x) => s + x[3], 0);
//   };
//   const top10 = cust ? [] : PFR_LIST.map(c => ({c, p: prof(c)})).sort((a, b) => b.p - a.p).slice(0, 10);
//   document.getElementById('pfr-chips').innerHTML = cust
//     ? `<div class="chip all" data-k="ALL">← Back to All Customers</div><div class="chip on" data-k="${cust.key}">${cust.name}<em>${F(cust.billed)}</em></div>`
//     : '<div class="chip all on" data-k="ALL">◉ All Customers</div>' + top10.map(x => `<div class="chip pl ${x.p < 0 ? 'ls' : ''}" data-k="${x.c.key}">${x.c.name}<em>${x.p < 0 ? '−' : ''}${F(Math.abs(x.p))}</em></div>`).join('');
//   document.querySelectorAll('#pfr-chips .chip').forEach(ch => ch.onclick = () => { PFR_STATE.customer = ch.dataset.k; pfrShow(); });
// }

// function pfrShow() {                           // draws overall or individual customer report
//   const app = document.getElementById('pfr-app');
//   let cust = PFR_LIST.find(c => c.key === PFR_STATE.customer);
//   if (!cust) PFR_STATE.customer = 'ALL';
//   if (PFR_STATE.customer === 'ALL') render(PFR_RAW);
//   else {
//     const view = pfrCustomerView(PFR_RAW, cust);
//     render(view);
//     app.insertAdjacentHTML('afterbegin', pfrBanner(cust, view));
//     app.insertAdjacentHTML('beforeend', PFR_NOTE);
//   }
//   document.getElementById('pfr-cust').value = PFR_STATE.customer;
//   pfrSyncDD();
//   pfrDrawChips();
//   animateNumbers();
// }

// // ==================================================================
// // SECTION 7 — REFRESH BUTTON + PAGE REGISTER
// // ==================================================================

// function animateNumbers() {          // count-up effect on the big numbers
//   document.querySelectorAll('#pfr-app .hb b, #pfr-app .mg b').forEach(el => {
//     const txt = el.textContent, n = parseFloat(txt.replace(/,/g, ''));
//     if (isNaN(n)) return;
//     const pctSign = txt.endsWith('%'), t0 = performance.now();
//     (function step(now) {
//       const k = Math.min((now - t0) / 1100, 1), e = 1 - Math.pow(1 - k, 3);
//       el.textContent = k < 1 ? (pctSign ? (n * e).toFixed(1) + '%' : F(n * e)) : txt;
//       if (k < 1) requestAnimationFrame(step);
//     })(t0);
//   });
// }

// async function refresh() {
//   const btn = document.getElementById('pfr-rb'), app = document.getElementById('pfr-app');
//   if (!btn || !app) return;
//   btn.classList.add('spin');
//   app.innerHTML = '<div class="loading"><i></i><i></i><i></i><div style="margin-top:14px">Loading report…</div></div>';   // page "reloads" from scratch
//   try { PFR_RAW = await fetchData(); pfrFillSelector(); pfrShow(); }
//   catch (e) {
//     console.error(e);
//     app.innerHTML = '<div style="padding:40px;text-align:center;color:#be123c">Could not load data. ' + ((e && e.message) || 'See Error Log.') + '</div>';
//   }
//   finally { setTimeout(() => btn.classList.remove('spin'), 500); }
// }

// frappe.pages['tareqix-finance-repo'].on_page_load = function (wrapper) {
//   const page = frappe.ui.make_app_page({parent: wrapper, title: __('Project-wise Financial Report'), single_column: true});
//   if (!document.getElementById('pfr-style')) {
//     const st = document.createElement('style'); st.id = 'pfr-style'; st.textContent = PFR_CSS; document.head.appendChild(st);
//   }
//   page.main.html(PFR_SHELL);
//   document.getElementById('pfr-rb').onclick = refresh;     // for a hard browser reload instead, use: () => window.location.reload()
//   refresh();
// };












































(function () {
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
body[data-route*="tareqix" i] .layout-main-section > :not(#pfr-root){display:none!important}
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

 // ----- 5I  DEPLOYMENT, BILLING & COST BY SITE (shown only when a customer is selected) -----
 const t5=v=>v&&v!=='0:00:00'?String(v).slice(0,5):'';
 const ini=n=>(String(n||'?').trim().split(/\s+/).map(w=>w[0]).join('').slice(0,2)||'?').toUpperCase();
 const eqs=(b,e,j,s,n,all)=>`<div class="eq${all?' all':''}"><span>${all?'ALL SITES · ':''}Billed</span> ${M(b)} <b class="x">−</b><span>Expenses</span> ${M(e)} <b class="x">−</b><span>Journal</span> ${M(j)} <b class="x">−</b><span>Salary</span> ${M(s)} <b class="x">=</b><span>${all?(n<0?'Net loss':'Net'):(n<0?'Site loss':'Site net')}</span><b class="${n<0?'rd':'g'}" style="font-size:14px">${M(n)}</b></div>`;
 let dpl="";
 if(cust){
  const S=data.map((p,i)=>{
   const match=v=>!!v&&(pfrN(v)===pfrN(p.id)||pfrN(v)===pfrN(p.name));
   const E={};
   deps.filter(d=>match(d[0])||match(d[1])).forEach(d=>{const k=d[2]||d[3];
    E[k]=E[k]||{id:d[2],name:d[3],trade:d[4],type:d[5],act:d[6],sh:t5(d[7])?t5(d[7])+'–'+t5(d[8]):'',n:0,g:0,nt:0,per:[]}});
   sal.filter(s=>match(s[8])).forEach(s=>{const k=s[5]||s[1];
    const e=E[k]=E[k]||{id:s[5],name:s[1],trade:'',type:'',act:null,sh:'',n:0,g:0,nt:0,per:[]};
    e.n++;e.g+=s[3];e.nt+=s[3]-s[4];e.per.push(s[2])});
   const L=Object.values(E),tg=L.reduce((a,e)=>a+e.g,0),tn=L.reduce((a,e)=>a+e.nt,0);
   const b=sum(p.inv),pex=sum(p.exp),pjv=sum(p.jv);
   return {p,i,L,tg,tn,b,pex,pjv,net:b-pex-pjv-tg};
  });
  const nEmp=S.reduce((a,s)=>a+s.L.length,0);
  const ov=S.map(s=>`<div class="oc"><div class="t">${tag(s.p,s.i)}</div><b class="${s.net<0?'rd':'g'}">${M(s.net)}</b><small>Site ${s.net<0?'loss':'net'} · ${s.L.length?s.L.length+' employee'+(s.L.length==1?'':'s'):'no deployment'} · ${s.p.inv.length} invoice${s.p.inv.length==1?'':'s'}</small></div>`).join('');
  const blocks=S.map((s,k)=>{
   const {p,i,L,tg,tn,b,pex,pjv,net}=s;
   const chips=`<div class="chips"><span class="chip" style="--c:#2563eb">Billed ${M(b)}${s.L.length?'':' · '+p.inv.length+' invoice'+(p.inv.length==1?'':'s')}</span><span class="chip" style="--c:#ea580c">Expenses ${M(pex)}</span><span class="chip" style="--c:#0891b2">Journal ${M(pjv)}</span><span class="chip" style="--c:#059669">Salary ${M(tg)}${L.length?'':' · no deployment'}</span></div>`;
   const empT=L.length?`<table><tr><th>Employee</th><th>Trade</th><th>Shift</th><th class=r>Slips</th><th class=r>Gross</th><th class=r>Net</th></tr>${L.map((e,q)=>`<tr><td class="id"><span class="av" style="background:${C[q%C.length]}">${ini(e.name)}</span>${e.name||'—'}${e.act===0?' <span class="tg" style="--c:#94a3b8">Inactive</span>':''}<div class="m avs">${e.id||''}${e.type?' · '+e.type:''}</div></td><td>${e.trade||'—'}</td><td>${e.sh||'—'}</td><td class="r">${e.n||'—'}<div class="m">${[...new Set(e.per)].join(', ')}</div></td><td class="r"><b>${M(e.g)}</b></td><td class="r g">${M(e.nt)}</td></tr>`).join('')}<tr class="sub"><td colspan=4>Site salary total</td><td class="r">${M(tg)}</td><td class="r">${M(tn)}</td></tr></table>`:'<div class="none">No employees deployed or salary slips found for this site</div>';
   const invT=p.inv.length?`<table><tr><th>Invoice</th><th>Date</th><th>Customer</th><th class=r>Amount</th></tr>${p.inv.map(x=>`<tr><td class="id" style="color:#2563eb">${x[0]}</td><td>${x[1]}</td><td class="cu2" title="${x[3]}">${x[3]}</td><td class="r"><b>${M(x[2])}</b></td></tr>`).join('')}<tr class="sub2"><td colspan=3 style="color:#2563eb">Billed total · ${p.inv.length} invoice${p.inv.length==1?'':'s'}</td><td class="r" style="color:#2563eb">${M(b)}</td></tr></table>`:'<div class="none">No sales invoices on this site</div>';
   const expT=p.exp.length?`<table><tr><th>Expense</th><th>Date</th><th>Category</th><th class=r>Amount</th></tr>${p.exp.map(x=>`<tr><td class="id" style="color:#ea580c">${x[0]}</td><td>${x[1]}</td><td>${x[3].split(' - ')[0]}</td><td class="r"><b>${M(x[2])}</b></td></tr>`).join('')}<tr class="sub"><td colspan=3>Expenses total · ${p.exp.length} claim${p.exp.length==1?'':'s'}</td><td class="r">${M(pex)}</td></tr></table>`:'<div class="none">No expenses booked on this site</div>';
   const jvT=p.jv.length?`<table><tr><th>Voucher</th><th>Date</th><th>Type</th><th class=r>Amount</th></tr>${p.jv.map(x=>`<tr><td class="id" style="color:#0891b2">${x[0]}</td><td>${x[1]}</td><td>${x[3]||'Journal Entry'}</td><td class="r"><b>${M(x[2])}</b></td></tr>`).join('')}<tr class="sub2"><td colspan=3 style="color:#0e7490">Journal total · ${p.jv.length} voucher${p.jv.length==1?'':'s'}</td><td class="r" style="color:#0e7490">${M(pjv)}</td></tr></table>`:'<div class="none">No journal entries on this site</div>';
   return `<div class="site${L.length?'':' clp'}"><div class="sh" onclick="this.parentNode.classList.toggle('clp')">${tag(p,i)}<span class="m" style="font-size:12px;font-weight:600">${p.id}</span><em><span class="tgl">Site ${k+1} of ${S.length}</span><span class="hint"> · tap to expand</span></em></div>
   ${p.site?`<div class="loc"><b>Site:</b> ${p.site}</div>`:''}${chips}
   <div class="sg2">
    <div class="cell"><h4>Employees &amp; salary <span style="color:#059669">${M(tg)}</span></h4>${empT}</div>
    <div class="cell"><h4>Sales invoices <span style="color:#2563eb">${M(b)}</span></h4>${invT}</div>
    <div class="cell"><h4>Expenses <span style="color:#ea580c">${M(pex)}</span></h4>${expT}</div>
    <div class="cell"><h4>Journal entries <span style="color:#0891b2">${M(pjv)}</span></h4>${jvT}</div>
   </div>
   ${eqs(b,pex,pjv,tg,net,false)}</div>`;
  }).join('');
  dpl=`<!-- ===== 5I DEPLOYMENT, BILLING & COST BY SITE ===== -->
 <div class="pn" style="margin-top:20px"><div class="hd"><i style="background:#8b5cf6"></i>Deployment, Billing &amp; Cost by Site<em style="color:#6d28d9">${S.length} site${S.length==1?'':'s'} · ${nEmp} employee${nEmp==1?'':'s'}</em></div><div class="ds">${cust} · per site: employees &amp; salary, sales invoices, expenses and journal entries</div><div class="ov">${ov}</div>${blocks}${eqs(billed,ex,jv,sg,profit,true)}</div>`;
 }

 // ----- 5C  PAGE LAYOUT (HTML blocks below, each marked with an HTML comment) -----
 document.getElementById('pfr-app').innerHTML=`

 <!-- ===== 5D HERO: Billed − Expenses = Profit + Margin ===== -->
 <div class="hero"><div class="hb b1"><i>Total Billed</i><b>${M(billed)}</b><small>${cnt('inv')} sales invoices</small></div><div class="op">−</div>
 <div class="hb b2"><i>Total Expenses</i><b>${M(cost)}</b><small>Expenses + Journal + Salary</small></div><div class="op">=</div>
 <div class="hb b3 ${profit<0?'loss':''}"><i>${profit<0?'Net Loss':'Net Profit'}</i><b>${M(Math.abs(profit))}</b><small>${profit<0?'Loss':'Profit'} after all costs</small></div>
 <div class="mg"><i>Profit Margin</i><b>${mgn.toFixed(1)}%</b><div class="bar"><div style="width:${Math.max(0,Math.min(100,mgn))}%"></div></div></div></div>

 ${dpl}

 <!-- everything below is the "All Customers" view only; hidden when a customer is selected -->
 <div id="pfr-general" style="${cust?'display:none':''}">

 <!-- ===== 5E CHART ROWS (see 5B) ===== -->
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
 </div>`;
 document.getElementById('pfr-lu').textContent='Last refreshed: '+new Date().toLocaleString('en-GB',{dateStyle:'medium',timeStyle:'short'});
}

// ==================================================================
// SECTION 6 — CUSTOMER SELECT + REFRESH + REPORT REGISTRATION
// ==================================================================

function pfrLog(stage, detail) {
    console.log("[PFR][" + stage + "]", detail || "");
}

// ------------------------------------------------------------
// 6A — NORMALIZE AND VALIDATE API RESPONSE
// ------------------------------------------------------------

function pfrNormalize(raw) {
    pfrLog("API_RAW_RESPONSE", raw);

    if (!raw || typeof raw !== "object") {
        throw new Error("Invalid API response. Expected an object.");
    }

    if (!Array.isArray(raw.data)) {
        throw new Error("API response is missing the data array.");
    }

    if (!Array.isArray(raw.sal)) {
        throw new Error("API response is missing the sal array.");
    }

    if (!Array.isArray(raw.deps)) {
        raw.deps = [];
    }

    raw.data = raw.data.map((p, i) => {
        if (!p || typeof p !== "object") {
            throw new Error("Invalid project record at row " + (i + 1));
        }

        return {
            ...p,
            inv: Array.isArray(p.inv) ? p.inv : [],
            exp: Array.isArray(p.exp) ? p.exp : [],
            jv: Array.isArray(p.jv) ? p.jv : []
        };
    });

    raw.sal = raw.sal.filter(Array.isArray);
    raw.deps = raw.deps.filter(Array.isArray);

    pfrLog("NORMALIZE_COUNTS", {
        projects: raw.data.length,
        salary_slips: raw.sal.length,
        deployments: raw.deps.length
    });

    return raw;
}


// ------------------------------------------------------------
// 6B — CUSTOMER SELECTOR
// ------------------------------------------------------------

function fillCustomers() {
    const sel = document.getElementById("pfr-cust");

    if (!sel || !PFR_RAW) {
        pfrLog("CUSTOMER_SELECTOR", "Selector or report data not found");
        return;
    }

    const list = [
        ...new Set(
            PFR_RAW.data.flatMap(p =>
                p.inv.map(x => ck(x[3] || ""))
            )
        )
    ].filter(Boolean).sort();

    if (!list.includes(PFR_CUST)) {
        PFR_CUST = "";
    }

    sel.innerHTML =
        '<option value="">All Customers</option>' +
        list.map(c =>
            `<option value="${c.replace(/"/g, "&quot;")}">${c}</option>`
        ).join("");

    sel.value = PFR_CUST;

    pfrLog("CUSTOMERS_LOADED", list);
}


// ------------------------------------------------------------
// 6C — DRAW REPORT
// ------------------------------------------------------------

function draw() {
    if (!PFR_RAW) {
        pfrLog("DRAW_ERROR", "No report data available");
        return;
    }

    try {
        pfrLog("RENDER_START", {
            customer: PFR_CUST,
            projects: PFR_RAW.data.length
        });

        const result = pfrFilter(PFR_RAW, PFR_CUST);

        pfrLog("FILTER_RESULT", {
            customer: PFR_CUST || "All Customers",
            projects: result.data.length,
            salary: result.sal.length,
            deployments: result.deps.length
        });

        render(result);

        pfrLog("RENDER_SUCCESS");

    } catch (e) {
        console.error("[PFR][DRAW_ERROR]", e);

        const app = document.getElementById("pfr-app");

        if (app) {
            app.innerHTML =
                '<div style="padding:35px;color:#be123c;background:#fff1f2;border-radius:12px">' +
                '<b>Report rendering failed</b><br>' +
                (e.message || "Unknown rendering error") +
                '</div>';
        }
    }
}


// ------------------------------------------------------------
// 6D — FETCH DATA FROM PYTHON
// ------------------------------------------------------------

function fetchData() {
    pfrLog("API_CALL", PFR_API_METHOD);

    return new Promise((resolve, reject) => {

        frappe.call({
            method: PFR_API_METHOD,

            callback: function(r) {
                try {
                    if (!r || !r.message) {
                        throw new Error("Python API returned an empty response.");
                    }

                    const data = pfrNormalize(r.message);

                    pfrLog("API_SUCCESS");

                    resolve(data);

                } catch (e) {
                    pfrLog("API_RESPONSE_ERROR", e);
                    reject(e);
                }
            },

            error: function(err) {
                console.error("[PFR][API_ERROR]", err);
                reject(err);
            }
        });

    });
}


// ------------------------------------------------------------
// 6E — REFRESH REPORT
// ------------------------------------------------------------

async function refresh() {
    const btn = document.getElementById("pfr-rb");
    const app = document.getElementById("pfr-app");

    if (!btn || !app) {
        pfrLog("REFRESH_ERROR", "Refresh button or report container not found");
        return;
    }

    btn.classList.add("spin");

    if (!app.innerHTML) {
        app.innerHTML =
            '<div style="padding:60px;text-align:center;color:#64748b">Loading report...</div>';
    }

    pfrLog("REFRESH_START");

    try {
        PFR_RAW = await fetchData();

        fillCustomers();

        draw();

        pfrLog("REFRESH_SUCCESS");

    } catch (e) {
        console.error("[PFR][REFRESH_ERROR]", e);

        app.innerHTML =
            '<div style="padding:40px;text-align:center;color:#be123c;background:#fff1f2;border-radius:12px">' +
            '<b>Could not load Finance Report</b><br><br>' +
            (e.message || "Please check the browser console and Error Log.") +
            '</div>';

    } finally {
        btn.classList.remove("spin");
    }
}


// ------------------------------------------------------------
// 6F — SCRIPT REPORT LIFECYCLE
// ------------------------------------------------------------

const PFR_REPORT = {
    filters: [],

    onload: function(report) {

        pfrLog("LIFECYCLE_ONLOAD", report);

        try {

            // Add dashboard styles
            if (!document.getElementById("pfr-style")) {
                const st = document.createElement("style");
                st.id = "pfr-style";
                st.textContent = PFR_CSS;
                document.head.appendChild(st);
            }

            // Remove previous dashboard
            $("#pfr-root").remove();

            // Find report container
            let host = null;

            if (report && report.page && report.page.main) {
                host = report.page.main;
            } else {
                host = document.querySelector(".layout-main-section");
            }

            if (!host) {
                throw new Error("Could not find the Script Report container.");
            }

            // Insert dashboard
            $(host).prepend(
                '<div id="pfr-root" style="width:100%">' +
                PFR_SHELL +
                '</div>'
            );

            pfrLog("SHELL_INSERTED");

            PFR_CUST = "";

            const refreshButton = document.getElementById("pfr-rb");
            const customerSelect = document.getElementById("pfr-cust");

            if (!refreshButton || !customerSelect) {
                throw new Error("Dashboard controls were not created.");
            }

            refreshButton.onclick = refresh;

            customerSelect.onchange = function(e) {
                PFR_CUST = e.target.value;
                pfrLog("CUSTOMER_CHANGED", PFR_CUST);
                draw();
            };

            // Preserve standard Frappe refresh
            if (report && typeof report.refresh === "function") {

                const standardRefresh = report.refresh.bind(report);

                report.refresh = function() {
                    const result = standardRefresh();
                    refresh();
                    return result;
                };
            }

            pfrLog("LIFECYCLE_READY");

            refresh();

        } catch (e) {

            console.error("[PFR][ONLOAD_ERROR]", e);

            $(".layout-main-section").prepend(
                '<div style="padding:30px;color:#be123c;background:#fff1f2">' +
                '<b>Finance Report failed to start</b><br>' +
                (e.message || "Unknown error") +
                '</div>'
            );
        }
    }
};


// ------------------------------------------------------------
// 6G — REGISTER REPORT
// ------------------------------------------------------------

frappe.query_reports = frappe.query_reports || {};

[
    "tareqix finance report",
    "Tareqix Finance Report",
    "tareqix-finance-report"
].forEach(function(name) {
    frappe.query_reports[name] = PFR_REPORT;
});

pfrLog("SCRIPT_LOADED", {
    api: PFR_API_METHOD,
    registered_names: [
        "tareqix finance report",
        "Tareqix Finance Report",
        "tareqix-finance-report"
    ]
});



})();