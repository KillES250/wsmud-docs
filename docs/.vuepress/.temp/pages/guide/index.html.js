import comp from "/data/data/com.termux/files/home/wsmud-docs/docs/.vuepress/.temp/pages/guide/index.html.vue"
const data = JSON.parse("{\"path\":\"/guide/\",\"title\":\"脚本使用指南\",\"lang\":\"zh-CN\",\"frontmatter\":{},\"git\":{\"updatedTime\":1759991862000,\"contributors\":[{\"name\":\"火因\",\"username\":\"\",\"email\":\"3479000843@qq.com\",\"commits\":4}],\"changelog\":[{\"hash\":\"19ccf98386f99601847553f0bba609f079e44310\",\"time\":1759991862000,\"email\":\"3479000843@qq.com\",\"author\":\"火因\",\"message\":\"new:完善文档\"},{\"hash\":\"e298ea70d9583e904f80c5dda486a3d15696a4d4\",\"time\":1759950705000,\"email\":\"3479000843@qq.com\",\"author\":\"火因\",\"message\":\"fix：自动化注册侧边栏\"},{\"hash\":\"163126a1792995c650f9f5d333acc05c41ce75ea\",\"time\":1759948019000,\"email\":\"3479000843@qq.com\",\"author\":\"火因\",\"message\":\"更新\"},{\"hash\":\"99eb22d08525d8260ea2dca11986c60f098ab2e5\",\"time\":1759947451000,\"email\":\"3479000843@qq.com\",\"author\":\"火因\",\"message\":\"ci: add GitHub Actions workflow\"}]},\"filePathRelative\":\"guide/README.md\"}")
export { comp, data }

if (import.meta.webpackHot) {
  import.meta.webpackHot.accept()
  if (__VUE_HMR_RUNTIME__.updatePageData) {
    __VUE_HMR_RUNTIME__.updatePageData(data)
  }
}

if (import.meta.hot) {
  import.meta.hot.accept(({ data }) => {
    __VUE_HMR_RUNTIME__.updatePageData(data)
  })
}
