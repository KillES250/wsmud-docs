<template><div><h1 id="辅助语句" tabindex="-1"><a class="header-anchor" href="#辅助语句"><span>辅助语句</span></a></h1>
<h2 id="_1-stopssauto-和-stopssauto" tabindex="-1"><a class="header-anchor" href="#_1-stopssauto-和-stopssauto"><span>1) &lt;-stopSSAuto 和 stopSSAuto-&gt;</span></a></h2>
<p>停止 ss 的自动 Boss 和 婚宴；恢复 ss 的自动 Boss 和 婚宴。</p>
<h2 id="_2-recordgains-和-recordgains" tabindex="-1"><a class="header-anchor" href="#_2-recordgains-和-recordgains"><span>2) &lt;-recordGains 和 recordGains-&gt;</span></a></h2>
<p>开始、结束记录战利品获得。</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line"><span class="token operator">&lt;</span><span class="token operator">-</span>recordGains</span>
<span class="line">@kill 黄药师</span>
<span class="line">$getall</span>
<span class="line">recordGains<span class="token operator">-</span><span class="token operator">></span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div></div></template>


