# AGENTS.md — 项目开发准则

## 通用规则
1. **强制中文对话**：所有会话必须使用中文进行。
2. **Karpathy 编码规范**：遵循 Andrej Karpathy 的极简编码哲学。
   - 用最少代码证明最深理解
   - 先构建再抽象（Build first, abstract later）
   - Don't be a hero — 遇到复杂问题先用最简单的方法
   - 避免过早优化
   - 组件保持小而专注
   - 硬编码数据优先于过早的配置驱动

## 编码风格
- 函数/组件尽量保持在 200 行以内
- 优先使用 Tailwind CSS 原子类，避免自定义CSS
- 命名清晰直白，不用花哨术语
- 先用硬编码 mock 数据，确认设计后再抽象
- 每个 commit 只做一件事

## 项目约束
- Next.js 14 App Router
- TypeScript 严格模式
- 禁止使用 `any` 类型
- 组件必须是服务端组件，仅在需要交互时声明 `'use client'`

## 设计系统
基于 Reach IC LOGO 精确取色的配色方案：青(#48BFE4) → 绿(#71B941) → 黄(#D6DB30)
