// docs/.vuepress/config.js

// 1. 引入 vite bundler
import { viteBundler } from '@vuepress/bundler-vite'
// 2. 引入默认主题
import { defaultTheme } from '@vuepress/theme-default'
// 3. 引入 defineUserConfig
import { defineUserConfig } from 'vuepress'
import { processSidebar } from './sidebar.js'

// 4. 使用 defineUserConfig 包裹你的配置
export default defineUserConfig({
  lang: 'zh-CN',
  title: '我的文档网站',
  description: '这是我的第一个 VuePress 网站',
  base: '/wsmud-docs/', // 确保这个是你 GitHub 仓库的名字

  // 5. 在这里明确指定 bundler
  bundler: viteBundler({
    viteOptions: {
      server: {
        watch: {
          // 监听我们自定义的侧边栏生成脚本
          ignored: ['!**/docs/.vuepress/sidebar.js'],
        },
      },
    },
  }),

  // 6. 指定 theme
  theme: defaultTheme({
    navbar: [
      { text: '首页', link: '/' },
      { text: '指南', link: '/guide/' },
      { text: 'GitHub', link: 'https://github.com/KillES250/wsmud-docs/' },
    ],
    sidebar: {
      '/guide/': [
        {
          text: '指南',
          children: ['/guide/README.md',],
        },
        {
          text: '触发器使用指南',
          link: '/guide/trigger/', // 链接到 /guide/trigger/README.md
        },
        {
          text: '流程使用指南',
          link: '/guide/process/', // 链接到 /guide/process/README.md
          collapsible: true,
          // --- 2. 在这里直接使用导入的变量 ---
          children: processSidebar,
        },
      ],
    },
  }),
})