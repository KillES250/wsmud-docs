import{_ as r,c as d,e as o,a,d as s,b as e,w as i,r as t,o as u}from"./app-DlcqkjQ6.js";const m={};function g(b,n){const c=t("cmd"),l=t("hig"),p=t("hic");return u(),d("div",null,[n[14]||(n[14]=o(`<h1 id="自定监控教程" tabindex="-1"><a class="header-anchor" href="#自定监控教程"><span>自定监控教程</span></a></h1><p>在本软件中，自定监控得到了重写，现在直接使用js来编写监控</p><p>为了方便用户编写监控，这里提供了一个黄牛绝大部分数据包的示例表</p><h2 id="角色信息" tabindex="-1"><a class="header-anchor" href="#角色信息"><span>角色信息</span></a></h2><ul><li>返回的角色信息数据结构</li><li><code>example</code>:</li></ul><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span>&#39;roles&#39;<span class="token punctuation">,</span></span>
<span class="line">  roles<span class="token operator">:</span><span class="token punctuation">[</span></span>
<span class="line">    <span class="token punctuation">{</span>name<span class="token operator">:</span>&#39;xxx&#39;<span class="token punctuation">,</span>title<span class="token operator">:</span>&#39;普通百姓&#39;<span class="token punctuation">,</span>id<span class="token operator">:</span>&#39;1w8afe09d8b&#39;<span class="token punctuation">}</span><span class="token punctuation">,</span></span>
<span class="line">    <span class="token punctuation">{</span>name<span class="token operator">:</span>&#39;xxx&#39;<span class="token punctuation">,</span>title<span class="token operator">:</span>&#39;普通百姓&#39;<span class="token punctuation">,</span>id<span class="token operator">:</span>&#39;3wszme09d78&#39;<span class="token punctuation">}</span><span class="token punctuation">,</span></span>
<span class="line">    <span class="token punctuation">{</span>name<span class="token operator">:</span>&#39;xxx&#39;<span class="token punctuation">,</span>title<span class="token operator">:</span>&#39;普通百姓&#39;<span class="token punctuation">,</span>id<span class="token operator">:</span>&#39;4ijshe09d6b&#39;<span class="token punctuation">}</span><span class="token punctuation">,</span></span>
<span class="line">    <span class="token punctuation">{</span>name<span class="token operator">:</span>&#39;xxx&#39;<span class="token punctuation">,</span>title<span class="token operator">:</span>&#39;普通百姓&#39;<span class="token punctuation">,</span>id<span class="token operator">:</span>&#39;fwzske09d96&#39;<span class="token punctuation">}</span><span class="token punctuation">,</span></span>
<span class="line">    <span class="token punctuation">{</span>name<span class="token operator">:</span>&#39;xxx&#39;<span class="token punctuation">,</span>title<span class="token operator">:</span>&#39;&lt;hig&gt;武师&lt;/hig&gt;&#39;<span class="token punctuation">,</span>id<span class="token operator">:</span>&#39;keicfck6497&#39;<span class="token punctuation">}</span></span>
<span class="line">  <span class="token punctuation">]</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre><code class="language-json"><span class="line">    <span class="token punctuation">{</span></span>
<span class="line">        type<span class="token operator">:</span> string;</span>
<span class="line">        roles<span class="token operator">:</span> <span class="token punctuation">{</span></span>
<span class="line">            name<span class="token operator">:</span> string; <span class="token comment">//角色名称</span></span>
<span class="line">            title<span class="token operator">:</span> string; <span class="token comment">//角色称号</span></span>
<span class="line">            id<span class="token operator">:</span> string  <span class="token comment">//角色id</span></span>
<span class="line">        <span class="token punctuation">}</span><span class="token punctuation">[</span><span class="token punctuation">]</span>;</span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="登录信息数" tabindex="-1"><a class="header-anchor" href="#登录信息数"><span>登录信息数</span></a></h2><ul><li>返回的登录信息数据结构</li><li><code>example</code>:</li></ul><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span><span class="token string">&quot;login&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  setting<span class="token operator">:</span><span class="token punctuation">{</span><span class="token property">&quot;ban_pk&quot;</span><span class="token operator">:</span><span class="token number">1</span><span class="token punctuation">,</span><span class="token property">&quot;auto_get&quot;</span><span class="token operator">:</span><span class="token number">1</span><span class="token punctuation">,</span><span class="token property">&quot;auto_work&quot;</span><span class="token operator">:</span><span class="token string">&quot;wakuang&quot;</span><span class="token punctuation">,</span><span class="token property">&quot;off_move&quot;</span><span class="token operator">:</span><span class="token number">1</span><span class="token punctuation">,</span><span class="token property">&quot;auto_sortitem&quot;</span><span class="token operator">:</span><span class="token number">1</span><span class="token punctuation">,</span><span class="token property">&quot;show_command&quot;</span><span class="token operator">:</span><span class="token number">1</span><span class="token punctuation">,</span><span class="token property">&quot;show_damage&quot;</span><span class="token operator">:</span><span class="token number">1</span><span class="token punctuation">,</span><span class="token property">&quot;auto_showcombat&quot;</span><span class="token operator">:</span><span class="token number">1</span><span class="token punctuation">,</span><span class="token property">&quot;auto_hideroom&quot;</span><span class="token operator">:</span><span class="token number">1</span><span class="token punctuation">,</span><span class="token property">&quot;no_combatmsg&quot;</span><span class="token operator">:</span><span class="token number">1</span><span class="token punctuation">,</span><span class="token property">&quot;keep_msg&quot;</span><span class="token operator">:</span><span class="token number">1</span><span class="token punctuation">}</span><span class="token punctuation">,</span></span>
<span class="line">  id<span class="token operator">:</span><span class="token string">&quot;keicfcb6497&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  level<span class="token operator">:</span><span class="token number">2</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre><code class="language-json"><span class="line">    <span class="token punctuation">{</span></span>
<span class="line">        type<span class="token operator">:</span> string;</span>
<span class="line">        setting<span class="token operator">:</span> <span class="token punctuation">{</span>  <span class="token comment">// 登录设置</span></span>
<span class="line">            <span class="token punctuation">[</span>key<span class="token operator">:</span> string<span class="token punctuation">]</span><span class="token operator">:</span> number | string;</span>
<span class="line">        <span class="token punctuation">}</span>;</span>
<span class="line">        id<span class="token operator">:</span> string; <span class="token comment">// 角色id</span></span>
<span class="line">        level<span class="token operator">:</span> number; <span class="token comment">// 角色境界(颜色)</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="技能信息" tabindex="-1"><a class="header-anchor" href="#技能信息"><span>技能信息</span></a></h2><ul><li><p>技能信息数据结构</p></li><li><p><code>example</code>:</p></li></ul><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span><span class="token string">&quot;perform&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  skills<span class="token operator">:</span><span class="token punctuation">[</span></span>
<span class="line">  <span class="token punctuation">{</span>id<span class="token operator">:</span><span class="token string">&quot;force.xi&quot;</span><span class="token punctuation">,</span>name<span class="token operator">:</span><span class="token string">&quot;紫气东来&quot;</span><span class="token punctuation">,</span>distime<span class="token operator">:</span><span class="token number">60000</span><span class="token punctuation">}</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token punctuation">{</span>id<span class="token operator">:</span><span class="token string">&quot;unarmed.po&quot;</span><span class="token punctuation">,</span>name<span class="token operator">:</span><span class="token string">&quot;破玉&quot;</span><span class="token punctuation">,</span>distime<span class="token operator">:</span><span class="token number">16000</span><span class="token punctuation">}</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token punctuation">{</span>id<span class="token operator">:</span><span class="token string">&quot;parry.pojian&quot;</span><span class="token punctuation">,</span>name<span class="token operator">:</span><span class="token string">&quot;破字诀&quot;</span><span class="token punctuation">,</span>distime<span class="token operator">:</span><span class="token number">10000</span><span class="token punctuation">}</span></span>
<span class="line">  <span class="token punctuation">]</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><blockquote><p>在装备变更、技能增(学习)、删、重置时会得到返回</p></blockquote><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre><code class="language-json"><span class="line">    <span class="token punctuation">{</span></span>
<span class="line">        type<span class="token operator">:</span> string;</span>
<span class="line">        skills<span class="token operator">:</span> <span class="token punctuation">{</span></span>
<span class="line">            id<span class="token operator">:</span> string; <span class="token comment">// 技能id</span></span>
<span class="line">            name<span class="token operator">:</span> string; <span class="token comment">// 技能名称</span></span>
<span class="line">            distime<span class="token operator">:</span> number; <span class="token comment">// 技能冷却时间</span></span>
<span class="line">        <span class="token punctuation">}</span><span class="token punctuation">[</span><span class="token punctuation">]</span>;</span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="聊天信息" tabindex="-1"><a class="header-anchor" href="#聊天信息"><span>聊天信息</span></a></h2><ul><li><p>聊天信息数据结构</p></li><li><p><code>example</code>:</p></li></ul><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  <span class="token property">&quot;type&quot;</span><span class="token operator">:</span><span class="token string">&quot;msg&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">&quot;ch&quot;</span><span class="token operator">:</span><span class="token string">&quot;chat&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">&quot;content&quot;</span><span class="token operator">:</span><span class="token string">&quot;显示伤害统计&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">&quot;uid&quot;</span><span class="token operator">:</span><span class="token string">&quot;w7ovfcb5247&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">&quot;lv&quot;</span><span class="token operator">:</span><span class="token number">3</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">&quot;name&quot;</span><span class="token operator">:</span><span class="token string">&quot;夏晓暮月&quot;</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre><code class="language-json"><span class="line">    <span class="token punctuation">{</span></span>
<span class="line">        type<span class="token operator">:</span> string;</span>
<span class="line">        ch<span class="token operator">:</span> string; <span class="token comment">// 聊天频道</span></span>
<span class="line">        content<span class="token operator">:</span> string; <span class="token comment">// 聊天内容</span></span>
<span class="line">        uid<span class="token operator">:</span> string; <span class="token comment">// 角色id</span></span>
<span class="line">        lv<span class="token operator">:</span> number; <span class="token comment">// 角色境界(颜色)渲染用</span></span>
<span class="line">        name<span class="token operator">:</span> string; <span class="token comment">// 角色名称</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="文本信息信息" tabindex="-1"><a class="header-anchor" href="#文本信息信息"><span>文本信息信息</span></a></h2><ul><li>聊天信息数据结构 这是黄牛的纯文本信息，原始返回就是string</li><li><code>example</code>:</li></ul><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span><span class="token string">&quot;text&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  msg<span class="token operator">:</span>&#39;你被攻击的伤害为&lt;hig&gt;<span class="token number">100</span>&lt;/hig&gt;点。&#39;</span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><blockquote><p>注：在wsp中被处理为type: &#39;text&#39;</p></blockquote><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre><code class="language-json"><span class="line">    <span class="token punctuation">{</span></span>
<span class="line">        type<span class="token operator">:</span> string;</span>
<span class="line">        msg<span class="token operator">:</span> string; <span class="token comment">// 文本信息</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="房间信息" tabindex="-1"><a class="header-anchor" href="#房间信息"><span>房间信息</span></a></h2><ul><li><p>返回的房间信息数据结构</p></li><li><p><code>example</code>:</p></li></ul><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span><span class="token string">&quot;room&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  path<span class="token operator">:</span><span class="token string">&quot;yz/kuang&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  name<span class="token operator">:</span><span class="token string">&quot;扬州城-矿山&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  desc<span class="token operator">:</span><span class="token string">&quot;这里原来是一处高山，不知道什么原因崩塌了，四周散落着各种石块。据说有人在这里找到过稀有的宝石，所以有不少来来往往的人们背着背篓在这里碰运气。&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  commands<span class="token operator">:</span><span class="token punctuation">[</span><span class="token punctuation">{</span>cmd<span class="token operator">:</span><span class="token string">&quot;wa&quot;</span><span class="token punctuation">,</span>name<span class="token operator">:</span><span class="token string">&quot;挖矿&quot;</span><span class="token punctuation">}</span><span class="token punctuation">]</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><blockquote><p>1、此条返回是在exits返回之前</p></blockquote>`,29)),a("blockquote",null,[a("p",null,[n[1]||(n[1]=s("2、desc中包含了",-1)),e(c,{cmd:"cmd"},{default:i(()=>[...n[0]||(n[0]=[s("命令",-1)])]),_:1}),n[2]||(n[2]=s("的信息(正则时要区分大小写),这些命令要被处理成commands的格式推入commands中",-1))])]),n[15]||(n[15]=o(`<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre><code class="language-json"><span class="line">    <span class="token punctuation">{</span></span>
<span class="line">        type<span class="token operator">:</span> string;</span>
<span class="line">        path<span class="token operator">:</span> string; <span class="token comment">// 房间路径</span></span>
<span class="line">        name<span class="token operator">:</span> string; <span class="token comment">// 房间名称</span></span>
<span class="line">        desc<span class="token operator">:</span> string; <span class="token comment">// 房间描述</span></span>
<span class="line">        commands<span class="token operator">:</span> <span class="token punctuation">{</span>   <span class="token comment">// 房间命令</span></span>
<span class="line">            cmd<span class="token operator">:</span> string;  <span class="token comment">// 命令</span></span>
<span class="line">            name<span class="token operator">:</span> string; <span class="token comment">// 命令名称</span></span>
<span class="line">        <span class="token punctuation">}</span><span class="token punctuation">[</span><span class="token punctuation">]</span>;</span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="房间出口信息" tabindex="-1"><a class="header-anchor" href="#房间出口信息"><span>房间出口信息</span></a></h2><ul><li><p>返回的房间出口信息数据结构</p></li><li><p><code>example</code>:</p></li></ul><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span><span class="token string">&quot;exits&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  items<span class="token operator">:</span><span class="token punctuation">{</span><span class="token property">&quot;east&quot;</span><span class="token operator">:</span><span class="token string">&quot;西门&quot;</span><span class="token punctuation">}</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><blockquote><p>1、此条返回是在room返回之后，items返回之前</p></blockquote><blockquote><p>2、如果触发主动叫杀会在combat返回之后</p></blockquote><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre><code class="language-json"><span class="line">    <span class="token punctuation">{</span></span>
<span class="line">        type<span class="token operator">:</span> string;</span>
<span class="line">        items<span class="token operator">:</span> <span class="token punctuation">{</span> <span class="token comment">// 房间出口数组</span></span>
<span class="line">            <span class="token punctuation">[</span>key<span class="token operator">:</span> string<span class="token punctuation">]</span><span class="token operator">:</span> string; <span class="token comment">// 房间出口元素</span></span>
<span class="line">        <span class="token punctuation">}</span>;</span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="房间内人物信息" tabindex="-1"><a class="header-anchor" href="#房间内人物信息"><span>房间内人物信息</span></a></h2><ul><li><p>返回的房间内人物信息数据结构</p></li><li><p><code>example</code>:</p></li></ul><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span><span class="token string">&quot;items&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  items<span class="token operator">:</span><span class="token punctuation">[</span></span>
<span class="line">    <span class="token punctuation">{</span></span>
<span class="line">      id<span class="token operator">:</span><span class="token string">&quot;keicfkb6497&quot;</span><span class="token punctuation">,</span></span>
<span class="line">      name<span class="token operator">:</span><span class="token string">&quot;&lt;hig&gt;武师 xxx&lt;/hig&gt;&quot;</span><span class="token punctuation">,</span></span>
<span class="line">      p<span class="token operator">:</span><span class="token number">1</span><span class="token punctuation">,</span></span>
<span class="line">      mp<span class="token operator">:</span><span class="token number">91611</span><span class="token punctuation">,</span></span>
<span class="line">      hp<span class="token operator">:</span><span class="token number">56790</span><span class="token punctuation">,</span></span>
<span class="line">      max_mp<span class="token operator">:</span><span class="token number">92450</span><span class="token punctuation">,</span></span>
<span class="line">      max_hp<span class="token operator">:</span><span class="token number">56805</span><span class="token punctuation">,</span></span>
<span class="line">      status<span class="token operator">:</span><span class="token punctuation">[</span></span>
<span class="line">        <span class="token punctuation">{</span></span>
<span class="line">          sid<span class="token operator">:</span><span class="token string">&quot;force&quot;</span><span class="token punctuation">,</span></span>
<span class="line">          name<span class="token operator">:</span><span class="token string">&quot;紫气东来&quot;</span><span class="token punctuation">,</span></span>
<span class="line">          duration<span class="token operator">:</span><span class="token number">28190</span><span class="token punctuation">,</span></span>
<span class="line">          overtime<span class="token operator">:</span><span class="token number">1209</span></span>
<span class="line">        <span class="token punctuation">}</span></span>
<span class="line">      <span class="token punctuation">]</span></span>
<span class="line">    <span class="token punctuation">}</span><span class="token punctuation">,</span></span>
<span class="line">    <span class="token number">0</span></span>
<span class="line">  <span class="token punctuation">]</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><blockquote><p>1、此条返回是在exits之后</p></blockquote><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre><code class="language-json"><span class="line">    <span class="token punctuation">{</span></span>
<span class="line">        type<span class="token operator">:</span> string;</span>
<span class="line">        items<span class="token operator">:</span> (<span class="token punctuation">{</span></span>
<span class="line">            id<span class="token operator">:</span> string; <span class="token comment">// 人物id</span></span>
<span class="line">            name<span class="token operator">:</span> string; <span class="token comment">// 人物名称</span></span>
<span class="line">            p<span class="token operator">:</span> number; <span class="token comment">// 是否玩家</span></span>
<span class="line">            mp<span class="token operator">:</span> number; <span class="token comment">// 人物内力</span></span>
<span class="line">            hp<span class="token operator">:</span> number; <span class="token comment">// 人物血量</span></span>
<span class="line">            max_mp<span class="token operator">:</span> number; <span class="token comment">// 人物最大内力</span></span>
<span class="line">            max_hp<span class="token operator">:</span> number; <span class="token comment">// 人物最大血量</span></span>
<span class="line">            status<span class="token operator">:</span> <span class="token punctuation">{</span> <span class="token comment">// 人物buff列表</span></span>
<span class="line">                sid<span class="token operator">:</span> string; <span class="token comment">// buffid</span></span>
<span class="line">                name<span class="token operator">:</span> string; <span class="token comment">// buff名称</span></span>
<span class="line">                duration<span class="token operator">:</span> number; <span class="token comment">// buff持续时间</span></span>
<span class="line">                overtime<span class="token operator">:</span> number; <span class="token comment">// buff剩余时间</span></span>
<span class="line">                count<span class="token operator">:</span> number; <span class="token comment">// buff层数</span></span>
<span class="line">                downside<span class="token operator">:</span> boolean  <span class="token comment">// 是否是负面buff</span></span>
<span class="line">            <span class="token punctuation">}</span><span class="token punctuation">[</span><span class="token punctuation">]</span>;</span>
<span class="line">        <span class="token punctuation">}</span> | number)<span class="token punctuation">[</span><span class="token punctuation">]</span>; <span class="token comment">// 这里itmes始终会以0结束，所以items的返回数据中会多出一个0(接口做联合声明)</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="返回的房间内人物新增信息数据结构" tabindex="-1"><a class="header-anchor" href="#返回的房间内人物新增信息数据结构"><span>返回的房间内人物新增信息数据结构</span></a></h2><ul><li><code>example</code>:</li></ul><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span><span class="token string">&quot;itemadd&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  id<span class="token operator">:</span><span class="token string">&quot;xgm9fd09f92&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  name<span class="token operator">:</span><span class="token string">&quot;&lt;hig&gt;武师 楚离歌&lt;/hig&gt;&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  p<span class="token operator">:</span><span class="token number">1</span><span class="token punctuation">,</span></span>
<span class="line">  mp<span class="token operator">:</span><span class="token number">59815</span><span class="token punctuation">,</span></span>
<span class="line">  hp<span class="token operator">:</span><span class="token number">35386</span><span class="token punctuation">,</span></span>
<span class="line">  max_mp<span class="token operator">:</span><span class="token number">81923</span><span class="token punctuation">,</span></span>
<span class="line">  max_hp<span class="token operator">:</span><span class="token number">50398</span><span class="token punctuation">,</span></span>
<span class="line">  status<span class="token operator">:</span><span class="token punctuation">[</span><span class="token punctuation">]</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre><code class="language-json"><span class="line">    <span class="token punctuation">{</span></span>
<span class="line">        type<span class="token operator">:</span> string;</span>
<span class="line">        id<span class="token operator">:</span> string; <span class="token comment">// 人物id</span></span>
<span class="line">        name<span class="token operator">:</span> string; <span class="token comment">// 人物名称</span></span>
<span class="line">        p<span class="token operator">:</span> number; <span class="token comment">// 是否玩家</span></span>
<span class="line">        mp<span class="token operator">:</span> number; <span class="token comment">// 人物内力</span></span>
<span class="line">        hp<span class="token operator">:</span> number; <span class="token comment">// 人物血量</span></span>
<span class="line">        max_mp<span class="token operator">:</span> number; <span class="token comment">// 人物最大内力</span></span>
<span class="line">        max_hp<span class="token operator">:</span> number; <span class="token comment">// 人物最大血量</span></span>
<span class="line">        status<span class="token operator">:</span> <span class="token punctuation">{</span> <span class="token comment">// 人物buff列表</span></span>
<span class="line">            sid<span class="token operator">:</span> string; <span class="token comment">// buffid</span></span>
<span class="line">            name<span class="token operator">:</span> string; <span class="token comment">// buff名称</span></span>
<span class="line">            duration<span class="token operator">:</span> number; <span class="token comment">// buff持续时间</span></span>
<span class="line">            overtime<span class="token operator">:</span> number; <span class="token comment">// buff剩余时间</span></span>
<span class="line">            count<span class="token operator">:</span> number; <span class="token comment">// buff层数</span></span>
<span class="line">            downside<span class="token operator">:</span> boolean  <span class="token comment">// 是否是负面buff</span></span>
<span class="line">        <span class="token punctuation">}</span><span class="token punctuation">[</span><span class="token punctuation">]</span>;</span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="返回的房间内人物移除信息数据结构" tabindex="-1"><a class="header-anchor" href="#返回的房间内人物移除信息数据结构"><span>返回的房间内人物移除信息数据结构</span></a></h2><ul><li><code>example</code>:</li></ul><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span><span class="token string">&quot;itemremove&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  id<span class="token operator">:</span>&quot;keicfcb6497</span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre><code class="language-json"><span class="line">    <span class="token punctuation">{</span></span>
<span class="line">        type<span class="token operator">:</span> string;</span>
<span class="line">        id<span class="token operator">:</span> string; <span class="token comment">// 人物id</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="状态信息" tabindex="-1"><a class="header-anchor" href="#状态信息"><span>状态信息</span></a></h2><ul><li><p>状态信息数据结构</p></li><li><p><code>example</code>:</p></li></ul><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span><span class="token string">&quot;state&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  state<span class="token operator">:</span><span class="token string">&quot;你正在挖矿中&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  desc<span class="token operator">:</span><span class="token punctuation">[</span></span>
<span class="line">    <span class="token string">&quot;你扒拉着石头，仔细寻找碎石中有没有宝贝。&quot;</span><span class="token punctuation">,</span></span>
<span class="line">    <span class="token string">&quot;你拿着一块小石头对着阳光仔细的看着，不知道是不是宝贝。&quot;</span><span class="token punctuation">,</span></span>
<span class="line">    <span class="token string">&quot;你扔掉手中的碎石继续寻找，加油吧，运气好你就发达了。&quot;</span></span>
<span class="line">  <span class="token punctuation">]</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><blockquote><p>此返回经常出现一个空返回，只有type</p></blockquote><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre><code class="language-json"><span class="line">    <span class="token punctuation">{</span></span>
<span class="line">        type<span class="token operator">:</span> string;</span>
<span class="line">        state<span class="token operator">:</span> string; <span class="token comment">// 状态名称</span></span>
<span class="line">        desc<span class="token operator">:</span> string<span class="token punctuation">[</span><span class="token punctuation">]</span>; <span class="token comment">// 状态描述</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="buff信息" tabindex="-1"><a class="header-anchor" href="#buff信息"><span>buff信息</span></a></h2><ul><li><p>buff信息相关数据包，较为繁杂</p></li><li><p><code>example</code>:</p></li></ul><blockquote><p>正常buff添加</p></blockquote><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span><span class="token string">&quot;status&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">&quot;action&quot;</span><span class="token operator">:</span><span class="token string">&quot;add&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  id<span class="token operator">:</span><span class="token string">&quot;keicfcb6497&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  sid<span class="token operator">:</span><span class="token string">&quot;force&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">&quot;name&quot;</span><span class="token operator">:</span><span class="token string">&quot;紫气东来&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">&quot;duration&quot;</span><span class="token operator">:</span><span class="token number">28190</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><blockquote><p>downside是debuff标识</p></blockquote><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span><span class="token string">&quot;status&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">&quot;action&quot;</span><span class="token operator">:</span><span class="token string">&quot;add&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  id<span class="token operator">:</span><span class="token string">&quot;ha2wfe95314&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  sid<span class="token operator">:</span><span class="token string">&quot;liuyang&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">&quot;name&quot;</span><span class="token operator">:</span><span class="token string">&quot;生死符&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">&quot;duration&quot;</span><span class="token operator">:</span><span class="token number">11900</span><span class="token punctuation">,</span></span>
<span class="line">  downside<span class="token operator">:</span><span class="token boolean">true</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><blockquote><p>这个含有层数</p></blockquote><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span><span class="token string">&quot;status&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">&quot;action&quot;</span><span class="token operator">:</span><span class="token string">&quot;add&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  id<span class="token operator">:</span><span class="token string">&quot;q89hfcb5200&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  sid<span class="token operator">:</span><span class="token string">&quot;parry&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">&quot;name&quot;</span><span class="token operator">:</span><span class="token string">&quot;唱仙法&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">&quot;duration&quot;</span><span class="token operator">:</span><span class="token number">6830</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">&quot;count&quot;</span><span class="token operator">:</span><span class="token number">1</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><blockquote><p>buff消失</p></blockquote><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span><span class="token string">&quot;status&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">&quot;action&quot;</span><span class="token operator">:</span><span class="token string">&quot;remove&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  id<span class="token operator">:</span><span class="token string">&quot;keicfcb6497&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  sid<span class="token operator">:</span><span class="token string">&quot;force&quot;</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><blockquote><p>这个貌似是被清除buff时的返回。。神经病莫非</p></blockquote><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span><span class="token string">&quot;status&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">&quot;action&quot;</span><span class="token operator">:</span><span class="token string">&quot;remove&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  id<span class="token operator">:</span><span class="token string">&quot;keicfcb6497&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  sid<span class="token operator">:</span><span class="token punctuation">[</span><span class="token number">0</span><span class="token punctuation">,</span>&#39;force&#39;<span class="token punctuation">]</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><blockquote><p>层数变化</p></blockquote><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span><span class="token string">&quot;status&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">&quot;action&quot;</span><span class="token operator">:</span><span class="token string">&quot;refresh&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  id<span class="token operator">:</span><span class="token string">&quot;keicfcb6497&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  sid<span class="token operator">:</span><span class="token string">&quot;parry&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  count<span class="token operator">:</span><span class="token number">2</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span><span class="token string">&quot;status&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">&quot;action&quot;</span><span class="token operator">:</span><span class="token string">&quot;clear&quot;</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><ol><li><p>当<code>action</code>为<code>add</code>时，<code>sid</code>为<code>buffid</code>，<code>name</code>为buff名称，<code>duration</code>为buff持续时间</p></li><li><p>当<code>action</code>为<code>remove</code>时:</p></li></ol><hr><ul><li><p>正常移除时，<strong>sid</strong>为字符串</p></li><li><p>特殊移除时，<strong>sid</strong>为数组:</p></li><li><p>震慑在脱离战斗后移除，<strong>sid</strong>为<code>[0,&#39;zhenshe&#39;]</code></p></li><li><p>湮灭在战斗中去除对方所有<code>buff</code>,<code>debuff</code>,<code>[0,&#39;xxxx&#39;,&#39;yyyy]</code></p></li><li><p>特殊移除的数组中第一个元素一定为<code>0</code>，<strong>狗日的莫非</strong>为什么要这么写？</p></li></ul><hr><ol start="3"><li><p>当<code>action</code>为<code>refresh</code>时，<code>sid</code>为<code>buffid</code>，<code>count</code>为<code>buff</code>层数的变化目标</p></li><li><p>当<code>action</code>为<code>clear</code>时，清空所有<code>buff</code></p></li></ol><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre><code class="language-json"><span class="line">    <span class="token punctuation">{</span></span>
<span class="line">        type<span class="token operator">:</span> string;</span>
<span class="line">        action<span class="token operator">:</span> string;</span>
<span class="line">        id<span class="token operator">:</span> string;</span>
<span class="line">        sid<span class="token operator">:</span> string | <span class="token punctuation">[</span>number<span class="token punctuation">,</span> string<span class="token punctuation">]</span>;</span>
<span class="line">        name<span class="token operator">:</span> string;</span>
<span class="line">        duration?<span class="token operator">:</span> number;</span>
<span class="line">        count?<span class="token operator">:</span> number;</span>
<span class="line">        downside?<span class="token operator">:</span> boolean;</span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="技能施放返回" tabindex="-1"><a class="header-anchor" href="#技能施放返回"><span>技能施放返回</span></a></h2><ul><li><p>技能施放返回数据结构</p></li><li><p><code>example</code>:</p></li></ul><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span><span class="token string">&quot;dispfm&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  id<span class="token operator">:</span><span class="token string">&quot;force.xi&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  rtime<span class="token operator">:</span><span class="token number">500</span><span class="token punctuation">,</span></span>
<span class="line">  distime<span class="token operator">:</span><span class="token number">60500</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><blockquote><p>重要说明:</p></blockquote><blockquote><p>一、该返回至少返回一个type跟id字段</p></blockquote><blockquote><p>二、当id为all时</p></blockquote><blockquote><ul><li>1、只有all字段(存在无法处理【冷却被改变】)，只能通过perfrom返回中的distime字段对所有技能进行冷却重置(逆天道)</li></ul></blockquote><blockquote><ul><li>2、当rtime字段存在时,判定为定乾坤或者白虎之力的返回。</li></ul></blockquote><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre><code class="language-json"><span class="line">    <span class="token punctuation">{</span></span>
<span class="line">        type<span class="token operator">:</span> string;</span>
<span class="line">        id<span class="token operator">:</span> string;</span>
<span class="line">        rtime?<span class="token operator">:</span> number;</span>
<span class="line">        distime?<span class="token operator">:</span> number;</span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="血量内力发生变化的返回" tabindex="-1"><a class="header-anchor" href="#血量内力发生变化的返回"><span>血量内力发生变化的返回</span></a></h2><ul><li><p>血量内力发生变化的返回数据结构</p></li><li><p><code>example</code>:</p></li></ul><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span><span class="token string">&quot;sc&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  id<span class="token operator">:</span><span class="token string">&quot;7vlmfccc429&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  hp<span class="token operator">:</span><span class="token number">31281</span><span class="token punctuation">,</span></span>
<span class="line">  max_hp<span class="token operator">:</span><span class="token number">31288</span><span class="token punctuation">,</span></span>
<span class="line">  mp<span class="token operator">:</span><span class="token number">50772</span><span class="token punctuation">,</span></span>
<span class="line">  max_mp<span class="token operator">:</span><span class="token number">50772</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><blockquote><p>通常不是全字段返回，只有部分字段。</p></blockquote><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre><code class="language-json"><span class="line">    <span class="token punctuation">{</span></span>
<span class="line">        type<span class="token operator">:</span> string;</span>
<span class="line">        id<span class="token operator">:</span> string;</span>
<span class="line">        hp?<span class="token operator">:</span> number;</span>
<span class="line">        max_hp?<span class="token operator">:</span> number;</span>
<span class="line">        mp?<span class="token operator">:</span> number;</span>
<span class="line">        max_mp?<span class="token operator">:</span> number;</span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="战斗状态改变" tabindex="-1"><a class="header-anchor" href="#战斗状态改变"><span>战斗状态改变</span></a></h2><ul><li><p>战斗状态改变数据结构</p></li><li><p><code>example</code>:</p></li></ul><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span><span class="token string">&quot;combat&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  start<span class="token operator">:</span><span class="token number">1</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span><span class="token string">&quot;combat&quot;</span><span class="token punctuation">,</span></span>
<span class="line">  end<span class="token operator">:</span><span class="token number">1</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><blockquote><p>战斗开始返回start字段，战斗结束返回end字段</p></blockquote><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre><code class="language-json"><span class="line">    <span class="token punctuation">{</span></span>
<span class="line">        type<span class="token operator">:</span> string;</span>
<span class="line">        start?<span class="token operator">:</span> number;</span>
<span class="line">        end?<span class="token operator">:</span> number;</span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="清除冷却时间的返回" tabindex="-1"><a class="header-anchor" href="#清除冷却时间的返回"><span>清除冷却时间的返回</span></a></h2><ul><li><p>清除冷却时间的返回数据结构</p></li><li><p>@example:</p></li></ul><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">    type<span class="token operator">:</span><span class="token string">&quot;clearDistime&quot;</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><blockquote><p>天地诀施放时得到的返回</p><ul><li>1、该技能的dispfm会在当前返回之后，因此在清除冷却时不需要清除天地诀自身冷却，</li><li>2、所以该返回后立即清空 skillpool中的 skillsInCd 跟 skillsTimeOutList</li></ul></blockquote><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre><code class="language-json"><span class="line">    interface clearDistime <span class="token punctuation">{</span></span>
<span class="line">        type<span class="token operator">:</span> string;</span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>/**</p><ul><li>@description 会话返回【dailog】大类</li><li>@module 主键 会在分支中标注 */</li></ul>`,73)),a("p",null,[n[7]||(n[7]=s(`namespace dailogTypes { // ————————————————————————————————————————背包相关————————————————————————————————————————// /** * 背包完整数据结构返回 * @module bag : 背包主键 * @module eqs : 装备主键 * @interface pack * @summary:(data.type==='dialog' && data.dialog==='pack' && data.items && data.money && data.eqs && data.max_item_count && data.eq_group) * @example:{"type":"dialog","dialog":"pack","items":[["`,-1)),e(l,null,{default:i(()=>[...n[3]||(n[3]=[s("碎裂的蓝宝石",-1)])]),_:1}),n[8]||(n[8]=s('","umwxfcb652e",1823,1,"块",1000,0,0,0,0,10,0],["',-1)),e(l,null,{default:i(()=>[...n[4]||(n[4]=[s("玄晶",-1)])]),_:1}),n[9]||(n[9]=s('","5jgwfcb660f",1445,1,"块",1000,0,0,0,0,0,0],...],"money":4165710,eqs:[["',-1)),e(p,null,{default:i(()=>[...n[5]||(n[5]=[s("铁镐",-1)])]),_:1}),n[10]||(n[10]=s('","mrcmfe5c6cf",2,0,1],...],max_item_count:100,eq_group:0} * @description: * 1、原始中的items跟eqs返回需要按照备注进行反序列化 * 2、sell all之后也会返回。sellall 不再返回单个物品的移动数据，而是直接返回整个被处理过后的背包数据，所以避免使用sellall ',-1)),n[11]||(n[11]=a("em",null,"/ interface Pack { type: string; dialog: string; items: [ [ string, // 物品名称 name string, // 物品ID id number, // 数量 count number, // 级别 grade string, // 单位 unit number, // 价格 value number, // 能否装备 can_eq number, // 能否使用 can_use number, // 能否打开 can_open number, // 能否学习 can_study number, // 能否合成 can_combine number // 是否锁定 locked ] ][]; money: number; eqs: [ [ string, // 装备名称 string, // 装备ID number, // 级别 grade number, // 能否使用 can_use number // 是否锁定 locked ] ][]; max_item_count: number; // 最大物品数量 eq_group: number; // 当前装备组 } /",-1)),n[12]||(n[12]=s(`* * 背包获取的物品返回【物品进入背包】 * @interface PackAdd * @summary:(data.type==='dialog' && data.dialog==='pack' && data.name && data.id && data.count && data.grade && data.unit && data.value && data.money) * @example:{type:"dialog",dialog:"pack",name:"`,-1)),e(p,null,{default:i(()=>[...n[6]||(n[6]=[s("扫荡符",-1)])]),_:1}),n[13]||(n[13]=s('",id:"sumcfea0382",count:11,grade:2,unit:"个",value:0,money:71700} * @description: 获取物品信息 有物品进入背包时会触发返回字段并不总是全字段返回，强烈备注【物品id合并原则】 */ interface Packadd { type: string; // dialog dialog: string; // pack name: string; // 物品名称 id: string; // 物品ID count: number; // 数量 grade: number; // 级别 unit: string; // 单位 value: number; // 价格 can_eq?: number; // 能否装备 can_use?: number; // 能否使用 can_open?: number; // 能否打开 can_study?: number; // 能否学习 can_combine?: number; // 能否合成 locked?: number; // 是否锁定 money: number; // 金币 }',-1))]),n[16]||(n[16]=a("pre",null,[a("code",null,`/**
 * 背包物品删除返回【物品离开背包】
 * @interface PackRemove
 * @summary:(data.type==='dialog' && data.dialog==='pack' && data.id && data.remove && data.money)
 * @example:{type:"dialog",dialog:"pack",id:"fc42fd3acdd",remove:1,money:4165710}
 * @description: 删除物品信息
 */
interface PackRemove {
    type: string; // dialog
    dialog: string; // pack
    id: string; // 物品ID
    remove: number; // 删除数量
    money: number; // 金币
}

/**
 *  背包物品装备返回【物品装备卸除】
 * @interface eqPack
 * @summary:(data.type==='dialog' && data.dialog==='pack' && data.id && (data.uneq || data.eq))
 * @example:{type:"dialog",dialog:"pack",id:"5jgwfcb660f",eq:1}
 * @example:{type:"dialog",dialog:"pack",id:"5jgwfcb660f",uneq:1}
 * @description: 装备物品信息
    拆装装备时，背包无返回但是需要自添加背包更新逻辑
    下掉装备时,需要从根据id字段从背包的eqs位置的位置删除该条数据
    然后是添加装备到背包，使用eqs得到的整个字段
    [
        string,    // 装备名称(原有)
        string,    // 装备ID (原有)
        number,    // 数量 count (不存在，但是新生成为1)
        number,    // 级别 grade (原有)
        string,    // 单位 unit (不存在，但是新生成为件[随意无影响])
        number,    // 价格 value (不存在，但是新生成为1000[随意无影响])
        number,    // 能否装备 can_eq (不存在，但是新生成为1[表示可装备属性])
        number,    // 能否使用 can_use (原有)
        number,    // 能否打开 can_open (不存在，默认生成为0[表示不可打开属性])
        number,    // 能否学习 can_study (不存在，默认生成为0[表示不可学习属性])
        number,    // 能否合成 can_combine (不存在，默认生成为0[表示不可合成属性])
        number     // 是否锁定 locked (原有)
    ]
    装备武器时,需要根据id获取该装备的属性，重新组合
    [
        string,    // 装备名称(保留)
        string,    // 装备ID (保留)
        number,    // 数量 count ((不保留)
        number,    // 级别 grade (保留)
        string,    // 单位 unit (不保留)
        number,    // 价格 value (不保留)
        number,    // 能否装备 can_eq (不保留)
        number,    // 能否使用 can_use (保留)
        number,    // 能否打开 can_open (不保留)
        number,    // 能否学习 can_study (不保留)
        number,    // 能否合成 can_combine (不保留)
        number     // 是否锁定 locked (保留)
    ]
    1、从在items中删除该装备
    2、处理后的字段根据eq(index)的位置更新到eqs中

    整个过程应该在反序列化的之后的数组中处理，而不是在数据返回的时候处理
 */
interface PackEq {
    type: string; // dialog
    dialog: string; // pack
    id: string; // eqs的index
    uneq?: number; // 卸除
    eq?: number; // 装备
}

// ————————————————————————————————————————背包2相关————————————————————————————————————————//【随从】
/**
 * 背包2获取物品返回【物品进入背包】
 * @interface Pack2
 * @module bag2: 随从背包主键 【需要反序列化】
 *  new Map(
        [
            id:string, // 随从ID
            items:{}
        ]
    )
 * @summary:(data.type==='dialog' && data.dialog==='pack2' && data.name && data.id && data.items && data.money && data.eqs && data.max_item_count)
 * @example:{"type":"dialog","dialog":"pack2",id:"631rfcb5efb",name:"小昭","items":[["<wht>鱼饵</wht>","j754fd5b56b",10432,0,"包",100,0,0,0,0,0,0],["<hig>鱼饵</hig>","7hxwfe3bcec",1,1,"包",100,0,0,0,0,0,0],["<hiy>反天刀</hiy>","4vx2fe5211d",37,3,"条",10000,0,0,0,0,0,0],["<hic>黄颡鱼</hic>","dxdsfe52ca3",84,2,"条",5000,0,0,0,0,0,0],["<hic>太湖银鱼</hic>","zuvqfe532c5",76,2,"条",5000,0,0,0,0,0,0],["<hic>黄金鳉</hic>","vibvfe53cbc",71,2,"条",5000,0,0,0,0,0,0],["<hiy>虹鳟</hiy>","pca0fe562dc",29,3,"条",10000,0,0,0,0,0,0],["<hiy>孔雀鱼</hiy>","4ug6fe5be8d",26,3,"条",10000,0,0,0,0,0,0],["<hig>鲂鱼</hig>","f5ilfea3908",30,1,"条",1000,0,0,0,0,0,0],["<wht>草鱼</wht>","ne26fea3944",108,0,"条",500,0,0,0,0,0,0],["<wht>鲤鱼</wht>","d2kafea3cbe",127,0,"条",500,0,0,0,0,0,0],["<wht>鲢鱼</wht>","sdesfea3d40",125,0,"条",500,0,0,0,0,0,0],["<hig>鳊鱼</hig>","ro2sfea42a4",31,1,"条",1000,0,0,0,0,0,0],["<hig>鲮鱼</hig>","qltgfea4a11",31,1,"条",1000,0,0,0,0,0,0]],"money":0,eqs:[["<hic>钓鱼竿</hic>","vqk5fe91f16",2,0,0],null,null,null,null,null,null,null],max_item_count:10}
 * @description:
 * 随从背包返回不同于背包返回,多了id与name
 * 
 * 随从背包的数据变化逻辑判定
 * 1、与某一个随从交易时，一定要先请求trade + 随从id来更新trade表
 * 2、交易完成时，一定要清空trade表的信息
 * 3、确保1、2的逻辑闭合后
 * 3.1、当返回背包物品移除时【pack的remove行为】，要判定trade表数据是否存在，存在则视玩家与随从背包交互
 * 3.2、当返回物品移除时，trade数据存在，money为0【随从给玩家东西】,要从trade目标的bag2中移除该物品，这里玩家会自动获得新增返回，id存在与否将会自动合并
 * 3.3、当返回物品移除时，trade数据存在，money为不为0【玩家给随从东西】,从玩家背包中移除当前物品，并且查看目标背包中该物品的name是否存在，如果存在，则要合并id，以目标id为准
 * 
 */
interface Pack2 {
    type: string;   // dialog
    dialog: string; // pack2
    id: string;     // 随从ID
    name: string;   // 随从名称
    items: [
        [
            string,    // 物品名称 name
            string,    // 物品ID id
            number,    // 数量 count
            number,    // 级别 grade
            string,    // 单位 unit
            number,    // 价格 value
            number,    // 能否装备 can_eq
            number,    // 能否使用 can_use
            number,    // 能否打开 can_open
            number,    // 能否学习 can_study
            number,    // 能否合成 can_combine
            number     // 是否锁定 locked
        ]
    ][];
    money: number;
    eqs: [
        [
            string,    // 装备名称
            string,    // 装备ID
            number,    // 级别 grade
            number,    // 能否使用 can_use
            number     // 是否锁定 locked
        ]
    ][];
    max_item_count: number; // 最大物品数量
}
/**
 * 随从交易返回
 * @interface Trade
 * @module trade: 随从交易主键
 * @summary:(data.type==='dialog' && data.dialog==='trade' && data.target && data.name)
 * @example:{"type":"dialog","dialog":"trade","target":"towvfd5b507","name":"程灵素"}
 * @description:
 * 1、与某一个随从交易时，一定要先请求trade + 随从id来更新trade表
 * 2、交易完成后，一定要清空trade表信息
 */
interface Trade {
    type: string;   // dialog
    dialog: string; // trade
    target: string; // 目标ID
    name: string;   // 目标名称
}

// ————————————————————————————————————————仓库及商人列表————————————————————————————————————————//
/**
 * 商人列表返回
 * @interface stores
 * @module stores: 仓库列表主键
 * @summary:(data.type==='dialog' && data.dialog==='list' && data.stores && data.max_store_count)
 * @example:{"type":"dialog","dialog":"list","stores":[["<hic>绿宝石</hic>","qwznfce8535",1,2,"块",5000,0,0,0,0,10],["<hic>红宝石</hic>","fk92fd316ef",5,2,"块",5000,0,0,0,0,10],["<hiy>精致的黄宝石</hiy>","zcwhfd98973",1,3,"块",30000,0,0,0,0,10],["<hic>云龙剑秘籍</hic>","ag3dfd98973",1,2,"本",0,0,0,1,0,0],["<hic>黄宝石</hic>","c11ffdc04d9",1,2,"块",5000,0,0,0,0,10],["<hic>蓝宝石</hic>","iw1vfdc0692",1,2,"块",5000,0,0,0,0,10],["<hig>玄晶</hig>","5jgwfcb660f",605,1,"块",1000,0,0,0,0,0]],max_store_count:70}
 * @description:
 * 仓库数据返回,需要反序列化
 */
interface stores {
    type: string;   // dialog
    dialog: string; // list
    stores: [
        [
            string,    // 物品名称 name
            string,    // 物品ID id
            number,    // 数量 count
            number,    // 级别 grade
            string,    // 单位 unit
            number,    // 价格 value
            number,    // 能否装备 can_eq
            number,    // 能否使用 can_use
            number,    // 能否打开 can_open
            number,    // 能否学习 can_study
            number,    // 能否合成 can_combine
        ]
    ];
    max_store_count: number; // 最大仓库数量
}

/**
 * 仓库存取返回
 * @interface Store
 * @summary:(data.type==='dialog' && data.dialog==='list' && data.storeid && data.store)
 * @example:{type:"dialog",dialog:"list",id:"zcwhfd98973",storeid:"zcwhfd98973",store:1}
 * @description:
 * 仓库数据返回
 * id 为背包物品的id
 * storeid 为仓库物品的id
 * 1、当store > 0 时,表示存，
 *      如果仓库内无法找到该物品的id，则通过背包数据获取该物品的全部数据(要去除最后一项locked)，将整条数据的count标注为store，并添加至仓库中
 *      如果能找到改物品的id，直接修改改物品的数量
 * 
 *      同时减去背包该物品的数量，如果减去后数量为0，则删除该物品
 * 2、当store < 0 时,表示取，
 *      如果背包内无法找到该物品的id，则通过仓库数据获取该物品的全部数据(补充最后一项locked)，将整条数据的count标注为store(取正)，并添加至背包中
 *      如果能找到改物品的id，直接修改改物品的数量
 *      同时减去仓库该物品的数量，如果减去后数量为0，则删除该物品
 */
interface Store {
    type: string;   // dialog
    dialog: string; // list
    id: string;     // 背包id
    storeid: string;// 仓库ID
    store: number;  // 仓库数量变化
}

/**
 * 商人列表返回
 * @interface sellList
 * @module selllist: 商人列表主键
 * @summary:(data.type==='dialog' && data.dialog==='list' && data.selllist && data.title && data.seller && (data.gongji || data.yaoyuan))
 * @example:{"type":"dialog","dialog":"list","selllist":[["<wht>布衣</wht>","t808fe06b42",-1,0,"件",100],["<wht>钢刀</wht>","6udufe06b42",-1,0,"把",100],["<wht>木棍</wht>","kjgcfe06b42",-1,0,"根",100],["<wht>英雄巾</wht>","rztufe06b42",-1,0,"件",100],["<wht>布鞋</wht>","u6pxfe06b42",-1,0,"双",100],["<wht>铁戒指</wht>","fhs4fe06b42",-1,0,"枚",100],["<wht>簪子</wht>","t8gffe06b42",-1,0,"支",100],["<wht>长鞭</wht>","bbwmfe06b42",-1,0,"柄",100],["<wht>钓鱼竿</wht>","iapkfe06b42",-1,0,"根",1000],["<wht>鱼饵</wht>","lgu7fe06b42",-1,0,"包",100]],title:"杨永福正在贩卖以下物品：",seller:"wbzdfe06b42"}
 * @example:{"type":"dialog","dialog":"list","selllist":[["<hig>玄晶</hig>","nfszfea9da0",97,1,"块",10],["<hic>门派追杀令</hic>","31hrfea9da0",1,2,"个",200],["<hic>蓝宝石</hic>","9919fea9da0",3,2,"块",100],["<hiy>精致的绿宝石</hiy>","u4utfea9da0",1,3,"块",1000],["<hig>突破丹</hig>","q1oofea9da0",1,1,"粒",10],["<hic>潜灵果</hic>","hxpofea9da0",1,2,"颗",20],["<hig>君子护手</hig>","j5hnfea9da0",1,1,"副",200],["<hig>君子鞶带</hig>","zhgkfea9da0",1,1,"条",200],["<hig>君子靴</hig>","6q2sfea9da0",1,1,"双",200],["<hig>君子青衫</hig>","hnlmfea9da0",1,1,"件",200]],title:'门派物品兑换',seller:'vlq3fe06b42',gongji:20}
 * @description:
 * 门派后勤员会额外返回gongji字段，妖塔老头会额外返回yaoyuan字段
 * 购买成功后会返回pack字段，当前列表无需特殊处理，
 */
interface selllist {
    type: string;              // 消息类型，固定为"dialog"
    dialog: string;            // 对话框类型，固定为"list"
    /**
     * 出售物品列表
     * 每个物品包含以下信息：
     * [物品名称, 物品ID, 未知字段(-1), 物品等级, 单位, 价格]
     */
    selllist: [
        string,  // 物品名称
        string,  // 物品ID
        number,  // 库存数量 -1代表可无限购买
        number,  // 物品等级
        string,  // 单位
        number   // 价格
    ][];
    title: string;             // 商店标题说明
    seller: string;            // 商人ID
    gongji?: number;            // 功绩
    yaoyuan?: number;           // 妖元
}
/**
 * 功绩及妖元的返回
 * @interface gongJiAndYaoYuanChange
 * @summary:(data.type==='dialog' && data.dialog==='list' && (data.gongji || data.yaoyuan))
 * @example:{type:"dialog",dialog:"list",gongji:388838}
 * @example:{type:"dialog",dialog:"list",yaoyuan:326699}
 * @description:
 */
interface gongJiAndYaoYuanChange {
    type: string;   // dialog
    dialog: string; // list
    gongji?: number;  // 功绩
    yaoyuan?: number; // 妖元
}

/**
 * 最后一次打开的商店列表可购买物品数量的变化
 * @interface selllistChange
 * @summary:(data.type==='dialog' && data.dialog==='list' && data.id && data.sell)
 * @example:{type:"dialog",dialog:"list",id:"uwqbfeb55ce",sell:1}
 * @description:
 */
interface selllistChange {
    type: string;   // dialog
    dialog: string; // list
    id: string; // 商品ID
    sell: number; // 商品数量变化 目标减去sell:number
}

//————————————————————————————————————————事件返回————————————————————————————————————————//
/**
 * 事件返回
 * @interface event
 * @summary:( data.type==='dialog' && data.dialog==='events' && data.update)
 * @example:{type: "dialog", dialog: "events",update:1}
 * @example:{type: "dialog", dialog: "events",finish:1}
 * @description:
 * 无需处理
 */
// 服务器主动通知事件更新
interface event {
    type: string;   // dialog
    dialog: string; // event
    update: number; // 表示有事件更新
    finish: number; // 表示有事件结束
}

/**
 * 事件列表返回
 * @interface events
 * @summary:(data.type==='dialog' && data.dialog==='events' && data.items)
 * @example: {type:"dialog",dialog:"events",items:[["wkzn","挖矿指南","令狐宁宁学会了新的挖矿技巧，所有人的挖矿效率都提高了，获得经验+10。",1,1757263300189,""],["boss2","武师BOSS挑战","胡斐被击败了，你可以直接领取基础掉落，并增加一次参与次数",2,1757265500000,"领取"],["HUASHAN_bat","门派战争","你的门派正在和峨眉派发生战争，击杀对方弟子会获得丰厚奖励。",2,1757263529969,"进入战场"]]}
 * @description:
 * 主动请求 events得到的返回类型
 * items的元素0要被渲染为直接交互指令
*/

interface events {
    type: string;   // dialog
    dialog: string; // events
    items: [
        [
            string,    // 事件ID 
            string,    // 事件名称
            string,    // 事件描述
            number,    // 颜色
            number,    // 时间戳
            string     // 操作按钮的文字
        ]
    ][];
}

//————————————————————————————————————————江湖的返回————————————————————————————————————————//【jh类】

/**
 * 门派战返回
 * @interface war
 * @summary:(data.type==='dialog' && data.dialog==='jh' && data.t && data.refresh)
 * @example:{type:"dialog",dialog:"jh",t:"fam",refresh:8}
 * @description:
 * 门派战刷新返回 refresh的数字表示刷新状态，1-8
 * 开启时，玩家会收到会收到自身门派与目标门派【两条】不同的返回,refresh:X与refresh:Y
 * 门派战结束后会收到一条refresh:8的返回
 * 无需处理
 */
interface war {
    type: string; // dialog
    dialog: string; // jh
    t: string; // fam
    refresh: number; // 刷新状态
}


/**
 * 江湖的返回种类1
 * @interface jhUnlock
 * @module jhlocked表: 要用于渲染
 * @summary:(data.type==='dialog' && data.dialog==='jh' && data.unlock && data.unlock2)
 * @example:{type:"dialog",dialog:"jh",unlock:0,unlock2:0}
 * @description:
 * 发送jh后获得的第1条返回,当通关副本的时候也会得到返回
 */
interface jhUnlock {
    type: string; // dialog
    dialog: string; // jh
    unlock?: number; // fbs的锁定初始位置
    unlock2?: number; // areas的锁定初始位置
}

/**
* 江湖的返回种类2
* @interface jh
* @module jhList: 
  {
   "families": []
   "fbs": []
   "areas": []
   'extend':[] //二级选项内容的更新位置，当二级选项任意按钮被点击或者前三个数组的按钮渲染被收起时，则清空extend
  }
* @summary:(data.type==='dialog' && data.dialog==='jh' && data.fbs && data.families && data.areas)
* @example:{"type": "dialog","dialog": "jh","fbs": ["树林","财主家","流氓巷","丽春院","兵营","庄府","鳌拜府","天地会","神龙教","关外","温府","五毒教","恒山","青城山","衡山","泰山","嵩山","云梦沼泽","桃花岛","白驼山","星宿海","冰火岛","移花宫","燕子坞","黑木崖","缥缈峰","光明顶","天龙寺","血刀门","古墓派","华山论剑","侠客岛","净念禅宗","慈航静斋","阴阳谷","战神殿"],"families": ["扬州城","武当派","少林派","华山派","峨眉派","逍遥派","丐帮","杀手楼","襄阳城","武道塔"],"areas": ["黑鹰校场","皇城","龙脉","蓬莱岛","梅庄","忘忧谷"]}
* @description:
* 发送jh后获得的第2条返回包含了公共、副本、禁地三个的列表
*/
// 示例数据:
interface jhList {
    type: string; // dialog
    dialog: string; // jh
    /*
     * fbs说明:
     * 因为涉及二级选项，所以 fbs的点击位置的命令应该为: type  + 'fb' + index
     * 在得到二级返回后，要为二级选项额外新新增一个直接进入的指令
     */
    fbs: string[];
    /*
     * families说明:
     * 因为涉及二级选项，所以 families的点击位置的命令应该为: type  + 'fam' + index
     * 在得到二级返回后，要为二级选项额外新新增一个直接进入的指令
     */
    families: string[];
    /*
     * areas说明:
     * 因为不涉及二级选项，所以 areas的点击位置的命令应该为: type  + 'ar' + index + 'start'
     */
    areas: string[];
}

/**
 * 某一个副本被点击后获得的返回
 * @interface fbExtend
 * @summary:(data.type==='dialog' && data.dialog==='jh' && data.t && data.index && data.desc && data.status && data.reward && data.diffs)
 * @example:{"type": "dialog","dialog": "jh","t": "fb","index": 2,"desc": "扬州城北的一条老街道，被一群大小流氓整天占着，去那里行侠仗义是个不错的主意。","status": [[1, "祈风挽筝"], null,[1, "跨时光，小白，小仙仙，丛雨"]],"reward": "获得1200点经验，1200点潜能\\n掉落或解谜奖励","diffs": [1, 0, 1]}
 * @description:
 * 副本的一级点击后得到的返回【type  + 'fb' + index】
 * 在获得返回后更新jhlist中的extend数据
 */
interface fbExtend {
    type: string; // dialog
    dialog: string; // jh
    t: string; // 因为已经使用了type所以这里是type的二次使用的缩写。
    index: number; // 副本索引
    desc: string;  // 副本描述
    status: ([number, string] | null)[]; //  首通数组 [普通、困难、组队]
    reward: string; // 副本奖励及掉落
    /**
     *  diffs数组说明
     *  该数组包含三个元素，分别表示:普通、困难、组队
     *  数值映射布尔值，0为false，1为true，表示是否存在这个行为模式的副本
     *  二次获取后前端应渲染命令为【type + 'fb' + index + 'start''diff[index]'】
     */
    diffs: number[];
}

/**
 * 某一个fam地图被点击后获得的返回
 * @interface famExtend
 * @summary:(data.type==='dialog' && data.dialog==='jh' &&  data.index && data.ref && data.desc && data.actions && data.sp && data.t && data.skills)
 * @example:{"type": "dialog","dialog": "jh","index": 1,"ref": 1,"desc": "道家门派，开山祖师张三丰，少年时天赐机缘，得少林觉远大师传授九阳真经，其后多读道藏，于道家练气之术更深有心得，将少林九阳和道家练气之术融会贯通创立武当派。","actions": [["goto fam1 WUDANG","练功","回到你所在门派师父所在位置学习武功"],["goto fam2 WUDANG","后勤","前往当前门派后勤管理的位置"],["goto fam3 WUDANG","进入战场","峨眉派正在进攻武当派"],["goto ddz","请安","武当派首席弟子：星海"]],"sp": "气血长防御高，善招架，控制","t": "fam","skills": "}
 * @description:
 * 副本的一级点击后得到的返回【type  + 'fam' + index】
 * 在获得返回后更新jhlist中的extend数据中
 */
interface famExtend {
    type: string; // dialog
    dialog: string; // jh
    index: number;     // 门派索引
    ref: number;       // 刷新标识
    desc: string;      // 门派描述
    /**
     * actions数组说明
     * 前端拿到信息后应渲染该选项要在actions数组中立即插入一条 [type + 'fam' + index + 'start',进入，无描述]的元素
     * 渲染方式 为渲染数组元素的第二项为name,并绑定第一项为点击事件调用接口发送命令
     * 注意襄阳的非空判定
     */
    actions: [         // 操作选项
        string,        // 命令
        string,        // 操作名称
        string         // 操作描述
    ][];
    sp: string;        // 门派特色
    t: string;         // 类型标识("fam"表示门派)
    skills: string;    // 门派技能列表(HTML格式)
}

//————————————————————————————————————————队伍返回类————————————————————————————————————————//
/**
 * 队伍返回类
 * @interface team
 * @module team 
    new Map([  //收到itmes返回时清空当前数组，以index为key，item为value，推入new Map中
        ['1',{id:xxxxx,name:yyyyy}], 
        ['2',{id:xxxxx,name:yyyyy}],
    ])
 * @summary:(data.type==='dialog' && data.dialog==='team' && (data.items || data.dismiss || data.remove))
 * @example:{type:"dialog","dialog":"team","items":[{id:"keicfcb6497",name:"<hig>武师 易南平</hig>"},{id:"1w9afe09d8b",name:"普通百姓 易西平"}]}
 * @example:{"type":"dialog","dialog":"team",dismiss:true}
 * @example:{"type":"dialog","dialog":"team",remove:"3wszfe09d78"}
 * @description:
 * 当有玩家加入队伍时会返回全新的items数组来跟新队伍列表
 * !!!! 当其他人被移除出队伍的时候没有team的任何返回，此tip事件视为dismiss:ture的返回。
 */
interface team {
    type: string; // dialog
    dialog: string; // team
    /**
     * 队伍列表说明：
     * 当第一个元素的id与自己相同时，则表示自己是队长。将在其他人名后渲染一个【team remove id】的指令
     */
    items: {
        id: string;
        name: string;
    }[];
    remove?: string;    // 当队伍有玩家被移除时，返回的remove:id更新items列表
    dismiss?: boolean;   // 当队dismiss存在时，队伍被解散，清空items列表
}

// ————————————————————————————————————————商城类返回————————————————————————————————————————//
/**
 * 商城返回类 发送 shop时得到的返回【是否缓存暂时未定】
 * @interface shop
 * @summary:(data.type==='dialog' && data.dialog==='shop' && data.selllist && data.money && data.idx)
 * @example:
    {
        "type":"dialog",
        "dialog":"shop",
        "selllist":[
            [
                ["o95pfe06b410","扫荡符","可以快速完成副本，前提是这个副本你已经解锁相关单人难度的扫荡模式",1,2,0.1,50,50],
                ["6r1lfe06b410","天师符","可使你原地复活，不用跑路",5,3,0.1,10,0],
                ["67kcfe06b410","背包扩充石","使你的背包扩充10格，最大100格",128,1,1,1,1],
                ["qc3jfe06b410","仓库扩充石","使你的仓库扩充10格，最大200格",168,1,1,1,0],
                ["dolxfe06b410","洗髓丹","重置你的先天属性",128,3,1,1,0],
                ["j9zefe06b410","叛师符","重新选择你的门派，会遗忘你当前门派的武功，返还你消耗的潜能(不包括100级前的消耗)",500,5,1,1,0],
                ["gaslfe06b410","变性丹","更改性别，会遗忘不符合性别要求的武功，返还你消耗的潜能(不包括100级前的消耗)",500,5,1,1,0],
                ["rv6bfe06b410","随从礼包","里面有随从契约",2888,5,1,1,0],
                0
            ],
            [
                ["o95pfe06b411","扫荡符","可以快速完成副本，前提是这个副本你已经解锁相关单人难度的扫荡模式",1,2,1],
                ["6r1lfe06b411","天师符","可使你原地复活，不用跑路",5,3,1],
                ["67kcfe06b411","背包扩充石","使你的背包扩充10格，最大100格",32,1,1],
                ["qc3jfe06b411","仓库扩充石","使你的仓库扩充10格，最大200格",40,1,1],
                ["dolxfe06b411","洗髓丹","重置你的先天属性",80,3,1],
                ["j9zefe06b411","叛师符","重新选择你的门派，会遗忘你当前门派的武功，返还你消耗的潜能(不包括100级前的消耗)",300,5,1],
                ["gaslfe06b411","变性丹","更改性别，会遗忘不符合性别要求的武功，返还你消耗的潜能(不包括100级前的消耗)",300,5,1],
                ["spm3fe06b411","房契","使用后获得扬州城豪华型住宅，拥有自己的练功房，钓鱼采药的小花园，和管家黄金购买的房子无区别。",998,3,1,1,0],
                ["rv6bfe06b411","随从礼包","里面有随从契约",288,5,1,20,0],
                0
            ]
        ],
        money:[4165710,10],
        idx:"hlhffe31c91"
    }
 * @description:
    
 */
interface shop {
    type: string;
    dialog: string;
    selllist: (
        [
            string,  // 商品ID
            string,  // 商品名称
            string,  // 商品描述
            number,  // 价格
            number,  // 物品颜色
            number,  // 折扣(0.1表示1折，1表示无折扣)
            number?, // 限购数量(可选)
            number?  // 已购买数量(可选)
        ][] | number // 分组结束
    )[];
    /**
     * money说明:
     * [当前金钱, 当前元宝]
     * // 第一个数值用于更新金钱,第二个数值用于更新元宝
     */
    money: [number, number];
    idx: string;  // 商城标识


}
/**
 * 购买商品返回类 购买商品时得到的返回【是否缓存暂时未定】
 * @interface shopChangeed
 * @summary:(data.type==='dialog' && data.dialog==='shop' && data.item && data.money)
 * @example:{"type":"dialog","dialog":"shop",item:["o95pfe06b410",2],money:[70700,0]}
 * @description:
 * 购买商品后的返回，可以无需处理
 */
 interface shopChangeed {
    type: string; // dialog
    dialog: string; // shop
    item: [
        string,  // 商品id
        number   // 限购数量变更
    ][];
    money: [number, number];
 }

 // ————————————————————————————————————————任务类返回————————————————————————————————————————//
/**
 * 任务列表类返回
 * @interface tasks
 * @module tasks: 主键
   new Map([
        [id,{value}]
    ])
 * @summary: (data.type==='dialog' && data.dialog==='tasks' && data.items)
 * @example:{"type": "dialog","dialog": "tasks","items": [{"id": "growup","title": "<hic>参与一种挂机工作</hic>","desc": "奖励：3000经验，10000潜能，<hig>背包扩充石</hig>\\n<mem>扬州城的西门挖矿，东门采药，北门钓鱼，南门工作，开始任意一种工作后点击完成。</mem>","state": 1},{"id": "sm","title": "<wht>师门物资</wht>","desc": "你是武馆打杂，在此期间将持续获得师门的资助，当前累计1/60。<br><mem>每小时获得一份师门资源，可通过后勤管理提升师门职位，下次领取57分钟后</mem>","state": 2}]}
 * @description:
 * 通过tasks指令获得任务类返回，每次渲染都要请求一次
 */
interface tasks {
    type: string; // dialog
    dialog: string; // tasks
    items: {
        id: string;      // 任务ID
        title: string;   // 任务标题
        desc: string;    // 任务描述
        // 当state为1时间表示未完成，state为2表示完成可领取 要在元素上绑定指令【task id fin】
        state: number;   // 任务状态 1:未完成 2:完成可领取
    }[];
}
/**
 * 任务完成返回
 * @interface taskfinished
 * @summary: (data.type==='dialog' && data.dialog==='tasks' && data.items)
 * @example:{"type": "dialog","dialog": "tasks","id": "yamen","state": 1,"title": "<hig>衙门兼职</hig>","desc": "你帮衙门追捕逃犯，目前是衙役职位，可以领取衙门发放的报酬，当前累计0/60。<br><mem>每小时获得一份报酬，通过追捕更高级别的逃犯提高收益等级，下次领取31分钟后</mem>"}
 * @description:
 * 点击完成后的按钮返回，更新tasks的状态
 */
// 任务刷新的第二种 - 单个任务详情返回，无需处理，因为每次发送task指令都会刷新第一个的返回的。确认领取后关闭任务界面即可
interface taskfinished {
    type: string; // dialog
    dialog: string; // tasks 指在改变tasks的状态
    id: string;        // 任务ID
    state: number;     // 任务状态 1:未完成 2:完成可领取
    title: string;     // 任务标题
    desc: string;      // 任务描述
}

// ————————————————————————————————————————技能类返回————————————————————————————————————————//
/**
 * 技能类返回
 * @interface skills
 * @module skills: 主键
   new Map([
        [id,{value}]
   ])
 * @summary: (data.type==='dialog' && data.dialog==='skills' && data.items && data.title && data.limit && data.pot)
 * @example:{"type":"dialog","dialog":"skills","items":[{"id":"literate","name":"<wht>读书写字</wht>",grade:0,"level":100,"exp":5},{"id":"force","name":"<wht>基本内功</wht>",grade:0,"level":819,"exp":6,"enable_skill":"zixiashengong"},{"id":"huashanxinfa","name":"<hig>华山心法</hig>",grade:1,"level":100,"exp":58,"can_enables":["force"]},{"id":"dodge","name":"<wht>基本轻功</wht>",grade:0,"level":819,"exp":8,"enable_skill":"juemengun"},{"id":"sword","name":"<wht>基本剑法</wht>",grade:0,"level":500,"exp":27,"enable_skill":"dugujiujian"},{"id":"huashanjianfa","name":"<hig>华山剑法</hig>",grade:1,"level":100,"exp":0,"can_enables":["sword"]},{"id":"unarmed","name":"<wht>基本拳脚</wht>",grade:0,"level":800,"exp":17,"enable_skill":"poyuquan"},{"id":"parry","name":"<wht>基本招架</wht>",grade:0,"level":800,"exp":34,"enable_skill":"dugujiujian"},{"id":"poyuquan","name":"<hig>劈石破玉拳</hig>",grade:1,"level":113,"exp":75,"can_enables":["unarmed","parry"]},{"id":"zixiashengong","name":"<hiy>紫霞神功</hiy>",grade:3,"level":819,"exp":3,"can_enables":["force"]},{"id":"club","name":"<wht>基本棍法</wht>",grade:0,"level":800,"exp":6,"enable_skill":"juemengun"},{"id":"whip","name":"<wht>基本鞭法</wht>",grade:0,"level":301,"exp":6,"enable_skill":"yunlongbian"},{"id":"blade","name":"<wht>基本刀法</wht>",grade:0,"level":301,"exp":19,"enable_skill":"wuhuduanmendao"},{"id":"wuhuduanmendao","name":"<hig>五虎断门刀</hig>",grade:1,"level":100,"exp":11,"can_enables":["blade"]},{"id":"yunlongbian","name":"<hig>云龙鞭法</hig>",grade:1,"level":100,"exp":11,"can_enables":["whip"]},{"id":"juemengun","name":"<hig>绝门棍</hig>",grade:1,"level":100,"exp":0,"can_enables":["club","dodge"]},{"id":"yunlongjian","name":"<hic>云龙剑</hic>",grade:2,"level":100,"exp":2,"can_enables":["sword"]},{"id":"staff","name":"<wht>基本杖法</wht>",grade:0,"level":543,"exp":89,"enable_skill":"shedaoqigong"},{"id":"throwing","name":"<wht>基本暗器</wht>",grade:0,"level":300,"exp":69},{"id":"shenlongxinfa","name":"<hic>神龙心法</hic>",grade:2,"level":100,"exp":0,"can_enables":["force"]},{"id":"shedaoqigong","name":"<hic>蛇岛奇功</hic>",grade:2,"level":100,"exp":0,"can_enables":["staff","parry"]},{"id":"kuangfengkuaijian","name":"<hiy>狂风快剑</hiy>",grade:3,"level":100,"exp":0,"can_enables":["sword","dodge"]},{"id":"dugujiujian","name":"<hiz>独孤九剑</hiz>",grade:4,"level":500,"exp":0,"can_enables":["sword","parry"]}],title:"你共学会23项技能",limit:821,pot:124241}
 * @description:
 * 通过skills指令获得技能类返回。每次得到后就要渲染
 */
interface skills {
    type: string;
    dialog: string;
    items: {
        id: string;              // 技能ID
        name: string;            // 技能名称
        grade: number;           // 技能等级 0为基础技能。
        level: number;           // 技能当前等级
        exp: number;             // 渲染百分比完成度
        enable_skill?: string;   // 当前启用的技能(可选)   enable_skill:字段要返回其他字段的name
        can_enables?: string[];  // 可以启用的技能列表(可选)
    }[];
    title: string;               // 渲染页面的标题说明
    limit: number;               // 技能等级上限
    pot: number;                 // 当前剩余潜能
}

/**
 * 技能学习返回
 * @interface skillItem 
 * @module skillItem: 单个技能信息
 * @summary: (data.type==='dialog' && data.dialog==='skills' && data.item)
 * @example:{"type":"dialog","dialog":"skills","item":{"id":"unarmed","name":"<wht>基本拳脚</wht>",grade:0,"level":0,"exp":0}}
 * @description:
 * 单个技能信息返回 只有在新增技能时候返回，重置技能等级时返回
 * 用于更新skills中的items数组
*/
interface skillItem {
    type: string;
    dialog: string;
    item: {
        id: string;              // 技能ID
        name: string;            // 技能名称
        grade: number;           // 技能等级
        level: number;           // 技能当前等级
        exp: number;             // 渲染百分比完成度
        enable_skill?: string;   // 当前启用的技能(可选)
        can_enables?: string[];  // 可以启用的技能列表(可选)
    };
}

/**
 * 技能删除的返回
 * @interface skillremove
 * @summary: ( data.type==='dialog' && data.dialog==='skills' && data.remove )
 * @example:{type:"dialog",dialog:"skills",remove:"juemengun"}
 * @description:
 * 彻底遗忘技能时候返回，用于更新skills中的items数组
*/
interface skillremove {
    type: string;
    dialog: string;
    remove: string;              // 技能ID
}

/**
 * 技能升级的返回
 * @interface skillLvUp
 * @summary:(data.type==='dialog' && data.dialog==='skills' && data.id && data.level && data.exp)
 * @example:{type:"dialog",dialog:"skills",id:"club",level:45,exp:22}
 * @description:
 * 技能升级的返回,用于更新skills中的items数组
*/
interface skillLvUp {
    type: string;
    dialog: string;
    id: string;                  // 技能ID
    level?: number;              // 技能当前等级 当升级时才会出现
    exp: number;                 // 渲染百分比完成度
}
//

/**
 * 书架的返回
 * @interface skillsEnable
 * @summary:(data.type==='dialog' && data.dialog==='skills' && data.id && data.enable)
 * @example:{type:"dialog",dialog:"skills",id:"force",enable:"changshengjue"}
 * @example:{type:"dialog",dialog:"skills",id:"force",enable:"false"}
 * @description:
 * 装卸技能时候得到的返回，用于更新skills中的items数组
*/
interface skillsEnable {
    type: string;
    dialog: string;
    id: string;                 // 基础技能的ID
    enable: string | boolean;   // 装备了什么技能，存在时为技能名称，卸载技能的时候为false
}


/**
 * 书架的返回
 * @interface skillsBooks
 * @summary:(data.type==='dialog' && data.dialog==='skills' && data.books)
 * @example:{"type":"dialog","dialog":"skills",books:[["五虎断门刀",1],["云龙鞭法",1],["绝门棍",1],["云龙身法",1],["秋风拂尘",1],["密宗心法",1],["密宗大手印",1],["云龙剑",2],["猴拳",1],["神龙剑",1],["意形步法",1],["蛇岛奇功",2],["神龙心法",2],["飞檐走壁",1],["云龙心法",1],["混元一气",1],["伏虎拳",1],["冷月神功",1]]}
 * @description:
 * sbook请求后返回的数据
*/
interface books {
    type: string;
    dialog: string;
    books?: [string, number][];     // 技能名称,技能等级 【自身索引对应了[sbook index]查看、[study index]学习】指令]
    book?: [string, number, number]; // 技能名称,插入数量,书架索引
}

/**
 * 技能书架的返回
 * @interface book
 * @summary:(data.type==='dialog' && data.dialog==='skills' && data.book)
 * @example:{"type":"dialog","dialog":"skills","book":["冷月神功",1,17]}
 * @description:
 * 秘籍添加到书架后成功的返回,暂时不需要处理，只需要在书架数据渲染处每次请求信的数据即可
*/
interface skillBookAdd {
    type: string;
    dialog: string;
    book?: [string, number, number]; // 技能名称,插入数量,书架索引
}

 // ————————————————————————————————————————师傅的返回【属于技能类返回】————————————————————————————————————————//
/**
 * 师父技能列表返回
 * @interface master
 * @summary:(data.type==='dialog' && data.dialog==='skills' && data.books)
 * @example: {"type":"dialog","dialog":"master","items":[{"id":"force","name":"<wht>基本内功</wht>",grade:0,"level":300,"exp":0},{"id":"dodge","name":"<wht>基本轻功</wht>",grade:0,"level":300,"exp":0},{"id":"parry","name":"<wht>基本招架</wht>",grade:0,"level":300,"exp":0},{"id":"sword","name":"<wht>基本剑法</wht>",grade:0,"level":300,"exp":0},{"id":"blade","name":"<wht>基本刀法</wht>",grade:0,"level":300,"exp":0},{"id":"club","name":"<wht>基本棍法</wht>",grade:0,"level":300,"exp":0},{"id":"staff","name":"<wht>基本杖法</wht>",grade:0,"level":300,"exp":0},{"id":"whip","name":"<wht>基本鞭法</wht>",grade:0,"level":300,"exp":0},{"id":"unarmed","name":"<wht>基本拳脚</wht>",grade:0,"level":300,"exp":0},{"id":"throwing","name":"<wht>基本暗器</wht>",grade:0,"level":300,"exp":0}],title:"武馆教习共学会10项技能",limit:48,pot:800,master:"awitfe06b42"}
 * @description:
 * 点击学习按钮后得到的返回
*/
interface master {
    type: string;   // dialog
    dialog: string;  // master
    items: {
        id: string;              // 技能ID
        name: string;            // 技能名称
        grade: number;           // 技能颜色
        level: number;           // 技能等级
        exp: number;             // 渲染百分比完成度
    }[];
    title: string;               // 标题说明
    limit: number;               // 技能上限
    pot: number;                 // 当前潜能值
    master: string;              // 师父ID
}


// ————————————————————————————————————————属性统计的返回【属于技能类返回】————————————————————————————————————————//
/**
 * @module score : 全结构总表
 */

/**
 * 属性统计的返回1
 * @interface score
 * @summary:(data.type==='dialog' && data.dialog==='score')
 * @example:{"type":"dialog","dialog":"score",id:"keicfcb6497","name":"<hig>武师 易南平</hig><hig>&lt;挖矿中&gt;</hig>","id":"keicfcb6497","age":"十六岁一个月","family":"华山派",master:"无",gender:"女",level:"<hig>武师</hig>","hp":56805,"mp":98756,"max_hp":60648,"max_mp":98756,"str":40,"con":15,"dex":15,"int":20,"kar":20,"gj":3676,"fy":992,"mz":3052,"zj":3561,"exp":20825891,"pot":250389,ds:234,per:25,str_add:97,con_add:88,dex_add:81,int_add:223,limit_mp:98755,jingli:"340/3000<hig>(+0)</hig>",gjsd:3.6,bj:"4%",master:"风清扬",family:"华山派",gongji:11350}
 * @description:
 * score请求的到的返回，无需存储，遍历自身更新到主键score中
*/
interface score {
    type: string; // dialog
    dialog: string; // score
    id: string;     // 角色ID
    name: string;   // 角色名称
    age: string;     // 年龄
    family: string; // 门派
    master: string; // 师父
    gender: string; // 性别
    level: string;   // 境界
    hp: number;  // 当前生命值
    mp: number;   // 当前内力值
    max_hp: number; // 最大生命值
    max_mp: number; // 最大内力值
    str: number;      // 先天臂力
    con: number;      // 先天根骨
    dex: number;      // 先天身法
    int: number;      // 先天悟性
    kar: number;      // 福缘
    gj: number;       // 攻击
    fy: number;       // 防御
    mz: number;       // 命中
    zj: number;       // 躲避
    exp: number;      // 经验值
    pot: number;      // 潜能
    ds: number;       // 躲闪
    per: number;      // 容貌
    str_add: number;  // 后天臂力加成
    con_add: number;  // 后天根骨加成
    dex_add: number;  // 后天身法加成
    int_add: number;  // 后天悟性加成
    limit_mp: number; // 内力上限
    jingli: string;   // 精力值(字符串格式)
    gjsd: number;     // 攻击速度
    bj: string;       // 暴击率
    gongji: number;   // 功绩
}

/**
 * 属性统计的返回2
 * @interface score
 * @summary:(data.type==='dialog' && data.dialog==='score')
 * @example:{"type":"dialog","dialog":"score",id:"keicfcb6497",add_sh:"6%",diff_fy:"0%",add_bj:"150%",diff_sh:"0+0%",diff_bj:"0%",releasetime:"0秒+0%",busy:"0秒+0%",diff_busy:"0秒+0%",distime:"0秒+0%",expend_mp:"0+0%",dazuo_per:"144%",study_per:"46%",lianxi_per:"86%",downside_per:"0%"}
 * @description:
 * score2请求的到的返回，无需存储，遍历自身更新到主键score中
*/
   interface score {
    type: string;              // 消息类型，固定为"dialog"
    dialog: string;            // 对话框类型，固定为"score"
    id: string;                // 角色ID
    add_sh: string;            // 最终伤害
    diff_fy: string;           // 忽视防御
    add_bj: string;            // 暴击伤害
    diff_sh: string;           // 伤害减免
    diff_bj: string;           // 暴击抵抗
    releasetime: string;       // 释放时间
    busy: string;              // 忙乱时间
    diff_busy: string;         // 忙乱抵抗
    distime: string;           // 技能冷却时间
    expend_mp: string;         // 消耗内力
    dazuo_per: string;         // 打坐效率
    study_per: string;         // 学习效率
    lianxi_per: string;        // 练习效率
    downside_per: string;      // 负面抵抗
}

/**
 * 属性统计的返回3
 * @interface scoreTitle
 * @summary:(data.type==='dialog' && data.dialog==='score')
 * @example:// {"type":"dialog","dialog":"score",titles:[{title:"衙役"},{title:"黑龙使"},{title:"华山派第十三代弟子"},{title:"家人会副帮主"}]}
 * @description:
 * score title请求的到的返回，无需存储，遍历自身更新到主键score中
*/
interface scoreTitle {
    type: string;              // 消息类型，固定为"dialog"
    dialog: string;            // 对话框类型，固定为"score"
    titles: {
        title: string;         // 称号名称 使用title +index决定显示的称号
    }[];
}

//———————————————————————————————————————邮件返回————————————————————————————————————————//
/**
 * 邮件返回
 * @interface messages
 * @module mail :邮件主键
 * @summary:(data.type==='dialog' && data.dialog==='message' && data.messages)
 * @example:{"type":"dialog","dialog":"message",messages:[{id:'',content:'',time:'',name:''}]}
 * @description:
 * message请求得到的返回，每次得到返回更新mail主键，无需渲染
 * mail主键更新后，遍历自身，生成receive + id的按钮
 */
interface messages {
    type: string;              // 邮件类型，固定为"dialog"
    dialog: string;            // 对话框类型，固定为"mail"
    messages: {
        id: string;            // 邮件ID
        content: string;       // 邮件内容
        time: string;          // 邮件时间
        name: string;          // 邮件发送者名称
    }
}
/**
 * 领取邮件的返回
 * @interface messageReceive
 * @summary:(data.type==='dialog' && data.dialog==='message' && data.receive && data.index)
 * @example:{dialog:"message",type:"dialog",receive:"weapon",index:4}
 * @description:
 * 领取邮件后的返回，无需处理，无需渲染
*/

/**
 * 邮件更新
 * @interface messageUpdate
 * @summary:(data.type==='dialog' && data.dialog==='message' && data.message)
 * @example:{dialog:"message",type:"dialog",message:{id:"",name:"",content:"",time:0,attach:{obj:"",count:0,name:""},index:0}}
 * @description:
 * 邮件更新,主动返回，无需处理，无需渲染
 */
interface messageUpdate {
    type: string;              // 邮件类型，固定为"dialog"
    dialog: string;            // 对话框类型，固定为"mail"
    message: {
        id: string;            // 邮件ID
        name: string;          // 邮件发送者名称
        content: string;       // 邮件内容
        time: number;          // 邮件时间
        attach: {
            obj: string;       // 物品对象
            count: number;      // 物品数量
            name: string;       // 物品名称
        };
        index: number;          // 邮件索引
    }
}

//———————————————————————————————————————拍卖返回————————————————————————————————————————//
/**
 * 邮件删除
 * @interface pm
 * @summary:(data.type==='dialog' && data.dialog==='pm' && data.list)
 * @example:{type:"dialog",dialog:"pm",list:[["mplvfed3262","一份<hig>混元一气残页</hig>",2000,1607241,""],["hp74fed3262","三份<hig>云龙鞭法残页</hig>",43480,1607241,"慕容燕"],["xvw9fed3fd5","一件<hic>神龙冠</hic>",4400,5050675,"高启强"],["w0trfed3fd5","四份<hic>天南步残页</hic>",958320,5050675,"浅离风雨"],["l1t2fed3fe6","一份<hig>混元一气残页</hig>",2000,5067446,""],["p1c9fed3ff5","一份<hiy>千蛛万毒手残页</hiy>",145200,5081828,"草泥马"],["w0e6fed3ff5","一份<hiy>五毒烟萝步残页</hiy>",22000,5081828,"玖熙"]]}
 * @description:
 * 要生成拍卖按钮，固定为pm add + listId
 */
interface pm {
    type: string;              // 邮件类型，固定为"dialog"
    dialog: string;            // 对话框类型，固定为"pm"
    list: [
            string,            // 物品id
            string,            // 物品名称
            number,            // 物品价格
            number,            // 物品剩余时间
            string             // 当前出价者
    ][]
}

/**
 * 出价成功的变更
 * @interface pmItem
 * @summary:(data.type==='dialog' && data.dialog==='pm' && data.item)
 * @example:{type:"dialog",dialog:"pm",item:["mplvfed3262","一份<hig>混元一气残页</hig>",2200,662182,"易南平"]}}
 * @description:
 * 出价成功的变更，无需处理，无需渲染
 */
interface pmItem {
    type: string;              // 邮件类型，固定为"dialog"
    dialog: string;            // 对话框类型，固定为"pm"
    item: [
        string,            // 物品id
        string,            // 物品名称
        number,            // 物品价格
        number,            // 物品剩余时间
        string             // 当前出价者
    ]
}

// ———————————————————————————————————————帮派返回————————————————————————————————————————//
// 暂时不处理，暂无需求，保留渲染位
// {"type":"dialog","dialog":"party",name:"家人会",level:1,time:1755728719833,notice:"帮派q群572231887",n_time:1755730393363,roles:[{id:"fgv4fcb523b",name:"<hig>黑龙使 武师 梦千秋</hig>",level:1,online:1,sc:20},{id:"2osbfcb5397",name:"<hiy>宗师 白无常</hiy>",level:2,online:1,sc:22},{id:"keicfcb6497",name:"<hig>武师 易南平</hig>",level:2,online:1,sc:20},{id:"39zofcb51d7",name:"<hiy>家人会长老 宗师 黃牛</hiy>",level:3,online:1,sc:203},{id:"wjuefcb51d7",name:"<hiy>家人会长老 宗师 烟霞即墨</hiy>",level:3,online:1,sc:23},{id:"bj0wfcb5246",name:"<hiy>宗师 海剑思古</hiy>",level:3,online:1,sc:48},{id:"sv5rfcb5241",name:"<hiy>宗师 剑无言</hiy>",level:4,online:1,sc:81},{id:"ncb0fcb5233",name:"<hiy>宗师 小羽毛</hiy>",level:4,online:1,sc:32},{id:"wutxfcb526c",name:"<hig>黑龙使 武师 锦烟霞</hig>",level:4,online:1,sc:20},{id:"gk64fcb533c",name:"<hiy>宗师 秋丶</hiy>",level:5,online:1,sc:40},{id:"gzw8fcb524e",name:"<hig>衙役 武师 林妃</hig>",level:5,online:1,sc:30},{id:"z36sfcd6eee",name:"<hig>黑龙使 武师 兰兰兰</hig>",level:5,online:1,sc:50},{id:"wt2lfcb51fa",name:"<hig>华山派第十三代弟子 武师 芙宁娜</hig>",level:5,online:1,sc:20},{id:"9tucfcb577f",name:"<hiy>捕快 宗师 甜柠檬</hiy>",level:5,online:1,sc:40},{id:"tpuefcb522c",name:"<hiy>华山派第十三代弟子 宗师 步惊云</hiy>",level:5,online:1,sc:20},{id:"n9vnfcb51dc",name:"<hiy>护花使者 宗师 花无缺</hiy>",level:5,online:1,sc:79},{id:"imjefcb5474",name:"<hig>武师 圣采儿</hig>",level:5,online:1,sc:34},{id:"tg79fcb5223",name:"<hiy>宗师 蓝鹰直升机</hiy>",level:5,online:1,sc:32},{id:"gr26fcb610c",name:"<hig>武师 沐浴露</hig>",level:5,online:1,sc:62},{id:"8ramfcdb636",name:"<hiy>宗师 雷斯</hiy>",level:5,online:1,sc:79}]}

// ———————————————————————————————————————排行榜返回————————————————————————————————————————//
// 排行榜渲染只渲染挑战榜及功能
// {"type":"dialog","dialog":"stats","tops":[["逍遥派第二代弟子 柳梦潮",136],["武当派第二代弟子 牛郎",135],["华山派第十三代弟子 李淳罡",134],["武当派第二代弟子 雨下整夜",134],["武当派第二代弟子 韩跑跑跑",132],["武当派第二代弟子 沮若缺",132],["武当派第二代弟子 柒微间",132],["华山派第十三代弟子 白若夜",131],["华山派第十三代弟子 吃面",130],["逍遥派第二代弟子 墨北客",130]],top:34,sc:2,fam:""}
// {"type":"dialog","dialog":"stats","tops":[["华山派第十三代弟子 蓝鹰直升机",44],["华山派第十三代弟子 杯中酒",44],["华山派第十三代弟子 左丘",44],["华山派第十三代弟子 大大牛子",44],["华山派首席弟子 古或今",43],["华山派第十三代弟子 听雨眠",43],["华山派第十三代弟子 时光",42],["逍遥派首席弟子 黃牛",42],["华山派第十三代弟子 耶耶",42],["华山派第十三代弟子 邪帝",41]],top:99,sc:21,fam:"huashan"}

// 获得返回的前置需要在前端判定门派。门派的前置需要一个score的请求，所以角色上线一定要发送一个score跟score2的请求。
// 前端需要根据score.family 来映射 自身门派。


// ———————————————————————————————————————快速按钮返回返回————————————————————————————————————————//
/**
 * 快速按钮返回
 * @interface actions
 * @module actions :快速按钮主键
 * @summary:(data.type==='actions' && data.actions)
 * @example:{type:"actions",actions:[{cmd:"dazuo",name:"打坐"},{cmd:"liaoshang",name:"疗伤"},{cmd:"psxk",name:"破碎虚空",distime:30000},{cmd:"use a7lp636f2d6",name:"飞翼剑",distime:60000},{cmd:"use drh9b49abc8",name:"先天太极图",distime:60000}],}
 * @description:
 * 快速按钮的自动返回.
 */
interface actions {
    type: string;              // 邮件类型，固定为"actions"
    actions: [
        {
            cmd: string,       // 快速按钮命令
            name: string,      // 快速按钮名称
        }
    ]
}
/**
 * 删除快速按钮
 * @interface removeAction
 * @module removeAction :删除快速按钮主键
 * @summary:(data.type==='removeAction' && data.id)
 * @example:{type:"removeAction",id:"drh9b49abc8"}
 * @description:
 * 删除快速按钮的返回，无需处理
 */
interface removeAction {
    type: string;              // 邮件类型，固定为"removeAction"
    id: string,                // 快速按钮id
}
/**
 * 添加快速按钮
 * @interface addAction
 * @module addAction :添加快速按钮主键
 * @summary:(data.type==='addAction' && data.id)
 * @example:{type:"addAction",id:"drh9b49abc8",name:"先天太极图",distime:60000}
 * @description:
 * 添加快速按钮的返回，所有的addAction,cmd都为use + 物品id
 * 添加成功返回
 * 
*/
interface addAction {
    type: string;              // 邮件类型，固定为"addAction"
    id: string,                // 快速按钮id
    name: string,              // 快速按钮名称
}
// 
`)],-1)),n[17]||(n[17]=a("p",null,'} // {type:"disobj",id:"a7lp636f2d6",time:60000,count:1} // {type:"disobj",id:"0id19340106",time:60000,count:416} 快速使用后改变物品数量的返回 // {type:"disobj",id:"psxk",act:true,time:5100}',-1))])}const v=r(m,[["render",g]]),h=JSON.parse('{"path":"/guide/zdjk/","title":"自定监控教程","lang":"zh-CN","frontmatter":{},"git":{"updatedTime":1760419499000,"contributors":[{"name":"火因","username":"","email":"3479000843@qq.com","commits":2}],"changelog":[{"hash":"87b42ee1c01ae6fb3d31090684efb93ba60b60a1","time":1760419499000,"email":"3479000843@qq.com","author":"火因","message":"完善文档"},{"hash":"163ef6f5df8df4af03a48d345478795a783ac232","time":1760009077000,"email":"3479000843@qq.com","author":"火因","message":"new:完善文档"}]},"filePathRelative":"guide/zdjk/README.md"}');export{v as comp,h as data};
