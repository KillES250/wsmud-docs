<template><div><h1 id="例子" tabindex="-1"><a class="header-anchor" href="#例子"><span>例子</span></a></h1>
<p>1：自动小树林</p>
<p>在本例中</p>
<ol>
<li>实现了配置界面语句的使用</li>
<li>实现了自动疗伤</li>
<li>实现了存仓及售卖</li>
<li>实现了副本及条件语句的使用</li>
</ol>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line"><span class="token comment">// raid.flow</span></span>
<span class="line"><span class="token punctuation">[</span><span class="token keyword">if</span><span class="token punctuation">]</span> <span class="token punctuation">(</span>_DungeonHpThreshold<span class="token punctuation">)</span> <span class="token operator">==</span> <span class="token keyword">null</span></span>
<span class="line">    <span class="token punctuation">(</span>$_DungeonHpThreshold<span class="token punctuation">)</span> <span class="token operator">=</span> <span class="token number">50</span></span>
<span class="line"><span class="token punctuation">[</span><span class="token keyword">if</span><span class="token punctuation">]</span> <span class="token punctuation">(</span>_DungeonWaitSkillCD<span class="token punctuation">)</span> <span class="token operator">==</span> <span class="token keyword">null</span></span>
<span class="line">    <span class="token punctuation">(</span>$_DungeonWaitSkillCD<span class="token punctuation">)</span> <span class="token operator">=</span> 打开</span>
<span class="line"><span class="token punctuation">[</span><span class="token keyword">if</span><span class="token punctuation">]</span> <span class="token punctuation">(</span>_DungeonBagCleanWay<span class="token punctuation">)</span> <span class="token operator">==</span> <span class="token keyword">null</span></span>
<span class="line">    <span class="token punctuation">(</span>$_DungeonBagCleanWay<span class="token punctuation">)</span> <span class="token operator">=</span> 存仓及售卖</span>
<span class="line"><span class="token function">#select</span> <span class="token punctuation">(</span>$_DungeonHpThreshold<span class="token punctuation">)</span> <span class="token operator">=</span> 副本内疗伤，当气血低于百分比<span class="token punctuation">,</span><span class="token number">100</span><span class="token operator">|</span><span class="token number">90</span><span class="token operator">|</span><span class="token number">80</span><span class="token operator">|</span><span class="token number">70</span><span class="token operator">|</span><span class="token number">60</span><span class="token operator">|</span><span class="token number">50</span><span class="token operator">|</span><span class="token number">40</span><span class="token operator">|</span><span class="token number">30</span><span class="token operator">|</span><span class="token number">20</span><span class="token operator">|</span><span class="token number">10</span><span class="token punctuation">,</span><span class="token punctuation">(</span>_DungeonHpThreshold<span class="token punctuation">)</span></span>
<span class="line"><span class="token function">#select</span> <span class="token punctuation">(</span>$_DungeonWaitSkillCD<span class="token punctuation">)</span> <span class="token operator">=</span> Boss战前等待技能冷却<span class="token punctuation">,</span>打开<span class="token operator">|</span>关闭<span class="token punctuation">,</span><span class="token punctuation">(</span>_DungeonWaitSkillCD<span class="token punctuation">)</span></span>
<span class="line"><span class="token function">#select</span> <span class="token punctuation">(</span>$_DungeonBagCleanWay<span class="token punctuation">)</span> <span class="token operator">=</span> 背包清理方案<span class="token punctuation">,</span>不清理<span class="token operator">|</span>售卖<span class="token operator">|</span>存仓及售卖<span class="token punctuation">,</span><span class="token punctuation">(</span>_DungeonBagCleanWay<span class="token punctuation">)</span></span>
<span class="line"><span class="token function">#input</span> <span class="token punctuation">(</span>$_repeat<span class="token punctuation">)</span> <span class="token operator">=</span> 重复次数<span class="token punctuation">,</span><span class="token number">1</span></span>
<span class="line">#config</span>
<span class="line"><span class="token punctuation">[</span><span class="token keyword">if</span><span class="token punctuation">]</span> <span class="token punctuation">(</span>arg0<span class="token punctuation">)</span> <span class="token operator">!=</span> <span class="token keyword">null</span></span>
<span class="line">    <span class="token punctuation">(</span>$_DungeonHpThreshold<span class="token punctuation">)</span> <span class="token operator">=</span> <span class="token punctuation">(</span>arg0<span class="token punctuation">)</span></span>
<span class="line"><span class="token punctuation">[</span><span class="token keyword">if</span><span class="token punctuation">]</span> <span class="token punctuation">(</span>arg1<span class="token punctuation">)</span> <span class="token operator">!=</span> <span class="token keyword">null</span></span>
<span class="line">    <span class="token punctuation">(</span>$_DungeonWaitSkillCD<span class="token punctuation">)</span> <span class="token operator">=</span> <span class="token punctuation">(</span>arg1<span class="token punctuation">)</span></span>
<span class="line"><span class="token punctuation">[</span><span class="token keyword">if</span><span class="token punctuation">]</span> <span class="token punctuation">(</span>arg2<span class="token punctuation">)</span> <span class="token operator">!=</span> <span class="token keyword">null</span></span>
<span class="line">    <span class="token punctuation">(</span>$_DungeonBagCleanWay<span class="token punctuation">)</span> <span class="token operator">=</span> <span class="token punctuation">(</span>arg2<span class="token punctuation">)</span></span>
<span class="line"><span class="token punctuation">[</span><span class="token keyword">if</span><span class="token punctuation">]</span> <span class="token punctuation">(</span>arg3<span class="token punctuation">)</span> <span class="token operator">!=</span> <span class="token keyword">null</span></span>
<span class="line">    <span class="token punctuation">(</span>$_repeat<span class="token punctuation">)</span> <span class="token operator">=</span> <span class="token punctuation">(</span>arg3<span class="token punctuation">)</span></span>
<span class="line"><span class="token operator">&lt;</span><span class="token operator">-</span>stopSSAuto</span>
<span class="line">stopstate</span>
<span class="line"><span class="token operator">&lt;</span><span class="token operator">--</span><span class="token operator">-</span></span>
<span class="line"><span class="token punctuation">(</span>$hpPer<span class="token punctuation">)</span> <span class="token operator">=</span> <span class="token punctuation">(</span>_DungeonHpThreshold<span class="token punctuation">)</span><span class="token operator">/</span><span class="token number">100</span></span>
<span class="line"><span class="token punctuation">[</span><span class="token keyword">if</span><span class="token punctuation">]</span> <span class="token punctuation">(</span><span class="token operator">:</span>hpPer<span class="token punctuation">)</span> <span class="token operator">&lt;</span> <span class="token punctuation">(</span>hpPer<span class="token punctuation">)</span></span>
<span class="line">    @liaoshang</span>
<span class="line"><span class="token operator">--</span><span class="token operator">-</span><span class="token operator">></span></span>
<span class="line"><span class="token operator">&lt;</span><span class="token operator">-</span><span class="token function">recordGains</span></span>
<span class="line"><span class="token punctuation">(</span>$_i<span class="token punctuation">)</span> <span class="token operator">=</span> <span class="token number">0</span></span>
<span class="line"><span class="token punctuation">[</span><span class="token keyword">while</span><span class="token punctuation">]</span> <span class="token punctuation">(</span>_i<span class="token punctuation">)</span> <span class="token operator">&lt;</span> <span class="token punctuation">(</span>_repeat<span class="token punctuation">)</span></span>
<span class="line">    @renew</span>
<span class="line">    <span class="token punctuation">[</span><span class="token keyword">if</span><span class="token punctuation">]</span> <span class="token punctuation">(</span>_DungeonBagCleanWay<span class="token punctuation">)</span> <span class="token operator">==</span> 售卖</span>
<span class="line">        @cleanBag</span>
<span class="line">    <span class="token punctuation">[</span><span class="token keyword">else</span> <span class="token keyword">if</span><span class="token punctuation">]</span> <span class="token punctuation">(</span>_DungeonBagCleanWay<span class="token punctuation">)</span> <span class="token operator">==</span> 存仓及售卖</span>
<span class="line">        @tidyBag</span>
<span class="line"></span>
<span class="line"><span class="token comment">// 副本</span></span>
<span class="line">    jh fb <span class="token number">0</span> start1</span>
<span class="line">    cr yz<span class="token operator">/</span>lw<span class="token operator">/</span>shangu</span>
<span class="line">    go west</span>
<span class="line">    @kill 毒蛇<span class="token punctuation">,</span>毒蛇</span>
<span class="line">    go west</span>
<span class="line">    @kill 狼<span class="token punctuation">,</span>狼</span>
<span class="line">    <span class="token punctuation">[</span><span class="token keyword">if</span><span class="token punctuation">]</span> <span class="token punctuation">(</span>_DungeonWaitSkillCD<span class="token punctuation">)</span> <span class="token operator">==</span> 打开</span>
<span class="line">        @cd</span>
<span class="line">    go west</span>
<span class="line">    @kill 狼王</span>
<span class="line">    search</span>
<span class="line">    @<span class="token keyword">await</span> <span class="token number">1000</span></span>
<span class="line"><span class="token comment">// 副本结束</span></span>
<span class="line">    cr<span class="token punctuation">;</span>cr <span class="token function">over</span></span>
<span class="line">    <span class="token punctuation">(</span>$_i<span class="token punctuation">)</span> <span class="token operator">=</span> <span class="token punctuation">(</span>_i<span class="token punctuation">)</span> <span class="token operator">+</span> <span class="token number">1</span></span>
<span class="line"><span class="token punctuation">[</span><span class="token keyword">if</span><span class="token punctuation">]</span> <span class="token punctuation">(</span>_DungeonBagCleanWay<span class="token punctuation">)</span> <span class="token operator">==</span> 售卖</span>
<span class="line">    @cleanBag</span>
<span class="line"><span class="token punctuation">[</span><span class="token keyword">else</span> <span class="token keyword">if</span><span class="token punctuation">]</span> <span class="token punctuation">(</span>_DungeonBagCleanWay<span class="token punctuation">)</span> <span class="token operator">==</span> 存仓及售卖</span>
<span class="line">    @tidyBag</span>
<span class="line">$to 住房<span class="token operator">-</span>练功房<span class="token punctuation">;</span>dazuo</span>
<span class="line">recordGains<span class="token operator">-</span><span class="token operator">></span></span>
<span class="line">stopSSAuto<span class="token operator">-</span><span class="token operator">></span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div></div></template>


