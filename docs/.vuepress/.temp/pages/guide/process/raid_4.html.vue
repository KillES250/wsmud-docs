<template><div><h1 id="raid-js流程开发指南" tabindex="-1"><a class="header-anchor" href="#raid-js流程开发指南"><span>Raid.js流程开发指南</span></a></h1>
<h2 id="简介" tabindex="-1"><a class="header-anchor" href="#简介"><span>简介</span></a></h2>
<p>使用 <code v-pre>wsmud_Raid 2.x.x</code> 可以简便地自定义一个<strong>流程</strong>。</p>
<p>相较于 <code v-pre>1.x.x</code> 只支持 if 语句，<code v-pre>2.x.x</code> 支持 <code v-pre>[if]</code>、<code v-pre>[else if]</code>、<code v-pre>[else]</code>、<code v-pre>[while]</code>、<code v-pre>[continue]</code>、<code v-pre>[break] </code>等更多的控制语句。</p>
<p><code v-pre>wsmud_Raid 2.1.x</code> 中提供的几乎所有的副本的都是通过类似于下方的 (困难移花宫的) 流程实现的：</p>
<p>不要怕，这个流程扫一眼即可，下面会拣其中的几个典型语句解释。</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line"><span class="token comment">// raid.flow</span></span>
<span class="line"><span class="token operator">&lt;</span><span class="token operator">--</span><span class="token operator">-</span></span>
<span class="line"><span class="token punctuation">[</span><span class="token keyword">if</span><span class="token punctuation">]</span> <span class="token punctuation">(</span><span class="token operator">:</span>hpPer<span class="token punctuation">)</span><span class="token operator">&lt;</span><span class="token number">0.8</span></span>
<span class="line">    @liaoshang </span>
<span class="line"><span class="token operator">--</span><span class="token operator">-</span><span class="token operator">></span></span>
<span class="line">jh fb <span class="token number">22</span> start1<span class="token punctuation">;</span>cr huashan<span class="token operator">/</span>yihua<span class="token operator">/</span>shandao</span>
<span class="line">go south<span class="token punctuation">[</span><span class="token number">7</span><span class="token punctuation">]</span></span>
<span class="line">go south<span class="token punctuation">[</span><span class="token number">7</span><span class="token punctuation">]</span></span>
<span class="line">@kill  花月奴 </span>
<span class="line">go south<span class="token punctuation">;</span>go south</span>
<span class="line">@kill  移花宫女弟子<span class="token punctuation">,</span>移花宫女弟子 </span>
<span class="line">go south</span>
<span class="line">@kill  移花宫女弟子<span class="token punctuation">,</span>移花宫女弟子 </span>
<span class="line"><span class="token punctuation">[</span><span class="token keyword">if</span><span class="token punctuation">]</span> <span class="token punctuation">(</span>_DungeonWaitSkillCD<span class="token punctuation">)</span> <span class="token operator">==</span> 打开</span>
<span class="line">    @cd</span>
<span class="line">go southeast</span>
<span class="line">@kill  涟星 </span>
<span class="line"><span class="token punctuation">[</span><span class="token keyword">if</span><span class="token punctuation">]</span> <span class="token punctuation">(</span>_DungeonWaitSkillCD<span class="token punctuation">)</span> <span class="token operator">==</span> 打开</span>
<span class="line">    @cd</span>
<span class="line">go northwest<span class="token punctuation">;</span>go southwest</span>
<span class="line">@kill  邀月 </span>
<span class="line">look hua</span>
<span class="line">@tip  <span class="token function">你数了下大概有</span><span class="token punctuation">(</span>$number<span class="token punctuation">)</span>朵花 </span>
<span class="line">go southeast</span>
<span class="line">look bed<span class="token punctuation">;</span>pushstart bed<span class="token punctuation">;</span>pushleft bed<span class="token punctuation">[</span><span class="token punctuation">(</span>number<span class="token punctuation">)</span><span class="token punctuation">]</span></span>
<span class="line">pushright bed<span class="token punctuation">[</span><span class="token number">8</span><span class="token punctuation">]</span></span>
<span class="line">go down<span class="token punctuation">;</span>fire<span class="token punctuation">;</span>go west</span>
<span class="line">@kill  花无缺 </span>
<span class="line">look xia<span class="token punctuation">;</span>open xia</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>下面先拿其中一条语句来简单看看：</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line"><span class="token comment">// raid.flow</span></span>
<span class="line"><span class="token operator">&lt;</span><span class="token operator">--</span><span class="token operator">-</span></span>
<span class="line"><span class="token punctuation">[</span><span class="token keyword">if</span><span class="token punctuation">]</span> <span class="token punctuation">(</span><span class="token operator">:</span>hpPer<span class="token punctuation">)</span><span class="token operator">&lt;</span><span class="token number">0.8</span></span>
<span class="line">    @liaoshang</span>
<span class="line"><span class="token operator">--</span><span class="token operator">-</span><span class="token operator">></span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><ul>
<li>被 <code v-pre>&lt;---</code> 和 <code v-pre>---&gt;</code> 包围起来的语句是<strong>守护语句</strong>，它不会立即执行，但是当在其下方的每一条语句执行完毕时，都会执行该条守护语句；</li>
<li><code v-pre>[if] (:hpPer)&lt;0.8</code> 是一个条件控制，只有满足该条件才会执行后面语句；</li>
<li>上面条件控制中 <code v-pre>(:hpPer)</code> 是使用了一个预置变量，表示角色的气血剩余百分比；</li>
<li><code v-pre>@liaoshang</code> 是一条 <strong>@语句</strong> ，它会执行疗伤直至角色气血回满 (，才会执行接下来的语句)。</li>
</ul>
<p>所以这条语句就实现了角色每次行动后，都会检查气血是否少于 80%；若是，就会自动疗伤，直至回满气血后才会执行接下来的语句。</p>
<p>再来看另外几条语句：</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line"><span class="token comment">// raid.flow</span></span>
<span class="line">look hua</span>
<span class="line">@tip <span class="token function">你数了下大概有</span><span class="token punctuation">(</span>$number<span class="token punctuation">)</span>朵花</span>
<span class="line"><span class="token operator">...</span></span>
<span class="line">pushleft bed<span class="token punctuation">[</span><span class="token punctuation">(</span>number<span class="token punctuation">)</span><span class="token punctuation">]</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><ul>
<li>在 <code v-pre>@tip 你数了下大概有($number)朵花</code> 中我们等待获取包含 ”你数了下大概有?朵花“ 的系统提示，并创建了一个名为 <code v-pre>number</code> 的变量来保存花朵数目 (假设为 3)；</li>
<li>在 <code v-pre>pushleft bed[(number)]</code> 中我们使用了上面创建的变量 <code v-pre>number</code>，所以语句会变成 <code v-pre>pushleft bed[3]</code>；</li>
<li><code v-pre>pushleft bed[3]</code> 等价于 <code v-pre>pushleft bed;pushleft bed;pushleft bed</code>，即向左推动床 3 次。</li>
</ul>
<p>于是，就这样，我们实现了观察左侧 Boss 房间的花朵数，并推动床相应次数的需求。</p>
<p><strong>欢迎使用 wsmud_Raid 自定义流程功能编写你自己需要的流程。</strong></p>
</div></template>


