<template><div><h1 id="触发器使用指南" tabindex="-1"><a class="header-anchor" href="#触发器使用指南"><span>触发器使用指南</span></a></h1>
<h2 id="新建触发器" tabindex="-1"><a class="header-anchor" href="#新建触发器"><span>新建触发器</span></a></h2>
<ol>
<li>
<p>点击触发，右上角新建</p>
</li>
<li>
<p>选择一个触发器类型，即触发事件
<img src="/trigger/trigger_1.webp" alt=""></p>
</li>
<li>
<p>左侧配置限制条件，右侧输入流程代码，别忘了给触发器命名。
<img src="/trigger/trigger_2.png" alt="">
右上角保存。</p>
</li>
<li>
<p>点亮触发器，它就开始工作了；再点一次它熄灭就不在工作了。
<img src="/trigger/trigger_3.png" alt=""></p>
</li>
</ol>
<h2 id="输入类型的限制条件说明" tabindex="-1"><a class="header-anchor" href="#输入类型的限制条件说明"><span>输入类型的限制条件说明</span></a></h2>
<ol>
<li>
<p>可以使用<code v-pre>|</code>来设置多种条件
例如：<code v-pre>新聊天信息</code>-<code v-pre>发言人</code>，可以设置为 <code v-pre>站牌|萧王孙</code>；这样，站牌和萧王孙说的话都能监控到。</p>
</li>
<li>
<p>如果限制条件的说明文字中包含“关键字”
拿<code v-pre>物品拾取</code>的<code v-pre>名称关键字</code>来说，只要拾取的物品名称包含关键字就可以。
例如：设置<code v-pre>名称关键字</code>为 <code v-pre>蒙古|大宋</code>，则蒙古枪、大宋军枪之类的物品拾取，均会触发。</p>
</li>
</ol>
<h2 id="预设变量" tabindex="-1"><a class="header-anchor" href="#预设变量"><span>预设变量</span></a></h2>
<p>不同类型的触发器预设了不同的变量，可以直接使用。</p>
<p>例如，“新聊天信息”中就预设了 <code v-pre>(content)</code> （聊天信息内容）等变量。</p>
<h2 id="触发器静默提示" tabindex="-1"><a class="header-anchor" href="#触发器静默提示"><span>触发器静默提示</span></a></h2>
<p>代码前加上</p>
<div class="language-raid line-numbers-mode" data-highlighter="prismjs" data-ext="raid"><pre v-pre><code class="language-raid"><span class="line">// ~silent</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><p>即可</p>
</div></template>


