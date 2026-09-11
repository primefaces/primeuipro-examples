import { useRef, useState } from 'react';
import { Plus as PlusIcon } from '@primeicons/react/plus';
import { TaskBoard, type TaskBoardHandle } from '@primeui/react-taskboard';
import { TaskBoardCardAdvancedUI, TaskBoardColumnHeaderUI } from '@/components/primeui/taskboard';
import TaskEditorDialog from '@/demo/taskboard/TaskEditorDialog';
import { createDemoTasks, demoColumns, type DemoTask, type DemoTaskFormValue } from '@/demo/taskboard/data';

export default function StandardTaskBoard() {
    const boardRef = useRef<TaskBoardHandle<DemoTask>>(null);
    const [tasks, setTasks] = useState<DemoTask[]>(createDemoTasks);
    const [editorVisible, setEditorVisible] = useState(false);
    const [editingTask, setEditingTask] = useState<DemoTask | null>(null);

    function openCreate() {
        setEditingTask(null);
        setEditorVisible(true);
    }

    function nextOrder(columnId: string | number) {
        return tasks.filter((task) => String(task.columnId) === String(columnId)).length;
    }

    function saveTask(value: DemoTaskFormValue) {
        const existing = editingTask;
        const placementChanged = existing && String(existing.columnId) !== String(value.columnId);
        const category = value.category || 'General';
        const task: DemoTask = {
            ...existing,
            ...value,
            id: existing?.id ?? `PUI-${Date.now().toString(36).toUpperCase()}`,
            columnId: String(value.columnId),
            category,
            tags: [category],
            order: !existing || placementChanged ? nextOrder(value.columnId) : existing.order
        };

        if (existing) {
            boardRef.current?.updateTask(task);
        } else {
            boardRef.current?.addTask(task);
        }
    }

    function deleteTask(id: string) {
        boardRef.current?.removeTask(id);
    }

    return (
        <div className="flex h-full min-h-0 flex-col">
            <div className="flex h-12 shrink-0 items-center justify-between border-b border-[var(--app-border)] px-3">
                <span className="text-xs font-medium text-[var(--app-text-muted)]">{tasks.length} tasks</span>
                <button
                    type="button"
                    className="inline-flex h-9 items-center gap-2 rounded-md bg-primary px-3 text-sm font-semibold text-white transition-colors hover:bg-primary-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 dark:text-surface-950"
                    onClick={openCreate}
                >
                    <PlusIcon size={12} aria-hidden="true" />
                    <span>Add task</span>
                </button>
            </div>

            <TaskBoard.Root
                ref={boardRef}
                className="standard-taskboard"
                tasks={tasks}
                onTasksChange={setTasks}
                columns={demoColumns}
                dataKey="id"
                columnField="columnId"
                columnReorderable
                onCardActivate={({ card }) => {
                    setEditingTask(card as DemoTask);
                    setEditorVisible(true);
                }}
            >
                <TaskBoard.Content>
                    {demoColumns.map((column) => (
                        <TaskBoard.Column key={column.id} label={column.label} value={column.id} column={column}>
                            <TaskBoard.ColumnHeader>{(context) => <TaskBoardColumnHeaderUI {...context} />}</TaskBoard.ColumnHeader>
                            <TaskBoard.ColumnContent>
                                {({ item, column: itemColumn }) => (
                                    <TaskBoard.Card item={item} column={itemColumn}>
                                        <TaskBoardCardAdvancedUI item={item} />
                                    </TaskBoard.Card>
                                )}
                            </TaskBoard.ColumnContent>
                        </TaskBoard.Column>
                    ))}
                </TaskBoard.Content>
            </TaskBoard.Root>

            <TaskEditorDialog visible={editorVisible} onVisibleChange={setEditorVisible} task={editingTask} columns={demoColumns} onSave={saveTask} onDelete={deleteTask} />
        </div>
    );
}
