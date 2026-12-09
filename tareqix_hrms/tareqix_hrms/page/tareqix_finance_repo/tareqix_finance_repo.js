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


































/* Project-wise Financial Report — Frappe Page (JS)  ·  v7 (modern responsive UI, multi-site deployments, per-site salary)
 * File: apps/tareqix_hrms/tareqix_hrms/tareqix_hrms/page/tareqix_finance_repo/tareqix_finance_repo.js
 *
 * SECTIONS (share only the one you want changed):
 *   1  CONFIG, HELPERS, LOGGING
 *   2  STYLES (modern theme, responsive)
 *   3  PAGE SHELL
 *   4  DATA FETCH  (+ deployment / salary-slip fetch logs)
 *   5A SITE HELPERS (split "SITE A, SITE B", match to ERP Projects)
 *   5B CREW MODEL   (Project -> Sites -> Deployed employees -> Salary slips)
 *   5C PROJECT / CUSTOMER MODEL
 *   6A RENDER: KPIs + tables
 *   6B RENDER: Project card (sections)
 *   6C RENDER: Customer view + Overall view
 *   7  CUSTOMER DROPDOWN + SHOW
 *   8  REFRESH + PAGE REGISTER
 *
 * Console logs: filter the browser console by "[PFR]".  Turn off with  localStorage.setItem('pfr_debug','0')
 * Logs never contain the API endpoint or token (those stay on the server).
 */

// ==================================================================
// SECTION 1 — CONFIG, HELPERS, LOGGING
// ==================================================================
const PFR_API_METHOD = "tareqix_hrms.tareqix_hrms.page.tareqix_finance_repo.tareqix_finance_repo.get_report";
const PFR_CUR = "OMR";

const PFR_DEBUG = (() => { try { return localStorage.getItem('pfr_debug') !== '0'; } catch (e) { return true; } })();
const pfrLog  = (...a) => PFR_DEBUG && console.log('%c[PFR]', 'background:#2563eb;color:#fff;padding:1px 6px;border-radius:3px', ...a);
const pfrWarn = (...a) => console.warn('[PFR]', ...a);
const pfrErr  = (...a) => console.error('[PFR]', ...a);

const F   = n => (+n || 0).toLocaleString('en-US', {minimumFractionDigits: 3, maximumFractionDigits: 3});   // OMR = 3 decimals
const M   = n => `<span class="cu">${PFR_CUR}</span> ${F(n)}`;
const S   = n => (n < 0 ? '−' : '') + M(Math.abs(n));
const sum = a => a.reduce((s, x) => s + x[2], 0);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ini = n => String(n || '').split(' ').filter(w => /^[A-Za-z]/.test(w)).slice(0, 2).map(w => w[0]).join('').toUpperCase() || '•';
const pct = (a, b) => b ? (a / b * 100).toFixed(1) + '%' : '—';

const PFR_STATE = {customer: 'ALL'};          // 'ALL' = overall report, otherwise a customer key
let PFR_RAW = null, PFR_LIST = [], PFR_STATS = {}, PFR_SITE_BY_NAME = {}, PFR_SITE_BY_ID = {};
let PFR_QUIET = false;                         // true while stats are pre-computed (keeps the console readable)

// the same customer written differently (LLC / L.L.C / "(Ibri Project)") is grouped as ONE customer
function pfrKey(n) {
  return (n || '').toLowerCase().replace(/\(.*?\)/g, ' ').replace(/[^a-z0-9 ]/g, ' ').split(/\s+/)
    .filter(w => w && !['llc', 'l', 'c', 'co', 'ltd', 'the'].includes(w)).map(w => w === 'resources' ? 'resource' : w).join(' ');
}
function pfrName(n) { return (n || '').replace(/\s*\([^)]*project[^)]*\)/i, '').replace(/\.$/, '').trim(); }

// ==================================================================
// SECTION 2 — STYLES  (modern blue theme, em-based fluid scale: phone → tablet → laptop → PC → TV; scoped under .pfr)
// ==================================================================
const PFR_CSS = `
.pfr *{box-sizing:border-box;margin:0;padding:0}
.pfr{--ink:#0f172a;--mut:#64748b;--line:#e2e8f0;--soft:#f8fafc;--bg:#eef2f7;--acc:#2563eb;--acc2:#1e40af;--acct:#eff6ff;--accb:#bfdbfe;
  --pos:#059669;--post:#ecfdf5;--posb:#a7f3d0;--neg:#dc2626;--negt:#fef2f2;--negb:#fecaca;--warn:#b45309;--warnt:#fffbeb;--warnb:#fde68a;
  --sh:0 1px 2px rgba(15,23,42,.05),0 6px 18px rgba(15,23,42,.06);
  /* fluid scale: phone/tablet 13px → laptop ~15px → PC 1080p ~17.5px → 4K TV ~27px */
  font-size:clamp(13px,.5vw + 8px,32px);width:100%;max-width:132em;margin:0 auto;min-height:calc(100vh - 5em);min-height:calc(100dvh - 5em);
  font-family:'Inter','Segoe UI',system-ui,-apple-system,Arial,sans-serif;background:var(--bg);color:var(--ink);padding:0 0 3em;line-height:1.45;overflow-x:hidden}
.pfr .cu{font-size:.68em;font-weight:600;color:var(--mut);margin-right:.25em;letter-spacing:.04em}
.pfr .m{color:var(--mut)}.pfr .r{text-align:right}
.pfr .pos{color:var(--pos)}.pfr .neg{color:var(--neg)}
.pfr .num{font-variant-numeric:tabular-nums}

/* top bar */
.pfr .top{background:linear-gradient(120deg,#0b1437 0%,#1e3a8a 58%,#2563eb 100%);color:#fff;padding:1.6em 2.4em;display:flex;flex-wrap:wrap;gap:1em 1.5em;justify-content:space-between;align-items:center;box-shadow:0 .3em 1.2em rgba(30,58,138,.25)}
.pfr .top h1{font-size:1.55em;font-weight:800;letter-spacing:-.015em;color:#e0f2fe}
.pfr .top p{color:#bfdbfe;margin-top:.25em;font-size:.85em}
.pfr .rf{display:flex;flex-wrap:wrap;align-items:center;gap:.8em}
.pfr .rf small{color:#bfdbfe;font-size:.78em}
.pfr #pfr-rb{background:#fff;color:var(--acc2);border:0;font-weight:700;font-size:.9em;padding:.62em 1.2em;border-radius:.6em;cursor:pointer;display:flex;gap:.45em;align-items:center;box-shadow:0 .15em .6em rgba(0,0,0,.18);transition:transform .15s,box-shadow .15s}
.pfr #pfr-rb:hover{transform:translateY(-1px);box-shadow:0 .3em .9em rgba(0,0,0,.25)}
.pfr #pfr-rb svg{width:1em;height:1em}
.pfr .spin svg{animation:pfr-spin .8s linear infinite}
.pfr .main{padding:1.6em 2.4em}

/* customer dropdown */
.pfr .cd{position:relative}
.pfr .cd-btn{display:flex;align-items:center;gap:.7em;min-width:min-width:min(17em,100%);max-width:100%;padding:.6em .9em;border:1px solid rgba(255,255,255,.28);border-radius:.6em;background:rgba(255,255,255,.12);color:#fff;cursor:pointer;user-select:none;backdrop-filter:blur(6px)}
.pfr .cd-btn:hover{background:rgba(255,255,255,.2);border-color:rgba(255,255,255,.5)}
.pfr .cd-k{font-size:.72em;color:#bfdbfe;text-transform:uppercase;letter-spacing:.08em}
.pfr .cd-lb{flex:1;font-size:.92em;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:16em}
.pfr .cd-ch{width:1em;height:1em;flex:none;transition:transform .2s}
.pfr .cd.open .cd-ch{transform:rotate(180deg)}
.pfr .cd-pn{display:none;position:fixed;left:0;top:0;width:26em;max-width:calc(100vw - 1em);background:#fff;border-radius:.8em;padding:.6em;z-index:1050;box-shadow:0 1em 2.6em rgba(15,23,42,.3);border:1px solid var(--line);color:var(--ink)}
.pfr .cd.open .cd-pn{display:block}
.pfr .cd-sr{width:100%;border:1px solid var(--line);background:var(--soft);border-radius:.5em;padding:.55em .8em;font-size:.9em;font-family:inherit;outline:0;color:var(--ink);margin-bottom:.5em;height:auto;box-shadow:none}
.pfr .cd-sr:focus{border-color:var(--acc);background:#fff}
.pfr .cd-ls{max-height:min(22em,50vh);overflow-y:auto}
.pfr .cd-it{display:flex;align-items:center;gap:.7em;padding:.55em .7em;border-radius:.5em;cursor:pointer}
.pfr .cd-it:hover{background:var(--soft)}
.pfr .cd-it.on{background:var(--acct);color:var(--acc2)}
.pfr .cd-nm{flex:1;font-size:.88em;font-weight:500;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pfr .cd-am{font-size:.78em;color:var(--mut);white-space:nowrap}
.pfr .cd-em{padding:1em;text-align:center;color:var(--mut);font-size:.85em}

/* breadcrumb + customer header */
.pfr .crumb{font-size:.82em;color:var(--mut);margin-bottom:.9em}
.pfr .crumb a{color:var(--acc);cursor:pointer;font-weight:600}.pfr .crumb a:hover{text-decoration:underline}
.pfr .chd{display:flex;flex-wrap:wrap;align-items:center;gap:1em;margin-bottom:1.2em;background:#fff;border:1px solid var(--line);border-radius:.9em;padding:1em 1.2em;box-shadow:var(--sh)}
.pfr .av{width:3.4em;height:3.4em;border-radius:.8em;background:linear-gradient(135deg,#2563eb,#1e3a8a);color:#fff;font-weight:700;display:flex;align-items:center;justify-content:center;flex:none;box-shadow:0 .3em .8em rgba(37,99,235,.35)}
.pfr .chd h2{font-size:1.4em;font-weight:800;overflow-wrap:anywhere;letter-spacing:-.01em}
.pfr .chd p{color:var(--mut);font-size:.82em;margin-top:.15em}

/* KPI strip */
.pfr .kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(12em,1fr));gap:.9em}
.pfr .kpi{background:#fff;border:1px solid var(--line);border-top:3px solid var(--acc);border-radius:.8em;padding:.95em 1.15em;min-width:0;box-shadow:var(--sh);transition:transform .15s,box-shadow .15s}
.pfr .kpi:hover{transform:translateY(-2px);box-shadow:0 .5em 1.4em rgba(15,23,42,.1)}
.pfr .kpi i{display:block;font-style:normal;font-size:.7em;text-transform:uppercase;letter-spacing:.08em;color:var(--mut);font-weight:700}
.pfr .kpi b{display:block;font-size:1.4em;font-weight:800;margin-top:.25em;overflow-wrap:anywhere;letter-spacing:-.01em}
.pfr .kpi small{color:var(--mut);font-size:.74em}
.pfr .kpi.net{background:linear-gradient(135deg,#1e3a8a,#2563eb);border-color:#1e3a8a;color:#fff}
.pfr .kpi.net.loss{background:linear-gradient(135deg,#991b1b,#dc2626);border-color:#991b1b}
.pfr .kpi.net i,.pfr .kpi.net small,.pfr .kpi.net .cu{color:rgba(255,255,255,.75)}
.pfr .kpi.net b{color:#fff}

/* panels + tables */
.pfr .pn{background:#fff;border:1px solid var(--line);border-radius:.9em;margin-top:1.2em;min-width:0;box-shadow:var(--sh);overflow:hidden}
.pfr .ph{display:flex;flex-wrap:wrap;gap:.5em;align-items:baseline;justify-content:space-between;padding:1em 1.3em;border-bottom:1px solid var(--line);background:linear-gradient(180deg,#fff,var(--soft))}
.pfr .ph h3{font-size:1.04em;font-weight:700}
.pfr .ph span{color:var(--mut);font-size:.8em}
.pfr .pb{padding:.4em 1.2em 1em}
.pfr .tw{overflow-x:auto;-webkit-overflow-scrolling:touch;max-width:100%}
.pfr table{width:100%;border-collapse:collapse;font-size:.86em}
.pfr .tw table{min-width:30em}
.pfr th{text-align:left;color:var(--mut);font-size:.7em;letter-spacing:.07em;text-transform:uppercase;font-weight:700;padding:.75em .7em;background:var(--soft);border-bottom:1px solid var(--line);white-space:nowrap}
.pfr th.r{text-align:right}
.pfr td{padding:.6em .7em;border-bottom:1px solid #eef2f6;vertical-align:middle}
.pfr tbody tr:hover td{background:#f8fbff}
.pfr td.nw{white-space:nowrap}
.pfr td.id{font-weight:600;white-space:nowrap}
.pfr tr.click{cursor:pointer}.pfr tr.click:hover td{background:var(--acct)}
.pfr tr.tot td{font-weight:700;background:var(--acct);color:var(--acc2);border-top:1.5px solid var(--accb);border-bottom:0}
.pfr tr.fin td{font-weight:700;background:linear-gradient(90deg,#1e3a8a,#2563eb);color:#fff;border:0;font-size:1.04em}
.pfr tr.fin:hover td{background:linear-gradient(90deg,#1e3a8a,#2563eb)}
.pfr tr.fin .cu{color:#bfdbfe}
.pfr .empty{padding:1.2em;text-align:center;color:var(--mut);font-size:.88em;background:var(--soft);border:1px dashed #cbd5e1;border-radius:.6em;margin-top:.6em}
.pfr .bar{display:inline-block;vertical-align:middle;width:5em;height:.45em;background:#e2e8f0;border-radius:.3em;margin-right:.6em;overflow:hidden}
.pfr .bar i{display:block;height:100%;background:linear-gradient(90deg,#60a5fa,#2563eb);border-radius:.3em}

/* project card */
.pfr .prj{background:#fff;border:1px solid var(--line);border-radius:1em;margin-top:1.4em;overflow:hidden;box-shadow:var(--sh)}
.pfr .prh{padding:1.2em 1.3em;border-bottom:1px solid var(--line);background:linear-gradient(180deg,var(--acct),#fff)}
.pfr .prt{display:flex;flex-wrap:wrap;align-items:baseline;gap:.4em .9em}
.pfr .prt h3{font-size:1.2em;font-weight:800;overflow-wrap:anywhere;letter-spacing:-.01em}
.pfr .prt .id{font-size:.78em;color:var(--acc2);font-weight:600;background:#fff;border:1px solid var(--accb);border-radius:1em;padding:.05em .7em}
.pfr .prt .net{margin-left:auto;font-weight:800;white-space:nowrap}
.pfr .chips{display:flex;flex-wrap:wrap;gap:.4em;margin-top:.6em}
.pfr .chip{font-size:.74em;font-weight:600;color:var(--acc2);background:#fff;border:1px solid var(--accb);border-radius:1em;padding:.15em .8em}
.pfr .pk{display:grid;grid-template-columns:repeat(auto-fit,minmax(8.5em,1fr));gap:.6em;margin-top:.95em}
.pfr .pk div{background:#fff;border:1px solid var(--line);border-radius:.6em;padding:.55em .8em;min-width:0}
.pfr .pk i{display:block;font-style:normal;font-size:.66em;text-transform:uppercase;letter-spacing:.07em;color:var(--mut);font-weight:700}
.pfr .pk b{font-size:.98em;font-weight:700;overflow-wrap:anywhere}

/* sections inside a project card */
.pfr .sec.full{padding:0 1.3em 1.2em;border-bottom:1px solid var(--line)}
.pfr .secgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(34em,100%),1fr));gap:1em;padding:1.1em 1.3em 1.3em;background:var(--soft);align-items:start}
.pfr .secgrid .sec{background:#fff;border:1px solid var(--line);border-radius:.8em;padding:0 1em 1em;min-width:0}
.pfr .sh{display:flex;flex-wrap:wrap;align-items:center;gap:.5em .8em;padding:1.1em 0 .5em}
.pfr .sh h4{font-size:.96em;font-weight:700;display:flex;align-items:center;gap:.6em}
.pfr .sh h4 b{display:inline-flex;align-items:center;justify-content:center;width:1.7em;height:1.7em;border-radius:.5em;background:var(--acc);color:#fff;font-size:.8em;box-shadow:0 .15em .5em rgba(37,99,235,.35)}
.pfr .sh span{color:var(--mut);font-size:.78em;margin-left:auto}
.pfr .info{font-size:.78em;color:var(--acc2);background:var(--acct);border:1px solid var(--accb);border-radius:.6em;padding:.6em .85em;margin:.4em 0 .5em}

/* employee table rows */
.pfr tr.gr td{background:var(--acct);color:var(--acc2);font-weight:700;font-size:.93em;border-top:1px solid var(--accb);border-bottom:1px solid var(--accb)}
.pfr tr.gr .m{color:#64748b}
.pfr tr.er td{font-weight:500}
.pfr tr.er small{color:var(--mut);font-size:.82em}
.pfr tr.sl td{color:#475569;font-size:.94em;background:#fcfdfe}
.pfr tr.sl td.ind{padding-left:1.8em}
.pfr .st{font-size:.76em;font-weight:700;padding:.15em .65em;border-radius:1em;background:var(--post);color:#047857;border:1px solid var(--posb);white-space:nowrap}
.pfr .st.off{background:#f1f5f9;color:#475569;border-color:#e2e8f0}
.pfr .st.nd{background:var(--warnt);color:var(--warn);border-color:var(--warnb)}

.pfr .note{font-size:.78em;color:var(--mut);margin-top:1.2em;padding:.85em 1.1em;border-left:4px solid var(--acc);background:#fff;border-radius:0 .6em .6em 0;box-shadow:var(--sh)}
.pfr .loading{padding:5em 1em;text-align:center;color:var(--mut);font-weight:600}
.pfr .main>div>*{animation:pfr-fade .35s both}
@keyframes pfr-fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@keyframes pfr-spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.pfr *{animation:none!important;transition:none!important}}

/* responsive: tablet / small laptop */
@media (max-width:1100px){.pfr .secgrid{grid-template-columns:1fr}}
@media (max-width:900px){.pfr .top{padding:1.2em 1.2em}.pfr .main{padding:1.1em 1em}}
/* phone */
@media (max-width:640px){
  .pfr .top h1{font-size:1.25em}.pfr .rf,.pfr .cd,.pfr .cd-btn{width:100%}.pfr .cd-btn{min-width:0}.pfr .cd-lb{max-width:none}
  .pfr .main{padding:.9em .7em}.pfr .ph,.pfr .prh{padding:.9em}.pfr .sec.full{padding:0 .8em 1em}.pfr .secgrid{padding:.8em}.pfr .pb{padding:.3em .8em .8em}
  .pfr .prt .net{margin-left:0;width:100%}
  .pfr .kpis{grid-template-columns:1fr 1fr}
}
/* large PC / TV */
@media (min-width:1700px){.pfr .kpis{grid-template-columns:repeat(6,1fr)}}
@media (min-width:2400px){.pfr .top{padding:1.6em 3em}.pfr .main{padding:1.8em 3em}}
@media (min-height:1000px) and (min-width:1100px){.pfr .main{padding-top:2em}}
@media (max-height:600px){.pfr .top{padding:.8em 1.4em}.pfr .cd-ls{max-height:40vh}}

.pfr .top>div{min-width:0}
.pfr .rf{min-width:0;max-width:100%}
`;

// ==================================================================
// SECTION 3 — PAGE SHELL
// ==================================================================
const PFR_SHELL = `<div class="pfr"><div class="top"><div><h1>Project-wise Financial Report</h1><p>Customer · Project · Site · Employees · Salary · Billing · Expenses · Tareqix HRMS · values in ${PFR_CUR}</p></div>
<div class="rf"><div class="cd" id="pfr-cd"></div><small id="pfr-lu"></small><button id="pfr-rb"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5"/></svg>Refresh</button></div></div>
<div class="main"><div id="pfr-app"></div></div></div>`;

// ==================================================================
// SECTION 4 — DATA FETCH  (endpoint + token stay on the server; nothing secret is logged)
//   deps row = [site_id, site_name, employee_id, employee_name, trade, type, active, shift_in, shift_out]
//   sal  row = [slip, employee_name, period, gross, deductions, employee_id, site_raw, site_resolved_name]
// ==================================================================
function pfrLogFetch(raw) {
  if (!PFR_DEBUG) return;
  // ---------- DEPLOYMENTS ----------
  const depBySite = {};
  raw.deps.forEach(d => {
    const k = d[1] || '(no site)', r = depBySite[k] || (depBySite[k] = {site: k, site_id: d[0] || '', total: 0, active: 0, employees: []});
    r.total++; if (d[6]) { r.active++; r.employees.push(d[2] + ' ' + d[3]); }
  });
  console.groupCollapsed('%c[PFR] DEPLOYMENTS fetched: ' + raw.deps.length + ' record(s) · ' + raw.deps.filter(d => d[6]).length + ' active', 'font-weight:bold');
  console.table(Object.values(depBySite).map(r => ({site: r.site, site_id: r.site_id, total: r.total, active: r.active, active_employees: r.employees.join(' | ')})));
  const noSite = raw.deps.filter(d => !d[0] && !d[1]);
  if (noSite.length) console.warn('[PFR] deployments with NO site:', noSite);
  console.groupEnd();
  // ---------- SALARY SLIPS ----------
  const slBySite = {};
  raw.sal.forEach(x => {
    const k = x[7] || x[6] || '(no site)', r = slBySite[k] || (slBySite[k] = {site: k, slips: 0, employees: new Set(), gross: 0});
    r.slips++; r.employees.add(x[5]); r.gross += +x[3] || 0;
  });
  console.groupCollapsed('%c[PFR] SALARY SLIPS fetched: ' + raw.sal.length + ' submitted slip(s)', 'font-weight:bold');
  console.table(Object.values(slBySite).map(r => ({site: r.site, slips: r.slips, employees: r.employees.size, gross: +r.gross.toFixed(3)})));
  const noSl = raw.sal.filter(x => !x[6]);
  if (noSl.length) console.warn('[PFR] salary slips with NO custom_site_name (cannot be linked to a site):', noSl.length, noSl.slice(0, 10));
  console.groupEnd();
}

function fetchData() {
  const t0 = performance.now();
  pfrLog('fetching report from server…');
  return new Promise((resolve, reject) => {
    frappe.call({
      method: PFR_API_METHOD,
      callback: r => {
        const ms = Math.round(performance.now() - t0);
        if (!r || !r.message) { pfrErr('empty response after', ms, 'ms'); return reject(new Error('Empty response')); }
        const m = r.message;
        pfrLog('response OK in', ms, 'ms', {projects: (m.data || []).length, salarySlips: (m.sal || []).length, deployments: (m.deps || []).length, sites: (m.sites || []).length, server: m.meta || null});
        const raw = {data: m.data || [], sal: m.sal || [], deps: m.deps || [], sites: m.sites || [], meta: m.meta || {}};
        pfrLogFetch(raw);
        if (raw.meta && raw.meta.site_trace) { console.groupCollapsed('[PFR] SERVER site trace (project → site → deployments / slips)'); console.table(raw.meta.site_trace); console.groupEnd(); }
        resolve(raw);
      },
      error: e => { pfrErr('server call failed', (e && (e.statusText || e.status)) || ''); reject(e instanceof Error ? e : new Error('Server error — see Error Log')); },
    });
  });
}

// ==================================================================
// SECTION 5A — SITE HELPERS
//   Endpoint "site" can hold several sites separated by comma:  "SITE A, SITE B"
//   Each one is matched to a Project on this ERP (the Deployment "Site Name" link) by name.
// ==================================================================
function pfrSiteKey(value) { return String(value || '').trim().toLowerCase().replace(/\s+/g, ' '); }

function pfrSplitSites(value) {
  return [...new Set(String(value || '').split(',').map(s => s.trim()).filter(Boolean))];
}

// -> [{label, key, id}]  (id = ERP Project id of that site, or null when no Project has that name)
function pfrResolveSites(p) {
  return pfrSplitSites(p.site).map(label => {
    const key = pfrSiteKey(label), rec = PFR_SITE_BY_NAME[key] || PFR_SITE_BY_ID[label] || null;
    return {label, key, id: rec ? rec[0] : null};
  });
}

// ==================================================================
// SECTION 5B — CREW MODEL
//   Project -> each site -> ACTIVE deployed employees (Deployments) -> submitted Salary Slips
//   (slip is matched on employee + site: Salary Slip custom_site_name)
// ==================================================================
function pfrCrew(raw, p) {
  const sites = pfrResolveSites(p);
  const groupMap = new Map(), employees = new Map(), linkedSlips = [];
  sites.forEach(s => groupMap.set(s.key, {label: s.label, id: s.id, emps: [], gross: 0, ded: 0}));

  const siteOfDep  = d => sites.find(s => (s.id && d[0] === s.id) || pfrSiteKey(d[1]) === s.key);
  const siteOfSlip = x => sites.find(s => (s.id && x[6] === s.id) || pfrSiteKey(x[6]) === s.key || pfrSiteKey(x[7]) === s.key);

  // 1. active deployments on each site of this project
  raw.deps.forEach(d => {
    if (!d[6] || !d[2]) return;
    const s = siteOfDep(d); if (!s) return;
    employees.set(d[2] + '|' + s.key, {id: d[2], name: d[3] || '', trade: d[4] || '', type: d[5] || '', active: true, sin: d[7] || '', sout: d[8] || '', dep: true, site: s.key, slips: [], gross: 0, ded: 0});
  });

  // 2. submitted salary slips of that employee + site
  raw.sal.forEach(x => {
    const empId = x[5]; if (!empId) return;
    const s = siteOfSlip(x); if (!s) return;
    const k = empId + '|' + s.key;
    let e = employees.get(k);
    if (!e) { e = {id: empId, name: x[1] || '', trade: '', type: '', active: false, sin: '', sout: '', dep: false, site: s.key, slips: [], gross: 0, ded: 0}; employees.set(k, e); }
    e.slips.push(x); e.gross += Number(x[3]) || 0; e.ded += Number(x[4]) || 0;
    linkedSlips.push(x);
  });

  // 3. group by site (keeps the order the sites are written in the endpoint)
  const emps = [...employees.values()];
  emps.forEach(e => { const g = groupMap.get(e.site); g.emps.push(e); g.gross += e.gross; g.ded += e.ded; });
  const groups = [...groupMap.values()];
  groups.forEach(g => g.emps.sort((a, b) => b.gross - a.gross || String(a.name).localeCompare(String(b.name))));

  // ---------- console log: what was found for this project ----------
  if (!PFR_QUIET && PFR_DEBUG) {
    console.groupCollapsed('[PFR] CREW · project "' + p.name + '" · site text: "' + (p.site || '') + '"');
    console.log('sites parsed:', sites.map(s => s.label + (s.id ? '  → ERP Project ' + s.id : '  → ⚠ no Project with this name on ERP (matched by name text only)')));
    console.table(groups.map(g => ({site: g.label, erp_project: g.id || '—', deployed: g.emps.filter(e => e.dep).length, slips: g.emps.reduce((n, e) => n + e.slips.length, 0), gross: +g.gross.toFixed(3), employees: g.emps.map(e => e.id + ' ' + e.name + (e.dep ? '' : ' (not deployed)') + ' [' + e.slips.length + ' slip]').join(' | ')})));
    groups.forEach(g => { if (!g.emps.length) console.warn('[PFR] no active deployment and no salary slip found for site "' + g.label + '"'); });
    console.groupEnd();
  }

  return {sites, groups, heads: emps.filter(e => e.dep).length, slips: linkedSlips.length,
    gross: emps.reduce((s, e) => s + e.gross, 0), ded: emps.reduce((s, e) => s + e.ded, 0), linkedSlips};
}

// ==================================================================
// SECTION 5C — PROJECT / CUSTOMER MODEL
//   Expenses, journal, invoices belong to the PROJECT (not to a site).
//   Customer view: expenses / journal / salary = customer's share of the project's billing.
// ==================================================================
function pfrModel(raw, cust) {
  const projects = [], linkedSlipNames = new Set();

  raw.data.forEach(p => {
    let inv = p.inv, sh = 1;
    if (cust) {
      inv = p.inv.filter(x => pfrKey(x[3]) === cust.key);
      if (!inv.length) return;
      const tot = sum(p.inv); sh = tot ? sum(inv) / tot : 0;
    }
    const exp = cust ? p.exp.map(x => [x[0], x[1], x[2] * sh, x[3], `${(sh * 100).toFixed(1)}% of ${F(x[2])}`]) : p.exp;
    const jv  = cust ? p.jv.map(x => [x[0], x[1], x[2] * sh, x[3]]) : p.jv;
    if (!inv.length && !exp.length && !jv.length) return;

    const crew = pfrCrew(raw, p);
    crew.linkedSlips.forEach(x => linkedSlipNames.add(x[0]));

    const billed = sum(inv), ex = sum(exp), jvs = sum(jv), sal = crew.gross;   // FULL salary of all employees on the project's sites (not scaled by customer share)
    projects.push({...p, inv, exp, jv, sh, crew, billed, ex, jvs, sal, net: billed - ex - jvs - sal});
  });
  projects.sort((a, b) => b.billed - a.billed);

  const unSal = cust ? [] : raw.sal.filter(x => !linkedSlipNames.has(x[0]));   // overall only: slips not tied to a project site
  const unGross = unSal.reduce((s, x) => s + (Number(x[3]) || 0), 0);
  const billed = projects.reduce((s, p) => s + p.billed, 0), ex = projects.reduce((s, p) => s + p.ex, 0), jvs = projects.reduce((s, p) => s + p.jvs, 0);
  const sg = projects.reduce((s, p) => s + p.sal, 0) + unGross, cost = ex + jvs + sg, profit = billed - cost;
  return {cust, projects, unSal, unGross, billed, ex, jvs, sg, cost, profit, mgn: billed ? profit / billed * 100 : 0,
    invCount: projects.reduce((s, p) => s + p.inv.length, 0), heads: projects.reduce((s, p) => s + p.crew.heads, 0)};
}

function pfrBuildCustomers(raw) {
  const m = {};
  raw.data.forEach(p => p.inv.forEach(x => {
    const k = pfrKey(x[3]), c = m[k] || (m[k] = {key: k, names: {}, billed: 0, count: 0});
    c.names[x[3]] = (c.names[x[3]] || 0) + 1; c.billed += x[2]; c.count++;
  }));
  return Object.values(m).map(c => ({...c, name: pfrName(Object.entries(c.names).sort((a, b) => b[1] - a[1])[0][0])})).sort((a, b) => b.billed - a.billed);
}

// ==================================================================
// SECTION 6A — RENDER: KPIs + TABLES
// ==================================================================
function pfrKpis(m) {
  const k = (l, v, s, c) => `<div class="kpi ${c ? c + (c === 'net' && m.profit < 0 ? ' loss' : '') : ''}"><i>${l}</i><b class="num">${v}</b>${s ? `<small>${s}</small>` : ''}</div>`;
  return `<div class="kpis">${k('Total Billed', M(m.billed), m.invCount + ' sales invoices')}${k('Total Expenses', M(m.ex), 'Project expenses')}${k('Journal', M(m.jvs), 'Journal entries')}${k('Salary', M(m.sg), 'Submitted salary slips')}
  ${k(m.profit < 0 ? 'Net loss' : 'Net profit', S(m.profit), 'Billed − Expenses − Journal − Salary', 'net')}${k('Margin', m.mgn.toFixed(1) + '%', 'Net ÷ Billed')}</div>`;
}

// ----- sites -> employees -> salary slips -----
function pfrCrewTable(p) {
  const cw = p.crew;
  if (!cw.sites.length) return `<div class="empty">No site is mentioned for this project in the endpoint, so employees cannot be linked.</div>`;
  let rows = '';
  cw.groups.forEach(g => {
    const warn = g.id ? '' : ' · <span title="No Project with this name exists on this ERP">name match only</span>';
    rows += `<tr class="gr"><td colspan="4">Site: ${esc(g.label)} <span class="m" style="font-weight:500">· ${g.emps.length} employee${g.emps.length === 1 ? '' : 's'}${warn}</span></td><td class="r num">${F(g.gross)}</td><td class="r num">${F(g.ded)}</td><td class="r num">${F(g.gross - g.ded)}</td></tr>`;
    if (!g.emps.length) rows += `<tr class="sl"><td class="ind m" colspan="7">No active employee deployed and no submitted salary slip for this site</td></tr>`;
    g.emps.forEach(e => {
      const st = e.dep ? '<span class="st">Active</span>' : '<span class="st nd">Not deployed</span>';
      rows += `<tr class="er"><td>${esc(e.name)}<br><small>${esc(e.id)}${e.type ? ' · ' + esc(e.type) : ''}</small></td><td>${esc(e.trade)}</td><td class="nw">${e.sin && e.sout ? esc(e.sin) + '–' + esc(e.sout) : ''}</td><td>${st}</td><td class="r num">${F(e.gross)}</td><td class="r num m">${F(e.ded)}</td><td class="r num"><b>${F(e.gross - e.ded)}</b></td></tr>`;
      if (!e.slips.length) rows += `<tr class="sl"><td class="ind m" colspan="7">No submitted salary slip for this site</td></tr>`;
      e.slips.forEach(x => { rows += `<tr class="sl"><td class="ind">${esc(x[0])}</td><td>Salary slip</td><td class="nw">${esc(x[2])}</td><td></td><td class="r num">${F(x[3])}</td><td class="r num">${F(x[4])}</td><td class="r num">${F(x[3] - x[4])}</td></tr>`; });
    });
  });
  rows += `<tr class="tot"><td colspan="4">Project salary total · ${cw.heads} deployed · ${cw.slips} slips</td><td class="r num">${F(cw.gross)}</td><td class="r num">${F(cw.ded)}</td><td class="r num">${F(cw.gross - cw.ded)}</td></tr>`;
  return `<div class="tw"><table style="min-width:44em"><thead><tr><th>Employee / Slip</th><th>Trade</th><th>Shift / Period</th><th>Status</th><th class="r">Gross</th><th class="r">Deductions</th><th class="r">Net</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}

function pfrSimpleTable(cols, rows, total, empty) {
  if (!rows.length) return `<div class="empty">${empty}</div>`;
  return `<div class="tw"><table><thead><tr>${cols}</tr></thead><tbody>${rows.join('')}${total}</tbody></table></div>`;
}

// ==================================================================
// SECTION 6B — RENDER: PROJECT CARD
//   1 Sites & employees & salary · 2 Sales invoices · 3 Expenses · 4 Journal · 5 Profit & Loss
// ==================================================================
function pfrProjectCard(p, cust) {
  const kp = (l, v) => `<div><i>${l}</i><b class="num">${v}</b></div>`;
  const invR = p.inv.map(x => `<tr><td class="id">${esc(x[0])}</td><td class="nw">${esc(x[1])}</td><td>${esc(x[3])}</td><td class="r num"><b>${F(x[2])}</b></td></tr>`);
  const expR = p.exp.map(x => `<tr><td class="id">${esc(x[0])}</td><td class="nw">${esc(x[1])}</td><td>${esc(String(x[3]).split(' - ')[0])}${x[4] ? `<br><small class="m">${esc(x[4])}</small>` : ''}</td><td class="r num"><b>${F(x[2])}</b></td></tr>`);
  const jvR  = p.jv.map(x => `<tr><td class="id">${esc(x[0])}</td><td class="nw">${esc(x[1])}</td><td>${esc(x[3])}</td><td class="r num"><b>${F(x[2])}</b></td></tr>`);
  const tot = (l, v) => `<tr class="tot"><td colspan="3">${l}</td><td class="r num">${F(v)}</td></tr>`;
  const share = cust && p.sh < 1 ? `<div class="info">This project is shared with other customers. ${esc(cust.name)} carries <b>${(p.sh * 100).toFixed(1)}%</b> of this project's expenses and journal entries. Salary is the <b>full salary of all employees</b> on the project's sites (${M(p.crew.gross)}).</div>` : '';
  const sec = (n, t, sub, body) => `<div class="sec${n === 1 ? ' full' : ''}"><div class="sh"><h4><b>${n}</b>${t}</h4><span>${sub}</span></div>${body}</div>`;
  const pl = `<div class="tw"><table style="min-width:22em"><tbody>
    <tr><td>Total billed (sales invoices)</td><td class="r num">${F(p.billed)}</td></tr>
    <tr><td>Less: Project expenses</td><td class="r num">− ${F(p.ex)}</td></tr>
    <tr><td>Less: Journal entries</td><td class="r num">− ${F(p.jvs)}</td></tr>
    <tr><td>Less: Employee salary (all sites)</td><td class="r num">− ${F(p.sal)}</td></tr>
    <tr class="fin"><td>${p.net < 0 ? 'Net loss' : 'Net profit'} · margin ${pct(p.net, p.billed)}</td><td class="r num">${S(p.net)}</td></tr></tbody></table></div>`;
  const chips = p.crew.sites.length ? `<div class="chips">${p.crew.sites.map(s => `<span class="chip">${esc(s.label)}</span>`).join('')}</div>` : '';
  return `<section class="prj">
  <div class="prh"><div class="prt"><h3>${esc(p.name)}</h3><span class="id">${esc(p.id)}</span><span class="net num ${p.net < 0 ? 'neg' : 'pos'}">Project net ${S(p.net)} <span class="m" style="font-weight:500">(${pct(p.net, p.billed)})</span></span></div>
   ${chips}
   <div class="pk">${kp('Billed', M(p.billed))}${kp('Expenses', M(p.ex))}${kp('Journal', M(p.jvs))}${kp('Salary', M(p.sal))}${kp('Net', S(p.net))}</div></div>
  ${sec(1, 'Sites, Deployed Employees &amp; Salary', p.crew.sites.length + ' site' + (p.crew.sites.length === 1 ? '' : 's') + ' · ' + p.crew.heads + ' deployed · ' + p.crew.slips + ' slips', share + pfrCrewTable(p))}
  <div class="secgrid">
  ${sec(2, 'Sales Invoices', p.inv.length + ' invoices · ' + PFR_CUR + ' ' + F(p.billed), pfrSimpleTable('<th>Invoice</th><th>Date</th><th>Customer</th><th class="r">Amount</th>', invR, tot('Billed total · ' + p.inv.length + ' invoices', p.billed), 'No sales invoices'))}
  ${sec(3, 'Project Expenses', p.exp.length + ' claims · ' + PFR_CUR + ' ' + F(p.ex), pfrSimpleTable('<th>Expense</th><th>Date</th><th>Category</th><th class="r">Amount</th>', expR, tot('Expenses total · ' + p.exp.length + ' claims', p.ex), 'No expenses booked on this project'))}
  ${sec(4, 'Journal Entries', p.jv.length + ' vouchers · ' + PFR_CUR + ' ' + F(p.jvs), pfrSimpleTable('<th>Voucher</th><th>Date</th><th>Type</th><th class="r">Amount</th>', jvR, tot('Journal total · ' + p.jv.length + ' vouchers', p.jvs), 'No journal entries'))}
  ${sec(5, 'Project Profit &amp; Loss', 'Billed − Expenses − Journal − Salary', pl)}
  </div>
  </section>`;
}

// ==================================================================
// SECTION 6C — RENDER: CUSTOMER VIEW + OVERALL VIEW
// ==================================================================
// function pfrCustomerView(cust, m) {
//   const total = PFR_LIST.reduce((s, c) => s + c.billed, 0), rank = PFR_LIST.findIndex(c => c.key === cust.key) + 1;
//   const dates = m.projects.flatMap(p => p.inv.map(x => x[1])).sort();
//   return `<div class="crumb"><a data-k="ALL">All Customers</a> &nbsp;›&nbsp; ${esc(cust.name)}</div>
//   <div class="chd"><div class="av">${esc(ini(cust.name))}</div><div><h2>${esc(cust.name)}</h2><p>Rank #${rank} of ${PFR_LIST.length} · ${pct(cust.billed, total)} of total billing · ${m.projects.length} project${m.projects.length === 1 ? '' : 's'} · ${cust.count} invoices · ${esc(dates[0] || '—')} to ${esc(dates[dates.length - 1] || '—')}</p></div></div>
//   ${pfrKpis(m)}
//   ${m.projects.map(p => pfrProjectCard(p, cust)).join('') || '<div class="empty">No projects found for this customer.</div>'}
 
// }




function pfrCustomerView(cust, m) {

    const total = PFR_LIST.reduce((s, c) => s + c.billed, 0);

    const rank = PFR_LIST.findIndex(
        c => c.key === cust.key
    ) + 1;

    const dates = m.projects
        .flatMap(p => (p.inv || []).map(x => x[1]))
        .filter(Boolean)
        .sort();

    return `
        <div class="crumb">
            <a data-k="ALL">All Customers</a>
            &nbsp;›&nbsp; ${esc(cust.name)}
        </div>

        <div class="chd">
            <div class="av">${esc(ini(cust.name))}</div>

            <div>
                <h2>${esc(cust.name)}</h2>
                <p>
                    Rank #${rank} of ${PFR_LIST.length}
                    · ${pct(cust.billed, total)} of total billing
                    · ${m.projects.length} project${m.projects.length === 1 ? '' : 's'}
                    · ${cust.count} invoices
                    · ${esc(dates[0] || '—')} to ${esc(dates[dates.length - 1] || '—')}
                </p>
            </div>
        </div>

        ${pfrKpis(m)}

        ${m.projects.map(p => pfrProjectCard(p, cust)).join('')
            || '<div class="empty">No projects found for this customer.</div>'}
    `;
}





function pfrOverallView(m) {
  const mx = Math.max(...PFR_LIST.map(c => c.billed), 1);
  const custRows = PFR_LIST.map(c => { const s = PFR_STATS[c.key] || {}; return `<tr class="click" data-k="${esc(c.key)}"><td class="id">${esc(c.name)}</td><td class="r num">${s.projects || 0}</td><td class="r num">${c.count}</td><td class="num"><span class="bar"><i style="width:${c.billed / mx * 100}%"></i></span>${F(c.billed)}</td><td class="r num">${F(s.cost || 0)}</td><td class="r num ${(s.profit || 0) < 0 ? 'neg' : 'pos'}"><b>${F(s.profit || 0)}</b></td></tr>`; }).join('');
  const prjRows = m.projects.map(p => `<tr><td class="id">${esc(p.name)}<br><small class="m" style="font-weight:400">${esc(p.id)}</small></td><td class="r num">${F(p.billed)}</td><td class="r num">${F(p.ex)}</td><td class="r num">${F(p.jvs)}</td><td class="r num">${F(p.sal)}</td><td class="r num ${p.net < 0 ? 'neg' : 'pos'}"><b>${F(p.net)}</b></td><td class="r num m">${pct(p.net, p.billed)}</td></tr>`).join('');
  const un = m.unSal.length ? `<tr><td class="m">Salary not linked to a project site (${m.unSal.length} slips)</td><td></td><td></td><td></td><td class="r num">${F(m.unGross)}</td><td class="r num neg"><b>${F(-m.unGross)}</b></td><td></td></tr>` : '';
  const stmt = `<div class="tw"><table style="min-width:24em"><tbody>
    <tr><td>Total billed (sales invoices)</td><td class="r num">${F(m.billed)}</td></tr>
    <tr><td>Less: Project expenses</td><td class="r num">− ${F(m.ex)}</td></tr>
    <tr><td>Less: Journal entries</td><td class="r num">− ${F(m.jvs)}</td></tr>
    <tr><td>Less: Employee salary (submitted slips)</td><td class="r num">− ${F(m.sg)}</td></tr>
    <tr class="fin"><td>Overall ${m.profit < 0 ? 'net loss' : 'net profit'} · margin ${m.mgn.toFixed(1)}%</td><td class="r num">${S(m.profit)}</td></tr></tbody></table></div>`;
  return `${pfrKpis(m)}
  <div class="pn"><div class="ph"><h3>Overall Profit &amp; Loss Statement</h3><span>All customers · all projects</span></div><div class="pb">${stmt}</div></div>
  <div class="pn"><div class="ph"><h3>Customers</h3><span>Select a row (or use the customer list above) to see its projects, sites, employees, salary, invoices and expenses</span></div><div class="pb"><div class="tw"><table style="min-width:38em"><thead><tr><th>Customer</th><th class="r">Projects</th><th class="r">Invoices</th><th>Billed</th><th class="r">Cost</th><th class="r">Net</th></tr></thead><tbody>${custRows}</tbody></table></div></div></div>
  <div class="pn"><div class="ph"><h3>Profit &amp; Loss by Project</h3><span>${m.projects.length} projects · salary of the project's sites included</span></div><div class="pb"><div class="tw"><table style="min-width:40em"><thead><tr><th>Project</th><th class="r">Billed</th><th class="r">Expenses</th><th class="r">Journal</th><th class="r">Salary</th><th class="r">Net</th><th class="r">Margin</th></tr></thead><tbody>${prjRows}${un}
  <tr class="tot"><td>Total</td><td class="r num">${F(m.billed)}</td><td class="r num">${F(m.ex)}</td><td class="r num">${F(m.jvs)}</td><td class="r num">${F(m.sg)}</td><td class="r num">${F(m.profit)}</td><td class="r num">${m.mgn.toFixed(1)}%</td></tr></tbody></table></div></div></div>`;
}

// ==================================================================
// SECTION 7 — CUSTOMER DROPDOWN + SHOW
// ==================================================================


// keeps the customer dropdown inside the visible page area on every screen size / sidebar state
function pfrPlaceDropdown() {
  const box = document.getElementById('pfr-cd');
  if (!box || !box.classList.contains('open')) return;
  const btn = box.querySelector('.cd-btn'), pn = box.querySelector('.cd-pn'), ls = box.querySelector('.cd-ls');
  const root = box.closest('.pfr') || document.body;
  const b = btn.getBoundingClientRect(), r = root.getBoundingClientRect();
  const gap = 8, vw = document.documentElement.clientWidth, vh = window.innerHeight;
  const minL = Math.max(r.left, 0) + gap, maxR = Math.min(r.right, vw) - gap;   // visible page area (beside the sidebar)
  const fs = parseFloat(getComputedStyle(box).fontSize) || 16;
  const w = Math.min(26 * fs, Math.max(maxR - minL, 200));
  const left = Math.max(minL, Math.min(b.right - w, maxR - w));                 // right-aligned to button, never outside the area
  let top = b.bottom + 6;
  const room = vh - top - gap;
  if (room < 220 && b.top > room) {                                             // not enough space below → open upwards
    const h = Math.min(pn.offsetHeight || 300, b.top - gap * 2);
    top = Math.max(gap, b.top - h - 6);
  }
  pn.style.left = left + 'px'; pn.style.top = top + 'px'; pn.style.width = w + 'px'; pn.style.right = 'auto';
  ls.style.maxHeight = Math.max(140, Math.min(vh - top - gap - 4.5 * fs, 22 * fs)) + 'px';
}




function pfrFillSelector() {
  PFR_LIST = pfrBuildCustomers(PFR_RAW);
  PFR_SITE_BY_NAME = {}; PFR_SITE_BY_ID = {};
  PFR_RAW.sites.forEach(s => { PFR_SITE_BY_NAME[pfrSiteKey(s[1])] = s; PFR_SITE_BY_ID[s[0]] = s; });
  PFR_QUIET = true;
  PFR_STATS = {}; PFR_LIST.forEach(c => { const m = pfrModel(PFR_RAW, c); PFR_STATS[c.key] = {profit: m.profit, cost: m.cost, projects: m.projects.length}; });
  PFR_QUIET = false;
  const allSites = new Set(); let found = 0;
  PFR_RAW.data.forEach(p => pfrResolveSites(p).forEach(s => { allSites.add(s.key); if (s.id) found++; }));
  pfrLog('customers grouped:', PFR_LIST.length, '· project sites resolved to an ERP Project:', found + '/' + allSites.size);
  const box = document.getElementById('pfr-cd');
  box.innerHTML =
    `<div class="cd-btn"><span class="cd-k">Customer</span><div class="cd-lb" id="pfr-cd-lb">All Customers</div>
      <svg class="cd-ch" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></div>
    <div class="cd-pn"><input class="cd-sr" type="text" placeholder="Search customer…" autocomplete="off"><div class="cd-ls">
      <div class="cd-it" data-k="ALL"><div class="cd-nm">All Customers (overall report)</div></div>
      ${PFR_LIST.map(c => `<div class="cd-it" data-k="${esc(c.key)}" data-n="${esc(c.name.toLowerCase())}"><div class="cd-nm">${esc(c.name)}</div><div class="cd-am">${F(c.billed)}</div></div>`).join('')}
      <div class="cd-em" style="display:none">No customer found</div></div></div>`;
  const btn = box.querySelector('.cd-btn'), sr = box.querySelector('.cd-sr');
  sr.oninput = () => {
    const q = sr.value.trim().toLowerCase(); let n = 0;
    box.querySelectorAll('.cd-it').forEach(it => { const ok = it.dataset.k === 'ALL' ? !q : (it.dataset.n || '').includes(q); it.style.display = ok ? '' : 'none'; if (ok) n++; });
    box.querySelector('.cd-em').style.display = n ? 'none' : '';
  };
  btn.onclick = e => { e.stopPropagation(); box.classList.toggle('open'); if (box.classList.contains('open')) { sr.value = ''; sr.oninput(); pfrPlaceDropdown(); try { sr.focus({preventScroll: true}); } catch (x) { sr.focus(); } } };
  box.querySelector('.cd-pn').onclick = e => e.stopPropagation();
  box.querySelectorAll('.cd-it').forEach(it => it.onclick = () => { box.classList.remove('open'); pfrPick(it.dataset.k); });
  
  //if (!window.__pfrDocBound) { window.__pfrDocBound = true; document.addEventListener('click', () => { const b = document.getElementById('pfr-cd'); if (b) b.classList.remove('open'); }); }


  if (!window.__pfrDocBound) {
    window.__pfrDocBound = true;
    document.addEventListener('click', () => { const b = document.getElementById('pfr-cd'); if (b) b.classList.remove('open'); });
    ['resize', 'orientationchange'].forEach(ev => window.addEventListener(ev, pfrPlaceDropdown));
    window.addEventListener('scroll', pfrPlaceDropdown, true);                  // also catches Frappe's inner scroll containers
    document.addEventListener('keydown', e => { if (e.key === 'Escape') { const b = document.getElementById('pfr-cd'); if (b) b.classList.remove('open'); } });
  }


}

function pfrPick(key) { pfrLog('customer selected →', key); PFR_STATE.customer = key; pfrShow(); try { window.scrollTo({top: 0, behavior: 'smooth'}); } catch (e) {} }

function pfrShow() {
  const app = document.getElementById('pfr-app'); if (!app || !PFR_RAW) return;
  const t0 = performance.now();
  const cust = PFR_LIST.find(c => c.key === PFR_STATE.customer) || null;
  if (!cust) PFR_STATE.customer = 'ALL';
  const m = pfrModel(PFR_RAW, cust);
  app.innerHTML = '<div>' + (cust ? pfrCustomerView(cust, m) : pfrOverallView(m)) + '</div>';
  const lb = document.getElementById('pfr-cd-lb'); if (lb) lb.textContent = cust ? cust.name : 'All Customers';
  document.querySelectorAll('#pfr-cd .cd-it').forEach(it => it.classList.toggle('on', it.dataset.k === PFR_STATE.customer));
  document.getElementById('pfr-lu').textContent = 'Last refreshed: ' + new Date().toLocaleString('en-GB', {dateStyle: 'medium', timeStyle: 'short'});
  pfrLog('rendered', cust ? 'customer "' + cust.name + '"' : 'OVERALL', {viewport: window.innerWidth + 'x' + window.innerHeight, projects: m.projects.length, employees: m.heads, invoices: m.invCount,
    billed: +m.billed.toFixed(3), expenses: +m.ex.toFixed(3), journal: +m.jvs.toFixed(3), salary: +m.sg.toFixed(3), profit: +m.profit.toFixed(3), ms: Math.round(performance.now() - t0)});
  if (!cust && m.unSal.length) pfrWarn(m.unSal.length + ' salary slip(s) are not linked to any project site — shown as "not linked" in the P&L table', m.unSal.slice(0, 10));
  if (cust && !m.projects.some(p => p.crew.sites.length)) pfrWarn('no project of this customer has a site — employees & salary will be empty');
}

// ==================================================================
// SECTION 8 — REFRESH + PAGE REGISTER
// ==================================================================
async function refresh() {
  const btn = document.getElementById('pfr-rb'), app = document.getElementById('pfr-app');
  if (!btn || !app) return;
  btn.classList.add('spin');
  app.innerHTML = '<div class="loading">Loading report…</div>';
  try { PFR_RAW = await fetchData(); pfrFillSelector(); pfrShow(); }
  catch (e) {
    pfrErr('could not load report:', (e && e.message) || e);
    app.innerHTML = '<div class="empty" style="color:#b91c1c">Could not load data. ' + esc((e && e.message) || 'See Error Log.') + '</div>';
  }
  finally { setTimeout(() => btn.classList.remove('spin'), 400); }
}

frappe.pages['tareqix-finance-repo'].on_page_load = function (wrapper) {
  pfrLog('page load · viewport', window.innerWidth + 'x' + window.innerHeight);
  const page = frappe.ui.make_app_page({parent: wrapper, title: __('Project-wise Financial Report'), single_column: true});
  if (!document.getElementById('pfr-style')) {
    const st = document.createElement('style'); st.id = 'pfr-style'; st.textContent = PFR_CSS; document.head.appendChild(st);
  }
  page.main.html(PFR_SHELL);
  document.getElementById('pfr-rb').onclick = refresh;

  // one delegated click handler: customer links / rows
  document.getElementById('pfr-app').onclick = e => {
    const k = e.target.closest('[data-k]');
    if (k && k.dataset.k) pfrPick(k.dataset.k);
  };
  refresh();
};