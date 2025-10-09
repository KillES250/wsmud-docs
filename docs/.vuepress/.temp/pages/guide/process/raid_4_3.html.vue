<template><div><h1 id="_3-变量使用" tabindex="-1"><a class="header-anchor" href="#_3-变量使用"><span>3. 变量使用</span></a></h1>
<h2 id="定义、赋值变量" tabindex="-1"><a class="header-anchor" href="#定义、赋值变量"><span>定义、赋值变量</span></a></h2>
<p>可以使用形如 ($变量名)=初始值 的语句定义一个变量并初始化，或修改已存在变量的值，例如：</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line"><span class="token punctuation">(</span>$number<span class="token punctuation">)</span><span class="token operator">=</span><span class="token number">3</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><p>复制上方代码</p>
<p><strong>请使用 大小写字母、数字、_ (下划线) 组成变量名。</strong></p>
<p><strong>不要定义 _ 开头的变量，Raid 自身使用此类变量名。</strong></p>
<blockquote>
<p>有些 @语句 (下文会介绍) 也可以定义变量。</p>
</blockquote>
<h2 id="使用变量" tabindex="-1"><a class="header-anchor" href="#使用变量"><span>使用变量</span></a></h2>
<p>在随后的语句中均可以 <code v-pre>(变量名)</code> 形式使用之前定义的变量，例如：</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line">go west<span class="token punctuation">[</span><span class="token punctuation">(</span>number<span class="token punctuation">)</span><span class="token punctuation">]</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><center><small>复制上方代码</small></center>
<h2 id="变量的作用范围" tabindex="-1"><a class="header-anchor" href="#变量的作用范围"><span>变量的作用范围</span></a></h2>
<ul>
<li>
<p>若变量名开头大写则表示是全局变量，将会持久化保存；
即，在一个流程中定义的全局变量，可以在另外一个流程中使用；在一个流程中修改某个全局变量的值，其他流程运行时将会使用该全局变量的这个新值。</p>
</li>
<li>
<p>若变量名开头小写则只能在流程的当前执行过程中使用；</p>
</li>
</ul>
<h2 id="算术运算" tabindex="-1"><a class="header-anchor" href="#算术运算"><span>算术运算</span></a></h2>
<p>支持右侧为算数运算表达式例如：<code v-pre>($number)=(number)+1</code></p>
<p>算术运算符：<code v-pre>+</code>、<code v-pre>-</code>、<code v-pre>*</code>、<code v-pre>/</code>、<code v-pre>%</code></p>
<h2 id="注意" tabindex="-1"><a class="header-anchor" href="#注意"><span>注意：</span></a></h2>
<p>当你使用变量获取ID 这种可能是0开头的变量时，建议使用<code v-pre>&quot;&quot;</code>将变量包裹起来，例如：</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line"><span class="token punctuation">(</span>$id1<span class="token punctuation">)</span> <span class="token operator">=</span> <span class="token punctuation">{</span>r长老<span class="token punctuation">}</span><span class="token operator">?</span></span>
<span class="line"><span class="token punctuation">(</span>$id2<span class="token punctuation">)</span> <span class="token operator">=</span> <span class="token punctuation">{</span>r长老<span class="token punctuation">}</span><span class="token operator">?</span></span>
<span class="line"><span class="token punctuation">[</span><span class="token keyword">if</span><span class="token punctuation">]</span> <span class="token string">"(id1)"</span><span class="token operator">==</span><span class="token string">"(id2)"</span></span>
<span class="line">  @print ok</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="预置变量" tabindex="-1"><a class="header-anchor" href="#预置变量"><span>预置变量</span></a></h2>
<p>wsmud_raid 预置了以下变量，可以直接使用</p>
<table>
<thead>
<tr>
<th style="text-align:center">变量</th>
<th style="text-align:center">含义</th>
<th style="text-align:center">值</th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align:center">:id</td>
<td style="text-align:center">角色id</td>
<td style="text-align:center"></td>
</tr>
<tr>
<td style="text-align:center">:name</td>
<td style="text-align:center">角色当前名字</td>
<td style="text-align:center"></td>
</tr>
<tr>
<td style="text-align:center">:grade</td>
<td style="text-align:center">角色当前境界</td>
<td style="text-align:center">百姓,武士,武师,宗师,武圣,武帝,武神</td>
</tr>
<tr>
<td style="text-align:center">:family</td>
<td style="text-align:center">角色当前门派</td>
<td style="text-align:center">武当派,华山派,少林派,峨眉派,逍遥派,丐帮,杀手楼,武馆</td>
</tr>
<tr>
<td style="text-align:center">:energy</td>
<td style="text-align:center">角色当前精力值</td>
<td style="text-align:center"></td>
</tr>
<tr>
<td style="text-align:center">:money</td>
<td style="text-align:center">角色当前金钱，每次打开背包都会刷新数值</td>
<td style="text-align:center">转换为铜板后的数值</td>
</tr>
<tr>
<td style="text-align:center">:hp</td>
<td style="text-align:center">角色当前气血值</td>
<td style="text-align:center"></td>
</tr>
<tr>
<td style="text-align:center">:maxHp</td>
<td style="text-align:center">角色当前最大气血值</td>
<td style="text-align:center"></td>
</tr>
<tr>
<td style="text-align:center">:hpPer</td>
<td style="text-align:center">角色当前气血剩余百分比 0-1</td>
<td style="text-align:center"></td>
</tr>
<tr>
<td style="text-align:center">:mp</td>
<td style="text-align:center">角色当前内力值</td>
<td style="text-align:center"></td>
</tr>
<tr>
<td style="text-align:center">:maxMp</td>
<td style="text-align:center">角色当前最大内力值</td>
<td style="text-align:center"></td>
</tr>
<tr>
<td style="text-align:center">:mpPer</td>
<td style="text-align:center">角色当前内力剩余百分比</td>
<td style="text-align:center">0-1</td>
</tr>
<tr>
<td style="text-align:center">:living</td>
<td style="text-align:center">角色是否活着</td>
<td style="text-align:center">true,false</td>
</tr>
<tr>
<td style="text-align:center">:state</td>
<td style="text-align:center">角色状态</td>
<td style="text-align:center">发呆,疗伤,打坐,挖矿,工作,练习,学习</td>
</tr>
<tr>
<td style="text-align:center">:combating</td>
<td style="text-align:center">角色是否在战斗中</td>
<td style="text-align:center">true,false</td>
</tr>
<tr>
<td style="text-align:center">:free</td>
<td style="text-align:center">角色是否自由的(无忙乱等状态)</td>
<td style="text-align:center">true,false</td>
</tr>
<tr>
<td style="text-align:center">:gains</td>
<td style="text-align:center">角色最新一轮收益统计数据</td>
<td style="text-align:center"></td>
</tr>
<tr>
<td style="text-align:center">:room</td>
<td style="text-align:center">角色当前所在房间名称</td>
<td style="text-align:center">如：扬州城-广场</td>
</tr>
<tr>
<td style="text-align:center">:path</td>
<td style="text-align:center">角色当前所在房间路径</td>
<td style="text-align:center">如：yz/guangchang</td>
</tr>
<tr>
<td style="text-align:center">:eq0</td>
<td style="text-align:center">角色装备的武器 id</td>
<td style="text-align:center"></td>
</tr>
<tr>
<td style="text-align:center">:eq1</td>
<td style="text-align:center">角色装备的衣服 id</td>
<td style="text-align:center"></td>
</tr>
<tr>
<td style="text-align:center">:eq2</td>
<td style="text-align:center">角色装备的鞋 id</td>
<td style="text-align:center"></td>
</tr>
<tr>
<td style="text-align:center">:eq3</td>
<td style="text-align:center">角色装备的头部 id</td>
<td style="text-align:center"></td>
</tr>
<tr>
<td style="text-align:center">:eq4</td>
<td style="text-align:center">角色装备的披风 id</td>
<td style="text-align:center"></td>
</tr>
<tr>
<td style="text-align:center">:eq5</td>
<td style="text-align:center">角色装备的戒指 id</td>
<td style="text-align:center"></td>
</tr>
<tr>
<td style="text-align:center">:eq6</td>
<td style="text-align:center">角色装备的项链 id</td>
<td style="text-align:center"></td>
</tr>
<tr>
<td style="text-align:center">:eq7</td>
<td style="text-align:center">角色装备的饰品 id</td>
<td style="text-align:center"></td>
</tr>
<tr>
<td style="text-align:center">:eq8</td>
<td style="text-align:center">角色装备的护腕 id</td>
<td style="text-align:center"></td>
</tr>
<tr>
<td style="text-align:center">:eq9</td>
<td style="text-align:center">角色装备的腰带 id</td>
<td style="text-align:center"></td>
</tr>
<tr>
<td style="text-align:center">:eq10</td>
<td style="text-align:center">角色装备的暗器 id</td>
<td style="text-align:center"></td>
</tr>
<tr>
<td style="text-align:center">:kf_quan</td>
<td style="text-align:center">角色装备的拳脚技能 sid</td>
<td style="text-align:center"></td>
</tr>
<tr>
<td style="text-align:center">:kf_nei</td>
<td style="text-align:center">角色装备的内功技能 sid</td>
<td style="text-align:center"></td>
</tr>
<tr>
<td style="text-align:center">:kf_zhao</td>
<td style="text-align:center">角色装备的招架技能 sid</td>
<td style="text-align:center"></td>
</tr>
<tr>
<td style="text-align:center">:kf_qing</td>
<td style="text-align:center">角色装备的轻功技能 sid</td>
<td style="text-align:center"></td>
</tr>
<tr>
<td style="text-align:center">:kf_jian</td>
<td style="text-align:center">角色装备的剑法技能 sid</td>
<td style="text-align:center"></td>
</tr>
<tr>
<td style="text-align:center">:kf_dao</td>
<td style="text-align:center">角色装备的刀法技能 sid</td>
<td style="text-align:center"></td>
</tr>
<tr>
<td style="text-align:center">:kf_gun</td>
<td style="text-align:center">角色装备的棍法技能 sid</td>
<td style="text-align:center"></td>
</tr>
<tr>
<td style="text-align:center">:kf_bian</td>
<td style="text-align:center">角色装备的鞭法技能 sid</td>
<td style="text-align:center"></td>
</tr>
<tr>
<td style="text-align:center">:kf_an</td>
<td style="text-align:center">角色装备的暗器技能 sid</td>
<td style="text-align:center"></td>
</tr>
<tr>
<td style="text-align:center">:kf_quan_c</td>
<td style="text-align:center">装备的拳脚对应技能的品质</td>
<td style="text-align:center">hiw,hig,hic,hiy,hiz,hio,ord</td>
</tr>
<tr>
<td style="text-align:center">:kf_nei_c</td>
<td style="text-align:center">装备的内功对应技能的品质</td>
<td style="text-align:center">hiw,hig,hic,hiy,hiz,hio,ord</td>
</tr>
<tr>
<td style="text-align:center">:kf_zhao_c</td>
<td style="text-align:center">装备的招架对应技能的品质</td>
<td style="text-align:center">hiw,hig,hic,hiy,hiz,hio,ord</td>
</tr>
<tr>
<td style="text-align:center">:kf_qing_c</td>
<td style="text-align:center">装备的轻功对应技能的品质</td>
<td style="text-align:center">hiw,hig,hic,hiy,hiz,hio,ord</td>
</tr>
<tr>
<td style="text-align:center">:kf_jian_c</td>
<td style="text-align:center">装备的剑法对应技能的品质</td>
<td style="text-align:center">hiw,hig,hic,hiy,hiz,hio,ord</td>
</tr>
<tr>
<td style="text-align:center">:kf_dao_c</td>
<td style="text-align:center">装备的刀法对应技能的品质</td>
<td style="text-align:center">hiw,hig,hic,hiy,hiz,hio,ord</td>
</tr>
<tr>
<td style="text-align:center">:kf_gun_c</td>
<td style="text-align:center">装备的棍法对应技能的品质</td>
<td style="text-align:center">hiw,hig,hic,hiy,hiz,hio,ord</td>
</tr>
<tr>
<td style="text-align:center">:kf_bian_c</td>
<td style="text-align:center">装备的鞭法对应技能的品质</td>
<td style="text-align:center">hiw,hig,hic,hiy,hiz,hio,ord</td>
</tr>
<tr>
<td style="text-align:center">:kf_an_c</td>
<td style="text-align:center">装备的暗器对应技能的品质</td>
<td style="text-align:center">hiw,hig,hic,hiy,hiz,hio,ord</td>
</tr>
<tr>
<td style="text-align:center">:day</td>
<td style="text-align:center">当前星期几</td>
<td style="text-align:center">1-7</td>
</tr>
<tr>
<td style="text-align:center">:date</td>
<td style="text-align:center">当前日期</td>
<td style="text-align:center">1-31</td>
</tr>
<tr>
<td style="text-align:center">:hour</td>
<td style="text-align:center">当前小时</td>
<td style="text-align:center">0-23</td>
</tr>
<tr>
<td style="text-align:center">:minute</td>
<td style="text-align:center">当前分钟</td>
<td style="text-align:center">0-59</td>
</tr>
<tr>
<td style="text-align:center">:second</td>
<td style="text-align:center">当前秒</td>
<td style="text-align:center">0-59</td>
</tr>
</tbody>
</table>
<h2 id="预置方法" tabindex="-1"><a class="header-anchor" href="#预置方法"><span>预置方法</span></a></h2>
<h3 id="血量与内力" tabindex="-1"><a class="header-anchor" href="#血量与内力"><span>血量与内力</span></a></h3>
<h4 id="hp-、-maxhp-、-mp-、-maxmp" tabindex="-1"><a class="header-anchor" href="#hp-、-maxhp-、-mp-、-maxmp"><span>(:hp )、(:maxHp )、(:mp )、(:maxMp )</span></a></h4>
<p>均需指定角色 id，例如</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line"><span class="token punctuation">(</span>$id<span class="token punctuation">)</span> <span class="token operator">=</span> <span class="token punctuation">{</span>r王语嫣<span class="token punctuation">}</span><span class="token operator">?</span></span>
<span class="line">@<span class="token function">print</span> <span class="token punctuation">(</span><span class="token operator">:</span><span class="token function">hp</span> <span class="token punctuation">(</span>id<span class="token punctuation">)</span><span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div></div></div><p>如果房间内不存在指定的 id，则会返回 -1。</p>
<h3 id="状态判断" tabindex="-1"><a class="header-anchor" href="#状态判断"><span>状态判断</span></a></h3>
<h4 id="status" tabindex="-1"><a class="header-anchor" href="#status"><span>(:status )</span></a></h4>
<ol>
<li>判断角色自身是否携带特定状态：
<code v-pre>(:status &lt;状态&gt;)</code> 返回 <code v-pre>true</code> 或 <code v-pre>false</code>。例如：</li>
</ol>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line"><span class="token punctuation">[</span><span class="token keyword">if</span><span class="token punctuation">]</span> <span class="token punctuation">(</span><span class="token operator">:</span>status weapon<span class="token punctuation">)</span> <span class="token operator">==</span> <span class="token boolean">false</span></span>
<span class="line">    $waitpfm sword<span class="token punctuation">.</span>wu</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div></div></div><p>判断自身没有无招 buff，则施放技能无招。</p>
<p>当不知道状态代码时，点开代码，然后点击状态buff即可看到输出</p>
<p>如下，我们看到静心的代码为：<code v-pre>room</code>
<img src="/raid/raid_4_3_1.webp" alt=""></p>
<ol start="2">
<li>判断指定角色身上是否携带特定 buff：</li>
</ol>
<p>现在除了上述用法，还可在 buff 的 sid 后添加 , 和角色 id，来获知房间内的任一角色是否携有某个 buff，例如：</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line"><span class="token punctuation">(</span>$id<span class="token punctuation">)</span> <span class="token operator">=</span> <span class="token punctuation">{</span>r掌门<span class="token punctuation">}</span><span class="token operator">?</span></span>
<span class="line"><span class="token punctuation">(</span><span class="token operator">:</span>status busy<span class="token punctuation">,</span><span class="token punctuation">(</span>id<span class="token punctuation">)</span><span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div></div></div><p>注意，因为预置函数和预置变量会早于 id 占位符被处理，所以不要在预置函数中直接使用 id 占位符。</p>
<h3 id="技能冷却" tabindex="-1"><a class="header-anchor" href="#技能冷却"><span>技能冷却</span></a></h3>
<h4 id="cd" tabindex="-1"><a class="header-anchor" href="#cd"><span>(:cd )</span></a></h4>
<p>判断是否技能处于冷却状态，例如：</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line"><span class="token punctuation">(</span>$sanCding<span class="token punctuation">)</span> <span class="token operator">=</span> <span class="token punctuation">(</span><span class="token operator">:</span>cd force<span class="token punctuation">.</span>san<span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><p>这是在判断 <code v-pre>force.san</code> 即技能真武除邪是否处于 cd 状态，并将结果赋值给变量 <code v-pre>$sanCding</code>。</p>
<p>具体格式：<code v-pre>(:cd &lt;技能的sid&gt;)</code>
返回值： <code v-pre>true</code> 或 <code v-pre>false</code>。<code v-pre>true</code> 表示技能处于冷却中，<code v-pre>false</code> 表示技能已冷却。</p>
<h3 id="模糊匹配房间名字" tabindex="-1"><a class="header-anchor" href="#模糊匹配房间名字"><span>模糊匹配房间名字</span></a></h3>
<h4 id="room" tabindex="-1"><a class="header-anchor" href="#room"><span>(:room )</span></a></h4>
<p>模糊匹配当前房间名字，例如：</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line"><span class="token comment">// 当前房间为住房-练功房</span></span>
<span class="line"><span class="token comment">// 判断是否处于公共区域</span></span>
<span class="line"><span class="token punctuation">(</span>$<span class="token keyword">public</span><span class="token punctuation">)</span> <span class="token operator">=</span> <span class="token punctuation">(</span><span class="token operator">:</span>room 扬州城<span class="token punctuation">,</span>住房<span class="token punctuation">,</span>帮会<span class="token punctuation">,</span>襄阳城<span class="token punctuation">,</span>武道塔<span class="token punctuation">,</span>少林派<span class="token punctuation">,</span>武当派<span class="token punctuation">,</span>丐帮<span class="token punctuation">,</span>逍遥派<span class="token punctuation">,</span>峨眉派<span class="token punctuation">,</span>华山派<span class="token punctuation">,</span>杀手楼<span class="token punctuation">)</span></span>
<span class="line">@print <span class="token function">公共区域：</span><span class="token punctuation">(</span><span class="token keyword">public</span><span class="token punctuation">)</span></span>
<span class="line"><span class="token comment">// 输出结果：公共区域：true</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 判断是否处于副本中</span></span>
<span class="line"><span class="token punctuation">(</span>$fb<span class="token punctuation">)</span> <span class="token operator">=</span> <span class="token punctuation">(</span><span class="token operator">:</span>room 副本<span class="token punctuation">)</span></span>
<span class="line">@print <span class="token function">副本中：</span><span class="token punctuation">(</span>fb<span class="token punctuation">)</span></span>
<span class="line"><span class="token comment">// 输出结果：副本中：false</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>不同于 <code v-pre>(:room)</code> 返回房间名字，<code v-pre>(:room )</code> 模糊匹配房间，可用于判断当前是否处于某个区域内。</p>
<p>具体格式：<code v-pre>(:room &lt;房间名字1&gt;,&lt;房间名字2&gt;,&lt;房间名字3&gt;)</code></p>
<p>返回值：<code v-pre>true</code> 或 <code v-pre>false</code>。</p>
<h3 id="weapon-来判断刀剑" tabindex="-1"><a class="header-anchor" href="#weapon-来判断刀剑"><span>(:weapon ) 来判断刀剑</span></a></h3>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line"><span class="token comment">//</span></span>
<span class="line"><span class="token comment">//判断是否是剑</span></span>
<span class="line"><span class="token punctuation">(</span><span class="token operator">:</span>weapon sword<span class="token punctuation">)</span> <span class="token operator">==</span><span class="token boolean">true</span>  </span>
<span class="line"><span class="token comment">//判断是否是刀</span></span>
<span class="line"><span class="token punctuation">(</span><span class="token operator">:</span>weapon blade<span class="token punctuation">)</span> <span class="token operator">==</span><span class="token boolean">true</span>  </span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h3 id="利用-2-2-1-新增的时间预置变量-编写定时流程" tabindex="-1"><a class="header-anchor" href="#利用-2-2-1-新增的时间预置变量-编写定时流程"><span>利用 2.2.1 新增的时间预置变量，编写定时流程</span></a></h3>
<p>2.2.1 新增了时间预置变量：<code v-pre>(:day)</code>、<code v-pre>(:date)</code>、<code v-pre>(:hour)</code>、<code v-pre>(:minute)</code>、<code v-pre>(:second)</code>。</p>
<p>分别可以获取当前是星期几、几日、几时、几分、几秒。</p>
<p>结合子流程可以编写定时流程：</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line"><span class="token punctuation">[</span><span class="token keyword">while</span><span class="token punctuation">]</span> <span class="token boolean">true</span></span>
<span class="line">    <span class="token punctuation">[</span><span class="token keyword">if</span><span class="token punctuation">]</span> <span class="token punctuation">(</span><span class="token operator">:</span>hour<span class="token punctuation">)</span> <span class="token operator">>=</span> <span class="token number">5</span> <span class="token operator">&amp;&amp;</span> <span class="token punctuation">(</span><span class="token operator">:</span>minute<span class="token punctuation">)</span> <span class="token operator">>=</span> <span class="token number">3</span></span>
<span class="line">        <span class="token punctuation">[</span><span class="token keyword">break</span><span class="token punctuation">]</span></span>
<span class="line">    @wait <span class="token number">1000</span></span>
<span class="line"><span class="token comment">// 执行内容</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>或者</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line">@<span class="token function">until</span> <span class="token punctuation">(</span><span class="token operator">:</span>hour<span class="token punctuation">)</span> <span class="token operator">>=</span> <span class="token number">5</span> <span class="token operator">&amp;&amp;</span> <span class="token punctuation">(</span><span class="token operator">:</span>minute<span class="token punctuation">)</span> <span class="token operator">>=</span> <span class="token number">3</span></span>
<span class="line"><span class="token comment">// 执行内容</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div></div></div><p>如上例设置，流程会在 5:03 后执行。</p>
<h3 id="findname-根据-id-查询对应人物名字" tabindex="-1"><a class="header-anchor" href="#findname-根据-id-查询对应人物名字"><span>(:findName ) 根据 id 查询对应人物名字</span></a></h3>
<p>说明：</p>
<p>根据 id 查询对应人物名字。</p>
<p>具体格式：<code v-pre>(:findName &lt;id&gt;)</code></p>
<p>返回值：具体人名，无结果则值为 <code v-pre>null</code>。</p>
<p>范例：</p>
<p>使用【Buff状态改变】触发时，想根据 (id) 获得对应人名。</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line"><span class="token comment">// 获得一个 (id) 变量，值为 abc123efg</span></span>
<span class="line"><span class="token punctuation">(</span>$name<span class="token punctuation">)</span> <span class="token operator">=</span> <span class="token punctuation">(</span><span class="token operator">:</span><span class="token function">findName</span> <span class="token punctuation">(</span>id<span class="token punctuation">)</span><span class="token punctuation">)</span></span>
<span class="line">@<span class="token function">print</span> <span class="token punctuation">(</span>name<span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h3 id="exist-判断房间内是否存在某-id" tabindex="-1"><a class="header-anchor" href="#exist-判断房间内是否存在某-id"><span>(:exist )判断房间内是否存在某 id</span></a></h3>
<p><code v-pre>(:exist )</code> 判断房间内是否存在某 id，例如：</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line"><span class="token punctuation">(</span>$id<span class="token punctuation">)</span> <span class="token operator">=</span> <span class="token punctuation">{</span>r无崖子<span class="token punctuation">}</span></span>
<span class="line"><span class="token operator">...</span></span>
<span class="line"><span class="token punctuation">[</span><span class="token keyword">if</span><span class="token punctuation">]</span> <span class="token punctuation">(</span><span class="token operator">:</span><span class="token function">exist</span> <span class="token punctuation">(</span>id<span class="token punctuation">)</span><span class="token punctuation">)</span> <span class="token operator">==</span> <span class="token boolean">true</span></span>
<span class="line">    <span class="token operator">...</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><blockquote>
<p>如果 <code v-pre>id</code> 传入的是 <code v-pre>null</code>，则会返回 <code v-pre>false</code></p>
</blockquote>
</div></template>


