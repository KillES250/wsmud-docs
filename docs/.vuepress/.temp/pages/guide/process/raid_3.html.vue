<template><div><h1 id="请先读我-如何调试以及wsmud-pluginss常用指令" tabindex="-1"><a class="header-anchor" href="#请先读我-如何调试以及wsmud-pluginss常用指令"><span>请先读我！如何调试以及wsmud_pluginss常用指令</span></a></h1>
<h2 id="简介" tabindex="-1"><a class="header-anchor" href="#简介"><span>简介：</span></a></h2>
<p>自命令中均为脚本命令，无法脱离脚本使用。</p>
<p>当建立好自命令之后，可以添加到界面中进行执行操作。也可以打开自命令窗口进行操作。</p>
<h2 id="自命令调试" tabindex="-1"><a class="header-anchor" href="#自命令调试"><span>自命令调试：</span></a></h2>
<p>当我们不知道需要的命令以及参数时，请先打开游戏脚本代码功能，进行完善的调试测试之后在进行使用。</p>
<p>调试支持脚本自命令调试，raid.js流程调试 ，js调试</p>
<p>运行自命令直接输入即可</p>
<p>运行raid.js</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line">\\ 第一行必须为双斜杠开头</span>
<span class="line">@print helloworld</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div></div></div><p>运行js命令</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line">#js 第一行必须为#js 开头</span>
<span class="line"><span class="token function">alert</span><span class="token punctuation">(</span><span class="token string">"helloworld"</span><span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="使用自命令设置系统参数" tabindex="-1"><a class="header-anchor" href="#使用自命令设置系统参数"><span>使用自命令设置系统参数</span></a></h2>
<h3 id="系统命令" tabindex="-1"><a class="header-anchor" href="#系统命令"><span>系统命令</span></a></h3>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line">setting auto_pfm force<span class="token punctuation">.</span>tu<span class="token punctuation">,</span>unarmed<span class="token punctuation">.</span>zhen</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><p>只需要在最后加上 ; 即可</p>
<h3 id="插件自命令" tabindex="-1"><a class="header-anchor" href="#插件自命令"><span>插件自命令</span></a></h3>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line">setting auto_pfm force<span class="token punctuation">.</span>tu<span class="token punctuation">,</span>unarmed<span class="token punctuation">.</span>zhen<span class="token punctuation">;</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><h2 id="目前支持以下内置自命令" tabindex="-1"><a class="header-anchor" href="#目前支持以下内置自命令"><span>目前支持以下内置自命令</span></a></h2>
<h3 id="findplayerbyname-或-pname" tabindex="-1"><a class="header-anchor" href="#findplayerbyname-或-pname"><span>$findPlayerByName 或 $pname</span></a></h3>
<p>返回一个房间内指定名称的绝对ID</p>
<p>例如</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line">ask <span class="token function">$findPlayerByName</span><span class="token punctuation">(</span><span class="token string">"冬马"</span><span class="token punctuation">)</span><span class="token punctuation">;</span>ask <span class="token function">$pname</span><span class="token punctuation">(</span><span class="token string">"冬马"</span><span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><h3 id="finditem" tabindex="-1"><a class="header-anchor" href="#finditem"><span>$findItem</span></a></h3>
<p>返回背包内的物品绝对ID</p>
<p>注意: 名称要使用与背包中名称相同的字符串,包括颜色代码, 强化等级</p>
<p>例如</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line">drop <span class="token function">$findItem</span><span class="token punctuation">(</span><span class="token string">"养精丹"</span><span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><h3 id="wait" tabindex="-1"><a class="header-anchor" href="#wait"><span>$wait</span></a></h3>
<p>等待x 毫秒</p>
<p>例如</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line">$wait <span class="token number">10000</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><h3 id="killall" tabindex="-1"><a class="header-anchor" href="#killall"><span>$killall</span></a></h3>
<p>一键叫杀</p>
<h3 id="getall" tabindex="-1"><a class="header-anchor" href="#getall"><span>$getall</span></a></h3>
<p>拾取</p>
<h3 id="cleanall" tabindex="-1"><a class="header-anchor" href="#cleanall"><span>$cleanall</span></a></h3>
<p>清包</p>
<h3 id="to" tabindex="-1"><a class="header-anchor" href="#to"><span>$to</span></a></h3>
<p>传送</p>
<p>例如</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line">$to 住房</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><h3 id="eq" tabindex="-1"><a class="header-anchor" href="#eq"><span>$eq</span></a></h3>
<p>换套装, $eq 0 时为脱所有装备</p>
<p>例如</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line">$eq </span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><h3 id="eqskill" tabindex="-1"><a class="header-anchor" href="#eqskill"><span>$eqskill</span></a></h3>
<p>用于切换技能组设置</p>
<p>例如</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line">$eqskill <span class="token number">1</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><h3 id="killw" tabindex="-1"><a class="header-anchor" href="#killw"><span>$killw</span></a></h3>
<p>击杀完成后才会继续执行命令</p>
<p>例如</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line">$killw 武道塔守护<span class="token punctuation">;</span>go up</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><h3 id="eqw" tabindex="-1"><a class="header-anchor" href="#eqw"><span>$eqw</span></a></h3>
<p>装备物品后才会继续执行命令,注意,此处物品名称 应为完整物品名称,包括强化等级,物品品质代码</p>
<p>例如</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line">$eqw 铁镐<span class="token punctuation">;</span>go up</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><h3 id="usezml" tabindex="-1"><a class="header-anchor" href="#usezml"><span>$usezml</span></a></h3>
<p>使用已经设置好的自命令</p>
<p>语法</p>
<p>$usezml 自命令名称;</p>
<p>例如</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line">$usezml ifuleu<span class="token punctuation">;</span>go up</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><h3 id="waitpfm" tabindex="-1"><a class="header-anchor" href="#waitpfm"><span>$waitpfm</span></a></h3>
<p>使用技能,直到使用出来再继续操作</p>
<p>语法
<code v-pre>$waitpfm 技能代码;</code></p>
<p>例如</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line">$waitpfm unarmed<span class="token punctuation">.</span>zhen<span class="token punctuation">;</span>test ifuleyou</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><h3 id="startjk-和-stopjk" tabindex="-1"><a class="header-anchor" href="#startjk-和-stopjk"><span>$startjk 和 $stopjk</span></a></h3>
<p>启动或取消监控</p>
<p>语法
<code v-pre>$startjk 监控名;</code></p>
<p>例如</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line">$startjk ifuleyou<span class="token punctuation">;</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><h3 id="startpfm-和-stoppfm" tabindex="-1"><a class="header-anchor" href="#startpfm-和-stoppfm"><span>$startpfm 和 $stoppfm</span></a></h3>
<p>启动或取消自动出招</p>
<p>语法
<code v-pre>$startpfm;</code>
例如</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line">$startpfm<span class="token punctuation">;</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><h3 id="startautopfm-和-stopautopfm" tabindex="-1"><a class="header-anchor" href="#startautopfm-和-stopautopfm"><span>$startautopfm 和 $stopautopfm</span></a></h3>
<p>启动或取消指定技能的脚本自动出招</p>
<p>语法
<code v-pre>$startautopfm force.tu,unarmed.zhen;</code></p>
<p>例如</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line">$startautopfm force<span class="token punctuation">.</span>tu<span class="token punctuation">,</span>unarmed<span class="token punctuation">.</span>zhen<span class="token punctuation">;</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><h3 id="zdwk" tabindex="-1"><a class="header-anchor" href="#zdwk"><span>$zdwk</span></a></h3>
<p>自动挖矿 武帝为自动修炼</p>
<h3 id="rzdwk" tabindex="-1"><a class="header-anchor" href="#rzdwk"><span>$rzdwk</span></a></h3>
<p>自动挖矿 无视境界仅挖矿</p>
<h3 id="stopallauto-startallauto" tabindex="-1"><a class="header-anchor" href="#stopallauto-startallauto"><span>$stopallauto $startallauto</span></a></h3>
<p>本函数仅用于启动OR暂停自动boss及喜宴,若系统自动boss及喜宴未开自动,则无效</p>
<h3 id="sellall" tabindex="-1"><a class="header-anchor" href="#sellall"><span>$sellall</span></a></h3>
<p>用于整理背包</p>
<h3 id="fenjie" tabindex="-1"><a class="header-anchor" href="#fenjie"><span>$fenjie</span></a></h3>
<p>用于分解设置中的分解物品（设置存储）</p>
<h3 id="store" tabindex="-1"><a class="header-anchor" href="#store"><span>$store</span></a></h3>
<p>用于自动储存物品（设置存储）</p>
<h3 id="drop" tabindex="-1"><a class="header-anchor" href="#drop"><span>$drop</span></a></h3>
<p>用于自动丢弃物品（设置存储）</p>
<h3 id="cls" tabindex="-1"><a class="header-anchor" href="#cls"><span>$cls</span></a></h3>
<p>清理log输出</p>
<h3 id="clssakada" tabindex="-1"><a class="header-anchor" href="#clssakada"><span>$clsSakada</span></a></h3>
<p>清空伤害输出统计</p>
<h3 id="syso" tabindex="-1"><a class="header-anchor" href="#syso"><span>$syso</span></a></h3>
<p>打印信息</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line">$syso hello</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><h3 id="stop" tabindex="-1"><a class="header-anchor" href="#stop"><span>$stop</span></a></h3>
<p>停止自动</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line">$sm<span class="token punctuation">;</span>$wait <span class="token number">5000</span><span class="token punctuation">;</span>$stop</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><h3 id="music" tabindex="-1"><a class="header-anchor" href="#music"><span>$music</span></a></h3>
<p>播放<code v-pre>&lt;&lt;沧海一声笑&gt;&gt;</code>的音乐盒</p>
<h3 id="tts" tabindex="-1"><a class="header-anchor" href="#tts"><span>$tts</span></a></h3>
<p>播放文本转语音 可以播放声音</p>
<p>TTS没有声音的可以升级到windows10操作系统</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line">$tts 门派战开始</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><h3 id="tnbuy" tabindex="-1"><a class="header-anchor" href="#tnbuy"><span>$tnbuy</span></a></h3>
<p>根据设置中的自动购买信息，在当铺购买相应物品，注意 脚本未内置停止当前动作命令</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line">stopstate<span class="token punctuation">;</span>$tnbuy</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div><h3 id="atlx" tabindex="-1"><a class="header-anchor" href="#atlx"><span>$atlx</span></a></h3>
<p>自动将练习代码添加到系统设置中.当触发系统事件就会开始练习</p>
<p>0.0.32.265版本更新  后面跟上参数即可指定等级</p>
<p>例如：$atlx 3000</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line">stopstate<span class="token punctuation">;</span>$atlx<span class="token punctuation">;</span>dazuo</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div></div></template>


