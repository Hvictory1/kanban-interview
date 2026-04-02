/**
 * 看板数据类型定义
 * 
 * 面试吹水点：
 * - TypeScript 接口定义
 * - 联合类型使用
 * - 可选属性 (description?)
 */

// ============ 类型定义 ============

/** 任务优先级 */
export type Priority = 'low' | 'medium' | 'high';

/** 任务接口 */
export interface Task {
  id: string;                    // 唯一标识
  title: string;               // 任务标题
  description?: string;        // 可选描述 (面试点：可选属性)
  priority: Priority;         // 优先级
  tags: string[];              // 标签数组
  createdAt: number;          // 创建时间戳
}

/** 列接口 */
export interface Column {
  id: string;                 // 唯一标识
  title: string;              // 列标题
  taskIds: string[];           // 任务ID数组（面试点：ID引用 vs 对象嵌入）
}

/** 看板状态 */
export interface BoardState {
  columns: Record<string, Column>;   // 列映射 (面试点：Record类型)
  tasks: Record<string, Task>;       // 任务映射
  columnOrder: string[];             // 列顺序
}

// ============ 初始数据 ============

/** 
 * 初始看板数据 
 * 包含面试吹水素材
 */
export const initialBoard: BoardState = {
  tasks: {
    'task-1': {
      id: 'task-1',
      title: '实现拖拽排序',
      description: '使用 @dnd-kit 实现列内和跨列拖拽，支持动画',
      priority: 'high',
      tags: ['dnd-kit', '拖拽'],
      createdAt: Date.now(),
    },
    'task-2': {
      id: 'task-2',
      title: '状态管理重构',
      description: '从 useState 迁移到 Zustand + Immer，告别 Prop Drilling',
      priority: 'medium',
      tags: ['Zustand', 'Immer', '状态管理'],
      createdAt: Date.now(),
    },
    'task-3': {
      id: 'task-3',
      title: '性能优化',
      description: 'React.memo + useMemo + useCallback 三连优化',
      priority: 'high',
      tags: ['性能优化', 'useMemo'],
      createdAt: Date.now(),
    },
    'task-4': {
      id: 'task-4',
      title: 'TypeScript 类型守卫',
      description: '使用类型守卫确保运行时类型安全',
      priority: 'low',
      tags: ['TypeScript', '类型守卫'],
      createdAt: Date.now(),
    },
    'task-5': {
      id: 'task-5',
      title: '虚拟列表优化',
      description: '处理1000+任务时使用虚拟列表优化渲染性能',
      priority: 'high',
      tags: ['虚拟列表', 'windowing'],
      createdAt: Date.now(),
    },
  },
  columns: {
    'col-1': {
      id: 'col-1',
      title: '待处理',
      taskIds: ['task-1', 'task-2'],
    },
    'col-2': {
      id: 'col-2',
      title: '进行中',
      taskIds: ['task-3', 'task-4'],
    },
    'col-3': {
      id: 'col-3',
      title: '已完成',
      taskIds: ['task-5'],
    },
  },
  columnOrder: ['col-1', 'col-2', 'col-3'],
};

/*【TypeScript 面试吹水点】────────────────────────────────────────────
Q: interface vs type 区别？
A: 
  - interface: 可扩展、声明合并
  - type: 灵活、联合/交叉类型
  - 推荐：interface 定义接口，type 定义别名

Q: 可选属性是什么？
A: 
  - 使用 ? 标记
  - 编译后不影响 JavaScript
  - 运行时不检查

Q: Record 类型？
A: 
  - key-value 映射结构
  - 等同于 { [key: string]: Value }

Q: TypeScript 如何保证类型安全？
A: 
  - 编译时检查
  - 类型守卫 (instanceof)
  - 泛型约束
────────────────────────────────────────────*/