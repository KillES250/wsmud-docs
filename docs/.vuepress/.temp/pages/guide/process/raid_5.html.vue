<template><div><h1 id="raid-js-api" tabindex="-1"><a class="header-anchor" href="#raid-js-api"><span>RAID.JS API</span></a></h1>
<h2 id="语句" tabindex="-1"><a class="header-anchor" href="#语句"><span>@语句</span></a></h2>
<h3 id="push-推送指令" tabindex="-1"><a class="header-anchor" href="#push-推送指令"><span>@Push 推送指令</span></a></h3>
<p>有些时候我们需要离开一段时间，但是需要知道运行结果。可以使用推送命令来推送，推送之前需要设置参数。</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line">@Push 推送文本测试</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><h3 id="msgtip-等待聊天回复" tabindex="-1"><a class="header-anchor" href="#msgtip-等待聊天回复"><span>@msgtip 等待聊天回复</span></a></h3>
<p>与@tip 用法相同,唯一不同是使用聊天频道的信息.包含所有聊天频道(房间除外)</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line">@msgtip <span class="token function">你数了数一共有</span><span class="token punctuation">(</span>$number<span class="token punctuation">)</span>朵花</span>
<span class="line">@<span class="token function">print</span> <span class="token punctuation">(</span>number<span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div></div></div><h3 id="js-调用-js、jquery" tabindex="-1"><a class="header-anchor" href="#js-调用-js、jquery"><span>@js 调用 js、jquery</span></a></h3>
<p>现在可以调用 JavaScript 了</p>
<p>可以设置流程变量接收返回值：</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line"><span class="token punctuation">(</span>$<span class="token keyword">class</span><span class="token punctuation">)</span> <span class="token operator">=</span> room<span class="token operator">-</span>name</span>
<span class="line">@<span class="token function">js</span> <span class="token punctuation">(</span>$p<span class="token punctuation">)</span> <span class="token operator">=</span> <span class="token function">$</span><span class="token punctuation">(</span><span class="token string">'.(class)'</span><span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">text</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">@<span class="token function">print</span> <span class="token punctuation">(</span>p<span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>如果不需要返回值，直接调用即可：</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line">@js <span class="token function">alert</span><span class="token punctuation">(</span><span class="token string">'good'</span><span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><h3 id="cmddelay设置系统命令的执行延迟" tabindex="-1"><a class="header-anchor" href="#cmddelay设置系统命令的执行延迟"><span>@cmdDelay设置系统命令的执行延迟</span></a></h3>
<p>只会对当前流程的后序语句生效，单位：毫秒。</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line"><span class="token comment">// raid.flow</span></span>
<span class="line">@cmdDelay <span class="token number">500</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div></div></div><h3 id="perform-保证你的技能百分百被释放" tabindex="-1"><a class="header-anchor" href="#perform-保证你的技能百分百被释放"><span>@perform 保证你的技能百分百被释放</span></a></h3>
<p>多个技能用<code v-pre>,</code>连接，同时释放</p>
<p><code v-pre>@perform sword.chan</code></p>
<p><code v-pre>@perform sword.chan,force.chu</code>
如果人物处于非自由状态，则会等到人物自由后释放。</p>
<p>希望在非自由状态释放，请使用 <code v-pre>@force</code>。</p>
<blockquote>
<p>备注：如果使用 <code v-pre>@force</code> 释放技能，暂时仍不能保证百分百释放。</p>
</blockquote>
<h3 id="toolbar-和-task-语句" tabindex="-1"><a class="header-anchor" href="#toolbar-和-task-语句"><span>@toolbar 和 @task 语句</span></a></h3>
<ul>
<li>
<p><code v-pre>@toolbar</code> 语句打开右侧工具条的面板，以便后续获取信息。</p>
<p><code v-pre>@toolbar tasks</code> 打开任务面板</p>
</li>
<li>
<p><code v-pre>@task</code> 语句
从任务面板获取信息，使用上等同于 <code v-pre>@tip</code> 语句</p>
<p>例如：<code v-pre>@task 追杀逃犯：目前完成($num)/20个，共连续完成($total)个</code></p>
</li>
<li>
<p><code v-pre>@events</code> 语句
从活动面板获取信息，使用上等同于 <code v-pre>@tip</code> 语句</p>
</li>
</ul>
<h3 id="强制执行系统指令的语句-force" tabindex="-1"><a class="header-anchor" href="#强制执行系统指令的语句-force"><span>强制执行系统指令的语句 @force</span></a></h3>
<p>默认情况下，系统指令执行前会先检查角色是否处于忙乱、昏迷等无法操作的状态；但是有时，我们需要即便在这种情况下仍执行系统指令，例如：</p>
<p>为此，新增强制执行系统指令语句 @force ，用法举例：</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line">@force $waitpfm huifu<span class="token punctuation">;</span>go north</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><h3 id="调用指定副本-暂不支持次数-fb" tabindex="-1"><a class="header-anchor" href="#调用指定副本-暂不支持次数-fb"><span>调用指定副本，暂不支持次数 @fb</span></a></h3>
<p>@fb 副本名称 难度id</p>
<ul>
<li>0 简单</li>
<li>1 困难</li>
<li>2 组队</li>
</ul>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line">@fb 财主家 <span class="token number">0</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><h3 id="开关触发器-on-off" tabindex="-1"><a class="header-anchor" href="#开关触发器-on-off"><span>开关触发器 @on @off；</span></a></h3>
<p>@on/@off 触发器名称</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line">@on 襄阳叫杀</span>
<span class="line">@off 襄阳叫杀</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div></div></div><p>0.42版本更新:</p>
<p>支持使用通配符进行开启/关闭</p>
<p>通配符支持 * ?</p>
<p>例如:</p>
<p>帮派战开启</p>
<p>帮派战号令</p>
<p>帮派战结束</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line">@on 帮派<span class="token operator">*</span></span>
<span class="line">@off 帮派<span class="token operator">*</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div></div></div><p>输入上面的代码 会开启/关闭</p>
<h3 id="静默等待语句-await" tabindex="-1"><a class="header-anchor" href="#静默等待语句-await"><span>静默等待语句 @await</span></a></h3>
<p>如果你在一个循环中使用 <code v-pre>@wait</code>，且设置的等待时间比较短，那么它会不断地在刷屏。</p>
<p>现在你可以使用 <code v-pre>@await</code>，它不会产生输出信息。</p>
<h2 id="raid-api" tabindex="-1"><a class="header-anchor" href="#raid-api"><span>Raid API</span></a></h2>
<h3 id="_1-语句" tabindex="-1"><a class="header-anchor" href="#_1-语句"><span>1. @语句</span></a></h3>
<p>很多系统指令 (如疗伤: liaoshang) 执行后需要一定时间才会结束；后续指令需要等待其运行结束再调用才能正常运行。</p>
<p>为此，可以设置等待时间，也可以采取各种手段来判断指令是否结束，以便执行后续指令。</p>
<p>@语句 以 @ 开头，是 wsmud_raid 提供的便捷语句。</p>
<p>它包含了判断指令是否结束的逻辑，直至指令执行结束才会执行它后续的语句。</p>
<p>目前，提供以下 @语句，后续会根据需求添加 (如有需求可在下方跟帖)：</p>
<h4 id="_1-kill-敌人名字1-敌人名字2" tabindex="-1"><a class="header-anchor" href="#_1-kill-敌人名字1-敌人名字2"><span>1). @kill 敌人名字1,敌人名字2,...</span></a></h4>
<p>直至杀死指定名字、数量的敌人，该语句执行完毕。</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line">@kill 管家<span class="token punctuation">,</span>家丁<span class="token punctuation">,</span>家丁</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><p>默认使用模糊查找，若在敌人名字后面添加 <code v-pre>%</code> 表示进行精确查找，敌人名字必须完全吻合指定的名字。</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line">@kill 日月神教前辈长老 曲洋<span class="token operator">%</span><span class="token punctuation">,</span>曲非烟</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><p>亦可找到 ”日月神教前辈长老 曲洋” 和 “古灵精怪 曲非烟“ 并进行击杀。</p>
<h4 id="_2-until-条件" tabindex="-1"><a class="header-anchor" href="#_2-until-条件"><span>2). @until 条件</span></a></h4>
<p>等待，直到条件满足，该语句执行完毕。</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line">@<span class="token function">until</span> <span class="token punctuation">(</span><span class="token operator">:</span>room<span class="token punctuation">)</span><span class="token operator">==</span>扬州城<span class="token operator">-</span>广场</span>
<span class="line">go north</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div></div></div><h4 id="_3-cd" tabindex="-1"><a class="header-anchor" href="#_3-cd"><span>3). @cd</span></a></h4>
<p>等待所有技能冷却结束，该语句执行完毕。</p>
<p>此外，可以等待指定技能的 cd，或等待除了指定技能外其他技能的 cd。</p>
<p>使用技能的 sid 指定技能，多个技能用 , 连接。</p>
<p>等待指定技能的 cd</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line"><span class="token comment">// 等待 缠字诀 和 三阴毒爪 的 cd</span></span>
<span class="line">@cd sword<span class="token punctuation">.</span>chan<span class="token punctuation">,</span>unarmed<span class="token punctuation">.</span>san</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div></div></div><p>等待除了指定技能外其他技能的 cd</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line"><span class="token comment">// 等待除了 真武除邪 和 一气化三清 以外所有技能的 cd</span></span>
<span class="line">@cd <span class="token operator">^</span>force<span class="token punctuation">.</span>chu<span class="token punctuation">,</span>force<span class="token punctuation">.</span>san</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div></div></div><h4 id="_4-liaoshang" tabindex="-1"><a class="header-anchor" href="#_4-liaoshang"><span>4). @liaoshang</span></a></h4>
<p>就地疗伤，直至气血回满，该语句执行完毕。</p>
<h4 id="_5-dazuo" tabindex="-1"><a class="header-anchor" href="#_5-dazuo"><span>5). @dazuo</span></a></h4>
<p>就地打坐，直至内力回满，该语句执行完毕。</p>
<h4 id="_6-renew" tabindex="-1"><a class="header-anchor" href="#_6-renew"><span>6). @renew</span></a></h4>
<p>前往武庙回复自身气血和内力，直至完成，该语句执行完毕。</p>
<h4 id="_7-eq-装备id1-装备id2" tabindex="-1"><a class="header-anchor" href="#_7-eq-装备id1-装备id2"><span>7). @eq 装备id1,装备id2</span></a></h4>
<p>穿戴指定装备，直至成功，该语句执行完毕。</p>
<p>备注：因为装备穿戴存在冷却 cd，所以直接调用 <code v-pre>eq 装备id</code> 未必能够穿戴成功。</p>
<h4 id="_8-tip-关键文字" tabindex="-1"><a class="header-anchor" href="#_8-tip-关键文字"><span>8). @tip 关键文字</span></a></h4>
<p>直至出现包含 <strong>关键文字</strong> 的系统提示，该语句执行完毕。</p>
<p>该语句中，可以截取部分信息、定义变量并用截取部分初始化，例如：</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line">@tip <span class="token function">你数了下大概有</span><span class="token punctuation">(</span>$number<span class="token punctuation">)</span>朵花</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><p>备注：<em>@tip</em> 语句的 <strong>上一条(非守护)语句</strong> 刚刚被执行的时刻起产生的系统提示，才在被搜索的范围内。</p>
<p>另外，@tip 后面允许多个条件，请用 <code v-pre>|</code> 分隔，例如：<code v-pre>@tip 你不会撬锁|钥匙($open)了秘门</code></p>
<h4 id="_9-tidybag" tabindex="-1"><a class="header-anchor" href="#_9-tidybag"><span>9). @tidyBag</span></a></h4>
<p>整理背包，直至完成，该语句执行完毕。</p>
<h4 id="_10-cleanbag" tabindex="-1"><a class="header-anchor" href="#_10-cleanbag"><span>10). @cleanBag</span></a></h4>
<p>使用游戏自带的清理包裹功能，直至完成，该语句执行完毕。</p>
<h4 id="_11-shimen" tabindex="-1"><a class="header-anchor" href="#_11-shimen"><span>11). @shimen</span></a></h4>
<p>当 wsmud_pluginss 中打开师门自动放弃时，可使用该语句做师门任务，直至完成，该语句执行完毕。</p>
<blockquote>
<p>笔者批注：这是武神1遗留命令</p>
</blockquote>
<h4 id="_12-dialog" tabindex="-1"><a class="header-anchor" href="#_12-dialog"><span>12). @dialog</span></a></h4>
<p>执行打开列表面板的系统命令后，需要调用此命令以等待列表面板的确实打开，之后再使用 id 占位符。</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line"><span class="token comment">// 打开当铺老板售卖列表</span></span>
<span class="line">select <span class="token punctuation">{</span>r唐楠<span class="token punctuation">}</span><span class="token punctuation">;</span>list <span class="token punctuation">{</span>r唐楠<span class="token punctuation">}</span></span>
<span class="line">@dialog</span>
<span class="line">buy <span class="token number">1</span> <span class="token punctuation">{</span>d引气丹g<span class="token punctuation">}</span> from <span class="token punctuation">{</span>r唐楠<span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h4 id="_13-print" tabindex="-1"><a class="header-anchor" href="#_13-print"><span>13). @print</span></a></h4>
<p>打印后面的内容，例如：</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line">@print Hello World<span class="token operator">!</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><h4 id="_14-call" tabindex="-1"><a class="header-anchor" href="#_14-call"><span>14). @call</span></a></h4>
<p>调用其他的流程，格式为：<code v-pre>@call 流程名称 参数0,参数1,...</code>
例如：
<code v-pre>@call 武道塔 74,85</code></p>
<p>在名为“武道塔”的流程中，可以用 <code v-pre>(arg0)</code>、<code v-pre>(arg1)</code> 来使用 <code v-pre>@call</code> 传来的参数，如上调用则：(arg0) 的值为 74，(arg1) 的值为 85。</p>
<p>使用 `@call; 会自动忽略被调用流程的 #语句。如何兼容两种模式可以参考本版块的已发布代码。</p>
<p>目前 <code v-pre>@call</code> 不支持嵌套调用，即被调用的流程中不能含有 <code v-pre>@call</code> 语句，后续视需求决定是否支持。</p>
<h2 id="子流程" tabindex="-1"><a class="header-anchor" href="#子流程"><span>子流程</span></a></h2>
<p>从版本 2.2.0 开始支持子流程了！</p>
<p>举例如下：</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line"><span class="token operator">&lt;=</span><span class="token operator">==</span></span>
<span class="line"><span class="token punctuation">(</span>$weapon<span class="token punctuation">)</span> <span class="token operator">=</span> <span class="token punctuation">(</span><span class="token operator">:</span>eq0<span class="token punctuation">)</span></span>
<span class="line"><span class="token punctuation">[</span><span class="token keyword">while</span><span class="token punctuation">]</span> <span class="token boolean">true</span></span>
<span class="line">    <span class="token punctuation">[</span><span class="token keyword">if</span><span class="token punctuation">]</span> <span class="token punctuation">(</span><span class="token operator">:</span>eq0<span class="token punctuation">)</span> <span class="token operator">!=</span> <span class="token punctuation">(</span>weapon<span class="token punctuation">)</span></span>
<span class="line">        @<span class="token function">eq</span> <span class="token punctuation">(</span>weapon<span class="token punctuation">)</span></span>
<span class="line">    @wait <span class="token number">500</span></span>
<span class="line"><span class="token operator">===</span><span class="token operator">></span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>使用说明：</p>
<ol>
<li>子流程代码需要使用 &lt;===  和 ===&gt; 包裹来声明。</li>
<li>在流程的任意处均可声明子流程：</li>
</ol>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line"><span class="token punctuation">[</span><span class="token keyword">if</span><span class="token punctuation">]</span> <span class="token punctuation">{</span>r大坏蛋<span class="token punctuation">}</span><span class="token operator">?</span> <span class="token operator">!=</span> <span class="token keyword">null</span></span>
<span class="line">    <span class="token operator">&lt;=</span><span class="token operator">==</span></span>
<span class="line">    <span class="token punctuation">(</span>$weapon<span class="token punctuation">)</span> <span class="token operator">=</span> <span class="token punctuation">(</span><span class="token operator">:</span>eq0<span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">[</span><span class="token keyword">while</span><span class="token punctuation">]</span> <span class="token boolean">true</span></span>
<span class="line">        <span class="token punctuation">[</span><span class="token keyword">if</span><span class="token punctuation">]</span> <span class="token punctuation">(</span><span class="token operator">:</span>eq0<span class="token punctuation">)</span> <span class="token operator">!=</span> <span class="token punctuation">(</span>weapon<span class="token punctuation">)</span></span>
<span class="line">            @<span class="token function">eq</span> <span class="token punctuation">(</span>weapon<span class="token punctuation">)</span></span>
<span class="line">        @wait <span class="token number">500</span></span>
<span class="line">    <span class="token operator">===</span><span class="token operator">></span></span>
<span class="line">    @kill 大坏蛋</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><ol>
<li>子流程会在声明处自动开始运行。</li>
<li>主流程暂停、继续运行、停止时，所有子流程会执行同样操作。</li>
<li>暂时无法单独停止某个子流程的运行，后续如有需求可以添加此功能。</li>
<li>子流程内的（非全局）变量是独立于主流程的，即子流程无法直接使用主流程内的（非全局）变量。
如果希望在子流程中使用主流程中的某个值，或反过来希望在主流程中使用子流程中的某个值，请使用全局变量传递值。</li>
<li>暂时不支持在被调用流程中使用子流程，后续版本会完善。</li>
</ol>
<p><strong>注意！如果你的子流程中包含发送系统指令，那么请注意控制发送系统指令的总体频度，否则可能会引发系统制裁导致流程异常。</strong></p>
<p>在子流程中定义可随时停止的流程</p>
<p>在流程最后定义</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line"><span class="token operator">&lt;=</span><span class="token operator">==</span></span>
<span class="line"><span class="token punctuation">[</span><span class="token keyword">if</span><span class="token punctuation">]</span> <span class="token punctuation">(</span>$needStop<span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">[</span>exit<span class="token punctuation">]</span></span>
<span class="line"><span class="token operator">===</span><span class="token operator">></span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>新建一个自命令 raid.js</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line"><span class="token punctuation">(</span>$needStop<span class="token punctuation">)</span><span class="token operator">=</span><span class="token boolean">true</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><h2 id="语句-参数配置界面" tabindex="-1"><a class="header-anchor" href="#语句-参数配置界面"><span>#语句(参数配置界面)</span></a></h2>
<p>使用#语句可以弹出参数配置界面，用户可以输入流程运行需要的参数。例如：</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line"><span class="token function">#select</span> <span class="token punctuation">(</span>$cleanWay<span class="token punctuation">)</span> <span class="token operator">=</span> 背包清理方案<span class="token punctuation">,</span>不清理<span class="token operator">|</span>售卖<span class="token operator">|</span>存仓及售卖<span class="token punctuation">,</span>存仓及售卖</span>
<span class="line"><span class="token function">#input</span> <span class="token punctuation">(</span>$repeat<span class="token punctuation">)</span> <span class="token operator">=</span> 重复次数<span class="token punctuation">,</span><span class="token number">1</span></span>
<span class="line">#config</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>将会弹出如下界面：
<img src="/raid/raid_5_1.webp" alt=""></p>
<h3 id="_1-input" tabindex="-1"><a class="header-anchor" href="#_1-input"><span>1). #input</span></a></h3>
<p>格式为 <code v-pre>#input ($&lt;变量名&gt;)=&lt;说明文字&gt;,&lt;默认值&gt;</code></p>
<h3 id="_2-select" tabindex="-1"><a class="header-anchor" href="#_2-select"><span>2). #select</span></a></h3>
<p>格式为 <code v-pre>#select ($&lt;变量名&gt;)=&lt;说明文字&gt;,&lt;选项1|选项2|选项3|...&gt;,&lt;默认值&gt;</code></p>
<h3 id="_3-config" tabindex="-1"><a class="header-anchor" href="#_3-config"><span>3). #config</span></a></h3>
<p>弹出参数配置界面。</p>
</div></template>


