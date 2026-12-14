import{A as e,F as t,G as n,H as r,I as i,J as a,L as o,P as s,R as c,S as l,W as u,X as d,Y as f,_ as p,a as m,b as h,f as g,g as _,h as v,m as ee,n as y,p as b,s as x,w as S,y as C}from"./B-o-oPVW.js";import"./DIV91C8N.js";import"./xihTtKlq.js";import"./CCP_yzT4.js";var w=d({default:()=>N,metadata:()=>T}),T={title:`Building a Modern Portfolio with SvelteKit`,slug:`building-modern-portfolio-sveltekit`,date:`2025-11-20`,excerpt:`Learn how I built my portfolio using SvelteKit, TailwindCSS, and modern web development practices for optimal performance.`,updated:`2026-12-14`,status:`published`,tags:[`svelte`,`web-dev`,`portfolio`],category:`engineering`},{title:E,slug:D,date:te,excerpt:O,updated:ne,status:k,tags:A,category:j}=T,M=C(`<p>Creating a portfolio website is an essential step for any developer. In this post, I’ll share how I built my portfolio using <strong>SvelteKit</strong> and the lessons I learned along the way.</p> <h2 id="why-sveltekit"><a aria-hidden="true" tabindex="-1" href="#why-sveltekit"><span class="icon icon-link"></span></a>Why SvelteKit?</h2> <p>SvelteKit offers several advantages for building a portfolio:</p> <ul><li><strong>Performance</strong>: Svelte compiles to vanilla JavaScript, resulting in smaller bundle sizes</li> <li><strong>Developer Experience</strong>: Intuitive syntax and built-in features like routing</li> <li><strong>SEO-Friendly</strong>: Server-side rendering out of the box</li> <li><strong>Static Site Generation</strong>: Perfect for portfolios that don’t need dynamic data</li></ul> <h2 id="key-features"><a aria-hidden="true" tabindex="-1" href="#key-features"><span class="icon icon-link"></span></a>Key Features</h2> <h3 id="1-fade-in-sections"><a aria-hidden="true" tabindex="-1" href="#1-fade-in-sections"><span class="icon icon-link"></span></a>1. Fade-in Sections</h3> <p>Below-the-fold sections are wrapped in a small <code>LazyLoad</code> component:</p> <pre class="language-javascript"></pre> <p>All content is still rendered in the prerendered HTML, so search engines and readers without JavaScript see everything. In the browser, sections that start below the fold fade in when they scroll into view, using an <code>IntersectionObserver</code>.</p> <h3 id="2-image-optimization"><a aria-hidden="true" tabindex="-1" href="#2-image-optimization"><span class="icon icon-link"></span></a>2. Image Optimization</h3> <p>Using <code>vite-imagetools</code> (registered as a Vite plugin), images are resized and converted at build time:</p> <pre class="language-javascript"></pre> <h3 id="3-performance-optimizations"><a aria-hidden="true" tabindex="-1" href="#3-performance-optimizations"><span class="icon icon-link"></span></a>3. Performance Optimizations</h3> <ul><li>Preload critical resources</li> <li>Efficient caching strategies</li> <li>Minimized layout shifts</li> <li>Fast LCP (Largest Contentful Paint)</li></ul> <h2 id="lighthouse-score"><a aria-hidden="true" tabindex="-1" href="#lighthouse-score"><span class="icon icon-link"></span></a>Lighthouse Score</h2> <p>After optimization, the site achieves:</p> <ul><li><strong>Performance</strong>: 95+</li> <li><strong>Accessibility</strong>: 100</li> <li><strong>Best Practices</strong>: 100</li> <li><strong>SEO</strong>: 100</li></ul> <h2 id="conclusion"><a aria-hidden="true" tabindex="-1" href="#conclusion"><span class="icon icon-link"></span></a>Conclusion</h2> <p>Building with SvelteKit has been a great experience. The framework’s simplicity combined with powerful features makes it perfect for portfolio sites.</p> <p><strong>Next steps</strong>: I’m planning to add a blog system (which you’re reading now!) and integrate more interactive elements.</p> <hr/> <p><em>Have questions? Feel free to reach out on <a href="https://www.linkedin.com/in/brent-vanwildemeersch/" rel="nofollow">LinkedIn</a> or <a href="https://github.com/VanwildemeerschBrent" rel="nofollow">GitHub</a>.</em></p>`,1);function N(e){var n=M(),r=i(t(n),14);g(r,()=>`<code class="language-javascript"><span class="token keyword">import</span> LazyLoad <span class="token keyword">from</span> <span class="token string">'$lib/components/LazyLoad.svelte'</span><span class="token punctuation">;</span>

<span class="token operator">&lt;</span>LazyLoad<span class="token operator">></span>
	<span class="token operator">&lt;</span>About <span class="token operator">/</span><span class="token operator">></span>
<span class="token operator">&lt;</span><span class="token operator">/</span>LazyLoad<span class="token operator">></span><span class="token punctuation">;</span></code>`,!0),f(r);var o=i(r,8);g(o,()=>`<code class="language-javascript"><span class="token keyword">import</span> ProfilePic <span class="token keyword">from</span> <span class="token string">'$lib/assets/brent-profile-picture.png?imagetools&amp;width=120&amp;height=120&amp;fit=inside&amp;format=webp'</span><span class="token punctuation">;</span></code>`,!0),f(o),a(20),p(e,n)}var re=d({default:()=>F,metadata:()=>P}),P={title:`The Future of Web Development`,slug:`future-of-web-development`,date:`2025-11-15`,excerpt:`Exploring upcoming trends and technologies that will shape the future of web development.`,status:`draft`,tags:[`web-dev`,`future`,`trends`],category:`engineering`},{title:ie,slug:ae,date:oe,excerpt:se,status:ce,tags:le,category:ue}=P,de=C(`<p>This is a draft post that won’t appear on the site until status is changed to “published”.</p> <h2 id="emerging-technologies"><a aria-hidden="true" tabindex="-1" href="#emerging-technologies"><span class="icon icon-link"></span></a>Emerging Technologies</h2> <ul><li>WebAssembly</li> <li>Edge Computing</li> <li>AI-Powered Development Tools</li></ul> <p><em>This post is still being written…</em></p>`,1);function F(e){var t=de();a(6),p(e,t)}var I=d({default:()=>z,metadata:()=>L}),L={title:`Optimizing Web Performance: A Practical Guide`,slug:`optimizing-web-performance`,date:`2025-11-18`,excerpt:`Practical tips and techniques for improving web performance, from image optimization to lazy loading strategies.`,updated:`2026-12-14`,status:`published`,tags:[`performance`,`web-dev`,`optimization`],category:`engineering`},{title:fe,slug:pe,date:me,excerpt:he,updated:ge,status:_e,tags:ve,category:ye}=L,R=C(`<p>Web performance is crucial for user experience and SEO. Here’s what I’ve learned about making websites faster.</p> <h2 id="core-web-vitals"><a aria-hidden="true" tabindex="-1" href="#core-web-vitals"><span class="icon icon-link"></span></a>Core Web Vitals</h2> <p>Google’s Core Web Vitals are essential metrics (thresholds for a “good” score):</p> <ol><li><strong>LCP (Largest Contentful Paint)</strong>: Should occur within 2.5 seconds</li> <li><strong>INP (Interaction to Next Paint)</strong>: Should be 200ms or less. INP replaced First Input Delay (FID) as a Core Web Vital in March 2024</li> <li><strong>CLS (Cumulative Layout Shift)</strong>: Should be less than 0.1</li></ol> <h2 id="optimization-techniques"><a aria-hidden="true" tabindex="-1" href="#optimization-techniques"><span class="icon icon-link"></span></a>Optimization Techniques</h2> <h3 id="image-optimization"><a aria-hidden="true" tabindex="-1" href="#image-optimization"><span class="icon icon-link"></span></a>Image Optimization</h3> <p>Images are often the largest assets on a page:</p> <pre class="language-html"></pre> <p><strong>Key points</strong>:</p> <ul><li>Use modern formats (WebP, AVIF)</li> <li>Specify dimensions to prevent layout shift</li> <li>Use <code>loading="lazy"</code> for below-the-fold images</li> <li>Set <code>fetchpriority="high"</code> only on the critical (LCP) image, and never combine it with <code>loading="lazy"</code></li></ul> <h3 id="lazy-loading"><a aria-hidden="true" tabindex="-1" href="#lazy-loading"><span class="icon icon-link"></span></a>Lazy Loading</h3> <p>Defer loading of non-critical resources:</p> <pre class="language-javascript"></pre> <h3 id="caching-strategy"><a aria-hidden="true" tabindex="-1" href="#caching-strategy"><span class="icon icon-link"></span></a>Caching Strategy</h3> <p>Implement proper cache headers:</p> <pre class="language-undefined"></pre> <p>For static assets with content hashing.</p> <h2 id="measuring-performance"><a aria-hidden="true" tabindex="-1" href="#measuring-performance"><span class="icon icon-link"></span></a>Measuring Performance</h2> <p>Use these tools:</p> <ul><li><strong>Lighthouse</strong>: Built into Chrome DevTools</li> <li><strong>WebPageTest</strong>: Detailed performance analysis</li> <li><strong>Chrome DevTools</strong>: Network and Performance tabs</li></ul> <h2 id="results"><a aria-hidden="true" tabindex="-1" href="#results"><span class="icon icon-link"></span></a>Results</h2> <p>After implementing these optimizations:</p> <ul><li><strong>Load time</strong>: Reduced by 60%</li> <li><strong>LCP</strong>: Improved from 4.2s to 1.8s</li> <li><strong>CLS</strong>: Reduced from 0.25 to 0.05</li></ul> <h2 id="conclusion"><a aria-hidden="true" tabindex="-1" href="#conclusion"><span class="icon icon-link"></span></a>Conclusion</h2> <p>Performance optimization is an ongoing process. Start with the biggest wins (images, lazy loading) and iterate based on real-world metrics.</p>`,1);function z(e){var n=R(),r=i(t(n),14);g(r,()=>`<code class="language-html"><span class="token comment">&lt;!-- Above the fold (the LCP image): load it early --></span>
<span class="token tag"><span class="token tag"><span class="token punctuation">&lt;</span>img</span> <span class="token attr-name">src</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">"</span>hero.webp<span class="token punctuation">"</span></span> <span class="token attr-name">alt</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">"</span>Description<span class="token punctuation">"</span></span> <span class="token attr-name">width</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">"</span>1200<span class="token punctuation">"</span></span> <span class="token attr-name">height</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">"</span>630<span class="token punctuation">"</span></span> <span class="token attr-name">fetchpriority</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">"</span>high<span class="token punctuation">"</span></span> <span class="token punctuation">/></span></span>

<span class="token comment">&lt;!-- Below the fold: let the browser defer it --></span>
<span class="token tag"><span class="token tag"><span class="token punctuation">&lt;</span>img</span> <span class="token attr-name">src</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">"</span>diagram.webp<span class="token punctuation">"</span></span> <span class="token attr-name">alt</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">"</span>Description<span class="token punctuation">"</span></span> <span class="token attr-name">width</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">"</span>800<span class="token punctuation">"</span></span> <span class="token attr-name">height</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">"</span>600<span class="token punctuation">"</span></span> <span class="token attr-name">loading</span><span class="token attr-value"><span class="token punctuation attr-equals">=</span><span class="token punctuation">"</span>lazy<span class="token punctuation">"</span></span> <span class="token punctuation">/></span></span></code>`,!0),f(r);var o=i(r,10);g(o,()=>`<code class="language-javascript"><span class="token keyword">const</span> observer <span class="token operator">=</span> <span class="token keyword">new</span> <span class="token class-name">IntersectionObserver</span><span class="token punctuation">(</span><span class="token punctuation">(</span><span class="token parameter">entries</span><span class="token punctuation">)</span> <span class="token operator">=></span> <span class="token punctuation">&#123;</span>
	entries<span class="token punctuation">.</span><span class="token function">forEach</span><span class="token punctuation">(</span><span class="token punctuation">(</span><span class="token parameter">entry</span><span class="token punctuation">)</span> <span class="token operator">=></span> <span class="token punctuation">&#123;</span>
		<span class="token keyword">if</span> <span class="token punctuation">(</span>entry<span class="token punctuation">.</span>isIntersecting<span class="token punctuation">)</span> <span class="token punctuation">&#123;</span>
			<span class="token comment">// Load content</span>
			observer<span class="token punctuation">.</span><span class="token function">disconnect</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">;</span>
		<span class="token punctuation">&#125;</span>
	<span class="token punctuation">&#125;</span><span class="token punctuation">)</span><span class="token punctuation">;</span>
<span class="token punctuation">&#125;</span><span class="token punctuation">)</span><span class="token punctuation">;</span></code>`,!0),f(o);var s=i(o,6);g(s,()=>`<code class="language-undefined">Cache-Control: public, max-age=31536000, immutable</code>`,!0),f(s),a(18),p(e,n)}var B=`---
title: 'Building a Modern Portfolio with SvelteKit'
slug: 'building-modern-portfolio-sveltekit'
date: '2025-11-20'
excerpt: 'Learn how I built my portfolio using SvelteKit, TailwindCSS, and modern web development practices for optimal performance.'
updated: '2026-12-14'
status: 'published'
tags: ['svelte', 'web-dev', 'portfolio']
category: 'engineering'
---

Creating a portfolio website is an essential step for any developer. In this post, I'll share how I built my portfolio using **SvelteKit** and the lessons I learned along the way.

## Why SvelteKit?

SvelteKit offers several advantages for building a portfolio:

- **Performance**: Svelte compiles to vanilla JavaScript, resulting in smaller bundle sizes
- **Developer Experience**: Intuitive syntax and built-in features like routing
- **SEO-Friendly**: Server-side rendering out of the box
- **Static Site Generation**: Perfect for portfolios that don't need dynamic data

## Key Features

### 1. Fade-in Sections

Below-the-fold sections are wrapped in a small \`LazyLoad\` component:

\`\`\`javascript
import LazyLoad from '$lib/components/LazyLoad.svelte';

<LazyLoad>
	<About />
</LazyLoad>;
\`\`\`

All content is still rendered in the prerendered HTML, so search engines and readers without JavaScript see everything. In the browser, sections that start below the fold fade in when they scroll into view, using an \`IntersectionObserver\`.

### 2. Image Optimization

Using \`vite-imagetools\` (registered as a Vite plugin), images are resized and converted at build time:

\`\`\`javascript
import ProfilePic from '$lib/assets/brent-profile-picture.png?imagetools&width=120&height=120&fit=inside&format=webp';
\`\`\`

### 3. Performance Optimizations

- Preload critical resources
- Efficient caching strategies
- Minimized layout shifts
- Fast LCP (Largest Contentful Paint)

## Lighthouse Score

After optimization, the site achieves:

- **Performance**: 95+
- **Accessibility**: 100
- **Best Practices**: 100
- **SEO**: 100

## Conclusion

Building with SvelteKit has been a great experience. The framework's simplicity combined with powerful features makes it perfect for portfolio sites.

**Next steps**: I'm planning to add a blog system (which you're reading now!) and integrate more interactive elements.

---

_Have questions? Feel free to reach out on [LinkedIn](https://www.linkedin.com/in/brent-vanwildemeersch/) or [GitHub](https://github.com/VanwildemeerschBrent)._
`,V=`---
title: 'The Future of Web Development'
slug: 'future-of-web-development'
date: '2025-11-15'
excerpt: 'Exploring upcoming trends and technologies that will shape the future of web development.'
status: 'draft'
tags: ['web-dev', 'future', 'trends']
category: 'engineering'
---

This is a draft post that won't appear on the site until status is changed to "published".

## Emerging Technologies

- WebAssembly
- Edge Computing
- AI-Powered Development Tools

_This post is still being written..._
`,H=`---
title: 'Optimizing Web Performance: A Practical Guide'
slug: 'optimizing-web-performance'
date: '2025-11-18'
excerpt: 'Practical tips and techniques for improving web performance, from image optimization to lazy loading strategies.'
updated: '2026-12-14'
status: 'published'
tags: ['performance', 'web-dev', 'optimization']
category: 'engineering'
---

Web performance is crucial for user experience and SEO. Here's what I've learned about making websites faster.

## Core Web Vitals

Google's Core Web Vitals are essential metrics (thresholds for a "good" score):

1. **LCP (Largest Contentful Paint)**: Should occur within 2.5 seconds
2. **INP (Interaction to Next Paint)**: Should be 200ms or less. INP replaced First Input Delay (FID) as a Core Web Vital in March 2024
3. **CLS (Cumulative Layout Shift)**: Should be less than 0.1

## Optimization Techniques

### Image Optimization

Images are often the largest assets on a page:

\`\`\`html
<!-- Above the fold (the LCP image): load it early -->
<img src="hero.webp" alt="Description" width="1200" height="630" fetchpriority="high" />

<!-- Below the fold: let the browser defer it -->
<img src="diagram.webp" alt="Description" width="800" height="600" loading="lazy" />
\`\`\`

**Key points**:

- Use modern formats (WebP, AVIF)
- Specify dimensions to prevent layout shift
- Use \`loading="lazy"\` for below-the-fold images
- Set \`fetchpriority="high"\` only on the critical (LCP) image, and never combine it with \`loading="lazy"\`

### Lazy Loading

Defer loading of non-critical resources:

\`\`\`javascript
const observer = new IntersectionObserver((entries) => {
	entries.forEach((entry) => {
		if (entry.isIntersecting) {
			// Load content
			observer.disconnect();
		}
	});
});
\`\`\`

### Caching Strategy

Implement proper cache headers:

\`\`\`
Cache-Control: public, max-age=31536000, immutable
\`\`\`

For static assets with content hashing.

## Measuring Performance

Use these tools:

- **Lighthouse**: Built into Chrome DevTools
- **WebPageTest**: Detailed performance analysis
- **Chrome DevTools**: Network and Performance tabs

## Results

After implementing these optimizations:

- **Load time**: Reduced by 60%
- **LCP**: Improved from 4.2s to 1.8s
- **CLS**: Reduced from 0.25 to 0.05

## Conclusion

Performance optimization is an ongoing process. Start with the biggest wins (images, lazy loading) and iterate based on real-world metrics.
`,U=Object.assign({"/src/posts/building-modern-portfolio-sveltekit.md":w,"/src/posts/future-of-web-development.md":re,"/src/posts/optimizing-web-performance.md":I}),be=Object.assign({"/src/posts/building-modern-portfolio-sveltekit.md":B,"/src/posts/future-of-web-development.md":V,"/src/posts/optimizing-web-performance.md":H});function W(e){let t=String(be[e]??``).replace(/^---[\s\S]*?---/,``).replace(/```[\s\S]*?```/g,``).split(/\s+/).filter(Boolean).length;return`${Math.max(1,Math.round(t/230))} min read`}function G(e){return Object.values(U).some(t=>t.metadata?.status===`published`&&t.metadata?.category===e)}async function xe(e){let t=(await Promise.all(Object.entries(U).map(async([e,t])=>{let{metadata:n}=t,r=e.split(`/`).pop().replace(`.md`,``);return{...n,slug:r,path:e,readingTime:W(e)}}))).filter(e=>e.status===`published`);return t.filter(e=>!e.category).forEach(e=>console.warn(`Post "${e.slug}" is missing a category`)),t.filter(t=>!e||t.category===e).sort((e,t)=>new Date(t.date)-new Date(e.date))}async function Se(e){for(let[t,n]of Object.entries(U))if(t.split(`/`).pop().replace(`.md`,``)===e)return{metadata:{...n.metadata,readingTime:W(t)},content:n.default};return null}var K=`https://brentvanwildemeersch.com`,Ce=`Brent Vanwildemeersch`,we=`${K}/#person`,Te=`${K}/#website`,q={linkedin:`https://www.linkedin.com/in/brent-vanwildemeersch/`,github:`https://github.com/VanwildemeerschBrent`,devto:`https://dev.to/vanwildemeerschbrent`},J=`Senior Software Engineering Consultant & Technology Strategist`,Y=`Brussels, Belgium`,Ee=new Date(`2017-07-01`),De=`${Math.floor((Date.now()-Ee.getTime())/(365.25*24*60*60*1e3))}+ years`,Oe=Object.values(q),ke={url:`${K}/og-image.jpg`,type:`image/jpeg`,width:1200,height:630,alt:`Brent Vanwildemeersch, ${J}, ${Y}`},X=``+new URL(`../assets/resume-brent-vanwildemeersch.NfVleaFP.pdf`,import.meta.url).href,Z=C(`<li><a href="/#insights" class="footer-link svelte-1wlmi2p">Insights</a></li>`),Ae=C(`<li><a target="_blank" rel="noreferrer me" class="footer-link profile svelte-1wlmi2p"><svg class="social-icon svelte-1wlmi2p" aria-hidden="true"><path></path></svg> </a></li>`),je=C(`<footer class="footer svelte-1wlmi2p"><div class="footer-container svelte-1wlmi2p"><div class="footer-grid svelte-1wlmi2p"><section class="footer-brand svelte-1wlmi2p" aria-labelledby="footer-name"><p id="footer-name" class="footer-name svelte-1wlmi2p">Brent Vanwildemeersch</p> <p class="footer-role svelte-1wlmi2p"> </p> <p class="footer-tagline svelte-1wlmi2p">Building web applications and connecting engineering decisions to business outcomes.</p></section> <nav class="footer-column" aria-labelledby="footer-explore"><p id="footer-explore" class="footer-heading svelte-1wlmi2p">Explore</p> <ul class="footer-list svelte-1wlmi2p"><li><a href="/#about" class="footer-link svelte-1wlmi2p">About</a></li> <li><a href="/#blog" class="footer-link svelte-1wlmi2p">Blog</a></li> <!> <li><a href="/resume" class="footer-link svelte-1wlmi2p">Resume</a></li> <li><a class="footer-link svelte-1wlmi2p" target="_blank" rel="noreferrer">Download resume (PDF)</a></li></ul></nav> <section class="footer-column" aria-labelledby="footer-connect"><p id="footer-connect" class="footer-heading svelte-1wlmi2p">Connect</p> <ul class="footer-list svelte-1wlmi2p"></ul></section></div> <div class="footer-bottom svelte-1wlmi2p"><p class="footer-copyright svelte-1wlmi2p"> </p> <a href="#top" class="footer-link svelte-1wlmi2p">Back to top ↑</a></div></div></footer>`);function Me(t,r){n(r,!1);let o=new Date().getFullYear(),c=G(`business`),l=[{label:`LinkedIn`,href:q.linkedin,viewBox:`0 0 24 24`,path:`M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.268c-.966 0-1.75-.784-1.75-1.75s.784-1.75 1.75-1.75 1.75.784 1.75 1.75-.784 1.75-1.75 1.75zm15.5 11.268h-3v-5.604c0-1.337-.025-3.063-1.867-3.063-1.868 0-2.155 1.459-2.155 2.968v5.699h-3v-10h2.881v1.367h.041c.401-.761 1.379-1.562 2.841-1.562 3.039 0 3.6 2.001 3.6 4.601v5.594z`},{label:`GitHub`,href:q.github,viewBox:`0 0 24 24`,path:`M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.415-4.042-1.415-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.084-.729.084-.729 1.205.084 1.84 1.236 1.84 1.236 1.07 1.834 2.809 1.304 3.495.997.108-.775.418-1.304.762-1.604-2.665-.305-5.466-1.332-5.466-5.93 0-1.31.469-2.381 1.236-3.221-.124-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.301 1.23a11.52 11.52 0 013.003-.404c1.018.005 2.045.138 3.003.404 2.291-1.553 3.297-1.23 3.297-1.23.653 1.653.242 2.873.119 3.176.77.84 1.235 1.911 1.235 3.221 0 4.61-2.804 5.624-5.475 5.921.43.372.823 1.104.823 2.222 0 1.606-.015 2.898-.015 3.293 0 .322.217.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12`},{label:`Dev.to`,href:q.devto,viewBox:`0 0 50 40`,path:`M7.4 2.5h35.2c2.7 0 4.9 2.2 4.9 4.9v25.2c0 2.7-2.2 4.9-4.9 4.9H7.4c-2.7 0-4.9-2.2-4.9-4.9V7.4c0-2.7 2.2-4.9 4.9-4.9zm6.1 23.4h2.8c1.5 0 2.7-1.2 2.7-2.7v-6.4c0-1.5-1.2-2.7-2.7-2.7h-2.8c-1.5 0-2.7 1.2-2.7 2.7v6.4c0 1.5 1.2 2.7 2.7 2.7zm9.8 0h2.8c1.5 0 2.7-1.2 2.7-2.7v-6.4c0-1.5-1.2-2.7-2.7-2.7h-2.8c-1.5 0-2.7 1.2-2.7 2.7v6.4c0 1.5 1.2 2.7 2.7 2.7zm9.8 0h2.8c1.5 0 2.7-1.2 2.7-2.7v-6.4c0-1.5-1.2-2.7-2.7-2.7h-2.8c-1.5 0-2.7 1.2-2.7 2.7v6.4c0 1.5 1.2 2.7 2.7 2.7z`}];m();var d=je(),h=s(d),g=s(h),y=s(g),C=i(s(y),2),w=s(C);f(C),a(2),f(y);var T=i(y,2),E=i(s(T),2),D=i(s(E),4),te=e=>{p(e,Z())};v(D,e=>{c&&e(te)});var O=i(D,4),ne=s(O);f(O),f(E),f(T);var k=i(T,2),A=i(s(k),2);b(A,5,()=>l,ee,(t,n)=>{var r=Ae(),a=s(r),o=s(a),c=s(o);f(o);var l=i(o);f(a),f(r),e(()=>{x(a,`href`,S(n).href),x(o,`viewBox`,S(n).viewBox),x(c,`d`,S(n).path),_(l,` ${S(n).label??``}`)}),p(t,r)}),f(A),f(k),f(g);var j=i(g,2),M=s(j),N=s(M);f(M),a(2),f(j),f(h),f(d),e(()=>{_(w,`Senior Software Engineering Consultant & Technology Strategist · Brussels, Belgium`),x(ne,`href`,X),_(N,`© ${o??``} Brent Vanwildemeersch. All rights reserved.`)}),p(t,d),u()}function Q(){let e=localStorage.getItem(`theme`);return e===`light`||e===`dark`?e:window.matchMedia(`(prefers-color-scheme: dark)`).matches?`dark`:`light`}function Ne(){let{subscribe:e,set:t,update:n}=r(Q());return{subscribe:e,set:e=>{localStorage.setItem(`theme`,e),document.documentElement.setAttribute(`data-theme`,e),t(e)},toggle:()=>{n(e=>{let t=e===`light`?`dark`:`light`;return localStorage.setItem(`theme`,t),document.documentElement.setAttribute(`data-theme`,t),t})},init:()=>{{let e=Q();document.documentElement.setAttribute(`data-theme`,e),t(e)}}}}var $=Ne(),Pe=h(`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="svelte-1cmi4dh"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`),Fe=h(`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="svelte-1cmi4dh"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`),Ie=C(`<button class="theme-toggle svelte-1cmi4dh" aria-label="Toggle theme"><!></button>`);function Le(t,r){n(r,!1);let i=o(`light`);y(()=>{$.init(),$.subscribe(e=>{c(i,e)})});function a(){$.toggle()}m();var d=Ie(),h=s(d),g=e=>{p(e,Pe())},_=e=>{p(e,Fe())};v(h,e=>{S(i)===`light`?e(g):e(_,-1)}),f(d),e(()=>x(d,`title`,S(i)===`light`?`Switch to dark mode`:`Switch to light mode`)),l(`click`,d,a),p(t,d),u()}var Re=C(`<a href="/#insights" class="nav-link svelte-uoct51">Insights</a>`),ze=C(`<nav class="nav color-bg-primary svelte-uoct51"><div class="nav-container svelte-uoct51"><a href="/" class="logo svelte-uoct51"><div class="monogram svelte-uoct51">BV</div></a> <div class="nav-links svelte-uoct51"><a href="/#about" class="nav-link svelte-uoct51">About</a> <a href="/#blog" class="nav-link svelte-uoct51">Blog</a> <!> <a href="/resume" class="nav-link svelte-uoct51">Resume</a> <!></div></div></nav>`);function Be(e,t){n(t,!1);let r=G(`business`);m();var a=ze(),o=s(a),c=i(s(o),2),l=i(s(c),4),d=e=>{p(e,Re())};v(l,e=>{r&&e(d)}),Le(i(l,4),{}),f(c),f(o),f(a),p(e,a),u()}export{De as a,q as c,Ce as d,K as f,xe as h,ke as i,J as l,Se as m,Me as n,Y as o,Te as p,X as r,we as s,Be as t,Oe as u};