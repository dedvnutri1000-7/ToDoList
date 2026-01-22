export interface Todo {
    id: number;
    title: string;
    completed: boolean;
    createdAt: string;  // ← Добавляем это поле
    updatedAt: string;  // ← Добавляем это поле
}