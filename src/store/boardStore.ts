/**
 * Zustand 状态管理 Store
 * 
 * 面试吹水点：
 * - Zustand vs Redux
 * - Immer 中间件
 * - 不可变更新
 */

import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { v4 as uuidv4 } from 'uuid';
import { BoardState, Task, initialBoard } from '@/data/board';

/** Store 接口定义 */
interface BoardStore extends BoardState {
  // ============ Actions - 面试吹水点：展示状态管理模式 ============
  
  /** 添加任务 */
  addTask: (columnId: string, title: string, priority?: Task['priority']) => void;
  
  /** 删除任务 */
  deleteTask: (taskId: string) => void;
  
  /** 移动任务（跨列） */
  moveTask: (taskId: string, sourceColId: string, destColId: string, newIndex: number) => void;
  
  /** 重排序（同列内） */
  reorderTask: (columnId: string, oldIndex: number, newIndex: number) => void;
  
  /** 添加列 */
  addColumn: (title: string) => void;
}

/**
 * Zustand + Immer Store 创建
 * 
 * 面试吹水点：
 * - Immer 让你用命令式语法写不可变更新
 * - draft 参数就是状态的代理，直接修改即可
 */
export const useBoardStore = create<BoardStore>()(
  immer((set) => ({
    // ============ 初始状态 ============
    ...initialBoard,

    /**
     * 添加任务
     * Immer 写法：直接修改 draft 上的属性
     * 对比 Redux：不需要 ...state 展开
     */
    addTask: (columnId, title, priority = 'medium') =>
      set((draft) => {
        const taskId = `task-${uuidv4()}`;
        const newTask: Task = {
          id: taskId,
          title,
          priority,
          tags: [],
          createdAt: Date.now(),
        };
        
        // 直接修改（Immer 会处理不可变更新）
        draft.tasks[taskId] = newTask;
        draft.columns[columnId].taskIds.push(taskId);
      }),

    /**
     * 删除任务
     * 需要从所有列中移除该任务ID
     */
    deleteTask: (taskId) =>
      set((draft) => {
        // 遍历所有列，从列的任务数组中移除
        Object.values(draft.columns).forEach((col) => {
          col.taskIds = col.taskIds.filter((id) => id !== taskId);
        });
        // 删除任务对象
        delete draft.tasks[taskId];
      }),

    /**
     * 移动任务（跨列）
     */
    moveTask: (taskId, sourceColId, destColId, newIndex) =>
      set((draft) => {
        const sourceCol = draft.columns[sourceColId];
        const destCol = draft.columns[destColId];
        
        // 1. 从原列移除
        sourceCol.taskIds = sourceCol.taskIds.filter((id) => id !== taskId);
        
        // 2. 插入新列指定位置
        destCol.taskIds.splice(newIndex, 0, taskId);
      }),

    /**
     * 重排序（同列内）
     */
    reorderTask: (columnId, oldIndex, newIndex) =>
      set((draft) => {
        const column = draft.columns[columnId];
        
        // 1. 移除
        const [removed] = column.taskIds.splice(oldIndex, 1);
        // 2. 插入新位置
        column.taskIds.splice(newIndex, 0, removed);
      }),

    /**
     * 添加列
     */
    addColumn: (title) =>
      set((draft) => {
        const colId = `col-${uuidv4()}`;
        draft.columns[colId] = {
          id: colId,
          title,
          taskIds: [],
        };
        draft.columnOrder.push(colId);
      }),
  }))
);

/*【Zustand 面试吹水点】────────────────────────────────────────────────
Q: 为什么选择 Zustand？
A: 
  1. 极简 API - 比 Redux 少写 90% 代码
  2. 无 Provider 嵌套 - 直接导入使���
  3. 中间件强大 - Immer 轻松实现不可变更新
  4. TypeScript 支持好 - 自动推断类型

Q: Redux vs Zustand vs Jotai 怎么选？
A: 
  - 小项目 → Zustand（简单够用）
  - 中项目 → Jotai（原子化、灵活）
  - 大项目 → Redux（生态成熟、可调试）

Q: Immer 原理？
A: 
  - Proxy 代理
  - 写时复制（Copy-on-Write）
  - 只复制修改的部分

Q: Zustand 原理？
A: 
  - 订阅-发布模式
  - 内部使用 useSyncExternalStore
  - 支持中间件
────────────────────────────────────────────────
*/