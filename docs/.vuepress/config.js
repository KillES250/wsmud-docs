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
const getSidebarItems = (dirPath) => {
  const docsPath = resolve(__dirname, '../');
  const fullPath = resolve(docsPath, dirPath);

  try {
    const allFiles = readdirSync(fullPath)
      .filter(file => file.endsWith('.md'))
      .sort((a, b) => a.localeCompare(b)); // 按字母/数字顺序排序

    const sidebarItems = [];
    const processedChildren = new Set(); // 标记已作为子项处理过的文件

    // 第一次遍历：识别父文件及其子文件，构建嵌套结构
    allFiles.forEach(parentFile => {
      // 跳过 README 和已处理的子文件
      if (parentFile.toUpperCase() === 'README.MD' || processedChildren.has(parentFile)) {
        return;
      }

      const parentName = parentFile.slice(0, -3); // 'raid_4.md' -> 'raid_4'
      
      // 查找所有对应的子文件
      const children = allFiles.filter(childFile => 
        childFile !== parentFile && childFile.startsWith(`${parentName}_`)
      );

      // 如果找到了子文件，则创建一个可折叠的分组
      if (children.length > 0) {
        children.forEach(child => processedChildren.add(child));
        
        sidebarItems.push({
          text: parentName, // 分组标题，例如 'raid_4'
          collapsible: true,
          children: [
            `/${dirPath}/${parentFile}`, // 父文件本身是第一项
            ...children.map(child => `/${dirPath}/${child}`)
          ],
        });
      }
    });

    // 第二次遍历：添加所有未被处理的独立文件
    allFiles.forEach(file => {
      // 排除 README、已处理的子文件和已作为父文件处理的文件
      if (file.toUpperCase() !== 'README.MD' && !processedChildren.has(file)) {
        const isParent = sidebarItems.some(item => `/${dirPath}/${file}` === item.children[0]);
        if (!isParent) {
          sidebarItems.push(`/${dirPath}/${file}`);
        }
      }
    });

    // 最后，确保 README.md (如果有) 永远在最前面
    if (allFiles.some(file => file.toUpperCase() === 'README.MD')) {
      sidebarItems.unshift(`/${dirPath}/`);
    }

    return sidebarItems;
  } catch (e) {
    console.error(`Error reading sidebar directory ${dirPath}:`, e);
    return []; // 出错时返回空数组，防止构建失败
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
          text: '通用指南',
          children: [
            { text: '介绍', link: '/guide/' },
            // 你可以为其他不需要自动化的目录手动配置
            { 
              text: '触发器使用指南',
              collapsible: true,
              children: getSidebarItems('guide/trigger'), // 同样可以自动化！
            },
          ],
        },
        {
          text: '流程开发指南',
          children: [
            // --- 在这里直接调用自动化脚本 ---
            // 它会自动扫描 'docs/guide/process' 文件夹并生成侧边栏
            ...getSidebarItems('guide/process'),
          ],
        },
      ],
    },
  }),
});