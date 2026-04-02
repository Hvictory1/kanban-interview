/**
 * 任务卡片组件
 * 
 * 面试吹水点：
 * - React.memo 性能优化
 * - useMemo 缓存计算值
 * - useCallback 缓存函数引用
 * - useSortable 拖拽钩子
 */

import { useMemo, memo, useCallback } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Task } from '@/data/board';

/**
 * TaskCard 组件 - 使用 memo 避免不必要渲染
 * 
 * 面试吹水点：
 * - memo 默认浅比较 props
 * - 配合 useMemo/useCallback 效果更好
 */
export const TaskCard = memo(function TaskCard({
  task,
  onDelete,
}: {
  task: Task;
  onDelete: (id: string) => void;
}) {
  // ============ dnd-kit 拖拽相关 Hooks ============
  
  /**
   * useSortable - 让元素可拖拽
   * 
   * 面试吹水点：
   * - dnd-kit 的核心 Hook
   * - 返回属性需要spread到元素上
   * - attributes: 可访问性属性
   * - listeners: 拖拽事件监听
   */
  const {
    attributes,          // ARIA 属性（可访问性）
    listeners,          // 拖拽事件监听
    setNodeRef,         // 元素 ref
    transform,        // 变换矩阵（拖拽位移）
    transition,       // 过渡动画
    isDragging,       // 是否正在拖拽
  } = useSortable({ id: task.id });

  /**
   * 缓存 style 对象
   * 
   * 面试吹水点：
   * - useMemo 缓存计算结果
   * - 依赖变化才重新计算
   * - 避免每次渲染都创建新对象
   */
  const style = useMemo(
    () => ({
      // CSS.Transform.toString 将矩阵转换为 CSS transform
      transform: CSS.Transform.toString(transform),
      transition,
    }),
    [transform, transition]
  );

  /**
   * 缓存删除回调
   * 
   * 面试吹水点：
   * - useCallback 缓存函数引用
   * - 配合 memo 防止子组件重渲染
   * - 依赖变化才创建新函数
   */
  const handleDelete = useCallback(() => {
    onDelete(task.id);
  }, [onDelete, task.id]);

  /**
   * 优先级颜色映射
   */
  const priorityColor = useMemo(
    () =>
      task.priority === 'high'
        ? 'border-l-red-500'
        : task.priority === 'medium'
        ? 'border-l-yellow-500'
        : 'border-l-green-500',
    [task.priority]
  );

  // 拖拽时显示半透明占位
  if (isDragging) {
    return (
      <div
        ref={setNodeRef}
        // 占位符样式
        className="h-24 bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 opacity-50"
      />
    );
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      // spread dnd-kit 属性
      {...attributes}
      {...listeners}
      className={`p-3 bg-white rounded-lg shadow-sm border-l-4 ${priorityColor} hover:shadow-md transition-shadow cursor-grab active:cursor-grabbing`}
    >
      {/* 标题和删除按钮 */}
      <div className="flex justify-between items-start gap-2">
        <h4 className="font-medium text-sm text-gray-800">{task.title}</h4>
        <button
          onClick={handleDelete}
          // 阻止事件冒泡，避免拖拽时触发点击
          onPointerDown={(e) => e.stopPropagation()}
          className="text-gray-400 hover:text-red-500 text-lg leading-none"
        >
          ×
        </button>
      </div>
      
      {/* 描述 */}
      {task.description && (
        <p className="text-xs text-gray-500 mt-1 line-clamp-2">
          {task.description}
        </p>
      )}
      
      {/* 标签 */}
      <div className="flex flex-wrap gap-1 mt-2">
        {task.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-1.5 py-0.5 bg-blue-50 text-blue-600 rounded"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
});

/*【性能优化 面试吹水点】────────────────────────────────────────────────
Q: 什么时候用 React.memo？
A: 
  - 子组件渲染开销大
  - props 引用容易变化
  - 配合 useMemo/useCallback 效果更好

Q: useMemo vs useCallback 区别？
A: 
  - useMemo 缓存值（计算结果）
  - useCallback 缓存函数（引用）
  
Q: 什么是闭包陷阱？
A: 
  - 异步更新导致引用旧状态
  - useEffect 依赖数组没写全
  
Q: Virtual DOM 调和过程？
A: 
  - Diff 算法（同层对比）
  - Key 的作用（稳定标识）
  - 列表渲染必须加 key
────────────────────────────────────────────────
*/