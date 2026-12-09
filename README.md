# REACH IC Limited — 企业官网重构

**REACH IC** 全球电子元器件分销商企业官网。

基于 Next.js 14 + Tailwind CSS + Framer Motion 构建的现代外贸型B2B网站。

## 快速开始

```bash
npm install
npm run dev
```

访问 http://localhost:3000，德语首页位于 `/de`。

## 品牌色

| 色名 | 色值 | 用途 |
|------|------|------|
| 晶青 | `#48BFE4` | 主品牌色 |
| 芯绿 | `#71B941` | 辅助色 |
| 光黄 | `#D6DB30` | 点睛色 |
| 墨色 | `#0D1520` | 深色底色 |

## 页面结构

| 页面 | 英文 | 简体中文 | 德语 |
|------|------|----------|------|
| 首页 | `/` | `/zh` | `/de` |
| 关于我们 | `/about` | `/zh/about` | `/de/about` |
| 产品中心 | `/products` | `/zh/products` | `/de/products` |
| 质量保障 | `/quality` | `/zh/quality` | `/de/quality` |
| 新闻资讯 | `/news` | `/zh/news` | `/de/news` |
| 联系我们 | `/contact` | `/zh/contact` | `/de/contact` |

桌面和移动端均可从页眉切换当前页面的语言。三种语言共享页面组件和业务数据，简体中文和德语译文分别位于 `src/lib/i18n/zh.ts` 与 `src/lib/i18n/de.ts`。

简体中文和德语联系表单会在本地邮件应用中生成询价草稿。BOM、库存和行情模块使用示例数据。

## 技术栈

- **框架**: Next.js 14 App Router
- **样式**: Tailwind CSS v3
- **动画**: Framer Motion
- **图标**: Lucide React
- **多语言**: App Router 路由组及本地语言文案

## 部署

```bash
npm run build
npm run start
```
