/* Project-wise Financial Report — Frappe Page (JS)
 * File: apps/tareqix_hrms/tareqix_hrms/tareqix_hrms/page/tareqix_finance_repo/tareqix_finance_repo.js
 * Edit one SECTION at a time and share only that section when you need changes. */

// ==================================================================
// SECTION 1 — CONFIG  (edit API method path, colours)
// ==================================================================

const PFR_API_METHOD = "tareqix_hrms.tareqix_hrms.page.tareqix_finance_repo.tareqix_finance_repo.get_report";
const C = ["#6366f1","#06b6d4","#f59e0b","#ec4899","#10b981","#8b5cf6","#f43f5e","#0ea5e9","#84cc16","#f97316"]; // project colours
const F = n => n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});                         // number format
const sum = a => a.reduce((s,x)=>s+x[2],0);

// ==================================================================
// SECTION 2 — STYLES  (all CSS, scoped under .pfr so it never affects the rest of Frappe)
// ==================================================================
const PFR_CSS = `
.pfr *{box-sizing:border-box;margin:0;padding:0}
.pfr{width:100%;max-width:1600px;margin:0 auto;font-family:'Inter','Segoe UI',Arial,sans-serif;background:#f3f5fc;color:#1e293b;padding:0 0 36px}
.pfr .top{background:linear-gradient(120deg,#0b1030,#27227a 60%,#5b21b6);color:#fff;padding:30px 44px 90px;display:flex;justify-content:space-between;align-items:center}
.pfr .top h1{font-size:34px;font-weight:800;color:#fff!important;background:linear-gradient(90deg,#ffffff,#a5f3fc 45%,#f5d0fe);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.pfr .top p{color:#c7d2fe!important;margin-top:6px;font-size:14px}
.pfr .rf{display:flex;align-items:center;gap:14px}
.pfr .rf small{opacity:.8;font-size:12.5px}
.pfr #pfr-rb{background:linear-gradient(135deg,#22d3ee,#6366f1);border:0;color:#fff;font-weight:700;font-size:14px;padding:12px 22px;border-radius:14px;cursor:pointer;box-shadow:0 8px 20px rgba(0,0,0,.3);display:flex;gap:8px;align-items:center}
.pfr #pfr-rb svg{width:16px;height:16px}
.pfr .spin svg{animation:pfr-spin 0.8s linear infinite}
.pfr .main{padding:0 44px;margin-top:-62px}
.pfr .hero{display:grid;grid-template-columns:1fr 40px 1fr 40px 1fr 1.15fr;gap:12px;align-items:stretch}
.pfr .hb{border-radius:22px;padding:22px 24px;color:#fff;box-shadow:0 14px 30px rgba(30,27,75,.22)}
.pfr .hb i{font-style:normal;font-size:12px;letter-spacing:1.3px;text-transform:uppercase;opacity:.9}
.pfr .hb b{display:block;font-size:31px;margin:8px 0 4px}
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
.pfr .pn{background:#fff;border-radius:22px;padding:24px 26px;box-shadow:0 10px 26px rgba(15,23,42,.07);display:flex;flex-direction:column}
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
.pfr .lgd{display:flex;gap:18px;font-size:12px;color:#475569;margin-bottom:20px}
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
.pfr .dc b{font-size:18px;color:#1e293b}
.pfr .lg{width:100%;font-size:12.5px}
.pfr .lg div{display:flex;align-items:center;gap:8px;margin-bottom:7px;color:#475569}
.pfr .lg i{width:11px;height:11px;border-radius:4px}
.pfr .lg b{margin-left:auto;color:#1e293b}
.pfr .pb{display:grid;grid-template-columns:230px 1fr 90px;gap:12px;align-items:center;margin-bottom:11px;font-size:12px}
.pfr .pb .tr{height:9px;background:#eef2ff;border-radius:6px;margin:2px 0}
.pfr .pb .tr div{height:9px;border-radius:6px}
.pfr .lb{display:grid;grid-template-columns:30px 1fr 90px;gap:12px;align-items:center;margin-bottom:14px}
.pfr .lb .rk{width:28px;height:28px;border-radius:50%;color:#fff;font-weight:800;font-size:12px;display:flex;align-items:center;justify-content:center}
.pfr .lb .t{height:9px;background:#eef2ff;border-radius:6px;margin-top:5px}
.pfr .lb .t div{height:9px;border-radius:6px}
.pfr .two{display:grid;grid-template-columns:1fr 1fr;gap:26px}
/* ---- animations ---- */
.pfr .top{background-size:200% 200%;animation:pfr-shift 12s ease infinite}
.pfr .hb,.pfr .mg,.pfr .pn{animation:pfr-up .7s cubic-bezier(.2,.8,.2,1) both;transition:transform .25s,box-shadow .25s}
.pfr .hb:hover,.pfr .mg:hover,.pfr .pn:hover{transform:translateY(-4px);box-shadow:0 18px 36px rgba(49,46,129,.22)}
.pfr .hero>:nth-child(1){animation-delay:.05s}.pfr .hero>:nth-child(3){animation-delay:.15s}.pfr .hero>:nth-child(5){animation-delay:.25s}.pfr .hero>:nth-child(6){animation-delay:.35s}
.pfr .pfr-row>:nth-child(1){animation-delay:.2s}.pfr .pfr-row>:nth-child(2){animation-delay:.35s}.pfr .pfr-row>:nth-child(3){animation-delay:.5s}
.pfr .op{animation:pfr-pulse 2s ease-in-out infinite}
.pfr .bar div,.pfr .cat .t div,.pfr .pb .tr div,.pfr .lb .t div,.pfr .stk div{transform-origin:left;animation:pfr-grow 1.1s .4s cubic-bezier(.2,.8,.2,1) both}
.pfr .cw .bb{transform-origin:bottom;animation:pfr-rise 1s .4s cubic-bezier(.2,.8,.2,1) both}
.pfr .dd{animation:pfr-pop 1.1s .3s cubic-bezier(.2,.8,.2,1) both}
.pfr svg path[stroke]{stroke-dasharray:1400;stroke-dashoffset:1400;animation:pfr-draw 1.8s .4s ease forwards}
.pfr svg path[fill^="url"]{animation:pfr-fade 1.6s .6s both}
.pfr svg circle{animation:pfr-fade .6s 1.4s both}
.pfr tr:hover td{background:#eef2ff}
.pfr .loading{padding:80px;text-align:center;color:#6366f1;font-weight:700}
.pfr .loading i{display:inline-block;width:12px;height:12px;margin:0 5px;border-radius:50%;background:linear-gradient(135deg,#22d3ee,#6366f1);animation:pfr-bounce 1s infinite}
.pfr .loading i:nth-child(2){animation-delay:.15s}.pfr .loading i:nth-child(3){animation-delay:.3s}
@keyframes pfr-up{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
@keyframes pfr-grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes pfr-rise{from{transform:scaleY(0)}to{transform:scaleY(1)}}
@keyframes pfr-pop{from{opacity:0;transform:rotate(-120deg) scale(.5)}to{opacity:1;transform:none}}
@keyframes pfr-draw{to{stroke-dashoffset:0}}
@keyframes pfr-fade{from{opacity:0}to{opacity:1}}
@keyframes pfr-shift{0%,100%{background-position:0 50%}50%{background-position:100% 50%}}
@keyframes pfr-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.25)}}
@keyframes pfr-bounce{0%,80%,100%{transform:scale(.5);opacity:.5}40%{transform:scale(1.1);opacity:1}}
@keyframes pfr-spin{to{transform:rotate(360deg)}}
`;

// ==================================================================
// SECTION 3 — PAGE SHELL  (title bar + Refresh button + content holder)
// ==================================================================
const PFR_SHELL = `<div class="pfr"><div class="top"><div><h1>Project-wise Financial Report</h1><p>Billing vs expenses vs salary — profit &amp; loss across all projects · Tareqix HRMS</p></div><div class="rf"><small id="pfr-lu"></small><button id="pfr-rb"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5"/></svg>Refresh</button></div></div><div class="main" id="pfr-app"></div></div>`;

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
  });   // returns { data: [projects...], sal: [salary slips...] }
}

// ==================================================================
// SECTION 5 — RENDER  (5A totals · 5B charts · 5C-5H layout blocks)
// ==================================================================
const tag=(p,i)=>`<span class="tg" style="--c:${C[i]}">${p.name}</span>`;
function render({data,sal}){

 // ----- 5A  TOTALS & CALCULATIONS (billed, expenses, journal, salary, profit) -----
 const billed=data.reduce((s,p)=>s+sum(p.inv),0),ex=data.reduce((s,p)=>s+sum(p.exp),0),jv=data.reduce((s,p)=>s+sum(p.jv),0);
 const sg=sal.reduce((s,x)=>s+x[3],0),sd=sal.reduce((s,x)=>s+x[4],0),cost=ex+jv+sg,profit=billed-cost,mgn=billed?profit/billed*100:0;
 const cnt=k=>data.reduce((s,p)=>s+p[k].length,0);
 const cats={};data.forEach(p=>p.exp.forEach(e=>{const c=e[3].split(' - ')[0];cats[c]=(cats[c]||0)+e[2]}));
 const catRows=Object.entries(cats).sort((a,b)=>b[1]-a[1]);const cc=["#f97316","#ec4899","#8b5cf6"];
 const pct=v=>(cost?v/cost*100:0).toFixed(1);
 let proj="";data.forEach((p,i)=>{const b=sum(p.inv),e=sum(p.exp),j=sum(p.jv),n=b-e-j;proj+=`<tr><td>${tag(p,i)}</td><td class="m">${p.id}</td><td class="r">${F(b)}</td><td class="r" style="color:#ea580c">${F(e)}</td><td class="r" style="color:#0e7490">${F(j)}</td><td class="r ${n<0?'rd':'g'}">${F(n)}</td><td class="r m">${b?(n/b*100).toFixed(1)+'%':'—'}</td></tr>`});
 const invs=[];data.forEach((p,i)=>p.inv.forEach(x=>invs.push([x,p,i])));const h=Math.ceil(invs.length/2);
 const it=a=>`<table><tr><th>Invoice</th><th>Date</th><th>Project</th><th>Customer</th><th class=r>Billing Amount</th></tr>${a.map(([x,p,i])=>`<tr><td class="id" style="color:#2563eb">${x[0]}</td><td>${x[1]}</td><td>${tag(p,i)}</td><td>${x[3]}</td><td class="r"><b>${F(x[2])}</b></td></tr>`).join('')}</table>`;
 const exr=[];data.forEach((p,i)=>p.exp.forEach(x=>exr.push([x,p,i])));const jvr=[];data.forEach((p,i)=>p.jv.forEach(x=>jvr.push([x,p,i])));


 // ----- 5B  CHART BUILDERS (waterfall, trend line, donut, project bars, customers) -----
 const mk={};data.forEach(p=>p.inv.forEach(x=>{const k=x[1].slice(0,7);mk[k]=(mk[k]||0)+x[2]}));
 const ks=Object.keys(mk).sort();const months=[];if(ks.length){let [y,m]=ks[0].split('-').map(Number);const [y2,m2]=ks[ks.length-1].split('-').map(Number);while(y<y2||(y==y2&&m<=m2)){months.push(y+'-'+String(m).padStart(2,'0'));m++;if(m>12){m=1;y++}}}
 const MN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
 const vals=months.map(k=>mk[k]||0),mxv=Math.max(...vals,1);
 const W=560,H=250,pl=30,pr=30,pt=34,pb=36,xs=i=>pl+i*(W-pl-pr)/Math.max(months.length-1,1),ys=v=>pt+(H-pt-pb)*(1-v/mxv);
 const pts=vals.map((v,i)=>[xs(i),ys(v)]);const ln=pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ');
 const area=ln+` L${pts[pts.length-1][0]} ${H-pb} L${pts[0][0]} ${H-pb} Z`;
 const trend=`<svg viewBox="0 0 ${W} ${H}" width="100%"><defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6366f1" stop-opacity=".45"/><stop offset="1" stop-color="#6366f1" stop-opacity="0"/></linearGradient><linearGradient id="gl" x1="0" x2="1"><stop offset="0" stop-color="#06b6d4"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient></defs>${[0,1,2,3].map(i=>`<line x1="${pl}" x2="${W-pr}" y1="${pt+(H-pt-pb)*i/3}" y2="${pt+(H-pt-pb)*i/3}" stroke="#eef2f7"/>`).join('')}<path d="${area}" fill="url(#ga)"/><path d="${ln}" fill="none" stroke="url(#gl)" stroke-width="4" stroke-linejoin="round"/>${pts.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#fff" stroke="#6366f1" stroke-width="3"/><text x="${p[0]}" y="${p[1]-13}" text-anchor="middle" font-size="12" font-weight="800" fill="#4338ca">${vals[i]?F(vals[i]):'—'}</text><text x="${p[0]}" y="${H-12}" text-anchor="middle" font-size="12" font-weight="700" fill="#64748b">${MN[+months[i].slice(5)-1]}</text>`).join('')}</svg>`;
 const sc=190/Math.max(billed,1);const st=[['Billed',0,billed,'#2563eb',billed],['Expenses',billed-ex,ex,'#f97316',-ex],['Journal',billed-ex-jv,jv,'#0891b2',-jv],['Salary',profit,sg,'#10b981',-sg],[profit<0?'Net Loss':'Net Profit',0,Math.abs(profit),profit<0?'#e11d48':'#059669',profit]];
 const wf=`<div class="cw">${st.map(([n,b,h,c,v])=>`<div class="pfr-col"><div class="vl" style="bottom:${Math.max(b,0)*sc+Math.max(h*sc,5)+6}px;color:${c}">${v<0?'−':''}${F(Math.abs(v))}</div><div class="bb" style="bottom:${Math.max(b,0)*sc}px;height:${Math.max(h*sc,5)}px;background:linear-gradient(180deg,${c},color-mix(in srgb,${c} 60%,#fff))"></div><div class="nm">${n}</div></div>`).join('')}</div>`;
 const parts=[['Expenses',ex,'#f97316'],['Journal',jv,'#0891b2'],['Salary',sg,'#10b981']];let ac=0;const cg=parts.map(([n,v,c])=>{const a=ac;ac+=cost?v/cost*100:0;return `${c} ${a}% ${ac}%`}).join(',');
 const don=`<div class="dn"><div style="position:relative"><div class="dd" style="background:conic-gradient(${cg})"></div><div class="dc"><span>Total Cost</span><b>${F(cost)}</b></div></div><div class="lg">${parts.map(([n,v,c])=>`<div><i style="background:${c}"></i>${n}<b>${F(v)} · ${pct(v)}%</b></div>`).join('')}</div></div>`;
 const mxb=Math.max(...data.map(p=>sum(p.inv)),1);
 const pbars=data.map((p,i)=>{const b=sum(p.inv),c=sum(p.exp)+sum(p.jv);return `<div class="pb"><div>${tag(p,i)}</div><div><div class="tr"><div style="width:${Math.max(b/mxb*100,.8)}%;background:linear-gradient(90deg,#2563eb,#06b6d4)"></div></div><div class="tr"><div style="width:${Math.max(c/mxb*100,.8)}%;background:linear-gradient(90deg,#f97316,#f43f5e)"></div></div></div><b class="${b-c<0?'rd':'g'}" style="text-align:right">${F(b-c)}</b></div>`}).join('');
 const ck=n=>{const l=n.toLowerCase();for(const [k,v] of [['jood','Al Jood Natural Resource LLC'],['jassar','Al Jassar LLC'],['rafaa','Al Rafaa Trading & Contracting'],['gpti','GPTI L.L.C'],['larsen','Larsen & Toubro (Oman)'],['tasnim','Al Tasnim Enterprises'],['aura','Aura Engineering LLC'],['yellow','Yellow Oasis Trading']])if(l.includes(k))return v;return n};
 const cu={};data.forEach(p=>p.inv.forEach(x=>{const k=ck(x[3]);cu[k]=(cu[k]||0)+x[2]}));const top=Object.entries(cu).sort((a,b)=>b[1]-a[1]).slice(0,6);
 const cust=top.map(([n,v],i)=>`<div class="lb"><div class="rk" style="background:${C[i]}">${i+1}</div><div><b style="font-size:13px">${n}</b><div class="t"><div style="width:${v/top[0][1]*100}%;background:${C[i]}"></div></div></div><b style="text-align:right;font-size:13px">${F(v)}</b></div>`).join('');
 const charts=`<div class="pfr-row" style="grid-template-columns:1.1fr 1.25fr .85fr"><div class="pn"><div class="hd"><i style="background:#2563eb"></i>Profit Waterfall</div><div class="ds">From billing to net ${profit<0?'loss':'profit'}</div>${wf}<div style="height:22px"></div></div><div class="pn"><div class="hd"><i style="background:#6366f1"></i>Monthly Billing Trend</div><div class="ds">Invoiced amount by month</div>${trend}</div><div class="pn"><div class="hd"><i style="background:#f97316"></i>Cost Composition</div><div class="ds">Share of total expenses</div>${don}</div></div>
 <div class="pfr-row" style="grid-template-columns:1.5fr 1fr"><div class="pn"><div class="hd"><i style="background:#06b6d4"></i>Billed vs Expenses by Project<em style="color:#64748b;font-size:12px"><span style="color:#2563eb">■ Billed</span> &nbsp; <span style="color:#f97316">■ Expenses + Journal</span> &nbsp; Profit</em></div><div class="ds">Profit / loss before salary shown on the right</div>${pbars}</div><div class="pn"><div class="hd"><i style="background:#ec4899"></i>Top Customers<em style="color:#be185d">by billing</em></div><div class="ds">Same customer spellings grouped</div>${cust}</div></div>`;

 // ----- 5C  PAGE LAYOUT (HTML blocks below, each marked with an HTML comment) -----
 document.getElementById('pfr-app').innerHTML=`

 <!-- ===== 5D HERO: Billed − Expenses = Profit + Margin ===== -->
 <div class="hero"><div class="hb b1"><i>Total Billed</i><b>${F(billed)}</b><small>${cnt('inv')} sales invoices</small></div><div class="op">−</div>
 <div class="hb b2"><i>Total Expenses</i><b>${F(cost)}</b><small>Expenses + Journal + Salary</small></div><div class="op">=</div>
 <div class="hb b3 ${profit<0?'loss':''}"><i>${profit<0?'Net Loss':'Net Profit'}</i><b>${F(Math.abs(profit))}</b><small>${profit<0?'Loss':'Profit'} after all costs</small></div>
 <div class="mg"><i>Profit Margin</i><b>${mgn.toFixed(1)}%</b><div class="bar"><div style="width:${Math.max(0,Math.min(100,mgn))}%"></div></div></div></div>

 <!-- ===== 5E CHART ROWS (see 5B) ===== -->
 ${charts}

 <!-- ===== 5F EXPENSE DETAILS + PROFIT & LOSS BY PROJECT ===== -->
 <div class="pfr-row" style="grid-template-columns:1fr 1.5fr">
 <div class="pn"><div class="hd"><i style="background:#f97316"></i>Expense Details<em style="color:#ea580c">${F(cost)}</em></div><div class="ds">Where the total expense comes from</div>
 <div class="stk"><div style="width:${pct(ex)}%;background:#f97316"></div><div style="width:${pct(jv)}%;background:#0891b2"></div><div style="width:${pct(sg)}%;background:#10b981"></div></div>
 <div class="lgd"><span><i style="background:#f97316"></i>Expenses ${F(ex)} (${pct(ex)}%)</span><span><i style="background:#0891b2"></i>Journal ${F(jv)}</span><span><i style="background:#10b981"></i>Salary ${F(sg)}</span></div>
 ${catRows.map(([k,v],i)=>`<div class="cat"><div><span>${k}</span><span>${F(v)}</span></div><div class="t"><div style="width:${v/catRows[0][1]*100}%;background:${cc[i]}"></div></div></div>`).join('')}
 <div class="ft"><div><span>Total Cost</span><span>${F(cost)}</span></div></div></div>
 <div class="pn"><div class="hd"><i style="background:#6d28d9"></i>Profit &amp; Loss by Project<em style="color:#6d28d9">${data.length} projects</em></div><div class="ds">Billing minus expenses and journal, per project</div>
 <table><tr><th>Project</th><th>ID</th><th class=r>Billed</th><th class=r>Expenses</th><th class=r>Journal</th><th class=r>Profit / Loss</th><th class=r>Margin</th></tr>${proj}
 <tr class="tot"><td colspan=2>TOTAL</td><td class="r">${F(billed)}</td><td class="r">${F(ex)}</td><td class="r">${F(jv)}</td><td class="r">${F(billed-ex-jv)}</td><td class="r">${billed?((billed-ex-jv)/billed*100).toFixed(1):0}%</td></tr>
 <tr class="sub"><td colspan=5>Less: Submitted salary slips (gross, company level)</td><td class="r">− ${F(sg)}</td><td></td></tr>
 <tr class="fin ${profit<0?'loss':''}"><td colspan=5>${profit<0?'NET LOSS':'NET PROFIT'}</td><td class="r">${F(profit)}</td><td class="r">${mgn.toFixed(1)}%</td></tr></table></div></div>

 <!-- ===== 5G BILLING · SALES INVOICES ===== -->
 <div class="pn" style="margin-top:20px"><div class="hd"><i style="background:#2563eb"></i>Billing · Sales Invoices<em style="color:#2563eb">${F(billed)}</em></div><div class="ds">${cnt('inv')} submitted invoices · billing amount, all outstanding</div><div class="two">${it(invs.slice(0,h))}${it(invs.slice(h))}</div></div>

 <!-- ===== 5H EXPENSES · JOURNAL · SALARY SLIPS TABLES ===== -->
 <div class="pfr-row" style="grid-template-columns:1.45fr 1fr 1.1fr">
 <div class="pn"><div class="hd"><i style="background:#f97316"></i>Expenses<em style="color:#ea580c">${F(ex)}</em></div><div class="ds">${cnt('exp')} submitted expense claims</div>
 <table><tr><th>Expense</th><th>Date</th><th>Project</th><th>Category</th><th class=r>Amount</th></tr>${exr.map(([x,p,i])=>`<tr><td class="id" style="color:#ea580c">${x[0]}</td><td>${x[1]}</td><td>${tag(p,i)}</td><td>${x[3].split(' - ')[0]}</td><td class="r"><b>${F(x[2])}</b></td></tr>`).join('')}</table><div class="ft"><div><span>Total Expenses</span><span>${F(ex)}</span></div></div></div>
 <div class="pn"><div class="hd"><i style="background:#0891b2"></i>Journal Entries<em style="color:#0e7490">${F(jv)}</em></div><div class="ds">${cnt('jv')} submitted vouchers</div>
 <table><tr><th>Voucher</th><th>Date</th><th>Project</th><th class=r>Amount</th></tr>${jvr.map(([x,p,i])=>`<tr><td class="id" style="color:#0891b2">${x[0]}</td><td>${x[1]}</td><td>${tag(p,i)}</td><td class="r"><b>${F(x[2])}</b></td></tr>`).join('')}</table><div class="ft"><div><span>Total Journal</span><span>${F(jv)}</span></div></div></div>
 <div class="pn"><div class="hd"><i style="background:#10b981"></i>Salary Slips (Submitted)<em style="color:#059669">${F(sg)}</em></div><div class="ds">${sal.length} slips · gross counted as expense</div>
 <table><tr><th>Slip</th><th>Employee</th><th class=r>Gross</th><th class=r>Deduct.</th><th class=r>Net</th></tr>${sal.map(x=>`<tr><td class="id" style="color:#059669">${x[0].slice(-4)}</td><td>${x[1]}</td><td class="r">${F(x[3])}</td><td class="r m">${F(x[4])}</td><td class="r"><b>${F(x[3]-x[4])}</b></td></tr>`).join('')}</table><div class="ft"><div><span>Total Gross / Net</span><span>${F(sg)} / ${F(sg-sd)}</span></div></div></div></div>`;
 document.getElementById('pfr-lu').textContent='Last refreshed: '+new Date().toLocaleString('en-GB',{dateStyle:'medium',timeStyle:'short'});
}

// ==================================================================
// SECTION 6 — REFRESH BUTTON + PAGE REGISTER
// ==================================================================

function animateNumbers() {          // count-up effect on the big numbers
  document.querySelectorAll('#pfr-app .hb b, #pfr-app .mg b').forEach(el => {
    const txt = el.textContent, n = parseFloat(txt.replace(/,/g, ''));
    if (isNaN(n)) return;
    const pctSign = txt.endsWith('%'), t0 = performance.now();
    (function step(now) {
      const k = Math.min((now - t0) / 1100, 1), e = 1 - Math.pow(1 - k, 3);
      el.textContent = k < 1 ? (pctSign ? (n * e).toFixed(1) + '%' : F(n * e)) : txt;
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  });
}

async function refresh() {
  const btn = document.getElementById('pfr-rb'), app = document.getElementById('pfr-app');
  if (!btn || !app) return;
  btn.classList.add('spin');
  app.innerHTML = '<div class="loading"><i></i><i></i><i></i><div style="margin-top:14px">Loading report…</div></div>';   // page "reloads" from scratch
  try { render(await fetchData()); animateNumbers(); }
  catch (e) {
    console.error(e);
    app.innerHTML = '<div style="padding:40px;text-align:center;color:#be123c">Could not load data. ' + ((e && e.message) || 'See Error Log.') + '</div>';
  }
  finally { setTimeout(() => btn.classList.remove('spin'), 500); }
}

frappe.pages['tareqix-finance-repo'].on_page_load = function (wrapper) {
  const page = frappe.ui.make_app_page({parent: wrapper, title: __('Project-wise Financial Report'), single_column: true});
  if (!document.getElementById('pfr-style')) {
    const st = document.createElement('style'); st.id = 'pfr-style'; st.textContent = PFR_CSS; document.head.appendChild(st);
  }
  page.main.html(PFR_SHELL);
  document.getElementById('pfr-rb').onclick = refresh;     // for a hard browser reload instead, use: () => window.location.reload()
  refresh();
};