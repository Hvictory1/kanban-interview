/**
 * 看板主组件 - 拖拽逻辑核心
 * 
 * 面试吹水点：
 * - dnd-kit 核心 Context
 * - 传感器系统
 * - 拖拽事件处理
 */

'use client';

import { useState, useCallback } from 'react';

/**
 * dnd-kit 核心组件
 * 
 * 面试吹水点：
 * - DndContext: 提供拖拽上下文
 * - DragOverlay: 拖拽时的跟随元素
 * - closestCorners: 碰撞检测算法
 */
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragStartEvent,
  DragEndEvent,
  DragOverEvent,
} from '@dnd-kit/core';

/** sortableKeyboardCoordinates - 键盘拖拽坐标计算 */
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';

import { Column } from './Column';
import { TaskCard } from './TaskCard';
import { Task as TaskType } from '@/data/board';
import { useBoardStore } from '@/store/boardStore';

/**
 * KanbanBoard 看板主组件
 * 
 * 面试吹水点：
 * - 整合所有拖拽逻辑
 * - 管理拖拽状态
 * - 处理跨列/同列拖拽
 */
export function KanbanBoard() {
  // ============ 状态获取 ============
  
  // 从 Zustand store 获取状态和方法
  const { columns, tasks, columnOrder, moveTask, reorderTask } = useBoardStore();
  
  // 当前正在拖拽的任务（用于 DragOverlay 显示）
  const [activeTask, setActiveTask] = useState<TaskType | null>(null);

  // ============ 传感器配置 - 面试吹水点：抽象输入源 ============
  
  /**
   * useSensors - 配置多种输入传感器
   * 
   * 面试吹水点：
   * - PointerSensor: 鼠标/触摸输入
   * - KeyboardSensor: 键盘输入（可访问性）
   * - 传感器系统解耦输入方式
   */
  const sensors = useSensors(
    // 指针传感器 - 处理鼠标/触摸拖拽
    useSensor(PointerSensor, {
      // activationConstraint: 激活条件
      // 面试吹水点：防止误触发，移动超过8px才激活
      activationConstraint: {
        distance: 8,
      },
    }),
    // 键盘传感器 - 支持键盘拖拽
    useSensor(KeyboardSensor, {
      // coordinateGetter: 坐标计算函数
      // 面试吹水点：提供键盘拖拽的坐标计算
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // ============ 辅助函数 ============
  
  /**
   * findColumnByTaskId - 根据任务ID查找所在列
   * 
   * @param taskId - 任务ID
   * @returns 列ID或null
   * 
   * 面试吹水点：
   * - 遍历列数组查找
   * - 返回第一个匹配的列
   */
  const findColumnByTaskId = useCallback(
    (taskId: string): string | null => {
      for (const colId of columnOrder) {
        if (columns[colId].taskIds.includes(taskId)) {
          return colId;
        }
      }
      return null;
    },
    [columns, columnOrder]
  );

  // ============ 拖拽事件处理 ============
  
  /**
   * onDragStart - 拖拽开始回调
   * 
   * @param event - 拖拽开始事件
   * 
   * 面试吹水点：
   * - 设置 activeTask 状态
   * - DragOverlay 会显示这个任务
   * - 触发时机：用户开始拖拽时
   */
  const onDragStart = useCallback((event: DragStartEvent) => {
    // 根据激活的任务ID获取任务对象
    const task = tasks[event.active.id as string];
    // 设置当前拖拽的任务
    if (task) setActiveTask(task);
  }, [tasks]);

  /**
   * onDragOver - 拖拽过程中持续触发
   * 
   * @param event - 拖拽进行事件
   * 
   * 面试吹水点：
   * - 拖拽过程中持续调用
   * - 处理跨列移动
   * - 实时更新任务位置
   * - vs onDragEnd: onDragOver 是过程，onDragEnd 是结束
   */
  const onDragOver = useCallback(
    (event: DragOverEvent) => {
      const { active, over } = event;
      if (!over) return;  // 没有放置目标时退出

      const activeId = active.id as string;
      const activeColumnId = findColumnByTaskId(activeId);
      if (!activeColumnId) return;  // 任务不在任何列中时退出

      const overId = over.id as string;

      // ============ 情况1: 拖到了列上 ============
      // 面试吹水点：检查 columns 对象中是否存在该ID
      if (columns[overId]) {
        // 如果不是同一列，执行跨列移动
        if (activeColumnId !== overId) {
          useBoardStore.getState().moveTask(
            activeId,
            activeColumnId,
            overId,
            // 插入到目标列末尾
            columns[overId].taskIds.length
          );
        }
        return;
      }

      // ============ 情况2: 拖到了任务上 ============
      const overTaskColumnId = findColumnByTaskId(overId);
      if (!overTaskColumnId) return;

      // 如果是跨列移动
      if (activeColumnId !== overTaskColumnId) {
        // 获取目标任务在列中的位置
        const overIndex = columns[overTaskColumnId].taskIds.indexOf(overId);
        useBoardStore.getState().moveTask(
          activeId,
          activeColumnId,
          overTaskColumnId,
          overIndex  // 插入到目标任务位置
        );
      }
    },
    [columns, columnOrder, findColumnByTaskId]
  );

  /**
   * onDragEnd - 拖拽结束回调
   * 
   * @param event - 拖拽结束事件
   * 
   * 面试吹水点：
   * - 拖拽完成后调用一次
   * - 处理同列内排序
   * - 清理 activeTask 状态
   */
  const onDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;
      
      // 清理拖拽状态
      setActiveTask(null);

      if (!over) return;

      const activeId = active.id as string;
      const activeColumnId = findColumnByTaskId(activeId);
      if (!activeColumnId) return;

      const overId = over.id as string;

      // ============ 检查是否拖到了列 ============
      if (columns[overId]) {
        // 拖到列上，但列间移动已在 onDragOver 处理
        return;
      }

      // ============ 同列内排序 ============
      const overTaskColumnId = findColumnByTaskId(overId);
      
      // 只有在同一列内才需要排序
      if (activeColumnId === overTaskColumnId) {
        const column = columns[activeColumnId];
        const oldIndex = column.taskIds.indexOf(activeId);
        const newIndex = column.taskIds.indexOf(overId);

        // 如果位置发生变化，执行排序
        if (oldIndex !== -1 && newIndex !== -1 && oldIndex !== newIndex) {
          reorderTask(activeColumnId, oldIndex, newIndex);
        }
      }
    },
    [columns, columnOrder, findColumnByTaskId, reorderTask]
  );

  // ============ 删除任务 ============
  
  /**
   * handleDeleteTask - 删除任务回调
   * 
   * @param taskId - 要删除的任务ID
   * 
   * 面试吹水点：
   * - 调用 store 的 deleteTask 方法
   * - 会从所有列中移除该任务
   */
  const handleDeleteTask = useCallback(
    (taskId: string) => {
      useBoardStore.getState().deleteTask(taskId);
    },
    []
  );

  // ============ 渲染 ============
  
  /**
   * DndContext - 拖拽上下文
   * 
   * 面试吹水点：
   * - sensors: 传感器配置
   * - collisionDetection: 碰撞检测算法
   * - onDragStart/Over/End: 拖拽事件回调
   */
  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDragEnd={onDragEnd}
    >
      {/* 列容器 - 横向排列 */}
      <div className="flex gap-6 p-6 overflow-x-auto min-h-[calc(100vh-200px)]">
        {columnOrder.map((colId) => {
          const column = columns[colId];
          // 获取该列的所有任务
          const columnTasks = column.taskIds
            .map((taskId) => tasks[taskId])
            .filter(Boolean);

          return (
            <Column
              key={column.id}
              column={column}
              tasks={columnTasks}
              onDeleteTask={handleDeleteTask}
            />
          );
        })}
      </div>

      {/**
       * DragOverlay - 拖拽跟随层
       * 
       * 面试吹水点：
       * - 拖拽时显示的元素
       * - 会跟随鼠标/手指移动
       * - 只在有 activeTask 时渲染
       */}
      <DragOverlay>
        {activeTask ? <TaskCard task={activeTask} onDelete={() => {}} /> : null}
      </DragOverlay>
    </DndContext>
  );
}

/*【拖拽事件流程 面试吹水点】────────────────────────────────────────────────
拖拽流程：
1. onDragStart - 开始拖拽，设置 activeTask
2. onDragOver - 拖拽过程中，处理跨列移动（实时）
3. onDragEnd - 结束拖拽，处理同列排序

面试常见问题：
Q: onDragOver vs onDragEnd 区别？
A: 
  - onDragOver: 多次调用，处理过程移动
  - onDragEnd: 一次调用，处理最终位置

Q: collisionDetection 是什么？
A: 
  - 碰撞检测算法
  - closestCorners: 最接近的角落
  - closestCenter: 中心点
  - rectangleIntersection: 矩形相交

Q: 为什么用 useCallback？
A: 
  - 缓存函数引用
  - 避免子组件不必要渲染
  - 依赖变化才创建新函数
────────────────────────────────────────────────
*/