// docs/.vuepress/config.js

// ----------------------------------------------------------------------
// 导入所有需要的模块
// ----------------------------------------------------------------------
import { readdirSync } from 'fs';
import { resolve } from 'path';
import { viteBundler } from '@vuepress/bundler-vite';
import { defaultTheme } from '@vuepress/theme-default';
import { defineUserConfig } from 'vuepress';

// ----------------------------------------------------------------------
// 智能侧边栏自动化脚本
// 核心功能：根据文件名约定（如 raid_4.md 和 raid_4_1.md）自动生成嵌套侧边栏
// 你以后基本不需要修改这个函数
// ----------------------------------------------------------------------
/**
 * 智能扫描目录，自动生成嵌套侧边栏
 * @param {string} dirPath - 相对于 docs 目录的路径, e.g., 'guide/process'
 */
// ----------------------------------------------------------------------
// 智能侧边栏自动化脚本 (✅ 已修复 Bug 的版本)
// ----------------------------------------------------------------------
const getSidebarItems = (dirPath) => {
  const docsPath = resolve(__dirname, '../');
  const fullPath = resolve(docsPath, dirPath);

  try {
    const allFiles = readdirSync(fullPath)
      .filter(file => file.endsWith('.md'))
      .sort((a, b) => a.localeCompare(b));

    const sidebarItems = [];
    const processedFiles = new Set(); // 使用统一的集合来标记所有已处理的文件

    // 第一次遍历：构建嵌套分组
    allFiles.forEach(parentFile => {
      // 跳过已经被处理的文件
      if (processedFiles.has(parentFile)) return;

      const parentName = parentFile.slice(0, -3);
      const children = allFiles.filter(childFile => 
        childFile !== parentFile && childFile.startsWith(`${parentName}_`)
      );

      if (children.length > 0) {
        // 这是一个父文件，创建一个可折叠的分组
        sidebarItems.push({
          text: parentName,
          collapsible: true,
          children: [
            `/${dirPath}/${parentFile}`,
            ...children.map(child => `/${dirPath}/${child}`)
          ],
        });
        // 标记父文件和它的所有子文件，避免重复处理
        processedFiles.add(parentFile);
        children.forEach(child => processedFiles.add(child));
      }
    });

    // 第二次遍历：添加所有剩下的、未被处理的独立文件
    allFiles.forEach(file => {
      if (!processedFiles.has(file)) {
        sidebarItems.push(`/${dirPath}/${file}`);
      }
    });
    
    // --- 经过简化的 README 置顶逻辑 ---
    // 寻找 README 文件对应的链接 ('/dirPath/')
    const readmeIndex = sidebarItems.findIndex(item => 
      typeof item === 'string' && item.endsWith('/') && item.startsWith(`/${dirPath}`)
    );

    // 如果找到了，就把它移动到数组的最前面
    if (readmeIndex > -1) {
      const [readmeItem] = sidebarItems.splice(readmeIndex, 1);
      sidebarItems.unshift(readmeItem);
    }
    
    return sidebarItems;

  } catch (e) {
    console.error(`Error reading sidebar directory ${dirPath}:`, e);
    return [];
  }
};


// ----------------------------------------------------------------------
// VuePress 主配置文件
// ----------------------------------------------------------------------
export default defineUserConfig({
  // 网站元数据
  lang: 'zh-CN',
  title: '武神传说',
  description: '武神传说游戏指南',
  base: '/wsmud-docs/', // 对应你的 GitHub 仓库名

  // 打包工具配置，已包含热重载设置
  bundler: viteBundler({
    viteOptions: {
      server: {
        watch: {
          // 监听整个 docs 目录的文件变化，实现新增文件后自动重启
          ignored: ['!**/docs/**'],
          usePolling: true, // 在某些环境下（如 Termux, Docker, WSL）必须开启
        },
      },
    },
  }),

  // 主题配置
  theme: defaultTheme({
    // Git 相关信息
    lastUpdated: true,
    lastUpdatedText: '最后更新于',
    contributors: true,
    contributorsText: '本文贡献者',

    // 导航栏配置
    navbar: [
      { text: '首页', link: '/' },
      { text: '指南', link: '/guide/' },
      { text: 'GitHub', link: 'https://github.com/KillES250/wsmud-docs/' },
    ],

    // 侧边栏配置
    sidebar: {
      // 当用户在 /guide/ 路径下时，显示此侧边栏
      '/guide/': [
        {
          text: '指南',
          children: [
            { text: '介绍', link: '/guide/' },
            // 你可以为其他不需要自动化的目录手动配置
            { 
              text: '触发器使用指南',
              collapsible: true,
              children: getSidebarItems('guide/trigger'), // 同样可以自动化！
            },
            {
              text: '流程开发指南',
              children: getSidebarItems('guide/process'),
            },
          ],
        },
      ],
    },
  }),
});