import comp from "/data/data/com.termux/files/home/wsmud-docs/docs/.vuepress/.temp/pages/guide/trigger/index.html.vue"
const data = JSON.parse("{\"path\":\"/guide/trigger/\",\"title\":\"触发器使用指南\",\"lang\":\"zh-CN\",\"frontmatter\":{},\"git\":{},\"filePathRelative\":\"guide/trigger/README.md\"}")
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
