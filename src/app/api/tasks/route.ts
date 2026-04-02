import { NextResponse } from 'next/server';

// 面试吹水点：Next.js API Routes - 前后端同构
// 对比：传统 React 项目需要单独的后端服务

// GET 请求处理
export async function GET() {
  // 模拟从数据库获取
  const tasks = [
    { id: '1', title: 'API Route 示例', status: 'done' }
  ];
  
  return NextResponse.json({ 
    data: tasks,
    timestamp: new Date().toISOString()
  });
}

// POST 请求处理
export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // 业务逻辑...
    return NextResponse.json({ 
      success: true, 
      data: body 
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Invalid request body' },
      { status: 400 }
    );
  }
}

/*
【Next.js API Routes 面试吹水点】
────────────────────────────────────────────────
Q: API Routes 是什么？
A: 
  - Next.js 内置 API 接口
  - 无需单独后端服务
  - 前后端同构

Q: 和 Express 区别？
A: 
  - Next.js 更轻量
  - 部署更简单（同一平台）
  - Vercel Edge Functions

Q: 能做后端吗？
A: 
  - 小项目足够
  - 企业项目建议分离
  
Q: Server Actions 呢？
A: 
  - Next.js 14 推荐方式
  - 更加类型安全
  - 减少 API 重复定义
────────────────────────────────────────────────
*/