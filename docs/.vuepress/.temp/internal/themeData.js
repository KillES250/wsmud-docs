export const themeData = JSON.parse("{\"navbar\":[{\"text\":\"首页\",\"link\":\"/\"},{\"text\":\"指南\",\"link\":\"/guide/\"},{\"text\":\"GitHub\",\"link\":\"https://github.com/KillES250/wsmud-docs/\"}],\"sidebar\":{\"/guide/\":[{\"text\":\"指南\",\"children\":[\"/guide/README.md\"]},{\"text\":\"触发器使用指南\",\"link\":\"/guide/trigger/\"},{\"text\":\"流程使用指南\",\"link\":\"/guide/process/\",\"collapsible\":true,\"children\":[\"/guide/process/raid_1.md\",\"/guide/process/raid_2.md\",\"/guide/process/raid_3.md\",\"/guide/process/raid_4_1.md\",\"/guide/process/raid_4.md\",\"/guide/process/README.md\"]}]},\"locales\":{\"/\":{\"selectLanguageName\":\"English\"}},\"colorMode\":\"auto\",\"colorModeSwitch\":true,\"logo\":null,\"repo\":null,\"selectLanguageText\":\"Languages\",\"selectLanguageAriaLabel\":\"Select language\",\"sidebarDepth\":2,\"editLink\":true,\"editLinkText\":\"Edit this page\",\"lastUpdated\":true,\"contributors\":true,\"contributorsText\":\"Contributors\",\"notFound\":[\"There's nothing here.\",\"How did we get here?\",\"That's a Four-Oh-Four.\",\"Looks like we've got some broken links.\"],\"backToHome\":\"Take me home\",\"openInNewWindow\":\"open in new window\",\"toggleColorMode\":\"toggle color mode\",\"toggleSidebar\":\"toggle sidebar\"}")

if (import.meta.webpackHot) {
  import.meta.webpackHot.accept()
  if (__VUE_HMR_RUNTIME__.updateThemeData) {
    __VUE_HMR_RUNTIME__.updateThemeData(themeData)
  }
}

if (import.meta.hot) {
  import.meta.hot.accept(({ themeData }) => {
    __VUE_HMR_RUNTIME__.updateThemeData(themeData)
  })
}
