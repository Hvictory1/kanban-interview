# Next.js 面试吹水点

## 为什么选择 Next.js？

### 1. 服务端渲染 (SSR/SSG)
- **SSR**: 首次加载快，SEO 好
- **SSG**: 静态生成，适合博客/文档
- **ISR**: 增量静态更新，不用重全量构建

### 2. App Router (Next.js 14)
- 文件系统路由
- Layouts 布局共享
- Server Components 默认服务组件
- Streaming 流式渲染

### 3. 性能优化
- 图片优化 (next/image)
- 字体优化 (next/font)
- 代码分割自动
- 预加载预取

### 4. 生态
- Vercel 一键部署
- 中间件 (Middleware)
- API Routes 前后同构

## 面试高频问答

**Q: Next.js vs React 区别？**
- Next.js 是 React 框架，自带路由、渲染优化
- React 是库，只做视图层

**Q: SSR vs CSR 区别？**
- SSR: 服务端渲染，首屏快
- CSR: 客户端渲染，交互快

**Q: Server Component vs Client Component？**
- Server: 默认，渲染在服务端，不能用 hooks
- Client: 需要交互的用 'use client'

**Q: Next.js 渲染流程？**
- 请求 → Node.js/Edge → 渲染 → 返回 HTML

**Q: getStaticProps vs getServerSideProps？**
- getStaticProps: 编译时获取数据（SSG）
- getServerSideProps: 每次请求获取（SSR）