import{c as e,n as t,r as n,t as r}from"./createLucideIcon-OJ2RJfvw.js";import{t as i}from"./chevron-left-BMEv9SBh.js";import{t as a}from"./circle-check-2wX1kW2O.js";import{t as o}from"./circle-exclamation-point-DhpEgBfO.js";import{n as s}from"./ThemeToggle-Bf-Tv6qp.js";import{n as c,t as l}from"./AdminLayout-CZnAmkto.js";import{t as u}from"./loader-circle-CQ8Zax6k.js";import{t as ee}from"./lock-keyhole-DeW4QCib.js";import{t as d}from"./pencil-XEWaIYzJ.js";import{t as f}from"./refresh-cw-ibiBgdj1.js";import{t as p}from"./trash-nHXc_uGO.js";import{t as m}from"./user-round-B-CzpH6M.js";import{t as h}from"./users-DWQOuPBb.js";import{Dt as g,Et as te,Ot as _,St as ne,Tt as v,bt as re,dt as y,ft as b,gt as x,pt as S,wt as C}from"./app-BUOc9s6E.js";var w={name:`megaphone`,size:24,node:[[`path`,{d:`M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z`,key:`q8bfy3`}],[`path`,{d:`M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14`,key:`1853fq`}],[`path`,{d:`M8 6v8`,key:`15ugcq`}]]};w.node;var T=r(w),E=e(n(),1),D=t(),O={name:``,email:``,password:``,role:``},k=`w-full rounded-xl border border-[#E8E3D9] bg-white px-3.5 py-3 text-sm text-heading outline-none transition placeholder:text-[#AAA397] focus:border-accent focus:ring-2 focus:ring-primary/20 dark:border-[#393329] dark:bg-[#1C1B18] dark:text-[#FCFBF8] dark:placeholder:text-text`;function ie(e){if(!e)return`—`;let t=new Date(e);return Number.isNaN(t.getTime())?`—`:new Intl.DateTimeFormat(`en-IN`,{day:`2-digit`,month:`short`,year:`numeric`}).format(t)}function A({value:e,duration:t=1200}){let n=Math.max(0,Number(e)||0),[r,i]=(0,E.useState)(0);return(0,E.useEffect)(()=>{let e,r;if(window.matchMedia(`(prefers-reduced-motion: reduce)`).matches||n===0){i(n);return}i(0);let a=o=>{r===void 0&&(r=o);let s=Math.min((o-r)/t,1),c=1-(1-s)**4;i(Math.round(n*c)),s<1&&(e=window.requestAnimationFrame(a))};return e=window.requestAnimationFrame(a),()=>window.cancelAnimationFrame(e)},[n,t]),(0,D.jsx)(D.Fragment,{children:r.toLocaleString(`en-IN`)})}function j({children:e,className:t=``,delay:n=0}){let r=(0,E.useRef)(null),[i,a]=(0,E.useState)(!1);return(0,E.useEffect)(()=>{let e=r.current;if(!e)return;if(window.matchMedia(`(prefers-reduced-motion: reduce)`).matches){a(!0);return}let t=new IntersectionObserver(([e])=>{e.isIntersecting&&(a(!0),t.unobserve(e.target))},{threshold:.06,rootMargin:`0px 0px -25px 0px`});return t.observe(e),()=>t.disconnect()},[]),(0,D.jsx)(`div`,{ref:r,style:{transitionDelay:i?`${n}ms`:`0ms`},className:`${t} account-reveal transform-gpu transition-[opacity,transform,filter] duration-700 ease-out ${i?`translate-y-0 opacity-100 blur-0`:`translate-y-6 opacity-0 blur-[3px]`}`,children:e})}function M({title:e,value:t,description:n,icon:r,href:i,accent:a=`gold`,delay:o=0}){let s=i?v:`div`,c=i?{href:i}:{},l={gold:{border:`hover:border-primary`,icon:`bg-[#F7F1E3] text-[#9A742D] dark:bg-[#342D1F] dark:text-[#DABE63]`,glow:`from-[#F7F1E3]`,number:`text-[#9A742D] dark:text-[#DABE63]`,line:`bg-primary`},blue:{border:`hover:border-blue-300`,icon:`bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-300`,glow:`from-blue-50`,number:`text-blue-700 dark:text-blue-300`,line:`bg-blue-500`},green:{border:`hover:border-emerald-300`,icon:`bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300`,glow:`from-emerald-50`,number:`text-emerald-700 dark:text-emerald-300`,line:`bg-emerald-500`},purple:{border:`hover:border-violet-300`,icon:`bg-violet-50 text-violet-700 dark:bg-violet-950/50 dark:text-violet-300`,glow:`from-violet-50`,number:`text-violet-700 dark:text-violet-300`,line:`bg-violet-500`}},u=l[a]||l.gold;return(0,D.jsx)(j,{delay:o,className:`h-full`,children:(0,D.jsxs)(s,{...c,className:`account-stat-card group relative block h-full overflow-hidden rounded-2xl border border-[#EAE5DB] bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/[0.04] dark:border-[#393329] dark:bg-[#1C1B18] ${u.border}`,children:[(0,D.jsx)(`div`,{className:`pointer-events-none absolute inset-0 bg-gradient-to-br ${u.glow} via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100 dark:opacity-10`}),(0,D.jsxs)(`div`,{className:`relative flex items-start justify-between gap-3`,children:[(0,D.jsxs)(`div`,{className:`min-w-0`,children:[(0,D.jsx)(`p`,{className:`text-sm font-medium text-text dark:text-[#BDB5A4]`,children:e}),(0,D.jsx)(`p`,{className:`mt-3 text-3xl font-bold tracking-tight ${u.number}`,children:(0,D.jsx)(A,{value:t})}),(0,D.jsx)(`p`,{className:`mt-2 text-xs leading-5 text-[#9A9488] dark:text-[#8E8779]`,children:n})]}),(0,D.jsx)(`div`,{className:`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition duration-300 group-hover:rotate-3 group-hover:scale-110 ${u.icon}`,children:(0,D.jsx)(r,{size:21,strokeWidth:1.8})})]}),(0,D.jsx)(`div`,{className:`relative mt-5 h-1 overflow-hidden rounded-full bg-[#F0EDE6] dark:bg-[#393329]`,children:(0,D.jsx)(`div`,{className:`h-full rounded-full transition-all duration-1000 group-hover:w-full ${u.line}`,style:{width:`35%`}})})]})})}function N({statistics:e={}}){let t=Math.max(0,Number(e.users)||0),n=Math.max(0,Number(e.marketing)||0),r=Math.max(0,Number(e.admins)||0),i=t+n+r,a=[{label:`Normal Users`,count:t,color:`#7297D4`,text:`text-blue-600 dark:text-blue-300`},{label:`Marketing Members`,count:n,color:`#43A58A`,text:`text-emerald-600 dark:text-emerald-300`},{label:`Administrators`,count:r,color:`var(--color-primary)`,text:`text-[#9A742D] dark:text-[#DABE63]`}],o=i?t/i*100:0,s=i?(t+n)/i*100:0,c=i?`conic-gradient(#7297D4 0% ${o}%, #43A58A ${o}% ${s}%, #DABE63 ${s}% 100%)`:`#E8E3D9`;return(0,D.jsx)(`div`,{className:`grid grid-cols-1 gap-5 xl:grid-cols-2`,children:(0,D.jsxs)(`div`,{className:`account-analytics-card overflow-hidden rounded-2xl border border-[#EAE5DB] bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg dark:border-[#393329] dark:bg-[#1C1B18] sm:p-6`,children:[(0,D.jsxs)(`div`,{className:`flex items-start justify-between gap-3`,children:[(0,D.jsxs)(`div`,{children:[(0,D.jsx)(`h3`,{className:`font-serif text-xl font-semibold text-heading dark:text-[#FCFBF8]`,children:`Account Distribution`}),(0,D.jsx)(`p`,{className:`mt-1 text-xs text-[#858176] dark:text-[#A9A397]`,children:`Breakdown by account role`})]}),(0,D.jsx)(`div`,{className:`rounded-xl bg-[#F7F1E3] p-2.5 text-[#9A742D] dark:bg-[#342D1F] dark:text-[#DABE63]`,children:(0,D.jsx)(h,{size:19})})]}),(0,D.jsxs)(`div`,{className:`mt-7 flex flex-col items-center gap-7 sm:flex-row sm:justify-around`,children:[(0,D.jsxs)(`div`,{className:`account-chart-shell relative flex h-48 w-48 shrink-0 items-center justify-center`,children:[(0,D.jsx)(`div`,{role:`img`,"aria-label":`Account distribution: ${t} normal users, ${n} marketing members, ${r} administrators`,className:`account-donut h-48 w-48 rounded-full`,style:{background:c}}),(0,D.jsxs)(`div`,{className:`absolute flex h-32 w-32 flex-col items-center justify-center rounded-full border border-[#F0EDE6] bg-white dark:border-[#393329] dark:bg-[#1C1B18]`,children:[(0,D.jsx)(`span`,{className:`text-xs text-[#858176] dark:text-[#A9A397]`,children:`Total accounts`}),(0,D.jsx)(`span`,{className:`mt-1 text-3xl font-bold tracking-tight text-heading dark:text-[#FCFBF8]`,children:(0,D.jsx)(A,{value:i})})]})]}),(0,D.jsx)(`div`,{className:`w-full space-y-5 sm:max-w-[210px]`,children:a.map((e,t)=>{let n=i?Math.round(e.count/i*100):0;return(0,D.jsxs)(`div`,{className:`account-role-row`,children:[(0,D.jsxs)(`div`,{className:`flex items-center justify-between gap-3`,children:[(0,D.jsxs)(`div`,{className:`flex min-w-0 items-center gap-2`,children:[(0,D.jsx)(`span`,{className:`h-3 w-3 shrink-0 rounded-full`,style:{backgroundColor:e.color}}),(0,D.jsx)(`span`,{className:`truncate text-xs text-text dark:text-[#BDB5A4]`,children:e.label})]}),(0,D.jsx)(`span`,{className:`text-sm font-bold ${e.text}`,children:(0,D.jsx)(A,{value:e.count,duration:900})})]}),(0,D.jsx)(`div`,{className:`mt-2 h-1.5 overflow-hidden rounded-full bg-[#F0EDE6] dark:bg-[#393329]`,children:(0,D.jsx)(`div`,{className:`account-progress-fill h-full rounded-full`,style:{width:`${n}%`,backgroundColor:e.color,animationDelay:`${350+t*180}ms`}})}),(0,D.jsxs)(`p`,{className:`mt-1 text-right text-[10px] text-[#9A9488] dark:text-[#8E8779]`,children:[n,`% of accounts`]})]},e.label)})})]})]})})}function P({role:e}){let t={admin:{label:`Administrator`,icon:b,cls:`bg-[#F7F1E3] text-[#8B6928] dark:bg-[#3A3020] dark:text-[#DABE63]`},marketing:{label:`Marketing`,icon:T,cls:`bg-[#EEF1F8] text-[#4A5E8C] dark:bg-[#222A3D] dark:text-[#A9B9E0]`},user:{label:`Normal User`,icon:m,cls:`bg-[#F0F2EF] text-[#5E7160] dark:bg-[#253027] dark:text-[#A9C6AE]`}},{label:n,icon:r,cls:i}=t[e]||t.user;return(0,D.jsxs)(`span`,{className:`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold ${i}`,children:[(0,D.jsx)(r,{size:13}),n]})}function F({onCreate:e}){return(0,D.jsxs)(`div`,{className:`px-5 py-16 text-center`,children:[(0,D.jsx)(`div`,{className:`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F7F1E3] text-accent dark:bg-[#342D1F] dark:text-[#DABE63]`,children:(0,D.jsx)(h,{size:25})}),(0,D.jsx)(`h3`,{className:`mt-4 font-serif text-xl text-heading dark:text-[#FCFBF8]`,children:`No accounts found`}),(0,D.jsx)(`p`,{className:`mx-auto mt-2 max-w-sm text-sm text-[#858176] dark:text-[#A9A397]`,children:`Try changing your search or create a new user, marketing member or administrator.`}),(0,D.jsxs)(`button`,{type:`button`,onClick:e,className:`mt-5 inline-flex items-center gap-2 rounded-xl bg-heading px-4 py-3 text-sm font-semibold text-white transition hover:bg-accent dark:bg-[#DABE63] dark:text-[#171510]`,children:[(0,D.jsx)(s,{size:16}),`Add account`]})]})}function I({users:e,filters:t={},statistics:n={},currentUserId:r}){let{props:w}=g(),A=w.flash||{},[I,L]=(0,E.useState)(!1),[R,z]=(0,E.useState)(null),[B,V]=(0,E.useState)(t.search||``),[H,U]=(0,E.useState)(t.role||`all`),[W,G]=(0,E.useState)(null),[K,q]=(0,E.useState)(null),J=(0,E.useRef)(!0),Y=te({...O});(0,E.useEffect)(()=>{A.success?q({type:`success`,message:A.success}):A.error&&q({type:`error`,message:A.error})},[A.success,A.error]),(0,E.useEffect)(()=>{if(!K)return;let e=window.setTimeout(()=>q(null),4500);return()=>window.clearTimeout(e)},[K]);let X=(e,t)=>{_.get(`/admin/users`,{search:e.trim(),role:t},{preserveState:!0,preserveScroll:!0,replace:!0})};(0,E.useEffect)(()=>{if(J.current){J.current=!1;return}if(B.trim()===(t.search||``))return;let e=window.setTimeout(()=>X(B,H),400);return()=>window.clearTimeout(e)},[B]);let ae=e=>{let t=e.target.value;U(t),X(B,t)},Z=()=>{z(null),Y.clearErrors(),Y.setData({...O}),L(!0)},oe=e=>{z(e),Y.clearErrors(),Y.setData({name:e.name||``,email:e.email||``,password:``,role:e.role||`user`}),L(!0)},Q=()=>{Y.processing||(L(!1),z(null),Y.clearErrors())},se=e=>{e.preventDefault();let t=!R,n=t&&Y.data.role===`marketing`,r={preserveScroll:!0,onSuccess:()=>{if(L(!1),z(null),Y.reset(),n){_.visit(`/admin/marketing-team`);return}q({type:`success`,message:t?`Account created successfully.`:`Account updated successfully.`})}};R?Y.put(`/admin/users/${R.id}`,r):Y.post(`/admin/users`,r)},ce=()=>{V(``),U(`all`),_.get(`/admin/users`,{},{preserveState:!0,preserveScroll:!0,replace:!0})},le=()=>{W&&_.delete(`/admin/users/${W.id}`,{preserveScroll:!0,onSuccess:()=>{q({type:`success`,message:`Account deleted successfully.`}),G(null)},onError:e=>{q({type:`error`,message:e?.message||`The account could not be deleted.`}),G(null)}})},ue=e?.links||[],$=e?.data||[];return(0,D.jsxs)(l,{title:`User Management`,children:[(0,D.jsx)(C,{title:`User Management | JK Sons Admin`}),(0,D.jsxs)(`div`,{className:`min-w-0 space-y-6 pb-8`,children:[(0,D.jsx)(j,{children:(0,D.jsxs)(`section`,{className:`flex flex-col justify-between gap-4 sm:flex-row sm:items-end`,children:[(0,D.jsxs)(`div`,{children:[(0,D.jsxs)(`div`,{className:`mb-3 inline-flex items-center gap-2 rounded-full border border-[#E9DFC8] bg-[#FCF8EF] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.17em] text-[#9A742D] dark:border-[#51452D] dark:bg-[#30291D] dark:text-[#DABE63]`,children:[(0,D.jsx)(c,{size:13}),`Account administration`]}),(0,D.jsx)(`h2`,{className:`font-serif text-3xl font-semibold tracking-tight text-heading dark:text-[#FCFBF8] sm:text-4xl`,children:`User Management`}),(0,D.jsx)(`p`,{className:`mt-2 max-w-2xl text-sm leading-6 text-[#858176] dark:text-[#A9A397]`,children:`Manage user accounts, control administrator access, and keep your JK Sons team organized.`})]}),(0,D.jsxs)(`div`,{className:`flex shrink-0 flex-col gap-2 sm:flex-row`,children:[(0,D.jsxs)(v,{href:`/admin/marketing-team`,className:`inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#E8E3D9] bg-white px-5 text-sm font-semibold text-[#514B40] shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-primary hover:bg-[#FCF8EF] hover:text-[#9A742D] dark:border-[#393329] dark:bg-[#1C1B18] dark:text-[#D4CDBF] dark:hover:bg-[#29261F] dark:hover:text-primary`,children:[(0,D.jsx)(T,{size:17}),`Manage Marketing Team`,(0,D.jsx)(ne,{size:15})]}),(0,D.jsxs)(`button`,{type:`button`,onClick:Z,className:`inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-heading px-5 text-sm font-semibold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-accent dark:bg-[#DABE63] dark:text-[#171510] dark:hover:bg-[#F3E084]`,children:[(0,D.jsx)(s,{size:17}),`Add Account`]})]})]})}),K&&(0,D.jsxs)(`div`,{role:`status`,className:`account-notice flex items-start gap-3 rounded-xl border p-4 ${K.type===`error`?`border-red-200 bg-red-50 text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200`:`border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200`}`,children:[K.type===`error`?(0,D.jsx)(o,{size:18,className:`mt-0.5 shrink-0`}):(0,D.jsx)(a,{size:18,className:`mt-0.5 shrink-0`}),(0,D.jsx)(`p`,{className:`flex-1 text-sm`,children:K.message}),(0,D.jsx)(`button`,{type:`button`,onClick:()=>q(null),"aria-label":`Dismiss notification`,children:(0,D.jsx)(y,{size:16})})]}),(0,D.jsxs)(`div`,{className:`grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4`,children:[(0,D.jsx)(M,{title:`Total Accounts`,value:n.total,description:`Users, marketing and administrators`,icon:h,accent:`gold`,delay:0}),(0,D.jsx)(M,{title:`Normal Users`,value:n.users,description:`Standard account access`,icon:m,accent:`blue`,delay:100}),(0,D.jsx)(M,{title:`Administrators`,value:n.admins,description:`Full admin dashboard access`,icon:b,accent:`purple`,delay:200}),(0,D.jsx)(M,{title:`Marketing Team`,value:n.marketing,description:`Total marketing members`,icon:T,href:`/admin/marketing-team`,accent:`green`,delay:300})]}),(0,D.jsx)(j,{delay:150,children:(0,D.jsx)(N,{statistics:n})}),(0,D.jsx)(j,{delay:150,children:(0,D.jsxs)(`section`,{className:`account-table-card overflow-hidden rounded-2xl border border-[#EAE5DB] bg-white shadow-sm transition-shadow duration-300 hover:shadow-md dark:border-[#393329] dark:bg-[#1C1B18]`,children:[(0,D.jsx)(`div`,{className:`border-b border-[#EEEAE2] p-5 dark:border-[#393329] sm:p-6`,children:(0,D.jsxs)(`div`,{className:`flex flex-col justify-between gap-4 lg:flex-row lg:items-center`,children:[(0,D.jsxs)(`div`,{children:[(0,D.jsx)(`h3`,{className:`font-serif text-xl font-semibold text-heading dark:text-[#FCFBF8]`,children:`Accounts`}),(0,D.jsx)(`p`,{className:`mt-1 text-xs text-[#858176] dark:text-[#A9A397]`,children:`Search accounts and manage access levels.`})]}),(0,D.jsxs)(`form`,{onSubmit:e=>{e.preventDefault(),X(B,H)},className:`flex flex-col gap-2 sm:flex-row`,children:[(0,D.jsxs)(`div`,{className:`relative min-w-0 sm:w-64`,children:[(0,D.jsx)(S,{size:16,className:`absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9A9488]`}),(0,D.jsx)(`input`,{type:`search`,value:B,onChange:e=>V(e.target.value),placeholder:`Search name or email...`,className:`${k} pl-10`})]}),(0,D.jsxs)(`select`,{value:H,onChange:ae,className:`${k} sm:w-44`,children:[(0,D.jsx)(`option`,{value:`all`,children:`All accounts`}),(0,D.jsx)(`option`,{value:`user`,children:`Normal users`}),(0,D.jsx)(`option`,{value:`marketing`,children:`Marketing team`}),(0,D.jsx)(`option`,{value:`admin`,children:`Administrators`})]}),(0,D.jsx)(`button`,{type:`button`,onClick:ce,title:`Reset filters`,className:`inline-flex items-center justify-center rounded-xl border border-[#E8E3D9] px-3 py-3 text-[#858176] transition hover:bg-[#F7F1E3] dark:border-[#393329] dark:text-[#BDB5A4] dark:hover:bg-[#29261F]`,children:(0,D.jsx)(f,{size:15})})]})]})}),(0,D.jsxs)(`div`,{className:`overflow-x-auto`,children:[(0,D.jsxs)(`table`,{className:`w-full min-w-[760px] border-collapse text-left`,children:[(0,D.jsx)(`thead`,{children:(0,D.jsxs)(`tr`,{className:`bg-[#FAF8F3] dark:bg-[#24221D]`,children:[(0,D.jsx)(`th`,{className:`px-5 py-4 text-[10px] font-bold uppercase tracking-[0.15em] text-[#8E8779]`,children:`Account`}),(0,D.jsx)(`th`,{className:`px-5 py-4 text-[10px] font-bold uppercase tracking-[0.15em] text-[#8E8779]`,children:`Role`}),(0,D.jsx)(`th`,{className:`px-5 py-4 text-[10px] font-bold uppercase tracking-[0.15em] text-[#8E8779]`,children:`Joined`}),(0,D.jsx)(`th`,{className:`px-5 py-4 text-right text-[10px] font-bold uppercase tracking-[0.15em] text-[#8E8779]`,children:`Actions`})]})}),(0,D.jsx)(`tbody`,{className:`divide-y divide-[#F0EDE6] dark:divide-[#393329]`,children:$.map((e,t)=>{let n=Number(e.id)===Number(r);return(0,D.jsxs)(`tr`,{style:{animationDelay:`${Math.min(t*45,450)}ms`},className:`account-table-row transition-colors duration-200 hover:bg-[#FCF8EF] dark:hover:bg-[#24221D]`,children:[(0,D.jsx)(`td`,{className:`px-5 py-4`,children:(0,D.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,D.jsx)(`div`,{className:`account-avatar flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E9DFC8] bg-[#F7F1E3] font-semibold text-[#8B6928] dark:border-[#51452D] dark:bg-[#342D1F] dark:text-[#DABE63]`,children:String(e.name||`?`).charAt(0).toUpperCase()}),(0,D.jsxs)(`div`,{className:`min-w-0`,children:[(0,D.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,D.jsx)(`p`,{className:`truncate text-sm font-semibold text-[#29261F] dark:text-[#FCFBF8]`,children:e.name}),n&&(0,D.jsx)(`span`,{className:`rounded-md bg-[#F7F1E3] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-[#8B6928] dark:bg-[#342D1F] dark:text-[#DABE63]`,children:`You`})]}),(0,D.jsxs)(`p`,{className:`mt-1 flex items-center gap-1.5 text-xs text-[#858176] dark:text-[#A9A397]`,children:[(0,D.jsx)(x,{size:12}),e.email]})]})]})}),(0,D.jsx)(`td`,{className:`px-5 py-4`,children:(0,D.jsx)(P,{role:e.role})}),(0,D.jsx)(`td`,{className:`px-5 py-4 text-xs text-text dark:text-[#BDB5A4]`,children:ie(e.created_at)}),(0,D.jsx)(`td`,{className:`px-5 py-4`,children:(0,D.jsxs)(`div`,{className:`flex justify-end gap-2`,children:[(0,D.jsx)(`button`,{type:`button`,onClick:()=>oe(e),title:`Edit account`,className:`inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E8E3D9] text-text transition hover:border-primary hover:bg-[#FCF8EF] hover:text-[#9A742D] dark:border-[#393329] dark:text-[#BDB5A4] dark:hover:bg-[#30291D] dark:hover:text-primary`,children:(0,D.jsx)(d,{size:15})}),(0,D.jsx)(`button`,{type:`button`,onClick:()=>G(e),disabled:n,title:n?`You cannot delete your own account`:`Delete account`,className:`inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#F0DEDA] text-[#B66A5E] transition hover:bg-[#FFF2EF] disabled:cursor-not-allowed disabled:opacity-30 dark:border-[#49302B] dark:text-[#E7A095] dark:hover:bg-[#38221F]`,children:(0,D.jsx)(p,{size:15})})]})})]},e.id)})})]}),$.length===0&&(0,D.jsx)(F,{onCreate:Z})]}),$.length>0&&(0,D.jsxs)(`div`,{className:`flex flex-col justify-between gap-4 border-t border-[#EEEAE2] px-5 py-4 dark:border-[#393329] sm:flex-row sm:items-center`,children:[(0,D.jsxs)(`p`,{className:`text-xs text-[#858176] dark:text-[#A9A397]`,children:[`Showing `,(0,D.jsxs)(`span`,{className:`font-semibold text-[#343129] dark:text-[#FCFBF8]`,children:[e.from||0,`–`,e.to||0]}),` of `,(0,D.jsx)(`span`,{className:`font-semibold text-[#343129] dark:text-[#FCFBF8]`,children:e.total||0}),` accounts`]}),(0,D.jsx)(`div`,{className:`flex flex-wrap items-center gap-1.5`,children:ue.map((e,t)=>{let n=e.label.replace(/&laquo;/g,`«`).replace(/&raquo;/g,`»`).replace(/&amp;/g,`&`).replace(/<[^>]*>/g,``),r=n.toLowerCase().includes(`previous`)||n.includes(`«`),a=n.toLowerCase().includes(`next`)||n.includes(`»`);return(0,D.jsx)(`button`,{type:`button`,disabled:!e.url||e.active,onClick:()=>{e.url&&_.visit(e.url,{preserveScroll:!0,preserveState:!0})},className:`inline-flex h-9 min-w-9 items-center justify-center rounded-lg border px-2.5 text-xs font-medium transition ${e.active?`border-heading bg-heading text-white dark:border-[#DABE63] dark:bg-[#DABE63] dark:text-[#171510]`:`border-[#E8E3D9] text-text hover:border-primary disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#393329] dark:text-[#BDB5A4]`}`,children:r?(0,D.jsx)(i,{size:15}):a?(0,D.jsx)(re,{size:15}):n},`${n}-${t}`)})})]})]})})]}),I&&(0,D.jsx)(`div`,{className:`account-modal-backdrop fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-heading/55 p-4 backdrop-blur-sm`,onMouseDown:e=>{e.target===e.currentTarget&&Q()},children:(0,D.jsxs)(`section`,{role:`dialog`,"aria-modal":`true`,"aria-labelledby":`account-modal-title`,className:`account-modal-panel my-auto w-full max-w-xl overflow-hidden rounded-2xl border border-[#EAE5DB] bg-white shadow-2xl dark:border-[#393329] dark:bg-[#1C1B18]`,children:[(0,D.jsxs)(`div`,{className:`flex items-start justify-between border-b border-[#EEEAE2] p-5 dark:border-[#393329] sm:p-6`,children:[(0,D.jsxs)(`div`,{children:[(0,D.jsx)(`div`,{className:`mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7F1E3] text-accent dark:bg-[#342D1F] dark:text-[#DABE63]`,children:R?(0,D.jsx)(d,{size:18}):(0,D.jsx)(c,{size:18})}),(0,D.jsx)(`h3`,{id:`account-modal-title`,className:`font-serif text-2xl font-semibold text-heading dark:text-[#FCFBF8]`,children:R?`Edit Account`:`Create Account`}),(0,D.jsx)(`p`,{className:`mt-1 text-xs leading-5 text-[#858176] dark:text-[#A9A397]`,children:R?`Update account details and access level.`:`Create a normal user, marketing member, or administrator.`})]}),(0,D.jsx)(`button`,{type:`button`,onClick:Q,disabled:Y.processing,"aria-label":`Close modal`,className:`rounded-lg p-2 text-[#858176] transition hover:bg-[#F7F1E3] dark:hover:bg-[#29261F]`,children:(0,D.jsx)(y,{size:19})})]}),(0,D.jsxs)(`form`,{onSubmit:se,className:`space-y-5 p-5 sm:p-6`,children:[(0,D.jsxs)(`div`,{children:[(0,D.jsx)(`label`,{className:`mb-2 block text-xs font-semibold text-[#514B40] dark:text-[#D4CDBF]`,children:`Full name`}),(0,D.jsx)(`input`,{type:`text`,autoComplete:`name`,value:Y.data.name,onChange:e=>Y.setData(`name`,e.target.value),className:k,placeholder:`Enter full name`,required:!0}),Y.errors.name&&(0,D.jsx)(`p`,{className:`mt-1.5 text-xs text-red-600`,children:Y.errors.name})]}),(0,D.jsxs)(`div`,{children:[(0,D.jsx)(`label`,{className:`mb-2 block text-xs font-semibold text-[#514B40] dark:text-[#D4CDBF]`,children:`Email address`}),(0,D.jsxs)(`div`,{className:`relative`,children:[(0,D.jsx)(x,{size:16,className:`absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9A9488]`}),(0,D.jsx)(`input`,{type:`email`,autoComplete:`email`,value:Y.data.email,onChange:e=>Y.setData(`email`,e.target.value),className:`${k} pl-10`,placeholder:`name@example.com`,required:!0})]}),Y.errors.email&&(0,D.jsx)(`p`,{className:`mt-1.5 text-xs text-red-600`,children:Y.errors.email})]}),(0,D.jsxs)(`div`,{children:[(0,D.jsx)(`label`,{className:`mb-2 block text-xs font-semibold text-[#514B40] dark:text-[#D4CDBF]`,children:`Account role`}),(0,D.jsxs)(`select`,{value:Y.data.role,onChange:e=>Y.setData(`role`,e.target.value),className:k,required:!0,children:[(0,D.jsx)(`option`,{value:``,disabled:!0,children:`--- Select Role ---`}),(0,D.jsx)(`option`,{value:`user`,children:`Normal User`}),(0,D.jsx)(`option`,{value:`admin`,children:`Administrator`})]}),Y.errors.role&&(0,D.jsx)(`p`,{className:`mt-1.5 text-xs text-red-600`,children:Y.errors.role}),(0,D.jsx)(`p`,{className:`mt-2 text-[11px] leading-5 text-[#9A9488] dark:text-[#8E8779]`,children:`Administrators can access protected admin routes. Marketing members can access their marketing workspace.`})]}),(0,D.jsxs)(`div`,{children:[(0,D.jsx)(`label`,{className:`mb-2 block text-xs font-semibold text-[#514B40] dark:text-[#D4CDBF]`,children:R?`New password (optional)`:`Password`}),(0,D.jsxs)(`div`,{className:`relative`,children:[(0,D.jsx)(ee,{size:16,className:`absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9A9488]`}),(0,D.jsx)(`input`,{type:`password`,autoComplete:`new-password`,value:Y.data.password,onChange:e=>Y.setData(`password`,e.target.value),className:`${k} pl-10`,placeholder:R?`Leave blank to keep current password`:`At least 8 characters`,minLength:8,required:!R})]}),Y.errors.password&&(0,D.jsx)(`p`,{className:`mt-1.5 text-xs text-red-600`,children:Y.errors.password})]}),Object.keys(Y.errors).some(e=>![`name`,`email`,`password`,`role`].includes(e))&&(0,D.jsx)(`p`,{className:`text-sm text-red-600`,children:`Please check the submitted details and try again.`}),(0,D.jsxs)(`div`,{className:`flex flex-col-reverse gap-2 border-t border-[#EEEAE2] pt-5 dark:border-[#393329] sm:flex-row sm:justify-end`,children:[(0,D.jsx)(`button`,{type:`button`,onClick:Q,disabled:Y.processing,className:`rounded-xl border border-[#E8E3D9] px-5 py-3 text-sm font-medium text-text transition hover:bg-[#FAF8F2] disabled:opacity-50 dark:border-[#393329] dark:text-[#C1BAAD] dark:hover:bg-[#29261F]`,children:`Cancel`}),(0,D.jsx)(`button`,{type:`submit`,disabled:Y.processing||!Y.data.role,className:`inline-flex items-center justify-center gap-2 rounded-xl bg-heading px-5 py-3 text-sm font-semibold text-white transition hover:bg-accent disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#DABE63] dark:text-[#171510] dark:hover:bg-[#F3E084]`,children:Y.processing?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(u,{size:16,className:`animate-spin`}),`Saving...`]}):(0,D.jsxs)(D.Fragment,{children:[R?(0,D.jsx)(d,{size:15}):(0,D.jsx)(s,{size:16}),R?`Save Changes`:`Create Account`]})})]})]})]})}),W&&(0,D.jsx)(`div`,{className:`account-modal-backdrop fixed inset-0 z-[110] flex items-center justify-center bg-heading/55 p-4 backdrop-blur-sm`,children:(0,D.jsxs)(`section`,{role:`alertdialog`,"aria-modal":`true`,className:`account-modal-panel w-full max-w-md rounded-2xl border border-[#EAE5DB] bg-white p-6 shadow-2xl dark:border-[#393329] dark:bg-[#1C1B18]`,children:[(0,D.jsx)(`div`,{className:`flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF0ED] text-[#B66A5E] dark:bg-[#38221F] dark:text-[#E7A095]`,children:(0,D.jsx)(p,{size:21})}),(0,D.jsx)(`h3`,{className:`mt-4 font-serif text-2xl font-semibold text-heading dark:text-[#FCFBF8]`,children:`Delete account?`}),(0,D.jsxs)(`p`,{className:`mt-2 text-sm leading-6 text-text dark:text-[#BDB5A4]`,children:[`You are about to delete `,(0,D.jsx)(`span`,{className:`font-semibold text-[#343129] dark:text-[#FCFBF8]`,children:W.name}),`. This action cannot be undone.`]}),(0,D.jsxs)(`div`,{className:`mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end`,children:[(0,D.jsx)(`button`,{type:`button`,onClick:()=>G(null),className:`rounded-xl border border-[#E8E3D9] px-4 py-3 text-sm font-medium text-text dark:border-[#393329] dark:text-[#C1BAAD]`,children:`Cancel`}),(0,D.jsxs)(`button`,{type:`button`,onClick:le,className:`inline-flex items-center justify-center gap-2 rounded-xl bg-[#A84F43] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#8D3D33]`,children:[(0,D.jsx)(p,{size:15}),`Delete Account`]})]})]})}),(0,D.jsx)(`style`,{children:`
            
            
/* JK Sons — User Management dashboard animations */

.account-chart-shell {
    animation: accountChartEnter 850ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

.account-donut {
    transform-origin: center;
    animation: accountDonutEnter 1100ms cubic-bezier(0.22, 1, 0.36, 1) both;
    filter: drop-shadow(0 8px 16px rgb(23 21 16 / 10%));
    transition: filter 300ms ease, transform 300ms ease;
}

.account-chart-shell:hover .account-donut {
    transform: scale(1.035) rotate(3deg);
    filter: drop-shadow(0 12px 22px rgb(23 21 16 / 16%));
}

.account-progress-fill {
    transform: scaleX(0);
    transform-origin: left center;
    animation: accountProgressEnter 950ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

.account-analytics-card {
    animation: accountPanelEnter 700ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

.account-role-row {
    animation: accountRoleEnter 650ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

.account-role-row:nth-child(1) {
    animation-delay: 150ms;
}

.account-role-row:nth-child(2) {
    animation-delay: 300ms;
}

.account-role-row:nth-child(3) {
    animation-delay: 450ms;
}

.account-stat-card {
    isolation: isolate;
}

.account-stat-card::after {
    position: absolute;
    inset: 0;
    z-index: -1;
    border-radius: inherit;
    background: linear-gradient(
        125deg,
        rgb(218 190 99 / 12%),
        transparent 48%
    );
    content: "";
    opacity: 0;
    transition: opacity 350ms ease;
    pointer-events: none;
}

.account-stat-card:hover::after {
    opacity: 1;
}

.account-reveal {
    will-change: transform, opacity, filter;
}

.account-table-card {
    animation: accountPanelEnter 750ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

.account-table-row {
    animation: accountRowIn 550ms cubic-bezier(0.22, 1, 0.36, 1) both;
    transform-origin: center;
}

.account-avatar {
    transition: transform 250ms ease, box-shadow 250ms ease;
}

.account-table-row:hover .account-avatar {
    transform: scale(1.08) rotate(-3deg);
    box-shadow: 0 4px 12px rgb(174 134 60 / 14%);
}

.account-notice {
    animation: accountNoticeIn 350ms ease-out both;
}

.account-modal-backdrop {
    animation: accountBackdropIn 220ms ease-out both;
}

.account-modal-panel {
    animation: modalIn 300ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

@keyframes accountChartEnter {
    from {
        opacity: 0;
        transform: translateY(16px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes accountDonutEnter {
    from {
        opacity: 0;
        transform: rotate(-35deg) scale(0.72);
    }
    to {
        opacity: 1;
        transform: rotate(0deg) scale(1);
    }
}

@keyframes accountProgressEnter {
    from {
        transform: scaleX(0);
    }
    to {
        transform: scaleX(1);
    }
}

@keyframes accountPanelEnter {
    from {
        opacity: 0;
        transform: translateY(18px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes accountRoleEnter {
    from {
        opacity: 0;
        transform: translateX(12px);
    }
    to {
        opacity: 1;
        transform: translateX(0);
    }
}

@keyframes accountRowIn {
    from {
        opacity: 0;
        transform: translateY(10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes accountNoticeIn {
    from {
        opacity: 0;
        transform: translateY(-8px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes accountBackdropIn {
    from {
        opacity: 0;
    }
    to {
        opacity: 1;
    }
}

@keyframes modalIn {
    from {
        opacity: 0;
        transform: translateY(18px) scale(0.97);
        filter: blur(4px);
    }
    to {
        opacity: 1;
        transform: translateY(0) scale(1);
        filter: blur(0);
    }
}

@media (prefers-reduced-motion: reduce) {
    .account-chart-shell,
    .account-donut,
    .account-progress-fill,
    .account-reveal,
    .account-analytics-card,
    .account-role-row,
    .account-table-card,
    .account-table-row,
    .account-notice,
    .account-modal-backdrop,
    .account-modal-panel {
        animation: none !important;
        transition: none !important;
        transform: none !important;
        filter: none !important;
        opacity: 1 !important;
        will-change: auto;
    }
}

`})]})}export{I as default};