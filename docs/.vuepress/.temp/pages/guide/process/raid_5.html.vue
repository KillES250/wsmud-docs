<template><div><h1 id="_1-系统指令-和-指令" tabindex="-1"><a class="header-anchor" href="#_1-系统指令-和-指令"><span>1.系统指令 和 $指令</span></a></h1>
<p>$指令 是 <code v-pre>wsmud_pluginss</code> 提供的便捷组合指令；大多数 $指令 是由多条系统指令组合而成的。</p>
<p>多条系统指令 (及 $指令) 可用 <code v-pre>;</code> 连接成为一条语句，一条语句中的系统指令会同时执行。</p>
<p>例如：</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line"><span class="token comment">// raid.flow</span></span>
<span class="line">$to 扬州城<span class="token operator">-</span>武庙<span class="token punctuation">;</span>liaoshang</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div></div></div><p><strong>注意：同时执行太多系统指令可能会导致服务器拒绝执行，建议控制同时执行的系统指令条数。</strong></p>
<h2 id="简写多条重复系统指令" tabindex="-1"><a class="header-anchor" href="#简写多条重复系统指令"><span>简写多条重复系统指令</span></a></h2>
<p>可以在系统指令后跟随 <code v-pre>[数字]</code>，表示该语句重复的次数，例如：</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line"><span class="token comment">// raid.flow</span></span>
<span class="line">go west<span class="token punctuation">[</span><span class="token number">3</span><span class="token punctuation">]</span><span class="token punctuation">;</span>go north</span>
<span class="line">go west<span class="token punctuation">;</span>go west<span class="token punctuation">;</span>go west<span class="token punctuation">;</span>go north</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div></div></template>


