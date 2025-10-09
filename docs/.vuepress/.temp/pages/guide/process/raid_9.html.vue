<template><div><h1 id="守护语句" tabindex="-1"><a class="header-anchor" href="#守护语句"><span>守护语句</span></a></h1>
<p>守护语句当前不会立即执行；在其之后的每一条语句 (除了守护语句) 执行完毕，都会执行该条守护语句。</p>
<p>使用 <code v-pre>&lt;---</code> 和 <code v-pre>---&gt;</code> 包裹语句，即声明语句为守护语句。</p>
<p>例如，下面的语句会使得之后的每条语句执行后都会检查血量，若少于 80% 则进行疗伤。</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line"><span class="token operator">&lt;</span><span class="token operator">--</span><span class="token operator">-</span></span>
<span class="line"><span class="token punctuation">[</span><span class="token keyword">if</span><span class="token punctuation">]</span> <span class="token punctuation">(</span><span class="token operator">:</span>hpPer<span class="token punctuation">)</span><span class="token operator">&lt;</span><span class="token number">0.8</span></span>
<span class="line">    @liaoshang</span>
<span class="line"><span class="token operator">--</span><span class="token operator">-</span><span class="token operator">></span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>利用守护语句退出流程</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line"><span class="token comment">// 使用needEnd变量作为控制flag</span></span>
<span class="line"><span class="token punctuation">(</span>$needEnd<span class="token punctuation">)</span> <span class="token operator">=</span> <span class="token boolean">false</span></span>
<span class="line"><span class="token operator">&lt;</span><span class="token operator">--</span><span class="token operator">-</span></span>
<span class="line"><span class="token punctuation">[</span><span class="token keyword">if</span><span class="token punctuation">]</span> <span class="token punctuation">(</span>needEnd<span class="token punctuation">)</span> <span class="token operator">==</span> <span class="token boolean">true</span></span>
<span class="line">    <span class="token punctuation">[</span>exit<span class="token punctuation">]</span></span>
<span class="line"><span class="token operator">--</span><span class="token operator">-</span><span class="token operator">></span></span>
<span class="line"><span class="token punctuation">[</span><span class="token keyword">while</span><span class="token punctuation">]</span> <span class="token boolean">true</span></span>
<span class="line">    @<span class="token keyword">await</span> <span class="token number">1000</span></span>
<span class="line">    @print <span class="token number">1</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>新建一个自命令 为 raid.js 类型</p>
<p>输入如下命令:</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line"><span class="token punctuation">(</span>$needEnd<span class="token punctuation">)</span> <span class="token operator">=</span> <span class="token boolean">true</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><p>以上流程会被停止</p>
</div></template>


