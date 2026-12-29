import{c as e,n as t,r as n}from"./createLucideIcon-OJ2RJfvw.js";import{t as r}from"./arrow-left-CD8l-HXf.js";import{t as i}from"./arrow-right-BonBHwLP.js";import{n as a,t as o}from"./newspaper-BWHbRoZp.js";import{t as s}from"./check-Ci2dvj9K.js";import{t as c}from"./clock-3-eUPF1Q_x.js";import{i as l,r as u}from"./ThemeToggle-Bf-Tv6qp.js";import{t as d}from"./AdminLayout-CZnAmkto.js";import{n as f,r as p,t as m}from"./RichTextEditor-BTLAHgiI.js";import{Et as h,Tt as g,dt as _,pt as v,wt as y}from"./app-BUOc9s6E.js";var b=e(n(),1),x=t(),S=()=>{let e=new Date;return e.setMinutes(e.getMinutes()-e.getTimezoneOffset()),e.toISOString().slice(0,16)},C=`mt-2 w-full rounded-xl border border-[#E5E0D5] bg-white px-4 py-3 text-sm text-[#211F19] outline-none transition placeholder:text-[#B2ADA2] hover:border-[#C8B98E] focus:border-[#B89A55] focus:ring-2 focus:ring-[#B89A55]/10`,w=`block text-[11px] font-semibold uppercase tracking-[0.15em] text-text`;function T({number:e,title:t,description:n,icon:r}){return(0,x.jsxs)(`div`,{className:`mb-7 flex items-start gap-4`,children:[(0,x.jsx)(`div`,{className:`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E9DFC5] bg-[#FBF7EC] text-accent`,children:(0,x.jsx)(r,{size:19,strokeWidth:1.6})}),(0,x.jsxs)(`div`,{className:`min-w-0 flex-1`,children:[(0,x.jsxs)(`div`,{className:`mb-1 flex flex-wrap items-center gap-2`,children:[(0,x.jsx)(`span`,{className:`text-[10px] font-semibold tracking-[0.18em] text-[#B89A55]`,children:e}),(0,x.jsx)(`h2`,{className:`font-['Cormorant_Garamond',Georgia,serif] text-2xl text-[#211F19] sm:text-[28px]`,children:t})]}),(0,x.jsx)(`p`,{className:`text-sm leading-6 text-[#898479]`,children:n})]})]})}function E({message:e}){return e?(0,x.jsxs)(`p`,{className:`mt-2 flex items-center gap-1.5 text-xs text-red-600`,children:[(0,x.jsx)(_,{size:13}),e]}):null}function D({value:e,max:t}){let n=e?.length||0;return(0,x.jsxs)(`p`,{className:`mt-2 text-right text-[11px] ${n>=t?`text-amber-700`:`text-[#A09A8E]`}`,children:[n,`/`,t,` characters`]})}function O(){let{data:e,setData:t,post:n,processing:O,errors:k}=h({title:``,excerpt:``,content:``,category:`News`,author:`JK Sons`,status:`draft`,published_at:``,featured_image:null,seo_title:``,seo_description:``,seo_keywords:``}),[A,j]=(0,b.useState)(null),[M,N]=(0,b.useState)(``);(0,b.useEffect)(()=>()=>{A&&URL.revokeObjectURL(A)},[A]);let P=e=>{let n=e.target.files?.[0];n&&(A&&URL.revokeObjectURL(A),t(`featured_image`,n),j(URL.createObjectURL(n)),N(n.name))},F=()=>{A&&URL.revokeObjectURL(A),j(null),N(``),t(`featured_image`,null)},I=t=>{t.preventDefault(),!(e.status===`scheduled`&&(!e.published_at||new Date(e.published_at).getTime()<=Date.now()))&&n(`/admin/blogs`,{forceFormData:!0,preserveScroll:!0})},L=e.seo_title?.trim()||e.title?.trim()||`Your Blog Title`,R=e.seo_description?.trim()||e.excerpt?.trim()||`Your article description will appear here. Add a concise summary to help readers understand your story.`,z=e.title.trim().toLowerCase().replace(/[^a-z0-9\s-]/g,``).replace(/\s+/g,`-`).replace(/-+/g,`-`)||`your-article`,B=e.status!==`scheduled`||e.published_at&&new Date(e.published_at).getTime()>Date.now();return(0,x.jsxs)(d,{title:`Create Blog`,children:[(0,x.jsx)(y,{title:`Create Blog | JK Sons Admin`}),(0,x.jsxs)(`div`,{className:`jk-blog-create-page min-h-screen bg-[#F8F7F3] text-[#211F19] transition-colors duration-300`,children:[(0,x.jsxs)(`div`,{className:`mb-7 flex flex-wrap items-center justify-between gap-4`,children:[(0,x.jsxs)(`div`,{children:[(0,x.jsxs)(`div`,{className:`mb-3 flex items-center gap-2 text-xs text-[#8D877A]`,children:[(0,x.jsx)(u,{size:14}),(0,x.jsx)(g,{href:`/admin/dashboard`,className:`transition hover:text-accent`,children:`Dashboard`}),(0,x.jsx)(`span`,{children:`/`}),(0,x.jsx)(g,{href:`/admin/blogs`,className:`transition hover:text-accent`,children:`Blogs`}),(0,x.jsx)(`span`,{children:`/`}),(0,x.jsx)(`span`,{className:`text-[#211F19]`,children:`Create`})]}),(0,x.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,x.jsx)(`div`,{className:`flex h-12 w-12 items-center justify-center rounded-2xl bg-[#211F19] text-[#E3CC8D]`,children:(0,x.jsx)(o,{size:21,strokeWidth:1.5})}),(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`h1`,{className:`font-['Cormorant_Garamond',Georgia,serif] text-3xl sm:text-4xl`,children:`Create an article`}),(0,x.jsx)(`p`,{className:`mt-1 text-sm text-[#8D877A]`,children:`Craft your next story for the JK Sons journal.`})]})]})]}),(0,x.jsxs)(g,{href:`/admin/blogs`,className:`inline-flex items-center gap-2 rounded-full border border-secondary bg-white px-5 py-3 text-sm text-[#555147] transition hover:border-[#B89A55] hover:text-accent`,children:[(0,x.jsx)(r,{size:15}),`All articles`]})]}),(0,x.jsxs)(`div`,{className:`relative mb-8 overflow-hidden rounded-3xl bg-[#211F19] px-6 py-7 text-white sm:px-9 sm:py-9`,children:[(0,x.jsx)(`div`,{className:`pointer-events-none absolute -right-12 -top-24 h-64 w-64 rounded-full border border-primary/20`}),(0,x.jsx)(`div`,{className:`pointer-events-none absolute -right-1 -top-12 h-48 w-48 rounded-full border border-primary/20`}),(0,x.jsxs)(`div`,{className:`relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center`,children:[(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`p`,{className:`mb-3 flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-primary`,children:`The JK Sons Journal`}),(0,x.jsxs)(`h2`,{className:`max-w-2xl font-['Cormorant_Garamond',Georgia,serif] text-3xl leading-tight sm:text-4xl`,children:[`Every great story deserves`,(0,x.jsx)(`span`,{className:`block italic text-primary`,children:`a brilliant presentation.`})]})]}),(0,x.jsxs)(`div`,{className:`flex items-center gap-3 self-start rounded-2xl border border-white/10 bg-white/5 px-4 py-3 sm:self-auto`,children:[(0,x.jsx)(c,{size:18,className:`text-primary`}),(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`p`,{className:`text-xs text-white/60`,children:`Current status`}),(0,x.jsx)(`p`,{className:`mt-0.5 text-sm capitalize text-white`,children:e.status===`published`?`Ready to publish`:e.status===`scheduled`?`Scheduled publishing`:`Draft in progress`})]})]})]})]}),(0,x.jsx)(`form`,{onSubmit:I,children:(0,x.jsxs)(`div`,{className:`grid items-start gap-7 xl:grid-cols-[minmax(0,1fr)_330px]`,children:[(0,x.jsxs)(`div`,{className:`min-w-0 space-y-7`,children:[(0,x.jsxs)(`section`,{className:`rounded-3xl border border-[#E8E4DA] bg-white p-5 shadow-[0_4px_25px_rgba(38,32,20,0.025)] sm:p-8`,children:[(0,x.jsx)(T,{number:`01`,title:`Article details`,description:`Set the foundation for your story.`,icon:l}),(0,x.jsxs)(`div`,{className:`space-y-6`,children:[(0,x.jsxs)(`div`,{children:[(0,x.jsxs)(`label`,{className:w,children:[`Article title`,(0,x.jsx)(`span`,{className:`ml-1 text-[#B89A55]`,children:`*`})]}),(0,x.jsx)(`input`,{type:`text`,value:e.title,onChange:e=>t(`title`,e.target.value),maxLength:255,required:!0,placeholder:`e.g. The Art of Natural Diamond Craftsmanship`,className:`${C} py-4 text-base`}),(0,x.jsx)(E,{message:k.title})]}),(0,x.jsxs)(`div`,{className:`grid gap-5 sm:grid-cols-2`,children:[(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`label`,{className:w,children:`Category`}),(0,x.jsx)(`input`,{type:`text`,value:e.category,onChange:e=>t(`category`,e.target.value),className:C,placeholder:`News`}),(0,x.jsx)(E,{message:k.category})]}),(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`label`,{className:w,children:`Author`}),(0,x.jsx)(`input`,{type:`text`,value:e.author,onChange:e=>t(`author`,e.target.value),className:C,placeholder:`JK Sons`}),(0,x.jsx)(E,{message:k.author})]})]}),(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`label`,{className:w,children:`Short description`}),(0,x.jsx)(`textarea`,{rows:4,value:e.excerpt,onChange:e=>t(`excerpt`,e.target.value),maxLength:1e3,placeholder:`Introduce your story in a few engaging sentences...`,className:`${C} resize-y leading-7`}),(0,x.jsxs)(`div`,{className:`flex items-start justify-between gap-3`,children:[(0,x.jsx)(E,{message:k.excerpt}),(0,x.jsxs)(`span`,{className:`mt-2 shrink-0 text-[11px] text-[#A09A8E]`,children:[e.excerpt.length,`/1000`]})]})]})]})]}),(0,x.jsxs)(`section`,{className:`rounded-3xl border border-[#E8E4DA] bg-white p-5 shadow-[0_4px_25px_rgba(38,32,20,0.025)] sm:p-8`,children:[(0,x.jsx)(T,{number:`02`,title:`Your story`,description:`Write, format and refine your editorial content.`,icon:o}),(0,x.jsxs)(`div`,{className:`min-w-0`,children:[(0,x.jsx)(m,{value:e.content,onChange:e=>t(`content`,e)}),(0,x.jsx)(E,{message:k.content})]})]}),(0,x.jsxs)(`section`,{className:`rounded-3xl border border-[#E8E4DA] bg-white p-5 shadow-[0_4px_25px_rgba(38,32,20,0.025)] sm:p-8`,children:[(0,x.jsx)(T,{number:`03`,title:`Search visibility`,description:`Customize how your article may appear in search results.`,icon:v}),(0,x.jsxs)(`div`,{className:`mb-7 rounded-2xl border border-[#E8E4DA] bg-background p-5 sm:p-6`,children:[(0,x.jsxs)(`div`,{className:`mb-4 flex items-center justify-between gap-3`,children:[(0,x.jsx)(`span`,{className:`text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8D877A]`,children:`Live search preview`}),(0,x.jsxs)(`span`,{className:`inline-flex items-center gap-1.5 rounded-full border border-[#E4E0D5] bg-white px-2.5 py-1 text-[10px] text-[#797467]`,children:[(0,x.jsx)(`span`,{className:`h-1.5 w-1.5 rounded-full bg-[#7A9C70]`}),`Preview`]})]}),(0,x.jsxs)(`div`,{className:`mb-2 flex items-center gap-3`,children:[(0,x.jsx)(`div`,{className:`flex h-8 w-8 items-center justify-center rounded-full border border-[#E6E0D3] bg-white text-accent`,children:(0,x.jsx)(v,{size:15})}),(0,x.jsxs)(`div`,{className:`min-w-0`,children:[(0,x.jsx)(`p`,{className:`text-sm text-[#33332F]`,children:`JK Sons`}),(0,x.jsxs)(`p`,{className:`truncate text-xs text-[#777B80]`,children:[`jk-son.com › blogs › `,z]})]})]}),(0,x.jsx)(`h3`,{className:`break-words text-xl leading-7 text-[#1A0DAB]`,children:L}),(0,x.jsx)(`p`,{className:`mt-2 break-words text-sm leading-6 text-[#565B61]`,children:R}),(0,x.jsx)(`div`,{className:`mt-4 border-t border-[#E9E4D9] pt-3`,children:(0,x.jsx)(`p`,{className:`text-[10px] leading-5 text-[#9B9588]`,children:`This is an approximate preview. Actual search results may differ.`})})]}),(0,x.jsxs)(`div`,{className:`space-y-6`,children:[(0,x.jsxs)(`div`,{children:[(0,x.jsxs)(`div`,{className:`flex items-center justify-between gap-3`,children:[(0,x.jsx)(`label`,{className:w,children:`SEO title`}),(0,x.jsx)(`span`,{className:`text-[10px] text-[#A09A8E]`,children:`Recommended: around 50–60 characters`})]}),(0,x.jsx)(`input`,{type:`text`,value:e.seo_title,onChange:e=>t(`seo_title`,e.target.value),maxLength:255,placeholder:`Leave blank to use the article title`,className:C}),(0,x.jsx)(D,{value:e.seo_title,max:255}),(0,x.jsx)(E,{message:k.seo_title})]}),(0,x.jsxs)(`div`,{children:[(0,x.jsxs)(`div`,{className:`flex items-center justify-between gap-3`,children:[(0,x.jsx)(`label`,{className:w,children:`Meta description`}),(0,x.jsx)(`span`,{className:`text-[10px] text-[#A09A8E]`,children:`Aim for 150–160 characters`})]}),(0,x.jsx)(`textarea`,{rows:3,value:e.seo_description,onChange:e=>t(`seo_description`,e.target.value),maxLength:1e3,placeholder:`Summarize your article for potential readers...`,className:`${C} resize-y leading-6`}),(0,x.jsx)(D,{value:e.seo_description,max:1e3}),(0,x.jsx)(E,{message:k.seo_description})]}),(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`label`,{className:w,children:`SEO keywords`}),(0,x.jsx)(`input`,{type:`text`,value:e.seo_keywords,onChange:e=>t(`seo_keywords`,e.target.value),maxLength:500,placeholder:`natural diamonds, diamond craftsmanship`,className:C}),(0,x.jsx)(`p`,{className:`mt-2 text-xs leading-5 text-[#969083]`,children:`Separate keywords with commas. Google does not use the meta keywords tag for web ranking.`}),(0,x.jsx)(E,{message:k.seo_keywords})]})]})]})]}),(0,x.jsxs)(`aside`,{className:`space-y-6 xl:sticky xl:top-6`,children:[(0,x.jsxs)(`section`,{className:`overflow-hidden rounded-3xl border border-[#E8E4DA] bg-white shadow-[0_4px_25px_rgba(38,32,20,0.025)]`,children:[(0,x.jsxs)(`div`,{className:`border-b border-[#EEEAE1] px-6 py-5`,children:[(0,x.jsx)(`h2`,{className:`font-['Cormorant_Garamond',Georgia,serif] text-2xl`,children:`Publishing`}),(0,x.jsx)(`p`,{className:`mt-1 text-xs text-[#8D877A]`,children:`Control when your article goes live.`})]}),(0,x.jsxs)(`div`,{className:`space-y-5 p-6`,children:[(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`label`,{className:w,children:`Publication status`}),(0,x.jsxs)(`select`,{value:e.status,onChange:e=>t(`status`,e.target.value),className:C,children:[(0,x.jsx)(`option`,{value:`draft`,children:`Save as draft`}),(0,x.jsx)(`option`,{value:`published`,children:`Publish now`}),(0,x.jsx)(`option`,{value:`scheduled`,children:`Schedule for later`})]}),(0,x.jsx)(E,{message:k.status})]}),(0,x.jsx)(`div`,{className:`rounded-2xl border border-[#E9E1CE] bg-[#FBF8F0] p-4`,children:(0,x.jsxs)(`div`,{className:`flex items-start gap-3`,children:[(0,x.jsx)(a,{size:18,className:`mt-0.5 shrink-0 text-accent`}),(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`p`,{className:`text-sm font-medium text-[#373227]`,children:e.status===`published`?`Publish immediately`:e.status===`scheduled`?`Scheduled release`:`Keep it in drafts`}),(0,x.jsx)(`p`,{className:`mt-1 text-xs leading-5 text-[#898273]`,children:e.status===`published`?`Your article will be published according to your backend publishing logic.`:e.status===`scheduled`?`Choose a future date and time below.`:`Your article will remain unpublished until you choose to publish it.`})]})]})}),e.status===`scheduled`&&(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`label`,{className:w,children:`Publication date & time`}),(0,x.jsx)(`input`,{type:`datetime-local`,value:e.published_at,min:S(),required:!0,onChange:e=>t(`published_at`,e.target.value),className:C}),(0,x.jsx)(`p`,{className:`mt-2 text-xs leading-5 text-[#969083]`,children:`Select a future time for your article.`}),(0,x.jsx)(E,{message:k.published_at}),!B&&(0,x.jsx)(`p`,{className:`mt-2 text-xs text-red-600`,children:`Choose a date and time in the future.`})]}),(0,x.jsxs)(`div`,{className:`border-t border-[#EEEAE1] pt-5`,children:[(0,x.jsx)(`button`,{type:`submit`,disabled:O||!B,className:`flex w-full items-center justify-center gap-2 rounded-full bg-[#211F19] px-5 py-4 text-sm font-medium text-white transition hover:bg-accent disabled:cursor-not-allowed disabled:opacity-50`,children:O?(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(`span`,{className:`h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white`}),`Saving article...`]}):(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(s,{size:16}),O?`Saving article...`:e.status===`scheduled`?`Schedule article`:e.status===`published`?`Publish article`:`Save as draft`,(0,x.jsx)(i,{size:15})]})}),(0,x.jsx)(g,{href:`/admin/blogs`,className:`mt-3 flex w-full items-center justify-center rounded-full border border-[#E5E0D5] px-5 py-3.5 text-sm text-[#6F6A5F] transition hover:border-[#B89A55] hover:text-accent`,children:`Cancel`})]})]})]}),(0,x.jsxs)(`section`,{className:`rounded-3xl border border-[#E8E4DA] bg-white p-6 shadow-[0_4px_25px_rgba(38,32,20,0.025)]`,children:[(0,x.jsxs)(`div`,{className:`mb-5`,children:[(0,x.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,x.jsx)(p,{size:17,className:`text-accent`}),(0,x.jsx)(`h2`,{className:`font-['Cormorant_Garamond',Georgia,serif] text-2xl`,children:`Featured image`})]}),(0,x.jsx)(`p`,{className:`mt-1 text-xs leading-5 text-[#8D877A]`,children:`The visual cover for your article and social sharing preview.`})]}),(0,x.jsxs)(`label`,{className:`group relative flex min-h-[190px] cursor-pointer items-center justify-center overflow-hidden rounded-2xl border border-dashed border-[#D9D1BF] bg-background transition hover:border-[#B89A55]`,children:[A?(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(`img`,{src:A,alt:`Featured image preview`,className:`absolute inset-0 h-full w-full object-cover`}),(0,x.jsx)(`div`,{className:`absolute inset-0 bg-black/0 transition group-hover:bg-black/30`}),(0,x.jsxs)(`div`,{className:`absolute bottom-3 left-3 right-3 flex items-center gap-2 rounded-xl bg-white/95 px-3 py-2 opacity-0 shadow-sm transition group-hover:opacity-100`,children:[(0,x.jsx)(f,{size:14,className:`shrink-0 text-accent`}),(0,x.jsx)(`span`,{className:`truncate text-xs text-[#373227]`,children:`Change image`})]})]}):(0,x.jsxs)(`div`,{className:`px-4 py-8 text-center`,children:[(0,x.jsx)(`div`,{className:`mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E9DFC5] bg-white text-accent`,children:(0,x.jsx)(f,{size:21})}),(0,x.jsx)(`p`,{className:`mt-4 text-sm font-medium text-[#373227]`,children:`Upload a cover image`}),(0,x.jsx)(`p`,{className:`mt-1 text-xs leading-5 text-[#969083]`,children:`Click to browse your files`})]}),(0,x.jsx)(`input`,{type:`file`,accept:`image/jpeg,image/png,image/webp,image/avif`,className:`sr-only`,onChange:P})]}),M&&(0,x.jsxs)(`div`,{className:`mt-3 flex items-center gap-2 rounded-xl bg-[#F8F7F3] p-3`,children:[(0,x.jsx)(p,{size:15,className:`shrink-0 text-accent`}),(0,x.jsx)(`span`,{className:`min-w-0 flex-1 truncate text-xs text-[#625D52]`,children:M}),(0,x.jsx)(`button`,{type:`button`,onClick:F,className:`rounded-full p-1.5 text-[#8D877A] transition hover:bg-white hover:text-red-600`,"aria-label":`Remove selected image`,children:(0,x.jsx)(_,{size:14})})]}),(0,x.jsx)(`p`,{className:`mt-3 text-[11px] leading-5 text-[#969083]`,children:`JPG, PNG, WEBP or AVIF. Use a high-quality landscape image for the best presentation.`}),(0,x.jsx)(E,{message:k.featured_image})]}),(0,x.jsxs)(`section`,{className:`rounded-3xl border border-[#E8E4DA] bg-white p-6`,children:[(0,x.jsx)(`p`,{className:`mb-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-accent`,children:`Before publishing`}),(0,x.jsx)(`div`,{className:`space-y-3`,children:[{label:`Article title`,complete:!!e.title.trim()},{label:`Short description`,complete:!!e.excerpt.trim()},{label:`Article content`,complete:!!e.content.replace(/<[^>]*>/g,``).trim()},{label:`Featured image`,complete:!!e.featured_image},{label:`SEO description`,complete:!!(e.seo_description.trim()||e.excerpt.trim())}].map(e=>(0,x.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,x.jsx)(`span`,{className:`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${e.complete?`bg-[#E8F0E5] text-[#5D8051]`:`border border-[#E5E0D5] text-[#B1AA9C]`}`,children:e.complete?(0,x.jsx)(s,{size:12}):(0,x.jsx)(`span`,{className:`h-1 w-1 rounded-full bg-current`})}),(0,x.jsx)(`span`,{className:`text-xs ${e.complete?`text-[#49463E]`:`text-[#969083]`}`,children:e.label})]},e.label))})]})]})]})})]}),(0,x.jsx)(`style`,{children:`
    /* ==========================================
       JK SONS CREATE BLOG
       Shared light/dark theme support
    ========================================== */

    .jk-blog-create-page {
        color-scheme: light;
        transition: background-color 250ms ease, color 250ms ease;
    }

    /* Main page */
    .dark .jk-blog-create-page {
        background-color: #11131b !important;
        color: #eee9dc !important;
        color-scheme: dark;
    }

    /* Cards and editor sections */
    .dark .jk-blog-create-page [class*="bg-white"],
    .dark .jk-blog-create-page [class*="bg-background"] {
        background-color: #1b1e29 !important;
    }

    .dark .jk-blog-create-page [class*="bg-[#F8F7F3]"] {
        background-color: #171a23 !important;
    }

    .dark .jk-blog-create-page [class*="bg-[#FBF8F0]"],
    .dark .jk-blog-create-page [class*="bg-[#FBF7EC]"] {
        background-color: #29271f !important;
    }

    /* Keep the editorial banner dark in both themes */
    .dark .jk-blog-create-page [class*="bg-[#211F19]"] {
        background-color: #211f19 !important;
    }

    /* Headings and primary text */
    .dark .jk-blog-create-page [class*="text-[#211F19]"],
    .dark .jk-blog-create-page [class*="text-[#373227]"],
    .dark .jk-blog-create-page [class*="text-[#49463E]"],
    .dark .jk-blog-create-page [class*="text-[#555147]"],
    .dark .jk-blog-create-page [class*="text-[#625D52]"] {
        color: #eee9dc !important;
    }

    /* Supporting text */
    .dark .jk-blog-create-page [class*="text-text"],
    .dark .jk-blog-create-page [class*="text-[#898479]"],
    .dark .jk-blog-create-page [class*="text-[#8D877A]"],
    .dark .jk-blog-create-page [class*="text-[#898273]"],
    .dark .jk-blog-create-page [class*="text-[#969083]"],
    .dark .jk-blog-create-page [class*="text-[#A09A8E]"],
    .dark .jk-blog-create-page [class*="text-[#B2ADA2]"],
    .dark .jk-blog-create-page [class*="text-[#6F6A5F]"] {
        color: #aaa797 !important;
    }

    /* Borders and separators */
    .dark .jk-blog-create-page [class*="border-[#E8E4DA]"],
    .dark .jk-blog-create-page [class*="border-[#E5E0D5]"],
    .dark .jk-blog-create-page [class*="border-[#EEEAE1]"],
    .dark .jk-blog-create-page [class*="border-[#E9E1CE]"],
    .dark .jk-blog-create-page [class*="border-secondary"],
    .dark .jk-blog-create-page [class*="border-[#D9D1BF]"],
    .dark .jk-blog-create-page [class*="border-[#E6E0D3]"],
    .dark .jk-blog-create-page [class*="border-[#E9E4D9]"] {
        border-color: #373a46 !important;
    }

    /* Form fields */
    .dark .jk-blog-create-page input:not([type="file"]),
    .dark .jk-blog-create-page textarea,
    .dark .jk-blog-create-page select {
        background-color: #20232e !important;
        color: #eee9dc !important;
        border-color: #414452 !important;
    }

    .dark .jk-blog-create-page input::placeholder,
    .dark .jk-blog-create-page textarea::placeholder {
        color: #888b99 !important;
    }

    .dark .jk-blog-create-page select option {
        background-color: #20232e;
        color: #eee9dc;
    }

    .dark .jk-blog-create-page input:focus,
    .dark .jk-blog-create-page textarea:focus,
    .dark .jk-blog-create-page select:focus {
        border-color: #b89a55 !important;
        --tw-ring-color: rgb(184 154 85 / 15%);
    }

    /* Labels and gold section icons */
    .dark .jk-blog-create-page [class*="bg-[#FBF7EC"]],
    .dark .jk-blog-create-page [class*="bg-[#E9DFC5]"] {
        color: #dabe63;
    }

    /* Search result preview */
    .dark .jk-blog-create-page [class*="text-[#33332F]"],
    .dark .jk-blog-create-page [class*="text-[#565B61]"] {
        color: #c9cbd4 !important;
    }

    .dark .jk-blog-create-page [class*="text-[#1A0DAB]"] {
        color: #a9b9ff !important;
    }

    .dark .jk-blog-create-page [class*="bg-[#E4E0D5]"] {
        background-color: #272a35 !important;
    }

    /* Image upload area */
    .dark .jk-blog-create-page [class*="border-[#D9D1BF]"] {
        background-color: #20232e !important;
    }

    .dark .jk-blog-create-page [class*="bg-[#F8F7F3]"] {
        background-color: #222530 !important;
    }

    /* Checklist states */
    .dark .jk-blog-create-page [class*="bg-[#E8F0E5]"] {
        background-color: #26382b !important;
        color: #a6d39b !important;
    }

    /* Buttons */
    .dark .jk-blog-create-page form button[type="submit"] {
        background-color: #b89a55 !important;
        color: #17150f !important;
    }

    .dark .jk-blog-create-page form button[type="submit"]:hover {
        background-color: #dabe63 !important;
    }

    /* Secondary links and buttons */
    .dark .jk-blog-create-page a[class*="bg-white"],
    .dark .jk-blog-create-page a[class*="border-secondary"] {
        background-color: #20232e !important;
        border-color: #414452 !important;
        color: #e8dfca !important;
    }

    .dark .jk-blog-create-page a:hover {
        border-color: #b89a55;
    }

    .dark .jk-blog-create-page button[class*="hover:bg-white"]:hover {
        background-color: #2b2e3a !important;
    }

    /* RichTextEditor compatibility */
    .dark .jk-blog-create-page [contenteditable="true"] {
        color: #eee9dc;
        caret-color: #dabe63;
    }

    .dark .jk-blog-create-page [contenteditable="true"]::placeholder {
        color: #888b99;
    }

    .dark .jk-blog-create-page .ProseMirror {
        color: #eee9dc;
    }

    .dark .jk-blog-create-page .ProseMirror p.is-editor-empty:first-child::before {
        color: #888b99;
    }

    /* Smooth transitions */
    .jk-blog-create-page section,
    .jk-blog-create-page input,
    .jk-blog-create-page textarea,
    .jk-blog-create-page select,
    .jk-blog-create-page a,
    .jk-blog-create-page button {
        transition-property: color, background-color, border-color, box-shadow;
        transition-duration: 200ms;
    }

    @media (prefers-reduced-motion: reduce) {
        .jk-blog-create-page,
        .jk-blog-create-page section,
        .jk-blog-create-page input,
        .jk-blog-create-page textarea,
        .jk-blog-create-page select,
        .jk-blog-create-page a,
        .jk-blog-create-page button {
            transition: none !important;
        }
    }
                `})]})}export{O as default};