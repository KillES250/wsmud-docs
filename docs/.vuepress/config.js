// docs/.vuepress/config.js

// ----------------------------------------------------------------------
// 导入所有需要的模块
// ----------------------------------------------------------------------
import { readdirSync, readFileSync } from 'fs';
import { resolve } from 'path';
import { viteBundler } from '@vuepress/bundler-vite';
import { defaultTheme } from '@vuepress/theme-default';
import { defineUserConfig } from 'vuepress';

const getSidebarItems = (dirPath) => {
  const docsPath = resolve(__dirname, '../');
  const fullPath = resolve(docsPath, dirPath);

  // --- 辅助函数：读取 MD 文件的 H1 标题 ---
  const getTitleFromFile = (filePath) => {
    const fileContent = readFileSync(filePath, 'utf-8');
    const match = fileContent.match(/^#\s+(.*)/); // 匹配以 '# ' 开头的行
    if (match) {
      return match[1]; // 返回捕获到的标题文本
    }
    return null; // 没有找到标题
  };

  try {
    const allFiles = readdirSync(fullPath)
      .filter(file => file.endsWith('.md'))
      .sort((a, b) => a.localeCompare(b));

    const sidebarItems = [];
    const processedFiles = new Set();

    allFiles.forEach(parentFile => {
      if (processedFiles.has(parentFile)) return;

      const parentName = parentFile.slice(0, -3);
      const parentFullPath = resolve(fullPath, parentFile);
      const parentTitle = getTitleFromFile(parentFullPath) || parentName; // 优先用标题，否则用文件名

      const children = allFiles.filter(childFile => 
        childFile !== parentFile && childFile.startsWith(`${parentName}_`)
      );

      if (children.length > 0) {
        sidebarItems.push({
          text: parentTitle, // ✨ 使用从文件读取的标题
          collapsible: true,
          children: [
            `/${dirPath}/${parentFile}`,
            ...children.map(child => `/${dirPath}/${child}`)
          ],
        });
        processedFiles.add(parentFile);
        children.forEach(child => processedFiles.add(child));
      }
    });

    allFiles.forEach(file => {
      if (!processedFiles.has(file)) {
        // 对于独立文件，我们也希望显示标题而不是文件名
        // VuePress 默认会这样做，所以我们直接用路径即可
        sidebarItems.push(`/${dirPath}/${file}`);
      }
    });
    
    const readmeIndex = sidebarItems.findIndex(item => 
      typeof item === 'string' && item.endsWith('/') && item.startsWith(`/${dirPath}`)
    );
    if (readmeIndex > -1) {
      const [readmeItem] = sidebarItems.splice(readmeIndex, 1);
      sidebarItems.unshift(readmeItem);
    }
    
    return sidebarItems;

  } catch (e) {
    console.error(`Error reading sidebar directory: ${fullPath}.`, e);
    return [];
  }
};

// ... (config.js 的其余部分保持不变) ...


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