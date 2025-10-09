<template><div><h1 id="_2-id-占位符" tabindex="-1"><a class="header-anchor" href="#_2-id-占位符"><span>2.id 占位符</span></a></h1>
<p>可以使用形如 {物品名称} 的方式指代 NPC 或物品 id，执行时会自动进行替换，例如：</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line"><span class="token comment">// raid.flow</span></span>
<span class="line">select <span class="token punctuation">{</span>r崔莺莺<span class="token punctuation">}</span><span class="token punctuation">;</span>ask <span class="token punctuation">{</span>r崔莺莺<span class="token punctuation">}</span> about 东厢</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div></div></div><p>id 占位符的格式如下：</p>
<p>{<code v-pre>&lt;位置&gt;</code> <code v-pre>&lt;关键字&gt;</code> <code v-pre>&lt;品质&gt;</code> <code v-pre>&lt;是否为精确查找&gt;</code> <code v-pre>&lt;获取数量&gt;</code>}<code v-pre>&lt;可为 null 否&gt;</code></p>
<p>除了关键字外，其他均为可选参数，下面来介绍这些可选参数：</p>
<h2 id="位置" tabindex="-1"><a class="header-anchor" href="#位置"><span>位置</span></a></h2>
<ul>
<li>r: room 房间内</li>
<li>b: bag 包裹内</li>
<li>d: dialog 最近打开的列表面板内（目前支持仓库列表和商人列表）</li>
</ul>
<blockquote>
<p>执行打开列表面板的系统命令后，需要调用 <code v-pre>@dialog</code> 以等待列表面板的确实打开，之后再使用 id 占位符。</p>
</blockquote>
<p>如果未指定位置：</p>
<ul>
<li>也未指定品质，则会按照房间内、包裹内、列表面板内的顺序查找</li>
<li>但指定了品质，则会按照包裹内、列表面板内的顺序查找</li>
</ul>
<h2 id="品质" tabindex="-1"><a class="header-anchor" href="#品质"><span>品质</span></a></h2>
<p>对于物品，可以指定品质：</p>
<ul>
<li>g：green 绿色</li>
<li>b：blue 蓝色</li>
<li>y：yellow 黄色</li>
<li>p：purple 紫色</li>
<li>o: orange 橙色</li>
<li>r：red 红色</li>
</ul>
<p>如果物品名称是从系统提示中截取的，则已包含品质信息可直接使用：</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line"><span class="token comment">// raid.flow</span></span>
<span class="line">@tip <span class="token function">你从平一指购买了一枚</span><span class="token punctuation">(</span>$pill<span class="token punctuation">)</span>。</span>
<span class="line">use <span class="token punctuation">{</span><span class="token function">b</span><span class="token punctuation">(</span>pill<span class="token punctuation">)</span><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>建议指代物品时指定其品质。</p>
<h2 id="是否为精确查找" tabindex="-1"><a class="header-anchor" href="#是否为精确查找"><span>是否为精确查找</span></a></h2>
<p>默认使用模糊查找，即目标 NPC 或物品名称包含 <code v-pre>{}</code> 中给出的关键字即可。</p>
<p>添加 <code v-pre>%</code> 表示进行精确查找，物品名称必须完全吻合 <code v-pre>{}</code> 中给出的关键字。例如，下面语句中的前者就是精确查找：</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line"><span class="token comment">// raid.flow</span></span>
<span class="line">select <span class="token punctuation">{</span>r财主女儿 崔莺莺<span class="token operator">%</span><span class="token punctuation">}</span><span class="token punctuation">;</span>ask <span class="token punctuation">{</span>r崔莺莺<span class="token punctuation">}</span> about 东厢</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="获取数量" tabindex="-1"><a class="header-anchor" href="#获取数量"><span>获取数量</span></a></h2>
<p>如果希望获取数量而非 id，则可通过添加 <code v-pre>#</code> 标明。例如，将武道残页保存到仓库：</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line"><span class="token comment">// raid.flow</span></span>
<span class="line"><span class="token punctuation">[</span><span class="token keyword">if</span><span class="token punctuation">]</span> <span class="token punctuation">{</span>b武道残页o<span class="token operator">%</span><span class="token punctuation">}</span><span class="token operator">?</span> <span class="token operator">!=</span> <span class="token keyword">null</span></span>
<span class="line">    store <span class="token punctuation">{</span>b武道残页o<span class="token operator">%</span>#<span class="token punctuation">}</span> <span class="token punctuation">{</span>b武道残页o<span class="token operator">%</span><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="可为-null-否" tabindex="-1"><a class="header-anchor" href="#可为-null-否"><span>可为 null 否</span></a></h2>
<p>默认会持续等待，直到找到该 NPC 或物品。</p>
<blockquote>
<p>为什么要如此设置？例如：
go west
ok {r丫鬟}
go west 后的房间信息需要等待服务器返回，{r丫鬟} 会持续等到房间信息（包含房间内的 NPC 信息）返回，以便获取丫鬟的 id。
如果允许找不到，则需要添加 <code v-pre>?</code>，未找到则为 <code v-pre>null</code>。</p>
</blockquote>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line"><span class="token comment">// raid.flow</span></span>
<span class="line"><span class="token punctuation">[</span><span class="token keyword">if</span><span class="token punctuation">]</span> <span class="token punctuation">{</span>b蒙古g<span class="token punctuation">}</span><span class="token operator">?</span> <span class="token operator">!=</span> <span class="token keyword">null</span></span>
<span class="line">    fenjie <span class="token punctuation">{</span>b蒙古g<span class="token punctuation">}</span><span class="token operator">?</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="id-占位符新增过滤器" tabindex="-1"><a class="header-anchor" href="#id-占位符新增过滤器"><span>id 占位符新增过滤器</span></a></h2>
<p>过滤器紧随 <code v-pre>}</code>，并使用 <code v-pre>#</code> 包裹，其中需要使用 js 语法，<code v-pre>obj </code>指代被筛选对象。</p>
<p>过滤器中可以使用 流程变量。</p>
<p>例如，房间中有两个长老，一个 id 为 11111111，另一个 id 为 88888888，则</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line"><span class="token punctuation">(</span>$id<span class="token punctuation">)</span> <span class="token operator">=</span> <span class="token number">11111111</span></span>
<span class="line">@print <span class="token punctuation">{</span>r长老<span class="token punctuation">}</span># obj<span class="token punctuation">.</span>id <span class="token operator">==</span> <span class="token string">"(id)"</span> #</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div></div></div><p>输出<code v-pre>88888888</code></p>
</div></template>


