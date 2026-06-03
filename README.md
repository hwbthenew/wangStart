# 七诗也 - 古诗文学习首页

一个面向古诗文学习的 React + Vite 单页首页。页面以柔和春日绿色为主色，结合清爽留白、纸感卡片和瑞士式山景视觉，让用户打开后能直接进入每日诵读、释义、默写和诗文推荐。

## 页面内容

- 今日篇目：展示当日学习诗文、名句和练习时长。
- 学习节奏：提供诵读跟练、逐句释义、默写回想三种学习入口。
- 春日诗文库：推荐与春天主题相关的古诗文。
- 视觉风格：绿色主题、明亮纸感、简洁山景、偏学习工具而不是营销官网。

## 技术栈

- React 19
- Vite 7
- 原生 CSS
- JavaScript ES Modules

## 本地运行

安装依赖：

```bash
npm install
```

启动开发服务：

```bash
npm run dev
```

默认会运行在本地地址：

```text
http://127.0.0.1:5173
```

## 构建

生成生产环境文件：

```bash
npm run build
```

构建产物会输出到 `dist/` 目录。

## 项目结构

```text
.
|-- index.html
|-- package.json
|-- src
|   |-- App.js
|   |-- main.js
|   `-- styles.css
`-- vite.config.ts
```

## 自定义内容

- 修改页面文案和学习卡片：编辑 `src/App.js`
- 修改主题颜色、布局和响应式样式：编辑 `src/styles.css`
- 修改网页标题和描述：编辑 `index.html`
