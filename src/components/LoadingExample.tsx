'use client';

import { useState, useEffect, Suspense } from 'react';

// 面试吹水点：Loading UI - Next.js 14 流式渲染
function TaskSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="h-24 bg-gray-200 rounded-lg mb-2"></div>
      <div className="h-24 bg-gray-200 rounded-lg mb-2"></div>
    </div>
  );
}

function TaskList() {
  const [tasks, setTasks] = useState<string[]>([]);
  
  useEffect(() => {
    // 模拟异步加载
    const timer = setTimeout(() => {
      setTasks(['任务1', '任务2', '任务3']);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div>
      {tasks.map((task, i) => (
        <div key={i} className="p-3 bg-white rounded mb-2">
          {task}
        </div>
      ))}
    </div>
  );
}

export default function LoadingExample() {
  return (
    <div className="p-4">
      <h3 className="font-bold mb-3">Loading 示例</h3>
      <Suspense fallback={<TaskSkeleton />}>
        <TaskList />
      </Suspense>
    </div>
  );
}

/*
【Next.js Loading 面试吹水点】
────────────────────────────────────────────────
Q: loading.tsx 是什么？
A: 
  - Next.js 13+ 的流式加载
  - 路由级别 Loading UI
  - 结合 Suspense 使用

Q: 和 SSG/SSR 关系？
A: 
  - loading 可用于App Router
  - 服务端流式渲染
  - 部分页面先展示

Q: Suspense 作用？
A: 
  - React 18 并发特性
  - 组件级加载状态
  - 配合 Suspense Boundary 错误处理

Q: 流式渲染 vs 完整渲染？
A: 
  - 流式：尽早返回 HTML 流
  - 完整：等全部数据
────────────────────────────────────────────────
*/