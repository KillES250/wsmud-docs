// docs/.vuepress/sidebar.js

import { readdirSync } from 'fs'
import { resolve } from 'path'

/**
 * 扫描指定目录，生成 VuePress 侧边栏配置
 * @param {string} dirPath - 相对于 docs 目录的路径, e.g., 'guide/process'
 * @returns {Array} - VuePress 侧边栏数组
 */
function generateSidebar(dirPath) {
  const docsPath = resolve(__dirname, '../')
  const fullPath = resolve(docsPath, dirPath)
  const files = readdirSync(fullPath)

  const sidebarItems = files
    .filter(file => file.endsWith('.md'))
    .map(file => {
      if (file.toUpperCase() === 'README.md') {
        return `/${dirPath}/`
      } else {
        return `/${dirPath}/${file}`
      }
    })
    // --- 这里是修改的核心 ---
    .sort((a, b) => {
      // 如果 a 是 README.md (以 '/' 结尾)，则将 a 排在最前面
      if (a.endsWith('/')) {
        return -1; // a comes first
      }
      // 如果 b 是 README.md (以 '/' 结尾)，则将 b 排在最前面
      if (b.endsWith('/')) {
        return 1;  // b comes first
      }
      // 对于其他文件，按字母顺序排序
      return a.localeCompare(b);
    })

  return sidebarItems
}

// 导出我们要用的侧边栏配置
export const processSidebar = generateSidebar('guide/process')