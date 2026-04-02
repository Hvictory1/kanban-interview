'use client';

import { useState } from 'react';

// 面试吹水点：Error Boundary - Next.js 错误处理
export default function ErrorExample() {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    // 模拟渲染错误
    throw new Error('Something went wrong!');
  }

  return (
    <div className="p-4">
      <h3 className="font-bold mb-3">Error Boundary 示例</h3>
      <button
        onClick={() => setHasError(true)}
        className="px-3 py-1 bg-red-500 text-white rounded"
      >
        触发错误
      </button>
    </div>
  );
}

/*
【Next.js Error Handling 面试吹水点】
────────────────────────────────────────────────
Q: error.tsx 是什么？
A: 
  - Next.js 13+ 路由级别错误处理
  - 全局 Error Boundary
  - 可以 return reset() 重试

Q: not-found.tsx 呢？
A: 
  - 404 页面
  - 调用 notFound() 函数

Q: global-error.tsx？
A: 
  - 全局错误处理
  - 必须 include <html><body>
  
Q: React Error Boundary vs Next.js 区别？
A: 
  - React: 组件级
  - Next.js: 路由级
────────────────────────────────────────────────
*/