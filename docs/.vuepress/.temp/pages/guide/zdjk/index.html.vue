<template><div><h1 id="自定监控教程" tabindex="-1"><a class="header-anchor" href="#自定监控教程"><span>自定监控教程</span></a></h1>
<p>在本软件中，自定监控得到了重写，现在直接使用js来编写监控</p>
<p>为了方便用户编写监控，这里提供了一个黄牛绝大部分数据包的示例表</p>
<h2 id="角色信息" tabindex="-1"><a class="header-anchor" href="#角色信息"><span>角色信息</span></a></h2>
<ul>
<li>返回的角色信息数据结构</li>
<li><code v-pre>example</code>:</li>
</ul>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre v-pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span>'roles'<span class="token punctuation">,</span></span>
<span class="line">  roles<span class="token operator">:</span><span class="token punctuation">[</span></span>
<span class="line">    <span class="token punctuation">{</span>name<span class="token operator">:</span>'xxx'<span class="token punctuation">,</span>title<span class="token operator">:</span>'普通百姓'<span class="token punctuation">,</span>id<span class="token operator">:</span>'1w8afe09d8b'<span class="token punctuation">}</span><span class="token punctuation">,</span></span>
<span class="line">    <span class="token punctuation">{</span>name<span class="token operator">:</span>'xxx'<span class="token punctuation">,</span>title<span class="token operator">:</span>'普通百姓'<span class="token punctuation">,</span>id<span class="token operator">:</span>'3wszme09d78'<span class="token punctuation">}</span><span class="token punctuation">,</span></span>
<span class="line">    <span class="token punctuation">{</span>name<span class="token operator">:</span>'xxx'<span class="token punctuation">,</span>title<span class="token operator">:</span>'普通百姓'<span class="token punctuation">,</span>id<span class="token operator">:</span>'4ijshe09d6b'<span class="token punctuation">}</span><span class="token punctuation">,</span></span>
<span class="line">    <span class="token punctuation">{</span>name<span class="token operator">:</span>'xxx'<span class="token punctuation">,</span>title<span class="token operator">:</span>'普通百姓'<span class="token punctuation">,</span>id<span class="token operator">:</span>'fwzske09d96'<span class="token punctuation">}</span><span class="token punctuation">,</span></span>
<span class="line">    <span class="token punctuation">{</span>name<span class="token operator">:</span>'xxx'<span class="token punctuation">,</span>title<span class="token operator">:</span>'&lt;hig>武师&lt;/hig>'<span class="token punctuation">,</span>id<span class="token operator">:</span>'keicfck6497'<span class="token punctuation">}</span></span>
<span class="line">  <span class="token punctuation">]</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre v-pre><code class="language-json"><span class="line">    <span class="token punctuation">{</span></span>
<span class="line">        type<span class="token operator">:</span> string;</span>
<span class="line">        roles<span class="token operator">:</span> <span class="token punctuation">{</span></span>
<span class="line">            name<span class="token operator">:</span> string; <span class="token comment">//角色名称</span></span>
<span class="line">            title<span class="token operator">:</span> string; <span class="token comment">//角色称号</span></span>
<span class="line">            id<span class="token operator">:</span> string  <span class="token comment">//角色id</span></span>
<span class="line">        <span class="token punctuation">}</span><span class="token punctuation">[</span><span class="token punctuation">]</span>;</span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="登录信息数" tabindex="-1"><a class="header-anchor" href="#登录信息数"><span>登录信息数</span></a></h2>
<ul>
<li>返回的登录信息数据结构</li>
<li><code v-pre>example</code>:</li>
</ul>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre v-pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span><span class="token string">"login"</span><span class="token punctuation">,</span></span>
<span class="line">  setting<span class="token operator">:</span><span class="token punctuation">{</span><span class="token property">"ban_pk"</span><span class="token operator">:</span><span class="token number">1</span><span class="token punctuation">,</span><span class="token property">"auto_get"</span><span class="token operator">:</span><span class="token number">1</span><span class="token punctuation">,</span><span class="token property">"auto_work"</span><span class="token operator">:</span><span class="token string">"wakuang"</span><span class="token punctuation">,</span><span class="token property">"off_move"</span><span class="token operator">:</span><span class="token number">1</span><span class="token punctuation">,</span><span class="token property">"auto_sortitem"</span><span class="token operator">:</span><span class="token number">1</span><span class="token punctuation">,</span><span class="token property">"show_command"</span><span class="token operator">:</span><span class="token number">1</span><span class="token punctuation">,</span><span class="token property">"show_damage"</span><span class="token operator">:</span><span class="token number">1</span><span class="token punctuation">,</span><span class="token property">"auto_showcombat"</span><span class="token operator">:</span><span class="token number">1</span><span class="token punctuation">,</span><span class="token property">"auto_hideroom"</span><span class="token operator">:</span><span class="token number">1</span><span class="token punctuation">,</span><span class="token property">"no_combatmsg"</span><span class="token operator">:</span><span class="token number">1</span><span class="token punctuation">,</span><span class="token property">"keep_msg"</span><span class="token operator">:</span><span class="token number">1</span><span class="token punctuation">}</span><span class="token punctuation">,</span></span>
<span class="line">  id<span class="token operator">:</span><span class="token string">"keicfcb6497"</span><span class="token punctuation">,</span></span>
<span class="line">  level<span class="token operator">:</span><span class="token number">2</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre v-pre><code class="language-json"><span class="line">    <span class="token punctuation">{</span></span>
<span class="line">        type<span class="token operator">:</span> string;</span>
<span class="line">        setting<span class="token operator">:</span> <span class="token punctuation">{</span>  <span class="token comment">// 登录设置</span></span>
<span class="line">            <span class="token punctuation">[</span>key<span class="token operator">:</span> string<span class="token punctuation">]</span><span class="token operator">:</span> number | string;</span>
<span class="line">        <span class="token punctuation">}</span>;</span>
<span class="line">        id<span class="token operator">:</span> string; <span class="token comment">// 角色id</span></span>
<span class="line">        level<span class="token operator">:</span> number; <span class="token comment">// 角色境界(颜色)</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="技能信息" tabindex="-1"><a class="header-anchor" href="#技能信息"><span>技能信息</span></a></h2>
<ul>
<li>
<p>技能信息数据结构</p>
</li>
<li>
<p><code v-pre>example</code>:</p>
</li>
</ul>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre v-pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span><span class="token string">"perform"</span><span class="token punctuation">,</span></span>
<span class="line">  skills<span class="token operator">:</span><span class="token punctuation">[</span></span>
<span class="line">  <span class="token punctuation">{</span>id<span class="token operator">:</span><span class="token string">"force.xi"</span><span class="token punctuation">,</span>name<span class="token operator">:</span><span class="token string">"紫气东来"</span><span class="token punctuation">,</span>distime<span class="token operator">:</span><span class="token number">60000</span><span class="token punctuation">}</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token punctuation">{</span>id<span class="token operator">:</span><span class="token string">"unarmed.po"</span><span class="token punctuation">,</span>name<span class="token operator">:</span><span class="token string">"破玉"</span><span class="token punctuation">,</span>distime<span class="token operator">:</span><span class="token number">16000</span><span class="token punctuation">}</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token punctuation">{</span>id<span class="token operator">:</span><span class="token string">"parry.pojian"</span><span class="token punctuation">,</span>name<span class="token operator">:</span><span class="token string">"破字诀"</span><span class="token punctuation">,</span>distime<span class="token operator">:</span><span class="token number">10000</span><span class="token punctuation">}</span></span>
<span class="line">  <span class="token punctuation">]</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><blockquote>
<p>在装备变更、技能增(学习)、删、重置时会得到返回</p>
</blockquote>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre v-pre><code class="language-json"><span class="line">    <span class="token punctuation">{</span></span>
<span class="line">        type<span class="token operator">:</span> string;</span>
<span class="line">        skills<span class="token operator">:</span> <span class="token punctuation">{</span></span>
<span class="line">            id<span class="token operator">:</span> string; <span class="token comment">// 技能id</span></span>
<span class="line">            name<span class="token operator">:</span> string; <span class="token comment">// 技能名称</span></span>
<span class="line">            distime<span class="token operator">:</span> number; <span class="token comment">// 技能冷却时间</span></span>
<span class="line">        <span class="token punctuation">}</span><span class="token punctuation">[</span><span class="token punctuation">]</span>;</span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="聊天信息" tabindex="-1"><a class="header-anchor" href="#聊天信息"><span>聊天信息</span></a></h2>
<ul>
<li>
<p>聊天信息数据结构</p>
</li>
<li>
<p><code v-pre>example</code>:</p>
</li>
</ul>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre v-pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  <span class="token property">"type"</span><span class="token operator">:</span><span class="token string">"msg"</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"ch"</span><span class="token operator">:</span><span class="token string">"chat"</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"content"</span><span class="token operator">:</span><span class="token string">"显示伤害统计"</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"uid"</span><span class="token operator">:</span><span class="token string">"w7ovfcb5247"</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"lv"</span><span class="token operator">:</span><span class="token number">3</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"name"</span><span class="token operator">:</span><span class="token string">"夏晓暮月"</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre v-pre><code class="language-json"><span class="line">    <span class="token punctuation">{</span></span>
<span class="line">        type<span class="token operator">:</span> string;</span>
<span class="line">        ch<span class="token operator">:</span> string; <span class="token comment">// 聊天频道</span></span>
<span class="line">        content<span class="token operator">:</span> string; <span class="token comment">// 聊天内容</span></span>
<span class="line">        uid<span class="token operator">:</span> string; <span class="token comment">// 角色id</span></span>
<span class="line">        lv<span class="token operator">:</span> number; <span class="token comment">// 角色境界(颜色)渲染用</span></span>
<span class="line">        name<span class="token operator">:</span> string; <span class="token comment">// 角色名称</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="文本信息信息" tabindex="-1"><a class="header-anchor" href="#文本信息信息"><span>文本信息信息</span></a></h2>
<ul>
<li>聊天信息数据结构
这是黄牛的纯文本信息，原始返回就是string</li>
<li><code v-pre>example</code>:</li>
</ul>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre v-pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span><span class="token string">"text"</span><span class="token punctuation">,</span></span>
<span class="line">  msg<span class="token operator">:</span>'你被攻击的伤害为&lt;hig><span class="token number">100</span>&lt;/hig>点。'</span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><blockquote>
<p>注：在wsp中被处理为type: 'text'</p>
</blockquote>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre v-pre><code class="language-json"><span class="line">    <span class="token punctuation">{</span></span>
<span class="line">        type<span class="token operator">:</span> string;</span>
<span class="line">        msg<span class="token operator">:</span> string; <span class="token comment">// 文本信息</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="房间信息" tabindex="-1"><a class="header-anchor" href="#房间信息"><span>房间信息</span></a></h2>
<ul>
<li>
<p>返回的房间信息数据结构</p>
</li>
<li>
<p><code v-pre>example</code>:</p>
</li>
</ul>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre v-pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span><span class="token string">"room"</span><span class="token punctuation">,</span></span>
<span class="line">  path<span class="token operator">:</span><span class="token string">"yz/kuang"</span><span class="token punctuation">,</span></span>
<span class="line">  name<span class="token operator">:</span><span class="token string">"扬州城-矿山"</span><span class="token punctuation">,</span></span>
<span class="line">  desc<span class="token operator">:</span><span class="token string">"这里原来是一处高山，不知道什么原因崩塌了，四周散落着各种石块。据说有人在这里找到过稀有的宝石，所以有不少来来往往的人们背着背篓在这里碰运气。"</span><span class="token punctuation">,</span></span>
<span class="line">  commands<span class="token operator">:</span><span class="token punctuation">[</span><span class="token punctuation">{</span>cmd<span class="token operator">:</span><span class="token string">"wa"</span><span class="token punctuation">,</span>name<span class="token operator">:</span><span class="token string">"挖矿"</span><span class="token punctuation">}</span><span class="token punctuation">]</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><blockquote>
<p>1、此条返回是在exits返回之前</p>
</blockquote>
<blockquote>
<p>2、desc中包含了<cmd cmd="cmd">命令</cmd>的信息(正则时要区分大小写),这些命令要被处理成commands的格式推入commands中</p>
</blockquote>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre v-pre><code class="language-json"><span class="line">    <span class="token punctuation">{</span></span>
<span class="line">        type<span class="token operator">:</span> string;</span>
<span class="line">        path<span class="token operator">:</span> string; <span class="token comment">// 房间路径</span></span>
<span class="line">        name<span class="token operator">:</span> string; <span class="token comment">// 房间名称</span></span>
<span class="line">        desc<span class="token operator">:</span> string; <span class="token comment">// 房间描述</span></span>
<span class="line">        commands<span class="token operator">:</span> <span class="token punctuation">{</span>   <span class="token comment">// 房间命令</span></span>
<span class="line">            cmd<span class="token operator">:</span> string;  <span class="token comment">// 命令</span></span>
<span class="line">            name<span class="token operator">:</span> string; <span class="token comment">// 命令名称</span></span>
<span class="line">        <span class="token punctuation">}</span><span class="token punctuation">[</span><span class="token punctuation">]</span>;</span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="房间出口信息" tabindex="-1"><a class="header-anchor" href="#房间出口信息"><span>房间出口信息</span></a></h2>
<ul>
<li>
<p>返回的房间出口信息数据结构</p>
</li>
<li>
<p><code v-pre>example</code>:</p>
</li>
</ul>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre v-pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span><span class="token string">"exits"</span><span class="token punctuation">,</span></span>
<span class="line">  items<span class="token operator">:</span><span class="token punctuation">{</span><span class="token property">"east"</span><span class="token operator">:</span><span class="token string">"西门"</span><span class="token punctuation">}</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><blockquote>
<p>1、此条返回是在room返回之后，items返回之前</p>
</blockquote>
<blockquote>
<p>2、如果触发主动叫杀会在combat返回之后</p>
</blockquote>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre v-pre><code class="language-json"><span class="line">    <span class="token punctuation">{</span></span>
<span class="line">        type<span class="token operator">:</span> string;</span>
<span class="line">        items<span class="token operator">:</span> <span class="token punctuation">{</span> <span class="token comment">// 房间出口数组</span></span>
<span class="line">            <span class="token punctuation">[</span>key<span class="token operator">:</span> string<span class="token punctuation">]</span><span class="token operator">:</span> string; <span class="token comment">// 房间出口元素</span></span>
<span class="line">        <span class="token punctuation">}</span>;</span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="房间内人物信息" tabindex="-1"><a class="header-anchor" href="#房间内人物信息"><span>房间内人物信息</span></a></h2>
<ul>
<li>
<p>返回的房间内人物信息数据结构</p>
</li>
<li>
<p><code v-pre>example</code>:</p>
</li>
</ul>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre v-pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span><span class="token string">"items"</span><span class="token punctuation">,</span></span>
<span class="line">  items<span class="token operator">:</span><span class="token punctuation">[</span></span>
<span class="line">    <span class="token punctuation">{</span></span>
<span class="line">      id<span class="token operator">:</span><span class="token string">"keicfkb6497"</span><span class="token punctuation">,</span></span>
<span class="line">      name<span class="token operator">:</span><span class="token string">"&lt;hig>武师 xxx&lt;/hig>"</span><span class="token punctuation">,</span></span>
<span class="line">      p<span class="token operator">:</span><span class="token number">1</span><span class="token punctuation">,</span></span>
<span class="line">      mp<span class="token operator">:</span><span class="token number">91611</span><span class="token punctuation">,</span></span>
<span class="line">      hp<span class="token operator">:</span><span class="token number">56790</span><span class="token punctuation">,</span></span>
<span class="line">      max_mp<span class="token operator">:</span><span class="token number">92450</span><span class="token punctuation">,</span></span>
<span class="line">      max_hp<span class="token operator">:</span><span class="token number">56805</span><span class="token punctuation">,</span></span>
<span class="line">      status<span class="token operator">:</span><span class="token punctuation">[</span></span>
<span class="line">        <span class="token punctuation">{</span></span>
<span class="line">          sid<span class="token operator">:</span><span class="token string">"force"</span><span class="token punctuation">,</span></span>
<span class="line">          name<span class="token operator">:</span><span class="token string">"紫气东来"</span><span class="token punctuation">,</span></span>
<span class="line">          duration<span class="token operator">:</span><span class="token number">28190</span><span class="token punctuation">,</span></span>
<span class="line">          overtime<span class="token operator">:</span><span class="token number">1209</span></span>
<span class="line">        <span class="token punctuation">}</span></span>
<span class="line">      <span class="token punctuation">]</span></span>
<span class="line">    <span class="token punctuation">}</span><span class="token punctuation">,</span></span>
<span class="line">    <span class="token number">0</span></span>
<span class="line">  <span class="token punctuation">]</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><blockquote>
<p>1、此条返回是在exits之后</p>
</blockquote>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre v-pre><code class="language-json"><span class="line">    <span class="token punctuation">{</span></span>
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
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="返回的房间内人物新增信息数据结构" tabindex="-1"><a class="header-anchor" href="#返回的房间内人物新增信息数据结构"><span>返回的房间内人物新增信息数据结构</span></a></h2>
<ul>
<li><code v-pre>example</code>:</li>
</ul>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre v-pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span><span class="token string">"itemadd"</span><span class="token punctuation">,</span></span>
<span class="line">  id<span class="token operator">:</span><span class="token string">"xgm9fd09f92"</span><span class="token punctuation">,</span></span>
<span class="line">  name<span class="token operator">:</span><span class="token string">"&lt;hig>武师 楚离歌&lt;/hig>"</span><span class="token punctuation">,</span></span>
<span class="line">  p<span class="token operator">:</span><span class="token number">1</span><span class="token punctuation">,</span></span>
<span class="line">  mp<span class="token operator">:</span><span class="token number">59815</span><span class="token punctuation">,</span></span>
<span class="line">  hp<span class="token operator">:</span><span class="token number">35386</span><span class="token punctuation">,</span></span>
<span class="line">  max_mp<span class="token operator">:</span><span class="token number">81923</span><span class="token punctuation">,</span></span>
<span class="line">  max_hp<span class="token operator">:</span><span class="token number">50398</span><span class="token punctuation">,</span></span>
<span class="line">  status<span class="token operator">:</span><span class="token punctuation">[</span><span class="token punctuation">]</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre v-pre><code class="language-json"><span class="line">    <span class="token punctuation">{</span></span>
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
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="返回的房间内人物移除信息数据结构" tabindex="-1"><a class="header-anchor" href="#返回的房间内人物移除信息数据结构"><span>返回的房间内人物移除信息数据结构</span></a></h2>
<ul>
<li><code v-pre>example</code>:</li>
</ul>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre v-pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span><span class="token string">"itemremove"</span><span class="token punctuation">,</span></span>
<span class="line">  id<span class="token operator">:</span>"keicfcb6497</span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre v-pre><code class="language-json"><span class="line">    <span class="token punctuation">{</span></span>
<span class="line">        type<span class="token operator">:</span> string;</span>
<span class="line">        id<span class="token operator">:</span> string; <span class="token comment">// 人物id</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="状态信息" tabindex="-1"><a class="header-anchor" href="#状态信息"><span>状态信息</span></a></h2>
<ul>
<li>
<p>状态信息数据结构</p>
</li>
<li>
<p><code v-pre>example</code>:</p>
</li>
</ul>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre v-pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span><span class="token string">"state"</span><span class="token punctuation">,</span></span>
<span class="line">  state<span class="token operator">:</span><span class="token string">"你正在挖矿中"</span><span class="token punctuation">,</span></span>
<span class="line">  desc<span class="token operator">:</span><span class="token punctuation">[</span></span>
<span class="line">    <span class="token string">"你扒拉着石头，仔细寻找碎石中有没有宝贝。"</span><span class="token punctuation">,</span></span>
<span class="line">    <span class="token string">"你拿着一块小石头对着阳光仔细的看着，不知道是不是宝贝。"</span><span class="token punctuation">,</span></span>
<span class="line">    <span class="token string">"你扔掉手中的碎石继续寻找，加油吧，运气好你就发达了。"</span></span>
<span class="line">  <span class="token punctuation">]</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><blockquote>
<p>此返回经常出现一个空返回，只有type</p>
</blockquote>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre v-pre><code class="language-json"><span class="line">    <span class="token punctuation">{</span></span>
<span class="line">        type<span class="token operator">:</span> string;</span>
<span class="line">        state<span class="token operator">:</span> string; <span class="token comment">// 状态名称</span></span>
<span class="line">        desc<span class="token operator">:</span> string<span class="token punctuation">[</span><span class="token punctuation">]</span>; <span class="token comment">// 状态描述</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="buff信息" tabindex="-1"><a class="header-anchor" href="#buff信息"><span>buff信息</span></a></h2>
<ul>
<li>
<p>buff信息相关数据包，较为繁杂</p>
</li>
<li>
<p><code v-pre>example</code>:</p>
</li>
</ul>
<blockquote>
<p>正常buff添加</p>
</blockquote>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre v-pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span><span class="token string">"status"</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"action"</span><span class="token operator">:</span><span class="token string">"add"</span><span class="token punctuation">,</span></span>
<span class="line">  id<span class="token operator">:</span><span class="token string">"keicfcb6497"</span><span class="token punctuation">,</span></span>
<span class="line">  sid<span class="token operator">:</span><span class="token string">"force"</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"name"</span><span class="token operator">:</span><span class="token string">"紫气东来"</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"duration"</span><span class="token operator">:</span><span class="token number">28190</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><blockquote>
<p>downside是debuff标识</p>
</blockquote>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre v-pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span><span class="token string">"status"</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"action"</span><span class="token operator">:</span><span class="token string">"add"</span><span class="token punctuation">,</span></span>
<span class="line">  id<span class="token operator">:</span><span class="token string">"ha2wfe95314"</span><span class="token punctuation">,</span></span>
<span class="line">  sid<span class="token operator">:</span><span class="token string">"liuyang"</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"name"</span><span class="token operator">:</span><span class="token string">"生死符"</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"duration"</span><span class="token operator">:</span><span class="token number">11900</span><span class="token punctuation">,</span></span>
<span class="line">  downside<span class="token operator">:</span><span class="token boolean">true</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><blockquote>
<p>这个含有层数</p>
</blockquote>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre v-pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span><span class="token string">"status"</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"action"</span><span class="token operator">:</span><span class="token string">"add"</span><span class="token punctuation">,</span></span>
<span class="line">  id<span class="token operator">:</span><span class="token string">"q89hfcb5200"</span><span class="token punctuation">,</span></span>
<span class="line">  sid<span class="token operator">:</span><span class="token string">"parry"</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"name"</span><span class="token operator">:</span><span class="token string">"唱仙法"</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"duration"</span><span class="token operator">:</span><span class="token number">6830</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"count"</span><span class="token operator">:</span><span class="token number">1</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><blockquote>
<p>buff消失</p>
</blockquote>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre v-pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span><span class="token string">"status"</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"action"</span><span class="token operator">:</span><span class="token string">"remove"</span><span class="token punctuation">,</span></span>
<span class="line">  id<span class="token operator">:</span><span class="token string">"keicfcb6497"</span><span class="token punctuation">,</span></span>
<span class="line">  sid<span class="token operator">:</span><span class="token string">"force"</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><blockquote>
<p>这个貌似是被清除buff时的返回。。神经病莫非</p>
</blockquote>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre v-pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span><span class="token string">"status"</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"action"</span><span class="token operator">:</span><span class="token string">"remove"</span><span class="token punctuation">,</span></span>
<span class="line">  id<span class="token operator">:</span><span class="token string">"keicfcb6497"</span><span class="token punctuation">,</span></span>
<span class="line">  sid<span class="token operator">:</span><span class="token punctuation">[</span><span class="token number">0</span><span class="token punctuation">,</span>'force'<span class="token punctuation">]</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><blockquote>
<p>层数变化</p>
</blockquote>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre v-pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span><span class="token string">"status"</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"action"</span><span class="token operator">:</span><span class="token string">"refresh"</span><span class="token punctuation">,</span></span>
<span class="line">  id<span class="token operator">:</span><span class="token string">"keicfcb6497"</span><span class="token punctuation">,</span></span>
<span class="line">  sid<span class="token operator">:</span><span class="token string">"parry"</span><span class="token punctuation">,</span></span>
<span class="line">  count<span class="token operator">:</span><span class="token number">2</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre v-pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span><span class="token string">"status"</span><span class="token punctuation">,</span></span>
<span class="line">  <span class="token property">"action"</span><span class="token operator">:</span><span class="token string">"clear"</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><ol>
<li>
<p>当<code v-pre>action</code>为<code v-pre>add</code>时，<code v-pre>sid</code>为<code v-pre>buffid</code>，<code v-pre>name</code>为buff名称，<code v-pre>duration</code>为buff持续时间</p>
</li>
<li>
<p>当<code v-pre>action</code>为<code v-pre>remove</code>时:</p>
</li>
</ol>
<hr>
<ul>
<li>
<p>正常移除时，<strong>sid</strong>为字符串</p>
</li>
<li>
<p>特殊移除时，<strong>sid</strong>为数组:</p>
</li>
<li>
<p>震慑在脱离战斗后移除，<strong>sid</strong>为<code v-pre>[0,'zhenshe']</code></p>
</li>
<li>
<p>湮灭在战斗中去除对方所有<code v-pre>buff</code>,<code v-pre>debuff</code>,<code v-pre>[0,'xxxx','yyyy]</code></p>
</li>
<li>
<p>特殊移除的数组中第一个元素一定为<code v-pre>0</code>，<strong>狗日的莫非</strong>为什么要这么写？</p>
</li>
</ul>
<hr>
<ol start="3">
<li>
<p>当<code v-pre>action</code>为<code v-pre>refresh</code>时，<code v-pre>sid</code>为<code v-pre>buffid</code>，<code v-pre>count</code>为<code v-pre>buff</code>层数的变化目标</p>
</li>
<li>
<p>当<code v-pre>action</code>为<code v-pre>clear</code>时，清空所有<code v-pre>buff</code></p>
</li>
</ol>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre v-pre><code class="language-json"><span class="line">    <span class="token punctuation">{</span></span>
<span class="line">        type<span class="token operator">:</span> string;</span>
<span class="line">        action<span class="token operator">:</span> string;</span>
<span class="line">        id<span class="token operator">:</span> string;</span>
<span class="line">        sid<span class="token operator">:</span> string | <span class="token punctuation">[</span>number<span class="token punctuation">,</span> string<span class="token punctuation">]</span>;</span>
<span class="line">        name<span class="token operator">:</span> string;</span>
<span class="line">        duration?<span class="token operator">:</span> number;</span>
<span class="line">        count?<span class="token operator">:</span> number;</span>
<span class="line">        downside?<span class="token operator">:</span> boolean;</span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="技能施放返回" tabindex="-1"><a class="header-anchor" href="#技能施放返回"><span>技能施放返回</span></a></h2>
<ul>
<li>
<p>技能施放返回数据结构</p>
</li>
<li>
<p><code v-pre>example</code>:</p>
</li>
</ul>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre v-pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span><span class="token string">"dispfm"</span><span class="token punctuation">,</span></span>
<span class="line">  id<span class="token operator">:</span><span class="token string">"force.xi"</span><span class="token punctuation">,</span></span>
<span class="line">  rtime<span class="token operator">:</span><span class="token number">500</span><span class="token punctuation">,</span></span>
<span class="line">  distime<span class="token operator">:</span><span class="token number">60500</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><blockquote>
<p>重要说明:</p>
</blockquote>
<blockquote>
<p>一、该返回至少返回一个type跟id字段</p>
</blockquote>
<blockquote>
<p>二、当id为all时</p>
</blockquote>
<blockquote>
<ul>
<li>1、只有all字段(存在无法处理【冷却被改变】)，只能通过perfrom返回中的distime字段对所有技能进行冷却重置(逆天道)</li>
</ul>
</blockquote>
<blockquote>
<ul>
<li>2、当rtime字段存在时,判定为定乾坤或者白虎之力的返回。</li>
</ul>
</blockquote>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre v-pre><code class="language-json"><span class="line">    <span class="token punctuation">{</span></span>
<span class="line">        type<span class="token operator">:</span> string;</span>
<span class="line">        id<span class="token operator">:</span> string;</span>
<span class="line">        rtime?<span class="token operator">:</span> number;</span>
<span class="line">        distime?<span class="token operator">:</span> number;</span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="血量内力发生变化的返回" tabindex="-1"><a class="header-anchor" href="#血量内力发生变化的返回"><span>血量内力发生变化的返回</span></a></h2>
<ul>
<li>
<p>血量内力发生变化的返回数据结构</p>
</li>
<li>
<p><code v-pre>example</code>:</p>
</li>
</ul>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre v-pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span><span class="token string">"sc"</span><span class="token punctuation">,</span></span>
<span class="line">  id<span class="token operator">:</span><span class="token string">"7vlmfccc429"</span><span class="token punctuation">,</span></span>
<span class="line">  hp<span class="token operator">:</span><span class="token number">31281</span><span class="token punctuation">,</span></span>
<span class="line">  max_hp<span class="token operator">:</span><span class="token number">31288</span><span class="token punctuation">,</span></span>
<span class="line">  mp<span class="token operator">:</span><span class="token number">50772</span><span class="token punctuation">,</span></span>
<span class="line">  max_mp<span class="token operator">:</span><span class="token number">50772</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><blockquote>
<p>通常不是全字段返回，只有部分字段。</p>
</blockquote>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre v-pre><code class="language-json"><span class="line">    <span class="token punctuation">{</span></span>
<span class="line">        type<span class="token operator">:</span> string;</span>
<span class="line">        id<span class="token operator">:</span> string;</span>
<span class="line">        hp?<span class="token operator">:</span> number;</span>
<span class="line">        max_hp?<span class="token operator">:</span> number;</span>
<span class="line">        mp?<span class="token operator">:</span> number;</span>
<span class="line">        max_mp?<span class="token operator">:</span> number;</span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="战斗状态改变" tabindex="-1"><a class="header-anchor" href="#战斗状态改变"><span>战斗状态改变</span></a></h2>
<ul>
<li>
<p>战斗状态改变数据结构</p>
</li>
<li>
<p><code v-pre>example</code>:</p>
</li>
</ul>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre v-pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span><span class="token string">"combat"</span><span class="token punctuation">,</span></span>
<span class="line">  start<span class="token operator">:</span><span class="token number">1</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre v-pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  type<span class="token operator">:</span><span class="token string">"combat"</span><span class="token punctuation">,</span></span>
<span class="line">  end<span class="token operator">:</span><span class="token number">1</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><blockquote>
<p>战斗开始返回start字段，战斗结束返回end字段</p>
</blockquote>
<div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre v-pre><code class="language-json"><span class="line">    <span class="token punctuation">{</span></span>
<span class="line">        type<span class="token operator">:</span> string;</span>
<span class="line">        start?<span class="token operator">:</span> number;</span>
<span class="line">        end?<span class="token operator">:</span> number;</span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>/**</p>
<ul>
<li>@description 清除冷却时间的返回
<em>/
namespace clearDistimeTypes {
/</em>*
<ul>
<li>清除冷却时间的返回数据结构</li>
<li>@interface clearDistime</li>
<li>@summary:(data.type==='clearDistime')</li>
<li>@example:{type:&quot;clearDistime&quot;}</li>
<li>@description: 天地诀施放时得到的返回</li>
<li>1、该技能的dispfm会在当前返回之后，因此在清除冷却时不需要清除天地诀自身冷却，</li>
<li>2、所以该返回后立即清空 skillpool中的 skillsInCd 跟 skillsTimeOutList
*/
interface clearDistime {
type: string;
}
}</li>
</ul>
</li>
</ul>
<p>/**</p>
<ul>
<li>@description 会话返回【dailog】大类</li>
<li>@module 主键 会在分支中标注
*/</li>
</ul>
<p>namespace dailogTypes {
// ————————————————————————————————————————背包相关————————————————————————————————————————//
/**
* 背包完整数据结构返回
* @module bag : 背包主键
* @module eqs : 装备主键
* @interface pack
* @summary:(data.type==='dialog' &amp;&amp; data.dialog==='pack' &amp;&amp; data.items &amp;&amp; data.money &amp;&amp; data.eqs &amp;&amp; data.max_item_count &amp;&amp; data.eq_group)
* @example:{&quot;type&quot;:&quot;dialog&quot;,&quot;dialog&quot;:&quot;pack&quot;,&quot;items&quot;:[[&quot;<hig>碎裂的蓝宝石</hig>&quot;,&quot;umwxfcb652e&quot;,1823,1,&quot;块&quot;,1000,0,0,0,0,10,0],[&quot;<hig>玄晶</hig>&quot;,&quot;5jgwfcb660f&quot;,1445,1,&quot;块&quot;,1000,0,0,0,0,0,0],...],&quot;money&quot;:4165710,eqs:[[&quot;<hic>铁镐</hic>&quot;,&quot;mrcmfe5c6cf&quot;,2,0,1],...],max_item_count:100,eq_group:0}
* @description:
* 1、原始中的items跟eqs返回需要按照备注进行反序列化
* 2、sell all之后也会返回。sellall 不再返回单个物品的移动数据，而是直接返回整个被处理过后的背包数据，所以避免使用sellall
<em>/
interface Pack {
type: string;
dialog: string;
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
eq_group: number; // 当前装备组
}
/</em>*
* 背包获取的物品返回【物品进入背包】
* @interface PackAdd
* @summary:(data.type==='dialog' &amp;&amp; data.dialog==='pack' &amp;&amp; data.name &amp;&amp; data.id &amp;&amp; data.count &amp;&amp; data.grade &amp;&amp; data.unit &amp;&amp; data.value &amp;&amp; data.money)
* @example:{type:&quot;dialog&quot;,dialog:&quot;pack&quot;,name:&quot;<hic>扫荡符</hic>&quot;,id:&quot;sumcfea0382&quot;,count:11,grade:2,unit:&quot;个&quot;,value:0,money:71700}
* @description: 获取物品信息 有物品进入背包时会触发返回字段并不总是全字段返回，强烈备注【物品id合并原则】
*/
interface Packadd {
type: string;   // dialog
dialog: string; // pack
name: string;   // 物品名称
id: string;     // 物品ID
count: number;  // 数量
grade: number;  // 级别
unit: string;   // 单位
value: number;  // 价格
can_eq?: number; // 能否装备
can_use?: number; // 能否使用
can_open?: number; // 能否打开
can_study?: number; // 能否学习
can_combine?: number; // 能否合成
locked?: number; // 是否锁定
money: number; // 金币
}</p>
<pre><code>/**
 * 背包物品删除返回【物品离开背包】
 * @interface PackRemove
 * @summary:(data.type==='dialog' &amp;&amp; data.dialog==='pack' &amp;&amp; data.id &amp;&amp; data.remove &amp;&amp; data.money)
 * @example:{type:&quot;dialog&quot;,dialog:&quot;pack&quot;,id:&quot;fc42fd3acdd&quot;,remove:1,money:4165710}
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
 * @summary:(data.type==='dialog' &amp;&amp; data.dialog==='pack' &amp;&amp; data.id &amp;&amp; (data.uneq || data.eq))
 * @example:{type:&quot;dialog&quot;,dialog:&quot;pack&quot;,id:&quot;5jgwfcb660f&quot;,eq:1}
 * @example:{type:&quot;dialog&quot;,dialog:&quot;pack&quot;,id:&quot;5jgwfcb660f&quot;,uneq:1}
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
 * @summary:(data.type==='dialog' &amp;&amp; data.dialog==='pack2' &amp;&amp; data.name &amp;&amp; data.id &amp;&amp; data.items &amp;&amp; data.money &amp;&amp; data.eqs &amp;&amp; data.max_item_count)
 * @example:{&quot;type&quot;:&quot;dialog&quot;,&quot;dialog&quot;:&quot;pack2&quot;,id:&quot;631rfcb5efb&quot;,name:&quot;小昭&quot;,&quot;items&quot;:[[&quot;&lt;wht&gt;鱼饵&lt;/wht&gt;&quot;,&quot;j754fd5b56b&quot;,10432,0,&quot;包&quot;,100,0,0,0,0,0,0],[&quot;&lt;hig&gt;鱼饵&lt;/hig&gt;&quot;,&quot;7hxwfe3bcec&quot;,1,1,&quot;包&quot;,100,0,0,0,0,0,0],[&quot;&lt;hiy&gt;反天刀&lt;/hiy&gt;&quot;,&quot;4vx2fe5211d&quot;,37,3,&quot;条&quot;,10000,0,0,0,0,0,0],[&quot;&lt;hic&gt;黄颡鱼&lt;/hic&gt;&quot;,&quot;dxdsfe52ca3&quot;,84,2,&quot;条&quot;,5000,0,0,0,0,0,0],[&quot;&lt;hic&gt;太湖银鱼&lt;/hic&gt;&quot;,&quot;zuvqfe532c5&quot;,76,2,&quot;条&quot;,5000,0,0,0,0,0,0],[&quot;&lt;hic&gt;黄金鳉&lt;/hic&gt;&quot;,&quot;vibvfe53cbc&quot;,71,2,&quot;条&quot;,5000,0,0,0,0,0,0],[&quot;&lt;hiy&gt;虹鳟&lt;/hiy&gt;&quot;,&quot;pca0fe562dc&quot;,29,3,&quot;条&quot;,10000,0,0,0,0,0,0],[&quot;&lt;hiy&gt;孔雀鱼&lt;/hiy&gt;&quot;,&quot;4ug6fe5be8d&quot;,26,3,&quot;条&quot;,10000,0,0,0,0,0,0],[&quot;&lt;hig&gt;鲂鱼&lt;/hig&gt;&quot;,&quot;f5ilfea3908&quot;,30,1,&quot;条&quot;,1000,0,0,0,0,0,0],[&quot;&lt;wht&gt;草鱼&lt;/wht&gt;&quot;,&quot;ne26fea3944&quot;,108,0,&quot;条&quot;,500,0,0,0,0,0,0],[&quot;&lt;wht&gt;鲤鱼&lt;/wht&gt;&quot;,&quot;d2kafea3cbe&quot;,127,0,&quot;条&quot;,500,0,0,0,0,0,0],[&quot;&lt;wht&gt;鲢鱼&lt;/wht&gt;&quot;,&quot;sdesfea3d40&quot;,125,0,&quot;条&quot;,500,0,0,0,0,0,0],[&quot;&lt;hig&gt;鳊鱼&lt;/hig&gt;&quot;,&quot;ro2sfea42a4&quot;,31,1,&quot;条&quot;,1000,0,0,0,0,0,0],[&quot;&lt;hig&gt;鲮鱼&lt;/hig&gt;&quot;,&quot;qltgfea4a11&quot;,31,1,&quot;条&quot;,1000,0,0,0,0,0,0]],&quot;money&quot;:0,eqs:[[&quot;&lt;hic&gt;钓鱼竿&lt;/hic&gt;&quot;,&quot;vqk5fe91f16&quot;,2,0,0],null,null,null,null,null,null,null],max_item_count:10}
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
 * @summary:(data.type==='dialog' &amp;&amp; data.dialog==='trade' &amp;&amp; data.target &amp;&amp; data.name)
 * @example:{&quot;type&quot;:&quot;dialog&quot;,&quot;dialog&quot;:&quot;trade&quot;,&quot;target&quot;:&quot;towvfd5b507&quot;,&quot;name&quot;:&quot;程灵素&quot;}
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
 * @summary:(data.type==='dialog' &amp;&amp; data.dialog==='list' &amp;&amp; data.stores &amp;&amp; data.max_store_count)
 * @example:{&quot;type&quot;:&quot;dialog&quot;,&quot;dialog&quot;:&quot;list&quot;,&quot;stores&quot;:[[&quot;&lt;hic&gt;绿宝石&lt;/hic&gt;&quot;,&quot;qwznfce8535&quot;,1,2,&quot;块&quot;,5000,0,0,0,0,10],[&quot;&lt;hic&gt;红宝石&lt;/hic&gt;&quot;,&quot;fk92fd316ef&quot;,5,2,&quot;块&quot;,5000,0,0,0,0,10],[&quot;&lt;hiy&gt;精致的黄宝石&lt;/hiy&gt;&quot;,&quot;zcwhfd98973&quot;,1,3,&quot;块&quot;,30000,0,0,0,0,10],[&quot;&lt;hic&gt;云龙剑秘籍&lt;/hic&gt;&quot;,&quot;ag3dfd98973&quot;,1,2,&quot;本&quot;,0,0,0,1,0,0],[&quot;&lt;hic&gt;黄宝石&lt;/hic&gt;&quot;,&quot;c11ffdc04d9&quot;,1,2,&quot;块&quot;,5000,0,0,0,0,10],[&quot;&lt;hic&gt;蓝宝石&lt;/hic&gt;&quot;,&quot;iw1vfdc0692&quot;,1,2,&quot;块&quot;,5000,0,0,0,0,10],[&quot;&lt;hig&gt;玄晶&lt;/hig&gt;&quot;,&quot;5jgwfcb660f&quot;,605,1,&quot;块&quot;,1000,0,0,0,0,0]],max_store_count:70}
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
 * @summary:(data.type==='dialog' &amp;&amp; data.dialog==='list' &amp;&amp; data.storeid &amp;&amp; data.store)
 * @example:{type:&quot;dialog&quot;,dialog:&quot;list&quot;,id:&quot;zcwhfd98973&quot;,storeid:&quot;zcwhfd98973&quot;,store:1}
 * @description:
 * 仓库数据返回
 * id 为背包物品的id
 * storeid 为仓库物品的id
 * 1、当store &gt; 0 时,表示存，
 *      如果仓库内无法找到该物品的id，则通过背包数据获取该物品的全部数据(要去除最后一项locked)，将整条数据的count标注为store，并添加至仓库中
 *      如果能找到改物品的id，直接修改改物品的数量
 * 
 *      同时减去背包该物品的数量，如果减去后数量为0，则删除该物品
 * 2、当store &lt; 0 时,表示取，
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
 * @summary:(data.type==='dialog' &amp;&amp; data.dialog==='list' &amp;&amp; data.selllist &amp;&amp; data.title &amp;&amp; data.seller &amp;&amp; (data.gongji || data.yaoyuan))
 * @example:{&quot;type&quot;:&quot;dialog&quot;,&quot;dialog&quot;:&quot;list&quot;,&quot;selllist&quot;:[[&quot;&lt;wht&gt;布衣&lt;/wht&gt;&quot;,&quot;t808fe06b42&quot;,-1,0,&quot;件&quot;,100],[&quot;&lt;wht&gt;钢刀&lt;/wht&gt;&quot;,&quot;6udufe06b42&quot;,-1,0,&quot;把&quot;,100],[&quot;&lt;wht&gt;木棍&lt;/wht&gt;&quot;,&quot;kjgcfe06b42&quot;,-1,0,&quot;根&quot;,100],[&quot;&lt;wht&gt;英雄巾&lt;/wht&gt;&quot;,&quot;rztufe06b42&quot;,-1,0,&quot;件&quot;,100],[&quot;&lt;wht&gt;布鞋&lt;/wht&gt;&quot;,&quot;u6pxfe06b42&quot;,-1,0,&quot;双&quot;,100],[&quot;&lt;wht&gt;铁戒指&lt;/wht&gt;&quot;,&quot;fhs4fe06b42&quot;,-1,0,&quot;枚&quot;,100],[&quot;&lt;wht&gt;簪子&lt;/wht&gt;&quot;,&quot;t8gffe06b42&quot;,-1,0,&quot;支&quot;,100],[&quot;&lt;wht&gt;长鞭&lt;/wht&gt;&quot;,&quot;bbwmfe06b42&quot;,-1,0,&quot;柄&quot;,100],[&quot;&lt;wht&gt;钓鱼竿&lt;/wht&gt;&quot;,&quot;iapkfe06b42&quot;,-1,0,&quot;根&quot;,1000],[&quot;&lt;wht&gt;鱼饵&lt;/wht&gt;&quot;,&quot;lgu7fe06b42&quot;,-1,0,&quot;包&quot;,100]],title:&quot;杨永福正在贩卖以下物品：&quot;,seller:&quot;wbzdfe06b42&quot;}
 * @example:{&quot;type&quot;:&quot;dialog&quot;,&quot;dialog&quot;:&quot;list&quot;,&quot;selllist&quot;:[[&quot;&lt;hig&gt;玄晶&lt;/hig&gt;&quot;,&quot;nfszfea9da0&quot;,97,1,&quot;块&quot;,10],[&quot;&lt;hic&gt;门派追杀令&lt;/hic&gt;&quot;,&quot;31hrfea9da0&quot;,1,2,&quot;个&quot;,200],[&quot;&lt;hic&gt;蓝宝石&lt;/hic&gt;&quot;,&quot;9919fea9da0&quot;,3,2,&quot;块&quot;,100],[&quot;&lt;hiy&gt;精致的绿宝石&lt;/hiy&gt;&quot;,&quot;u4utfea9da0&quot;,1,3,&quot;块&quot;,1000],[&quot;&lt;hig&gt;突破丹&lt;/hig&gt;&quot;,&quot;q1oofea9da0&quot;,1,1,&quot;粒&quot;,10],[&quot;&lt;hic&gt;潜灵果&lt;/hic&gt;&quot;,&quot;hxpofea9da0&quot;,1,2,&quot;颗&quot;,20],[&quot;&lt;hig&gt;君子护手&lt;/hig&gt;&quot;,&quot;j5hnfea9da0&quot;,1,1,&quot;副&quot;,200],[&quot;&lt;hig&gt;君子鞶带&lt;/hig&gt;&quot;,&quot;zhgkfea9da0&quot;,1,1,&quot;条&quot;,200],[&quot;&lt;hig&gt;君子靴&lt;/hig&gt;&quot;,&quot;6q2sfea9da0&quot;,1,1,&quot;双&quot;,200],[&quot;&lt;hig&gt;君子青衫&lt;/hig&gt;&quot;,&quot;hnlmfea9da0&quot;,1,1,&quot;件&quot;,200]],title:'门派物品兑换',seller:'vlq3fe06b42',gongji:20}
 * @description:
 * 门派后勤员会额外返回gongji字段，妖塔老头会额外返回yaoyuan字段
 * 购买成功后会返回pack字段，当前列表无需特殊处理，
 */
interface selllist {
    type: string;              // 消息类型，固定为&quot;dialog&quot;
    dialog: string;            // 对话框类型，固定为&quot;list&quot;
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
 * @summary:(data.type==='dialog' &amp;&amp; data.dialog==='list' &amp;&amp; (data.gongji || data.yaoyuan))
 * @example:{type:&quot;dialog&quot;,dialog:&quot;list&quot;,gongji:388838}
 * @example:{type:&quot;dialog&quot;,dialog:&quot;list&quot;,yaoyuan:326699}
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
 * @summary:(data.type==='dialog' &amp;&amp; data.dialog==='list' &amp;&amp; data.id &amp;&amp; data.sell)
 * @example:{type:&quot;dialog&quot;,dialog:&quot;list&quot;,id:&quot;uwqbfeb55ce&quot;,sell:1}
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
 * @summary:( data.type==='dialog' &amp;&amp; data.dialog==='events' &amp;&amp; data.update)
 * @example:{type: &quot;dialog&quot;, dialog: &quot;events&quot;,update:1}
 * @example:{type: &quot;dialog&quot;, dialog: &quot;events&quot;,finish:1}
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
 * @summary:(data.type==='dialog' &amp;&amp; data.dialog==='events' &amp;&amp; data.items)
 * @example: {type:&quot;dialog&quot;,dialog:&quot;events&quot;,items:[[&quot;wkzn&quot;,&quot;挖矿指南&quot;,&quot;令狐宁宁学会了新的挖矿技巧，所有人的挖矿效率都提高了，获得经验+10。&quot;,1,1757263300189,&quot;&quot;],[&quot;boss2&quot;,&quot;武师BOSS挑战&quot;,&quot;胡斐被击败了，你可以直接领取基础掉落，并增加一次参与次数&quot;,2,1757265500000,&quot;领取&quot;],[&quot;HUASHAN_bat&quot;,&quot;门派战争&quot;,&quot;你的门派正在和峨眉派发生战争，击杀对方弟子会获得丰厚奖励。&quot;,2,1757263529969,&quot;进入战场&quot;]]}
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
 * @summary:(data.type==='dialog' &amp;&amp; data.dialog==='jh' &amp;&amp; data.t &amp;&amp; data.refresh)
 * @example:{type:&quot;dialog&quot;,dialog:&quot;jh&quot;,t:&quot;fam&quot;,refresh:8}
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
 * @summary:(data.type==='dialog' &amp;&amp; data.dialog==='jh' &amp;&amp; data.unlock &amp;&amp; data.unlock2)
 * @example:{type:&quot;dialog&quot;,dialog:&quot;jh&quot;,unlock:0,unlock2:0}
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
   &quot;families&quot;: []
   &quot;fbs&quot;: []
   &quot;areas&quot;: []
   'extend':[] //二级选项内容的更新位置，当二级选项任意按钮被点击或者前三个数组的按钮渲染被收起时，则清空extend
  }
* @summary:(data.type==='dialog' &amp;&amp; data.dialog==='jh' &amp;&amp; data.fbs &amp;&amp; data.families &amp;&amp; data.areas)
* @example:{&quot;type&quot;: &quot;dialog&quot;,&quot;dialog&quot;: &quot;jh&quot;,&quot;fbs&quot;: [&quot;树林&quot;,&quot;财主家&quot;,&quot;流氓巷&quot;,&quot;丽春院&quot;,&quot;兵营&quot;,&quot;庄府&quot;,&quot;鳌拜府&quot;,&quot;天地会&quot;,&quot;神龙教&quot;,&quot;关外&quot;,&quot;温府&quot;,&quot;五毒教&quot;,&quot;恒山&quot;,&quot;青城山&quot;,&quot;衡山&quot;,&quot;泰山&quot;,&quot;嵩山&quot;,&quot;云梦沼泽&quot;,&quot;桃花岛&quot;,&quot;白驼山&quot;,&quot;星宿海&quot;,&quot;冰火岛&quot;,&quot;移花宫&quot;,&quot;燕子坞&quot;,&quot;黑木崖&quot;,&quot;缥缈峰&quot;,&quot;光明顶&quot;,&quot;天龙寺&quot;,&quot;血刀门&quot;,&quot;古墓派&quot;,&quot;华山论剑&quot;,&quot;侠客岛&quot;,&quot;净念禅宗&quot;,&quot;慈航静斋&quot;,&quot;阴阳谷&quot;,&quot;战神殿&quot;],&quot;families&quot;: [&quot;扬州城&quot;,&quot;武当派&quot;,&quot;少林派&quot;,&quot;华山派&quot;,&quot;峨眉派&quot;,&quot;逍遥派&quot;,&quot;丐帮&quot;,&quot;杀手楼&quot;,&quot;襄阳城&quot;,&quot;武道塔&quot;],&quot;areas&quot;: [&quot;黑鹰校场&quot;,&quot;皇城&quot;,&quot;龙脉&quot;,&quot;蓬莱岛&quot;,&quot;梅庄&quot;,&quot;忘忧谷&quot;]}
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
 * @summary:(data.type==='dialog' &amp;&amp; data.dialog==='jh' &amp;&amp; data.t &amp;&amp; data.index &amp;&amp; data.desc &amp;&amp; data.status &amp;&amp; data.reward &amp;&amp; data.diffs)
 * @example:{&quot;type&quot;: &quot;dialog&quot;,&quot;dialog&quot;: &quot;jh&quot;,&quot;t&quot;: &quot;fb&quot;,&quot;index&quot;: 2,&quot;desc&quot;: &quot;扬州城北的一条老街道，被一群大小流氓整天占着，去那里行侠仗义是个不错的主意。&quot;,&quot;status&quot;: [[1, &quot;祈风挽筝&quot;], null,[1, &quot;跨时光，小白，小仙仙，丛雨&quot;]],&quot;reward&quot;: &quot;获得1200点经验，1200点潜能\n掉落或解谜奖励&quot;,&quot;diffs&quot;: [1, 0, 1]}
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
 * @summary:(data.type==='dialog' &amp;&amp; data.dialog==='jh' &amp;&amp;  data.index &amp;&amp; data.ref &amp;&amp; data.desc &amp;&amp; data.actions &amp;&amp; data.sp &amp;&amp; data.t &amp;&amp; data.skills)
 * @example:{&quot;type&quot;: &quot;dialog&quot;,&quot;dialog&quot;: &quot;jh&quot;,&quot;index&quot;: 1,&quot;ref&quot;: 1,&quot;desc&quot;: &quot;道家门派，开山祖师张三丰，少年时天赐机缘，得少林觉远大师传授九阳真经，其后多读道藏，于道家练气之术更深有心得，将少林九阳和道家练气之术融会贯通创立武当派。&quot;,&quot;actions&quot;: [[&quot;goto fam1 WUDANG&quot;,&quot;练功&quot;,&quot;回到你所在门派师父所在位置学习武功&quot;],[&quot;goto fam2 WUDANG&quot;,&quot;后勤&quot;,&quot;前往当前门派后勤管理的位置&quot;],[&quot;goto fam3 WUDANG&quot;,&quot;进入战场&quot;,&quot;峨眉派正在进攻武当派&quot;],[&quot;goto ddz&quot;,&quot;请安&quot;,&quot;武当派首席弟子：星海&quot;]],&quot;sp&quot;: &quot;气血长防御高，善招架，控制&quot;,&quot;t&quot;: &quot;fam&quot;,&quot;skills&quot;: &quot;}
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
    t: string;         // 类型标识(&quot;fam&quot;表示门派)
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
 * @summary:(data.type==='dialog' &amp;&amp; data.dialog==='team' &amp;&amp; (data.items || data.dismiss || data.remove))
 * @example:{type:&quot;dialog&quot;,&quot;dialog&quot;:&quot;team&quot;,&quot;items&quot;:[{id:&quot;keicfcb6497&quot;,name:&quot;&lt;hig&gt;武师 易南平&lt;/hig&gt;&quot;},{id:&quot;1w9afe09d8b&quot;,name:&quot;普通百姓 易西平&quot;}]}
 * @example:{&quot;type&quot;:&quot;dialog&quot;,&quot;dialog&quot;:&quot;team&quot;,dismiss:true}
 * @example:{&quot;type&quot;:&quot;dialog&quot;,&quot;dialog&quot;:&quot;team&quot;,remove:&quot;3wszfe09d78&quot;}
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
 * @summary:(data.type==='dialog' &amp;&amp; data.dialog==='shop' &amp;&amp; data.selllist &amp;&amp; data.money &amp;&amp; data.idx)
 * @example:
    {
        &quot;type&quot;:&quot;dialog&quot;,
        &quot;dialog&quot;:&quot;shop&quot;,
        &quot;selllist&quot;:[
            [
                [&quot;o95pfe06b410&quot;,&quot;扫荡符&quot;,&quot;可以快速完成副本，前提是这个副本你已经解锁相关单人难度的扫荡模式&quot;,1,2,0.1,50,50],
                [&quot;6r1lfe06b410&quot;,&quot;天师符&quot;,&quot;可使你原地复活，不用跑路&quot;,5,3,0.1,10,0],
                [&quot;67kcfe06b410&quot;,&quot;背包扩充石&quot;,&quot;使你的背包扩充10格，最大100格&quot;,128,1,1,1,1],
                [&quot;qc3jfe06b410&quot;,&quot;仓库扩充石&quot;,&quot;使你的仓库扩充10格，最大200格&quot;,168,1,1,1,0],
                [&quot;dolxfe06b410&quot;,&quot;洗髓丹&quot;,&quot;重置你的先天属性&quot;,128,3,1,1,0],
                [&quot;j9zefe06b410&quot;,&quot;叛师符&quot;,&quot;重新选择你的门派，会遗忘你当前门派的武功，返还你消耗的潜能(不包括100级前的消耗)&quot;,500,5,1,1,0],
                [&quot;gaslfe06b410&quot;,&quot;变性丹&quot;,&quot;更改性别，会遗忘不符合性别要求的武功，返还你消耗的潜能(不包括100级前的消耗)&quot;,500,5,1,1,0],
                [&quot;rv6bfe06b410&quot;,&quot;随从礼包&quot;,&quot;里面有随从契约&quot;,2888,5,1,1,0],
                0
            ],
            [
                [&quot;o95pfe06b411&quot;,&quot;扫荡符&quot;,&quot;可以快速完成副本，前提是这个副本你已经解锁相关单人难度的扫荡模式&quot;,1,2,1],
                [&quot;6r1lfe06b411&quot;,&quot;天师符&quot;,&quot;可使你原地复活，不用跑路&quot;,5,3,1],
                [&quot;67kcfe06b411&quot;,&quot;背包扩充石&quot;,&quot;使你的背包扩充10格，最大100格&quot;,32,1,1],
                [&quot;qc3jfe06b411&quot;,&quot;仓库扩充石&quot;,&quot;使你的仓库扩充10格，最大200格&quot;,40,1,1],
                [&quot;dolxfe06b411&quot;,&quot;洗髓丹&quot;,&quot;重置你的先天属性&quot;,80,3,1],
                [&quot;j9zefe06b411&quot;,&quot;叛师符&quot;,&quot;重新选择你的门派，会遗忘你当前门派的武功，返还你消耗的潜能(不包括100级前的消耗)&quot;,300,5,1],
                [&quot;gaslfe06b411&quot;,&quot;变性丹&quot;,&quot;更改性别，会遗忘不符合性别要求的武功，返还你消耗的潜能(不包括100级前的消耗)&quot;,300,5,1],
                [&quot;spm3fe06b411&quot;,&quot;房契&quot;,&quot;使用后获得扬州城豪华型住宅，拥有自己的练功房，钓鱼采药的小花园，和管家黄金购买的房子无区别。&quot;,998,3,1,1,0],
                [&quot;rv6bfe06b411&quot;,&quot;随从礼包&quot;,&quot;里面有随从契约&quot;,288,5,1,20,0],
                0
            ]
        ],
        money:[4165710,10],
        idx:&quot;hlhffe31c91&quot;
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
 * @summary:(data.type==='dialog' &amp;&amp; data.dialog==='shop' &amp;&amp; data.item &amp;&amp; data.money)
 * @example:{&quot;type&quot;:&quot;dialog&quot;,&quot;dialog&quot;:&quot;shop&quot;,item:[&quot;o95pfe06b410&quot;,2],money:[70700,0]}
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
 * @summary: (data.type==='dialog' &amp;&amp; data.dialog==='tasks' &amp;&amp; data.items)
 * @example:{&quot;type&quot;: &quot;dialog&quot;,&quot;dialog&quot;: &quot;tasks&quot;,&quot;items&quot;: [{&quot;id&quot;: &quot;growup&quot;,&quot;title&quot;: &quot;&lt;hic&gt;参与一种挂机工作&lt;/hic&gt;&quot;,&quot;desc&quot;: &quot;奖励：3000经验，10000潜能，&lt;hig&gt;背包扩充石&lt;/hig&gt;\n&lt;mem&gt;扬州城的西门挖矿，东门采药，北门钓鱼，南门工作，开始任意一种工作后点击完成。&lt;/mem&gt;&quot;,&quot;state&quot;: 1},{&quot;id&quot;: &quot;sm&quot;,&quot;title&quot;: &quot;&lt;wht&gt;师门物资&lt;/wht&gt;&quot;,&quot;desc&quot;: &quot;你是武馆打杂，在此期间将持续获得师门的资助，当前累计1/60。&lt;br&gt;&lt;mem&gt;每小时获得一份师门资源，可通过后勤管理提升师门职位，下次领取57分钟后&lt;/mem&gt;&quot;,&quot;state&quot;: 2}]}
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
 * @summary: (data.type==='dialog' &amp;&amp; data.dialog==='tasks' &amp;&amp; data.items)
 * @example:{&quot;type&quot;: &quot;dialog&quot;,&quot;dialog&quot;: &quot;tasks&quot;,&quot;id&quot;: &quot;yamen&quot;,&quot;state&quot;: 1,&quot;title&quot;: &quot;&lt;hig&gt;衙门兼职&lt;/hig&gt;&quot;,&quot;desc&quot;: &quot;你帮衙门追捕逃犯，目前是衙役职位，可以领取衙门发放的报酬，当前累计0/60。&lt;br&gt;&lt;mem&gt;每小时获得一份报酬，通过追捕更高级别的逃犯提高收益等级，下次领取31分钟后&lt;/mem&gt;&quot;}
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
 * @summary: (data.type==='dialog' &amp;&amp; data.dialog==='skills' &amp;&amp; data.items &amp;&amp; data.title &amp;&amp; data.limit &amp;&amp; data.pot)
 * @example:{&quot;type&quot;:&quot;dialog&quot;,&quot;dialog&quot;:&quot;skills&quot;,&quot;items&quot;:[{&quot;id&quot;:&quot;literate&quot;,&quot;name&quot;:&quot;&lt;wht&gt;读书写字&lt;/wht&gt;&quot;,grade:0,&quot;level&quot;:100,&quot;exp&quot;:5},{&quot;id&quot;:&quot;force&quot;,&quot;name&quot;:&quot;&lt;wht&gt;基本内功&lt;/wht&gt;&quot;,grade:0,&quot;level&quot;:819,&quot;exp&quot;:6,&quot;enable_skill&quot;:&quot;zixiashengong&quot;},{&quot;id&quot;:&quot;huashanxinfa&quot;,&quot;name&quot;:&quot;&lt;hig&gt;华山心法&lt;/hig&gt;&quot;,grade:1,&quot;level&quot;:100,&quot;exp&quot;:58,&quot;can_enables&quot;:[&quot;force&quot;]},{&quot;id&quot;:&quot;dodge&quot;,&quot;name&quot;:&quot;&lt;wht&gt;基本轻功&lt;/wht&gt;&quot;,grade:0,&quot;level&quot;:819,&quot;exp&quot;:8,&quot;enable_skill&quot;:&quot;juemengun&quot;},{&quot;id&quot;:&quot;sword&quot;,&quot;name&quot;:&quot;&lt;wht&gt;基本剑法&lt;/wht&gt;&quot;,grade:0,&quot;level&quot;:500,&quot;exp&quot;:27,&quot;enable_skill&quot;:&quot;dugujiujian&quot;},{&quot;id&quot;:&quot;huashanjianfa&quot;,&quot;name&quot;:&quot;&lt;hig&gt;华山剑法&lt;/hig&gt;&quot;,grade:1,&quot;level&quot;:100,&quot;exp&quot;:0,&quot;can_enables&quot;:[&quot;sword&quot;]},{&quot;id&quot;:&quot;unarmed&quot;,&quot;name&quot;:&quot;&lt;wht&gt;基本拳脚&lt;/wht&gt;&quot;,grade:0,&quot;level&quot;:800,&quot;exp&quot;:17,&quot;enable_skill&quot;:&quot;poyuquan&quot;},{&quot;id&quot;:&quot;parry&quot;,&quot;name&quot;:&quot;&lt;wht&gt;基本招架&lt;/wht&gt;&quot;,grade:0,&quot;level&quot;:800,&quot;exp&quot;:34,&quot;enable_skill&quot;:&quot;dugujiujian&quot;},{&quot;id&quot;:&quot;poyuquan&quot;,&quot;name&quot;:&quot;&lt;hig&gt;劈石破玉拳&lt;/hig&gt;&quot;,grade:1,&quot;level&quot;:113,&quot;exp&quot;:75,&quot;can_enables&quot;:[&quot;unarmed&quot;,&quot;parry&quot;]},{&quot;id&quot;:&quot;zixiashengong&quot;,&quot;name&quot;:&quot;&lt;hiy&gt;紫霞神功&lt;/hiy&gt;&quot;,grade:3,&quot;level&quot;:819,&quot;exp&quot;:3,&quot;can_enables&quot;:[&quot;force&quot;]},{&quot;id&quot;:&quot;club&quot;,&quot;name&quot;:&quot;&lt;wht&gt;基本棍法&lt;/wht&gt;&quot;,grade:0,&quot;level&quot;:800,&quot;exp&quot;:6,&quot;enable_skill&quot;:&quot;juemengun&quot;},{&quot;id&quot;:&quot;whip&quot;,&quot;name&quot;:&quot;&lt;wht&gt;基本鞭法&lt;/wht&gt;&quot;,grade:0,&quot;level&quot;:301,&quot;exp&quot;:6,&quot;enable_skill&quot;:&quot;yunlongbian&quot;},{&quot;id&quot;:&quot;blade&quot;,&quot;name&quot;:&quot;&lt;wht&gt;基本刀法&lt;/wht&gt;&quot;,grade:0,&quot;level&quot;:301,&quot;exp&quot;:19,&quot;enable_skill&quot;:&quot;wuhuduanmendao&quot;},{&quot;id&quot;:&quot;wuhuduanmendao&quot;,&quot;name&quot;:&quot;&lt;hig&gt;五虎断门刀&lt;/hig&gt;&quot;,grade:1,&quot;level&quot;:100,&quot;exp&quot;:11,&quot;can_enables&quot;:[&quot;blade&quot;]},{&quot;id&quot;:&quot;yunlongbian&quot;,&quot;name&quot;:&quot;&lt;hig&gt;云龙鞭法&lt;/hig&gt;&quot;,grade:1,&quot;level&quot;:100,&quot;exp&quot;:11,&quot;can_enables&quot;:[&quot;whip&quot;]},{&quot;id&quot;:&quot;juemengun&quot;,&quot;name&quot;:&quot;&lt;hig&gt;绝门棍&lt;/hig&gt;&quot;,grade:1,&quot;level&quot;:100,&quot;exp&quot;:0,&quot;can_enables&quot;:[&quot;club&quot;,&quot;dodge&quot;]},{&quot;id&quot;:&quot;yunlongjian&quot;,&quot;name&quot;:&quot;&lt;hic&gt;云龙剑&lt;/hic&gt;&quot;,grade:2,&quot;level&quot;:100,&quot;exp&quot;:2,&quot;can_enables&quot;:[&quot;sword&quot;]},{&quot;id&quot;:&quot;staff&quot;,&quot;name&quot;:&quot;&lt;wht&gt;基本杖法&lt;/wht&gt;&quot;,grade:0,&quot;level&quot;:543,&quot;exp&quot;:89,&quot;enable_skill&quot;:&quot;shedaoqigong&quot;},{&quot;id&quot;:&quot;throwing&quot;,&quot;name&quot;:&quot;&lt;wht&gt;基本暗器&lt;/wht&gt;&quot;,grade:0,&quot;level&quot;:300,&quot;exp&quot;:69},{&quot;id&quot;:&quot;shenlongxinfa&quot;,&quot;name&quot;:&quot;&lt;hic&gt;神龙心法&lt;/hic&gt;&quot;,grade:2,&quot;level&quot;:100,&quot;exp&quot;:0,&quot;can_enables&quot;:[&quot;force&quot;]},{&quot;id&quot;:&quot;shedaoqigong&quot;,&quot;name&quot;:&quot;&lt;hic&gt;蛇岛奇功&lt;/hic&gt;&quot;,grade:2,&quot;level&quot;:100,&quot;exp&quot;:0,&quot;can_enables&quot;:[&quot;staff&quot;,&quot;parry&quot;]},{&quot;id&quot;:&quot;kuangfengkuaijian&quot;,&quot;name&quot;:&quot;&lt;hiy&gt;狂风快剑&lt;/hiy&gt;&quot;,grade:3,&quot;level&quot;:100,&quot;exp&quot;:0,&quot;can_enables&quot;:[&quot;sword&quot;,&quot;dodge&quot;]},{&quot;id&quot;:&quot;dugujiujian&quot;,&quot;name&quot;:&quot;&lt;hiz&gt;独孤九剑&lt;/hiz&gt;&quot;,grade:4,&quot;level&quot;:500,&quot;exp&quot;:0,&quot;can_enables&quot;:[&quot;sword&quot;,&quot;parry&quot;]}],title:&quot;你共学会23项技能&quot;,limit:821,pot:124241}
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
 * @summary: (data.type==='dialog' &amp;&amp; data.dialog==='skills' &amp;&amp; data.item)
 * @example:{&quot;type&quot;:&quot;dialog&quot;,&quot;dialog&quot;:&quot;skills&quot;,&quot;item&quot;:{&quot;id&quot;:&quot;unarmed&quot;,&quot;name&quot;:&quot;&lt;wht&gt;基本拳脚&lt;/wht&gt;&quot;,grade:0,&quot;level&quot;:0,&quot;exp&quot;:0}}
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
 * @summary: ( data.type==='dialog' &amp;&amp; data.dialog==='skills' &amp;&amp; data.remove )
 * @example:{type:&quot;dialog&quot;,dialog:&quot;skills&quot;,remove:&quot;juemengun&quot;}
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
 * @summary:(data.type==='dialog' &amp;&amp; data.dialog==='skills' &amp;&amp; data.id &amp;&amp; data.level &amp;&amp; data.exp)
 * @example:{type:&quot;dialog&quot;,dialog:&quot;skills&quot;,id:&quot;club&quot;,level:45,exp:22}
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
 * @summary:(data.type==='dialog' &amp;&amp; data.dialog==='skills' &amp;&amp; data.id &amp;&amp; data.enable)
 * @example:{type:&quot;dialog&quot;,dialog:&quot;skills&quot;,id:&quot;force&quot;,enable:&quot;changshengjue&quot;}
 * @example:{type:&quot;dialog&quot;,dialog:&quot;skills&quot;,id:&quot;force&quot;,enable:&quot;false&quot;}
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
 * @summary:(data.type==='dialog' &amp;&amp; data.dialog==='skills' &amp;&amp; data.books)
 * @example:{&quot;type&quot;:&quot;dialog&quot;,&quot;dialog&quot;:&quot;skills&quot;,books:[[&quot;五虎断门刀&quot;,1],[&quot;云龙鞭法&quot;,1],[&quot;绝门棍&quot;,1],[&quot;云龙身法&quot;,1],[&quot;秋风拂尘&quot;,1],[&quot;密宗心法&quot;,1],[&quot;密宗大手印&quot;,1],[&quot;云龙剑&quot;,2],[&quot;猴拳&quot;,1],[&quot;神龙剑&quot;,1],[&quot;意形步法&quot;,1],[&quot;蛇岛奇功&quot;,2],[&quot;神龙心法&quot;,2],[&quot;飞檐走壁&quot;,1],[&quot;云龙心法&quot;,1],[&quot;混元一气&quot;,1],[&quot;伏虎拳&quot;,1],[&quot;冷月神功&quot;,1]]}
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
 * @summary:(data.type==='dialog' &amp;&amp; data.dialog==='skills' &amp;&amp; data.book)
 * @example:{&quot;type&quot;:&quot;dialog&quot;,&quot;dialog&quot;:&quot;skills&quot;,&quot;book&quot;:[&quot;冷月神功&quot;,1,17]}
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
 * @summary:(data.type==='dialog' &amp;&amp; data.dialog==='skills' &amp;&amp; data.books)
 * @example: {&quot;type&quot;:&quot;dialog&quot;,&quot;dialog&quot;:&quot;master&quot;,&quot;items&quot;:[{&quot;id&quot;:&quot;force&quot;,&quot;name&quot;:&quot;&lt;wht&gt;基本内功&lt;/wht&gt;&quot;,grade:0,&quot;level&quot;:300,&quot;exp&quot;:0},{&quot;id&quot;:&quot;dodge&quot;,&quot;name&quot;:&quot;&lt;wht&gt;基本轻功&lt;/wht&gt;&quot;,grade:0,&quot;level&quot;:300,&quot;exp&quot;:0},{&quot;id&quot;:&quot;parry&quot;,&quot;name&quot;:&quot;&lt;wht&gt;基本招架&lt;/wht&gt;&quot;,grade:0,&quot;level&quot;:300,&quot;exp&quot;:0},{&quot;id&quot;:&quot;sword&quot;,&quot;name&quot;:&quot;&lt;wht&gt;基本剑法&lt;/wht&gt;&quot;,grade:0,&quot;level&quot;:300,&quot;exp&quot;:0},{&quot;id&quot;:&quot;blade&quot;,&quot;name&quot;:&quot;&lt;wht&gt;基本刀法&lt;/wht&gt;&quot;,grade:0,&quot;level&quot;:300,&quot;exp&quot;:0},{&quot;id&quot;:&quot;club&quot;,&quot;name&quot;:&quot;&lt;wht&gt;基本棍法&lt;/wht&gt;&quot;,grade:0,&quot;level&quot;:300,&quot;exp&quot;:0},{&quot;id&quot;:&quot;staff&quot;,&quot;name&quot;:&quot;&lt;wht&gt;基本杖法&lt;/wht&gt;&quot;,grade:0,&quot;level&quot;:300,&quot;exp&quot;:0},{&quot;id&quot;:&quot;whip&quot;,&quot;name&quot;:&quot;&lt;wht&gt;基本鞭法&lt;/wht&gt;&quot;,grade:0,&quot;level&quot;:300,&quot;exp&quot;:0},{&quot;id&quot;:&quot;unarmed&quot;,&quot;name&quot;:&quot;&lt;wht&gt;基本拳脚&lt;/wht&gt;&quot;,grade:0,&quot;level&quot;:300,&quot;exp&quot;:0},{&quot;id&quot;:&quot;throwing&quot;,&quot;name&quot;:&quot;&lt;wht&gt;基本暗器&lt;/wht&gt;&quot;,grade:0,&quot;level&quot;:300,&quot;exp&quot;:0}],title:&quot;武馆教习共学会10项技能&quot;,limit:48,pot:800,master:&quot;awitfe06b42&quot;}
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
 * @summary:(data.type==='dialog' &amp;&amp; data.dialog==='score')
 * @example:{&quot;type&quot;:&quot;dialog&quot;,&quot;dialog&quot;:&quot;score&quot;,id:&quot;keicfcb6497&quot;,&quot;name&quot;:&quot;&lt;hig&gt;武师 易南平&lt;/hig&gt;&lt;hig&gt;&amp;lt;挖矿中&amp;gt;&lt;/hig&gt;&quot;,&quot;id&quot;:&quot;keicfcb6497&quot;,&quot;age&quot;:&quot;十六岁一个月&quot;,&quot;family&quot;:&quot;华山派&quot;,master:&quot;无&quot;,gender:&quot;女&quot;,level:&quot;&lt;hig&gt;武师&lt;/hig&gt;&quot;,&quot;hp&quot;:56805,&quot;mp&quot;:98756,&quot;max_hp&quot;:60648,&quot;max_mp&quot;:98756,&quot;str&quot;:40,&quot;con&quot;:15,&quot;dex&quot;:15,&quot;int&quot;:20,&quot;kar&quot;:20,&quot;gj&quot;:3676,&quot;fy&quot;:992,&quot;mz&quot;:3052,&quot;zj&quot;:3561,&quot;exp&quot;:20825891,&quot;pot&quot;:250389,ds:234,per:25,str_add:97,con_add:88,dex_add:81,int_add:223,limit_mp:98755,jingli:&quot;340/3000&lt;hig&gt;(+0)&lt;/hig&gt;&quot;,gjsd:3.6,bj:&quot;4%&quot;,master:&quot;风清扬&quot;,family:&quot;华山派&quot;,gongji:11350}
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
 * @summary:(data.type==='dialog' &amp;&amp; data.dialog==='score')
 * @example:{&quot;type&quot;:&quot;dialog&quot;,&quot;dialog&quot;:&quot;score&quot;,id:&quot;keicfcb6497&quot;,add_sh:&quot;6%&quot;,diff_fy:&quot;0%&quot;,add_bj:&quot;150%&quot;,diff_sh:&quot;0+0%&quot;,diff_bj:&quot;0%&quot;,releasetime:&quot;0秒+0%&quot;,busy:&quot;0秒+0%&quot;,diff_busy:&quot;0秒+0%&quot;,distime:&quot;0秒+0%&quot;,expend_mp:&quot;0+0%&quot;,dazuo_per:&quot;144%&quot;,study_per:&quot;46%&quot;,lianxi_per:&quot;86%&quot;,downside_per:&quot;0%&quot;}
 * @description:
 * score2请求的到的返回，无需存储，遍历自身更新到主键score中
*/
   interface score {
    type: string;              // 消息类型，固定为&quot;dialog&quot;
    dialog: string;            // 对话框类型，固定为&quot;score&quot;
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
 * @summary:(data.type==='dialog' &amp;&amp; data.dialog==='score')
 * @example:// {&quot;type&quot;:&quot;dialog&quot;,&quot;dialog&quot;:&quot;score&quot;,titles:[{title:&quot;衙役&quot;},{title:&quot;黑龙使&quot;},{title:&quot;华山派第十三代弟子&quot;},{title:&quot;家人会副帮主&quot;}]}
 * @description:
 * score title请求的到的返回，无需存储，遍历自身更新到主键score中
*/
interface scoreTitle {
    type: string;              // 消息类型，固定为&quot;dialog&quot;
    dialog: string;            // 对话框类型，固定为&quot;score&quot;
    titles: {
        title: string;         // 称号名称 使用title +index决定显示的称号
    }[];
}

//———————————————————————————————————————邮件返回————————————————————————————————————————//
/**
 * 邮件返回
 * @interface messages
 * @module mail :邮件主键
 * @summary:(data.type==='dialog' &amp;&amp; data.dialog==='message' &amp;&amp; data.messages)
 * @example:{&quot;type&quot;:&quot;dialog&quot;,&quot;dialog&quot;:&quot;message&quot;,messages:[{id:'',content:'',time:'',name:''}]}
 * @description:
 * message请求得到的返回，每次得到返回更新mail主键，无需渲染
 * mail主键更新后，遍历自身，生成receive + id的按钮
 */
interface messages {
    type: string;              // 邮件类型，固定为&quot;dialog&quot;
    dialog: string;            // 对话框类型，固定为&quot;mail&quot;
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
 * @summary:(data.type==='dialog' &amp;&amp; data.dialog==='message' &amp;&amp; data.receive &amp;&amp; data.index)
 * @example:{dialog:&quot;message&quot;,type:&quot;dialog&quot;,receive:&quot;weapon&quot;,index:4}
 * @description:
 * 领取邮件后的返回，无需处理，无需渲染
*/

/**
 * 邮件更新
 * @interface messageUpdate
 * @summary:(data.type==='dialog' &amp;&amp; data.dialog==='message' &amp;&amp; data.message)
 * @example:{dialog:&quot;message&quot;,type:&quot;dialog&quot;,message:{id:&quot;&quot;,name:&quot;&quot;,content:&quot;&quot;,time:0,attach:{obj:&quot;&quot;,count:0,name:&quot;&quot;},index:0}}
 * @description:
 * 邮件更新,主动返回，无需处理，无需渲染
 */
interface messageUpdate {
    type: string;              // 邮件类型，固定为&quot;dialog&quot;
    dialog: string;            // 对话框类型，固定为&quot;mail&quot;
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
 * @summary:(data.type==='dialog' &amp;&amp; data.dialog==='pm' &amp;&amp; data.list)
 * @example:{type:&quot;dialog&quot;,dialog:&quot;pm&quot;,list:[[&quot;mplvfed3262&quot;,&quot;一份&lt;hig&gt;混元一气残页&lt;/hig&gt;&quot;,2000,1607241,&quot;&quot;],[&quot;hp74fed3262&quot;,&quot;三份&lt;hig&gt;云龙鞭法残页&lt;/hig&gt;&quot;,43480,1607241,&quot;慕容燕&quot;],[&quot;xvw9fed3fd5&quot;,&quot;一件&lt;hic&gt;神龙冠&lt;/hic&gt;&quot;,4400,5050675,&quot;高启强&quot;],[&quot;w0trfed3fd5&quot;,&quot;四份&lt;hic&gt;天南步残页&lt;/hic&gt;&quot;,958320,5050675,&quot;浅离风雨&quot;],[&quot;l1t2fed3fe6&quot;,&quot;一份&lt;hig&gt;混元一气残页&lt;/hig&gt;&quot;,2000,5067446,&quot;&quot;],[&quot;p1c9fed3ff5&quot;,&quot;一份&lt;hiy&gt;千蛛万毒手残页&lt;/hiy&gt;&quot;,145200,5081828,&quot;草泥马&quot;],[&quot;w0e6fed3ff5&quot;,&quot;一份&lt;hiy&gt;五毒烟萝步残页&lt;/hiy&gt;&quot;,22000,5081828,&quot;玖熙&quot;]]}
 * @description:
 * 要生成拍卖按钮，固定为pm add + listId
 */
interface pm {
    type: string;              // 邮件类型，固定为&quot;dialog&quot;
    dialog: string;            // 对话框类型，固定为&quot;pm&quot;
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
 * @summary:(data.type==='dialog' &amp;&amp; data.dialog==='pm' &amp;&amp; data.item)
 * @example:{type:&quot;dialog&quot;,dialog:&quot;pm&quot;,item:[&quot;mplvfed3262&quot;,&quot;一份&lt;hig&gt;混元一气残页&lt;/hig&gt;&quot;,2200,662182,&quot;易南平&quot;]}}
 * @description:
 * 出价成功的变更，无需处理，无需渲染
 */
interface pmItem {
    type: string;              // 邮件类型，固定为&quot;dialog&quot;
    dialog: string;            // 对话框类型，固定为&quot;pm&quot;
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
// {&quot;type&quot;:&quot;dialog&quot;,&quot;dialog&quot;:&quot;party&quot;,name:&quot;家人会&quot;,level:1,time:1755728719833,notice:&quot;帮派q群572231887&quot;,n_time:1755730393363,roles:[{id:&quot;fgv4fcb523b&quot;,name:&quot;&lt;hig&gt;黑龙使 武师 梦千秋&lt;/hig&gt;&quot;,level:1,online:1,sc:20},{id:&quot;2osbfcb5397&quot;,name:&quot;&lt;hiy&gt;宗师 白无常&lt;/hiy&gt;&quot;,level:2,online:1,sc:22},{id:&quot;keicfcb6497&quot;,name:&quot;&lt;hig&gt;武师 易南平&lt;/hig&gt;&quot;,level:2,online:1,sc:20},{id:&quot;39zofcb51d7&quot;,name:&quot;&lt;hiy&gt;家人会长老 宗师 黃牛&lt;/hiy&gt;&quot;,level:3,online:1,sc:203},{id:&quot;wjuefcb51d7&quot;,name:&quot;&lt;hiy&gt;家人会长老 宗师 烟霞即墨&lt;/hiy&gt;&quot;,level:3,online:1,sc:23},{id:&quot;bj0wfcb5246&quot;,name:&quot;&lt;hiy&gt;宗师 海剑思古&lt;/hiy&gt;&quot;,level:3,online:1,sc:48},{id:&quot;sv5rfcb5241&quot;,name:&quot;&lt;hiy&gt;宗师 剑无言&lt;/hiy&gt;&quot;,level:4,online:1,sc:81},{id:&quot;ncb0fcb5233&quot;,name:&quot;&lt;hiy&gt;宗师 小羽毛&lt;/hiy&gt;&quot;,level:4,online:1,sc:32},{id:&quot;wutxfcb526c&quot;,name:&quot;&lt;hig&gt;黑龙使 武师 锦烟霞&lt;/hig&gt;&quot;,level:4,online:1,sc:20},{id:&quot;gk64fcb533c&quot;,name:&quot;&lt;hiy&gt;宗师 秋丶&lt;/hiy&gt;&quot;,level:5,online:1,sc:40},{id:&quot;gzw8fcb524e&quot;,name:&quot;&lt;hig&gt;衙役 武师 林妃&lt;/hig&gt;&quot;,level:5,online:1,sc:30},{id:&quot;z36sfcd6eee&quot;,name:&quot;&lt;hig&gt;黑龙使 武师 兰兰兰&lt;/hig&gt;&quot;,level:5,online:1,sc:50},{id:&quot;wt2lfcb51fa&quot;,name:&quot;&lt;hig&gt;华山派第十三代弟子 武师 芙宁娜&lt;/hig&gt;&quot;,level:5,online:1,sc:20},{id:&quot;9tucfcb577f&quot;,name:&quot;&lt;hiy&gt;捕快 宗师 甜柠檬&lt;/hiy&gt;&quot;,level:5,online:1,sc:40},{id:&quot;tpuefcb522c&quot;,name:&quot;&lt;hiy&gt;华山派第十三代弟子 宗师 步惊云&lt;/hiy&gt;&quot;,level:5,online:1,sc:20},{id:&quot;n9vnfcb51dc&quot;,name:&quot;&lt;hiy&gt;护花使者 宗师 花无缺&lt;/hiy&gt;&quot;,level:5,online:1,sc:79},{id:&quot;imjefcb5474&quot;,name:&quot;&lt;hig&gt;武师 圣采儿&lt;/hig&gt;&quot;,level:5,online:1,sc:34},{id:&quot;tg79fcb5223&quot;,name:&quot;&lt;hiy&gt;宗师 蓝鹰直升机&lt;/hiy&gt;&quot;,level:5,online:1,sc:32},{id:&quot;gr26fcb610c&quot;,name:&quot;&lt;hig&gt;武师 沐浴露&lt;/hig&gt;&quot;,level:5,online:1,sc:62},{id:&quot;8ramfcdb636&quot;,name:&quot;&lt;hiy&gt;宗师 雷斯&lt;/hiy&gt;&quot;,level:5,online:1,sc:79}]}

// ———————————————————————————————————————排行榜返回————————————————————————————————————————//
// 排行榜渲染只渲染挑战榜及功能
// {&quot;type&quot;:&quot;dialog&quot;,&quot;dialog&quot;:&quot;stats&quot;,&quot;tops&quot;:[[&quot;逍遥派第二代弟子 柳梦潮&quot;,136],[&quot;武当派第二代弟子 牛郎&quot;,135],[&quot;华山派第十三代弟子 李淳罡&quot;,134],[&quot;武当派第二代弟子 雨下整夜&quot;,134],[&quot;武当派第二代弟子 韩跑跑跑&quot;,132],[&quot;武当派第二代弟子 沮若缺&quot;,132],[&quot;武当派第二代弟子 柒微间&quot;,132],[&quot;华山派第十三代弟子 白若夜&quot;,131],[&quot;华山派第十三代弟子 吃面&quot;,130],[&quot;逍遥派第二代弟子 墨北客&quot;,130]],top:34,sc:2,fam:&quot;&quot;}
// {&quot;type&quot;:&quot;dialog&quot;,&quot;dialog&quot;:&quot;stats&quot;,&quot;tops&quot;:[[&quot;华山派第十三代弟子 蓝鹰直升机&quot;,44],[&quot;华山派第十三代弟子 杯中酒&quot;,44],[&quot;华山派第十三代弟子 左丘&quot;,44],[&quot;华山派第十三代弟子 大大牛子&quot;,44],[&quot;华山派首席弟子 古或今&quot;,43],[&quot;华山派第十三代弟子 听雨眠&quot;,43],[&quot;华山派第十三代弟子 时光&quot;,42],[&quot;逍遥派首席弟子 黃牛&quot;,42],[&quot;华山派第十三代弟子 耶耶&quot;,42],[&quot;华山派第十三代弟子 邪帝&quot;,41]],top:99,sc:21,fam:&quot;huashan&quot;}

// 获得返回的前置需要在前端判定门派。门派的前置需要一个score的请求，所以角色上线一定要发送一个score跟score2的请求。
// 前端需要根据score.family 来映射 自身门派。


// ———————————————————————————————————————快速按钮返回返回————————————————————————————————————————//
/**
 * 快速按钮返回
 * @interface actions
 * @module actions :快速按钮主键
 * @summary:(data.type==='actions' &amp;&amp; data.actions)
 * @example:{type:&quot;actions&quot;,actions:[{cmd:&quot;dazuo&quot;,name:&quot;打坐&quot;},{cmd:&quot;liaoshang&quot;,name:&quot;疗伤&quot;},{cmd:&quot;psxk&quot;,name:&quot;破碎虚空&quot;,distime:30000},{cmd:&quot;use a7lp636f2d6&quot;,name:&quot;飞翼剑&quot;,distime:60000},{cmd:&quot;use drh9b49abc8&quot;,name:&quot;先天太极图&quot;,distime:60000}],}
 * @description:
 * 快速按钮的自动返回.
 */
interface actions {
    type: string;              // 邮件类型，固定为&quot;actions&quot;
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
 * @summary:(data.type==='removeAction' &amp;&amp; data.id)
 * @example:{type:&quot;removeAction&quot;,id:&quot;drh9b49abc8&quot;}
 * @description:
 * 删除快速按钮的返回，无需处理
 */
interface removeAction {
    type: string;              // 邮件类型，固定为&quot;removeAction&quot;
    id: string,                // 快速按钮id
}
/**
 * 添加快速按钮
 * @interface addAction
 * @module addAction :添加快速按钮主键
 * @summary:(data.type==='addAction' &amp;&amp; data.id)
 * @example:{type:&quot;addAction&quot;,id:&quot;drh9b49abc8&quot;,name:&quot;先天太极图&quot;,distime:60000}
 * @description:
 * 添加快速按钮的返回，所有的addAction,cmd都为use + 物品id
 * 添加成功返回
 * 
*/
interface addAction {
    type: string;              // 邮件类型，固定为&quot;addAction&quot;
    id: string,                // 快速按钮id
    name: string,              // 快速按钮名称
}
// 
</code></pre>
<p>}
// {type:&quot;disobj&quot;,id:&quot;a7lp636f2d6&quot;,time:60000,count:1}
// {type:&quot;disobj&quot;,id:&quot;0id19340106&quot;,time:60000,count:416} 快速使用后改变物品数量的返回
// {type:&quot;disobj&quot;,id:&quot;psxk&quot;,act:true,time:5100}</p>
</div></template>


