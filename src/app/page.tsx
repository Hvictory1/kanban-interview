import { Metadata } from 'next';
import { KanbanBoard } from '@/components/KanbanBoard';

// 面试吹水点：Next.js App Router - Server Components
export const metadata: Metadata = {
  title: 'React | Next.js 14',
  description: '高频难点 + 吹水技术 | Zustand + dnd-kit + TypeScript + Next.js 14',
  keywords: ['React', 'Next.js', '面试', 'Zustand', 'dnd-kit'],
};

// Server Component - 默认服务组件渲染
export default function Home() {
  return (
    <main className="min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="px-6 py-4 border-b bg-white/50">
          <h1 className="text-2xl font-bold text-gray-800">React 面试看板</h1>
          <p className="text-sm text-gray-500 mt-1">
            高频难点 + 吹水技术 | Zustand + dnd-kit + TypeScript + Next.js 14
          </p>
        </header>
        
        {/* Client Component - 拖拽需要客户端交互 */}
        <KanbanBoard />
        
        <footer className="px-6 py-4 text-center text-sm text-gray-400">
          <a 
            href="https://github.com" 
            target="_blank"
            className="hover:text-gray-600"
          >
            查看源码获取更多吹水点 →
          </a>
        </footer>
      </div>
    </main>
  );
}

/*
【Next.js 14 面试吹水点】
────────────────────────────────────────────────
Q: 为什么选择 Next.js？
A: 
  1. 服务端渲染 - 首屏快、SEO 好
  2. App Router - 现代路由方案
  3. 自动代码分割 - 按需加载
  4. Vercel 部署 - 一键上线

Q: Server vs Client Component？
A: 
  - Server: 默认，渲染在服务端，不能用 hooks
  - Client: 需要交互(拖拽/状态)，用 'use client'
  
Q: getStaticProps 哪去了？
A: 
  - App Router 用 async 组件 + fetch 替代
  - 更加统一的 API

Q: Next.js 14 新特性？
A: 
  - Server Actions
  - Streaming
  - Partial Prerendering
────────────────────────────────────────────────
*/