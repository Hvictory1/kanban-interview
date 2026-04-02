import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// 面试吹水点：Next.js Middleware - 中间件
// 对比：传统方案需要 express middleware

export function middleware(request: NextRequest) {
  // 获取 token
  const token = request.cookies.get('auth-token');
  
  // 获取路径
  const { pathname } = request.nextUrl;
  
  // 保护路由
  if (pathname.startsWith('/admin') && !token) {
    return NextResponse.redirect(
      new URL('/login?redirect=' + pathname, request.url)
    );
  }
  
  // A/B 测试
  const bucket = Math.random() > 0.5 ? 'a' : 'b';
  const response = NextResponse.next();
  response.cookies.set('ab-test', bucket);
  
  return response;
}

// 匹配规则 - 面试吹水点：Middleware 匹配规则
export const config = {
  /*
  匹配规则：
  / -> 所有路径
  /admin -> /admin 开头
  /((?!api|_next/static|_next/image|favicon.ico).*) -> 排除项
  */
  matcher: [
    '/admin/:path*',
    '/dashboard/:path*',
  ],
};

/*
【Next.js Middleware 面试吹水点】
────────────────────────────────────────────────
Q: Middleware 是什么？
A: 
  - 请求拦截器
  - 路由守卫
  - A/B 测试
  - 重写/重定向

Q: vs API Routes？
A: 
  - Middlede: 请求级别
  - API Routes: 接口级别

Q: 适合场景？
A: 
  - 认证
  - 日志
  - 重定向
  - 请求修改
────────────────────────────────────────────────
*/