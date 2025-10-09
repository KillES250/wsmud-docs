export const redirects = JSON.parse("{}")

export const routes = Object.fromEntries([
  ["/", { loader: () => import(/* webpackChunkName: "index.html" */"/data/data/com.termux/files/home/wsmud-docs/docs/.vuepress/.temp/pages/index.html.js"), meta: {"title":"武神传说游玩指南"} }],
  ["/guide/", { loader: () => import(/* webpackChunkName: "guide_index.html" */"/data/data/com.termux/files/home/wsmud-docs/docs/.vuepress/.temp/pages/guide/index.html.js"), meta: {"title":"脚本使用指南"} }],
  ["/guide/process/", { loader: () => import(/* webpackChunkName: "guide_process_index.html" */"/data/data/com.termux/files/home/wsmud-docs/docs/.vuepress/.temp/pages/guide/process/index.html.js"), meta: {"title":"流程使用指南"} }],
  ["/guide/process/raid_1.html", { loader: () => import(/* webpackChunkName: "guide_process_raid_1.html" */"/data/data/com.termux/files/home/wsmud-docs/docs/.vuepress/.temp/pages/guide/process/raid_1.html.js"), meta: {"title":"@stop 用于停止流程"} }],
  ["/guide/process/raid_10.html", { loader: () => import(/* webpackChunkName: "guide_process_raid_10.html" */"/data/data/com.termux/files/home/wsmud-docs/docs/.vuepress/.temp/pages/guide/process/raid_10.html.js"), meta: {"title":"在脚本中使用Store.js存储"} }],
  ["/guide/process/raid_11.html", { loader: () => import(/* webpackChunkName: "guide_process_raid_11.html" */"/data/data/com.termux/files/home/wsmud-docs/docs/.vuepress/.temp/pages/guide/process/raid_11.html.js"), meta: {"title":"例子"} }],
  ["/guide/process/raid_12.html", { loader: () => import(/* webpackChunkName: "guide_process_raid_12.html" */"/data/data/com.termux/files/home/wsmud-docs/docs/.vuepress/.temp/pages/guide/process/raid_12.html.js"), meta: {"title":"更多脚本"} }],
  ["/guide/process/raid_2.html", { loader: () => import(/* webpackChunkName: "guide_process_raid_2.html" */"/data/data/com.termux/files/home/wsmud-docs/docs/.vuepress/.temp/pages/guide/process/raid_2.html.js"), meta: {"title":"安装脚本"} }],
  ["/guide/process/raid_3.html", { loader: () => import(/* webpackChunkName: "guide_process_raid_3.html" */"/data/data/com.termux/files/home/wsmud-docs/docs/.vuepress/.temp/pages/guide/process/raid_3.html.js"), meta: {"title":"请先读我！如何调试以及wsmud_pluginss常用指令"} }],
  ["/guide/process/raid_4.html", { loader: () => import(/* webpackChunkName: "guide_process_raid_4.html" */"/data/data/com.termux/files/home/wsmud-docs/docs/.vuepress/.temp/pages/guide/process/raid_4.html.js"), meta: {"title":"Raid.js流程开发指南"} }],
  ["/guide/process/raid_4_1.html", { loader: () => import(/* webpackChunkName: "guide_process_raid_4_1.html" */"/data/data/com.termux/files/home/wsmud-docs/docs/.vuepress/.temp/pages/guide/process/raid_4_1.html.js"), meta: {"title":"1.系统指令 和 $指令"} }],
  ["/guide/process/raid_4_2.html", { loader: () => import(/* webpackChunkName: "guide_process_raid_4_2.html" */"/data/data/com.termux/files/home/wsmud-docs/docs/.vuepress/.temp/pages/guide/process/raid_4_2.html.js"), meta: {"title":"2.id 占位符"} }],
  ["/guide/process/raid_4_3.html", { loader: () => import(/* webpackChunkName: "guide_process_raid_4_3.html" */"/data/data/com.termux/files/home/wsmud-docs/docs/.vuepress/.temp/pages/guide/process/raid_4_3.html.js"), meta: {"title":"3. 变量使用"} }],
  ["/guide/process/raid_4_4.html", { loader: () => import(/* webpackChunkName: "guide_process_raid_4_4.html" */"/data/data/com.termux/files/home/wsmud-docs/docs/.vuepress/.temp/pages/guide/process/raid_4_4.html.js"), meta: {"title":"4. 条件控制"} }],
  ["/guide/process/raid_4_5.html", { loader: () => import(/* webpackChunkName: "guide_process_raid_4_5.html" */"/data/data/com.termux/files/home/wsmud-docs/docs/.vuepress/.temp/pages/guide/process/raid_4_5.html.js"), meta: {"title":"5. 循环控制"} }],
  ["/guide/process/raid_5.html", { loader: () => import(/* webpackChunkName: "guide_process_raid_5.html" */"/data/data/com.termux/files/home/wsmud-docs/docs/.vuepress/.temp/pages/guide/process/raid_5.html.js"), meta: {"title":"RAID.JS API"} }],
  ["/guide/process/raid_6.html", { loader: () => import(/* webpackChunkName: "guide_process_raid_6.html" */"/data/data/com.termux/files/home/wsmud-docs/docs/.vuepress/.temp/pages/guide/process/raid_6.html.js"), meta: {"title":"注释"} }],
  ["/guide/process/raid_7.html", { loader: () => import(/* webpackChunkName: "guide_process_raid_7.html" */"/data/data/com.termux/files/home/wsmud-docs/docs/.vuepress/.temp/pages/guide/process/raid_7.html.js"), meta: {"title":"辅助语句"} }],
  ["/guide/process/raid_8.html", { loader: () => import(/* webpackChunkName: "guide_process_raid_8.html" */"/data/data/com.termux/files/home/wsmud-docs/docs/.vuepress/.temp/pages/guide/process/raid_8.html.js"), meta: {"title":"退出流程控制语句 [exit]"} }],
  ["/guide/process/raid_9.html", { loader: () => import(/* webpackChunkName: "guide_process_raid_9.html" */"/data/data/com.termux/files/home/wsmud-docs/docs/.vuepress/.temp/pages/guide/process/raid_9.html.js"), meta: {"title":"守护语句"} }],
  ["/guide/trigger/", { loader: () => import(/* webpackChunkName: "guide_trigger_index.html" */"/data/data/com.termux/files/home/wsmud-docs/docs/.vuepress/.temp/pages/guide/trigger/index.html.js"), meta: {"title":"触发器使用指南"} }],
  ["/guide/zdjk/", { loader: () => import(/* webpackChunkName: "guide_zdjk_index.html" */"/data/data/com.termux/files/home/wsmud-docs/docs/.vuepress/.temp/pages/guide/zdjk/index.html.js"), meta: {"title":"自定监控教程"} }],
  ["/404.html", { loader: () => import(/* webpackChunkName: "404.html" */"/data/data/com.termux/files/home/wsmud-docs/docs/.vuepress/.temp/pages/404.html.js"), meta: {"title":""} }],
]);

if (import.meta.webpackHot) {
  import.meta.webpackHot.accept()
  if (__VUE_HMR_RUNTIME__.updateRoutes) {
    __VUE_HMR_RUNTIME__.updateRoutes(routes)
  }
  if (__VUE_HMR_RUNTIME__.updateRedirects) {
    __VUE_HMR_RUNTIME__.updateRedirects(redirects)
  }
}

if (import.meta.hot) {
  import.meta.hot.accept(({ routes, redirects }) => {
    __VUE_HMR_RUNTIME__.updateRoutes(routes)
    __VUE_HMR_RUNTIME__.updateRedirects(redirects)
  })
}
