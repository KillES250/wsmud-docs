# 请先读我！如何调试以及wsmud_pluginss常用指令

## 简介：

自命令中均为脚本命令，无法脱离脚本使用。

当建立好自命令之后，可以添加到界面中进行执行操作。也可以打开自命令窗口进行操作。

## 自命令调试：

当我们不知道需要的命令以及参数时，请先打开游戏脚本代码功能，进行完善的调试测试之后在进行使用。

调试支持脚本自命令调试，raid.js流程调试 ，js调试

运行自命令直接输入即可

运行raid.js
```js
\\ 第一行必须为双斜杠开头
@print helloworld
```

运行js命令
```js
#js 第一行必须为#js 开头
alert("helloworld")
```

## 使用自命令设置系统参数

### 系统命令
```js
setting auto_pfm force.tu,unarmed.zhen
```
只需要在最后加上 ; 即可

### 插件自命令
```js
setting auto_pfm force.tu,unarmed.zhen;
```

## 目前支持以下内置自命令

### $findPlayerByName 或 $pname

返回一个房间内指定名称的绝对ID

例如
```js
ask $findPlayerByName("冬马");ask $pname("冬马")
```

### $findItem

返回背包内的物品绝对ID

注意: 名称要使用与背包中名称相同的字符串,包括颜色代码, 强化等级

例如
```js
drop $findItem("养精丹")
```

### $wait

等待x 毫秒

例如
```js
$wait 10000
```

### $killall

一键叫杀

### $getall

拾取

### $cleanall

清包

### $to

传送

例如
```js
$to 住房
```

### $eq

换套装, $eq 0 时为脱所有装备

例如
```js
$eq 
```

### $eqskill

用于切换技能组设置

例如
```js
$eqskill 1
```

### $killw

击杀完成后才会继续执行命令

例如
```js
$killw 武道塔守护;go up
```

### $eqw

装备物品后才会继续执行命令,注意,此处物品名称 应为完整物品名称,包括强化等级,物品品质代码

例如
```js
$eqw 铁镐;go up
```

### $usezml

使用已经设置好的自命令

语法

$usezml 自命令名称;

例如
```js
$usezml ifuleu;go up
```

### $waitpfm

使用技能,直到使用出来再继续操作

语法
`$waitpfm 技能代码;`

例如
```js
$waitpfm unarmed.zhen;test ifuleyou
```

### $startjk 和 $stopjk

启动或取消监控

语法
`$startjk 监控名;`

例如
```js
$startjk ifuleyou;
```

### $startpfm 和 $stoppfm

启动或取消自动出招

语法
`$startpfm;`
例如
```js
$startpfm;
```

### $startautopfm 和 $stopautopfm

启动或取消指定技能的脚本自动出招

语法
`$startautopfm force.tu,unarmed.zhen;`

例如
```js
$startautopfm force.tu,unarmed.zhen;
```

### $zdwk
自动挖矿 武帝为自动修炼

### $rzdwk
自动挖矿 无视境界仅挖矿

### $stopallauto $startallauto
本函数仅用于启动OR暂停自动boss及喜宴,若系统自动boss及喜宴未开自动,则无效

### $sellall
用于整理背包

### $fenjie
用于分解设置中的分解物品（设置存储）

### $store
用于自动储存物品（设置存储）

### $drop
用于自动丢弃物品（设置存储）

### $cls
清理log输出

### $clsSakada
清空伤害输出统计

### $syso

打印信息
```js
$syso hello
```

### $stop

停止自动
```js
$sm;$wait 5000;$stop
```

### $music

播放`<<沧海一声笑>>`的音乐盒

### $tts

播放文本转语音 可以播放声音

TTS没有声音的可以升级到windows10操作系统
```js
$tts 门派战开始
```

### $tnbuy

根据设置中的自动购买信息，在当铺购买相应物品，注意 脚本未内置停止当前动作命令
```js
stopstate;$tnbuy
```

### $atlx

自动将练习代码添加到系统设置中.当触发系统事件就会开始练习

0.0.32.265版本更新  后面跟上参数即可指定等级

例如：$atlx 3000
```js
stopstate;$atlx;dazuo
```