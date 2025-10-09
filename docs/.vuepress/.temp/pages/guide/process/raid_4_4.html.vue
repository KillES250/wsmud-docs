<template><div><h1 id="_4-条件控制" tabindex="-1"><a class="header-anchor" href="#_4-条件控制"><span>4. 条件控制</span></a></h1>
<p>由 <code v-pre>[if]</code>、<code v-pre>[else if]</code>、<code v-pre>[else]</code> 三个语句进行控制。</p>
<p>满足条件后执行的语句必须在其下方一行，且前面包含至少一个空格（建议 2 或 4 个，且整个代码保持一致）。</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line"><span class="token punctuation">(</span>$open<span class="token punctuation">)</span><span class="token operator">=</span>没开</span>
<span class="line">look men<span class="token punctuation">;</span>open men<span class="token punctuation">;</span>go east</span>
<span class="line">@tip 你不会撬锁<span class="token operator">|</span><span class="token function">钥匙</span><span class="token punctuation">(</span>$open<span class="token punctuation">)</span>了秘门</span>
<span class="line"><span class="token punctuation">[</span><span class="token keyword">if</span><span class="token punctuation">]</span> <span class="token punctuation">(</span>open<span class="token punctuation">)</span> <span class="token operator">==</span> 打开</span>
<span class="line">    go east<span class="token punctuation">;</span>ok <span class="token punctuation">{</span>r丫鬟<span class="token punctuation">}</span></span>
<span class="line">    go west<span class="token punctuation">;</span>go south<span class="token punctuation">;</span>go south</span>
<span class="line">    go north<span class="token punctuation">;</span>go north<span class="token punctuation">;</span>go west</span>
<span class="line"><span class="token punctuation">[</span><span class="token keyword">else</span><span class="token punctuation">]</span></span>
<span class="line">    go west</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="比较运算符" tabindex="-1"><a class="header-anchor" href="#比较运算符"><span>比较运算符</span></a></h2>
<p><code v-pre>==</code>、<code v-pre>!=</code>、<code v-pre>&gt;</code>、<code v-pre>&lt;</code>、<code v-pre>&gt;=</code>、<code v-pre>&lt;=</code></p>
<h2 id="逻辑运算符" tabindex="-1"><a class="header-anchor" href="#逻辑运算符"><span>逻辑运算符</span></a></h2>
<p>或 <code v-pre>||</code>、且 <code v-pre>&amp;&amp;</code>、非 <code v-pre>!</code></p>
</div></template>


