export const themeData = JSON.parse("{\"lastUpdated\":true,\"lastUpdatedText\":\"最后更新于\",\"contributors\":true,\"contributorsText\":\"本文贡献者\",\"navbar\":[{\"text\":\"首页\",\"link\":\"/\"},{\"text\":\"指南\",\"link\":\"/guide/\"},{\"text\":\"GitHub\",\"link\":\"https://github.com/KillES250/wsmud-docs/\"}],\"sidebar\":{\"/guide/\":[{\"text\":\"指南\",\"children\":[{\"text\":\"介绍\",\"link\":\"/guide/\"},{\"text\":\"触发器使用指南\",\"collapsible\":true,\"children\":[\"/guide/trigger/README.md\"]},{\"text\":\"流程开发指南\",\"children\":[{\"text\":\"Raid.js流程开发指南\",\"collapsible\":true,\"children\":[\"/guide/process/raid_4.md\",\"/guide/process/raid_4_1.md\",\"/guide/process/raid_4_2.md\",\"/guide/process/raid_4_3.md\",\"/guide/process/raid_4_4.md\",\"/guide/process/raid_4_5.md\"]},\"/guide/process/raid_1.md\",\"/guide/process/raid_10.md\",\"/guide/process/raid_11.md\",\"/guide/process/raid_12.md\",\"/guide/process/raid_2.md\",\"/guide/process/raid_3.md\",\"/guide/process/raid_5.md\",\"/guide/process/raid_6.md\",\"/guide/process/raid_7.md\",\"/guide/process/raid_8.md\",\"/guide/process/raid_9.md\",\"/guide/process/README.md\"]}]}]},\"locales\":{\"/\":{\"selectLanguageName\":\"English\"}},\"colorMode\":\"auto\",\"colorModeSwitch\":true,\"logo\":null,\"repo\":null,\"selectLanguageText\":\"Languages\",\"selectLanguageAriaLabel\":\"Select language\",\"sidebarDepth\":2,\"editLink\":true,\"editLinkText\":\"Edit this page\",\"notFound\":[\"There's nothing here.\",\"How did we get here?\",\"That's a Four-Oh-Four.\",\"Looks like we've got some broken links.\"],\"backToHome\":\"Take me home\",\"openInNewWindow\":\"open in new window\",\"toggleColorMode\":\"toggle color mode\",\"toggleSidebar\":\"toggle sidebar\"}")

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
