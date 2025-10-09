# 4. 条件控制

由 `[if]`、`[else if]`、`[else]` 三个语句进行控制。

满足条件后执行的语句必须在其下方一行，且前面包含至少一个空格（建议 2 或 4 个，且整个代码保持一致）。
```js
($open)=没开
look men;open men;go east
@tip 你不会撬锁|钥匙($open)了秘门
[if] (open) == 打开
    go east;ok {r丫鬟}
    go west;go south;go south
    go north;go north;go west
[else]
    go west
```

## 比较运算符
`==`、`!=`、`>`、`<`、`>=`、`<=`

## 逻辑运算符
或 `||`、且 `&&`、非 `#`