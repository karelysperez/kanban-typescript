const STORAGE_KEY = 'kanban_columns';

export interface Task {
    id: number;
    title: string;
    description: string;
    createdAt: string;
}

export interface Columns {
    todo: Task[];
    inProgress: Task[];
    done: Task[];
}

interface TodoItem {
    id: number;
    todos: string;
    completed: boolean;
}

interface TodoResponse {
    todos: TodoItem[];
    total: number;
    skip: number;
    limit: number;
}

export function loadColumnsFromStorage(): Columns | null{

    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored)  return null;

    const parsed = JSON.parse(stored);

    if(
        parsed && typeof parsed === 'object' &&
        "todo" in parsed &&
        "inProgress" in parsed
        && "done" in parsed
    ) {
        return parsed as Columns;
    }
    return null;

}

export function saveColumnsToStorage(columns: Columns): void{

        localStorage.setItem(STORAGE_KEY, JSON.stringify(columns));
}

export async function fetchInitialColumns(limit: number = 5): Promise<Columns>{
    const response = await fetch(`https://dummyjson.com/todos?limit=${limit}`);
    const data: TodoResponse = await response.json();
    const todos = Array.isArray(data.todos) ? data.todos : [];

    const now = new Date().toISOString();

    const mappedColumns: Columns= {
        todo: [],
        inProgress: [],
        done: [],
    };

    todos.forEach((item: TodoItem) => {
        const task: Task = {
            id: item.id,
            title: item.todos ?? "",
            description: "",
            createdAt: now,
        };

        if (item.completed){
            mappedColumns.done.push(task);
        }else{
            mappedColumns.todo.push(task);
        }
    });
    return mappedColumns;
}