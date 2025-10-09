<template><div><h1 id="在脚本中使用store-js存储" tabindex="-1"><a class="header-anchor" href="#在脚本中使用store-js存储"><span>在脚本中使用Store.js存储</span></a></h1>
<p>在 <code v-pre>wsmud_pluginss</code> 0.0.32.103版本后，可以使用Store.js进行文件存储</p>
<p>使用store.js存储之后，存储的数据不会丢失</p>
<p>本插件的接口非常简单。只需要几个命令就可以将内容存储在用户浏览器中</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line"><span class="token comment">//向存储中添加内容</span></span>
<span class="line"><span class="token comment">//@param key</span></span>
<span class="line"><span class="token comment">//@param value</span></span>
<span class="line">WSStore<span class="token punctuation">.</span><span class="token function">set</span><span class="token punctuation">(</span><span class="token string">'username'</span><span class="token punctuation">,</span> <span class="token string">'marcus'</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">//获得存储中的内容</span></span>
<span class="line"><span class="token comment">//@param key</span></span>
<span class="line">WSStore<span class="token punctuation">.</span><span class="token function">get</span><span class="token punctuation">(</span><span class="token string">'username'</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">//删除存储中的内容</span></span>
<span class="line"><span class="token comment">//@param key</span></span>
<span class="line">WSStore<span class="token punctuation">.</span><span class="token function">remove</span><span class="token punctuation">(</span><span class="token string">'username'</span><span class="token punctuation">)</span></span>
<span class="line"> </span>
<span class="line"><span class="token comment">//清空存储</span></span>
<span class="line">WSStore<span class="token punctuation">.</span><span class="token function">clear</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"> </span>
<span class="line"><span class="token comment">//向存储中添加object</span></span>
<span class="line"><span class="token comment">//@param key</span></span>
<span class="line">WSStore<span class="token punctuation">.</span><span class="token function">set</span><span class="token punctuation">(</span><span class="token string">'user'</span><span class="token punctuation">,</span> <span class="token punctuation">{</span> <span class="token literal-property property">name</span><span class="token operator">:</span> <span class="token string">'marcus'</span><span class="token punctuation">,</span> <span class="token literal-property property">likes</span><span class="token operator">:</span> <span class="token string">'javascript'</span> <span class="token punctuation">}</span><span class="token punctuation">)</span></span>
<span class="line"> </span>
<span class="line"><span class="token keyword">var</span> user <span class="token operator">=</span> WSStore<span class="token punctuation">.</span><span class="token function">get</span><span class="token punctuation">(</span><span class="token string">'user'</span><span class="token punctuation">)</span></span>
<span class="line"><span class="token function">alert</span><span class="token punctuation">(</span>user<span class="token punctuation">.</span>name <span class="token operator">+</span> <span class="token string">' likes '</span> <span class="token operator">+</span> user<span class="token punctuation">.</span>likes<span class="token punctuation">)</span></span>
<span class="line"> </span>
<span class="line"><span class="token comment">// Get all stored values</span></span>
<span class="line">WSStore<span class="token punctuation">.</span><span class="token function">getAll</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">.</span>user<span class="token punctuation">.</span>name <span class="token operator">==</span> <span class="token string">'marcus'</span></span>
<span class="line"> </span>
<span class="line"><span class="token comment">// Loop over all stored values</span></span>
<span class="line">WSStore<span class="token punctuation">.</span><span class="token function">forEach</span><span class="token punctuation">(</span><span class="token keyword">function</span><span class="token punctuation">(</span><span class="token parameter">key<span class="token punctuation">,</span> val</span><span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">    console<span class="token punctuation">.</span><span class="token function">log</span><span class="token punctuation">(</span>key<span class="token punctuation">,</span> <span class="token string">'=='</span><span class="token punctuation">,</span> val<span class="token punctuation">)</span></span>
<span class="line"><span class="token punctuation">}</span><span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>接下来将介绍在脚本中使用存储。</p>
<p>例如 聊天记录记录器触发</p>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre v-pre><code class="language-javascript"><span class="line"><span class="token comment">// 新聊天信息触发器</span></span>
<span class="line"><span class="token comment">// 聊天信息内容：(content)</span></span>
<span class="line"><span class="token comment">// 发言人：(name)</span></span>
<span class="line"><span class="token comment">// 频道：(channel)</span></span>
<span class="line"><span class="token comment">// 如需更多信息，可以到论坛触发器版块发帖。</span></span>
<span class="line">@js <span class="token keyword">var</span> lt <span class="token operator">=</span> WSStore<span class="token punctuation">.</span><span class="token function">get</span><span class="token punctuation">(</span><span class="token string">"lt"</span><span class="token punctuation">)</span><span class="token punctuation">;</span> lt <span class="token operator">=</span> lt<span class="token operator">+</span><span class="token string">'\n'</span><span class="token operator">+</span><span class="token template-string"><span class="token template-punctuation string">`</span><span class="token string">(channel)</span><span class="token template-punctuation string">`</span></span><span class="token operator">+</span><span class="token string">":"</span><span class="token operator">+</span><span class="token template-string"><span class="token template-punctuation string">`</span><span class="token string">(name)</span><span class="token template-punctuation string">`</span></span><span class="token operator">+</span><span class="token string">":"</span><span class="token operator">+</span><span class="token template-string"><span class="token template-punctuation string">`</span><span class="token string">(content)</span><span class="token template-punctuation string">`</span></span><span class="token punctuation">.</span><span class="token function">split</span><span class="token punctuation">(</span><span class="token string">"\n"</span><span class="token punctuation">)</span><span class="token punctuation">;</span> WSStore<span class="token punctuation">.</span><span class="token function">set</span><span class="token punctuation">(</span><span class="token string">'lt'</span><span class="token punctuation">,</span> lt<span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>使用了触发器的变量以及WSStore.get(&quot;lt&quot;)方法获取内容。</p>
</div></template>


