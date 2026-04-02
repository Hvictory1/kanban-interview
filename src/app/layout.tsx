import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// Next.js 14 Font 优化 - 面试吹水点
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Server Component - 这里的 metadata 就是服务端渲染的 SEO 优化
export const metadata: Metadata = {
  title: "React 面试看板 - Next.js 14",
  description: "高频React面试难点看板 | Zustand状态管理 | dnd-kit拖拽 | TypeScript类型守护 | Next.js 14 App Router",
  keywords: ["React", "Next.js", "面试", "Zustand", "dnd-kit", "TypeScript"],
  authors: [{ name: "Developer" }],
  openGraph: {
    title: "React 面试看板",
    description: "高频React面试难点 + 吹水技术",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-gradient-to-br from-gray-50 to-gray-100">
        {children}
      </body>
    </html>
  );
}

/*
【next/font 面试吹水点】
────────────────────────────────────────────────
Q: next/font 优势？
A: 
  1. 自动优化 - 无需手动处理字体
  2. Zero Layout Shift - 防止字体加载抖动
  3. Google Fonts 内置 - 开箱即用
  4. Self-hosted - 不依赖外部请求

Q: 原理？
A: 
  - 编译时下载字体
  - 生成 CSS 变量
  - 自动注入 DOM
────────────────────────────────────────────────
*/