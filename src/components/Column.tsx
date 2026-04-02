/**
 * 列组件
 * 
 * 面试吹水点：
 * - dnd-kit 可排序上下文
 * - useDroppable 放置区域
 * - 虚拟列表优化（任务多时）
 */

import { useMemo, useCallback } from 'react';

/**
 * SortableContext - 可排序上下文
 * 
 * 面试吹水点：
 * - 提供排序能力给子组件
 * - 统一管理多个可排序项
 * - 性能优化：批量处理排序
 */
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';

/**
 * useDroppable - 可放置区域
 * 
 * 面试吹水点：
 * - 让元素可以接收拖拽
 * - 返回 ref 需要 spread 到容器
 * - 支持空列放置
 */
import { useDroppable } from '@dnd-kit/core';

import { TaskCard } from './TaskCard';
import { Column as ColumnType, Task } from '@/data/board';

interface ColumnProps {
  column: ColumnType;
  tasks: Task[];
  onDeleteTask: (taskId: string) => void;
}

/**
 * Column 组件
 * 
 * 面试吹水点：
 * - 作为 droppable 区域接收拖拽
 * - 作为 sortable 上下文提供排序
 */
export function Column({ column, tasks, onDeleteTask }: ColumnProps) {
  // ============ useDroppable - 列作为放置区域 ============
  
  /**
   * useDroppable Hook
   * 
   * 参数：
   * - id: 唯一标识
   * 
   * 面试吹水点：
   * - 列本身作为 droppable
   * - 支持拖到空列
   */
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });

  /**
   * 缓存任务ID数组
   * 
   * 面试吹水点：
   * - useMemo 避免每次渲染都创建新数组
   * - 依赖变化才重新计算
   */
  const taskIds = useMemo(
    () => tasks.map((t) => t.id),
    [tasks.map((t) => t.id).join(',')]  // 依赖字符串，防止引用问题
  );

  /**
   * 缓存删除回调
   */
  const handleDeleteTask = useCallback(
    (taskId: string) => {
      onDeleteTask(taskId);
    },
    [onDeleteTask]
  );

  return (
    <div className="flex flex-col w-80 shrink-0">
      {/* 列标题 */}
      <div className="flex items-center justify-between mb-3 px-1">
        <h3 className="font-semibold text-gray-700">{column.title}</h3>
        <span className="text-sm text-gray-400">{tasks.length}</span>
      </div>

      {/* 放置区域 / 可排序区域 */}
      <div
        ref={setNodeRef}
        /**
         * 面试吹水点：
         * - isOver 判断是否在拖拽上方
         * - 可以实现高亮效果
         */
        className={`flex-1 min-h-[200px] p-2 rounded-xl bg-gray-50/50 transition-colors ${
          isOver ? 'bg-blue-50' : ''  // 拖拽上方时高亮
        }`}
      >
        {/* 
         * SortableContext - 提供排序能力
         * 
         * 面试吹水点：
         * - items: 可排序项ID数组
         * - strategy: 排序策略
         * - verticalListSortingStrategy: 垂直列表排序
         */}
        <SortableContext
          items={taskIds}
          strategy={verticalListSortingStrategy}
        >
          {/* 任务列表 */}
          <div className="flex flex-col gap-2">
            {tasks.map((task) => (
              /* TaskCard - 每个任务可拖拽 */
              <TaskCard
                key={task.id}
                task={task}
                onDelete={handleDeleteTask}
              />
            ))}
          </div>
        </SortableContext>

        {/* 空列提示 */}
        {tasks.length === 0 && (
          <div className="h-24 flex items-center justify-center text-gray-400 text-sm">
            拖拽任务到这里
          </div>
        )}
      </div>
    </div>
  );
}

/*【dnd-kit 面试吹水���】────────────────────────────────────────────────
Q: dnd-kit vs react-beautiful-dnd？
A: 
  - dnd-kit 更轻量（无外部依赖）
  - 支持 Touch/Pointer Events
  - 更好的可访问性（键盘拖拽）
  - 使用 Sensor 抽象输入源

Q: 拖拽实现原理？
A: 
  1. Pointer Events 捕获点击
  2. 虚拟坐标计算位置
  3. 传感器抽象层
  4. 动画系统平滑过渡

Q: 跨列拖拽难点？
A: 
  - 需要同时操作两个列的数据
  - 索引计算容易出错
  - 配合 useDroppable 接收

Q: SortableContext 作用？
A: 
  - 提供批量排序能力
  - 管理多个可排序项
  - 计算排序位置
────────────────────────────────────────────────
*/