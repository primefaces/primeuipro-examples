import { ChangeDetectionStrategy, Component, computed, output, signal, viewChild } from '@angular/core';
import { Plus } from '@primeicons/angular/plus';
import { TaskBoard, TaskBoardModule, type TaskBoardCardActivatePayload } from '@primeui/angular-taskboard';
import { TaskBoardUIModule } from '@/components/primeui/taskboard';
import { TaskEditorDialog } from '@/demo/taskboard/TaskEditorDialog';
import { createDemoTasks, demoColumns, type DemoTask, type DemoTaskFormValue } from '@/demo/taskboard/data';

@Component({
    selector: 'app-standard-taskboard',
    imports: [Plus, TaskBoardModule, TaskBoardUIModule, TaskEditorDialog],
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { class: 'contents' },
    styles: `
        .standard-taskboard {
            flex: 1;
            min-height: 0;
            --p-taskboard-column-min-width: 17rem;
            --p-taskboard-column-max-width: 19rem;
            --p-taskboard-columns-padding: 0.75rem;
            --p-taskboard-column-gap: 0.75rem;
            --p-taskboard-column-body-padding: 0.5rem;
            --p-taskboard-card-gap: 0.5rem;
        }
    `,
    template: `
        <div class="flex h-full min-h-0 flex-col">
            <div class="flex h-12 shrink-0 items-center justify-between border-b border-[var(--app-border)] px-3">
                <span class="text-xs font-medium text-[var(--app-text-muted)]">{{ taskCount() }} tasks</span>
                <button
                    type="button"
                    class="inline-flex h-9 items-center gap-2 rounded-md bg-primary px-3 text-sm font-semibold text-white transition-colors hover:bg-primary-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 dark:text-surface-950"
                    (click)="openCreate()"
                >
                    <svg data-p-icon="plus" size="12" aria-hidden="true"></svg>
                    <span>Add task</span>
                </button>
            </div>

            <p-taskboard-root
                #board
                class="standard-taskboard"
                [tasks]="tasks()"
                (tasksChange)="tasks.set($event)"
                dataKey="id"
                columnField="columnId"
                [columnReorderable]="true"
                (cardActivate)="onCardActivate($event)"
            >
                <p-taskboard-content>
                    @for (column of columns; track column.id) {
                        <p-taskboard-column [label]="column.label" [value]="column.id" [column]="column">
                            <ng-container *pTaskBoardColumnDef="let boardColumn">
                                <p-taskboard-column-header>
                                    <p-taskboard-column-header-ui />
                                </p-taskboard-column-header>
                                <p-taskboard-column-content>
                                    @for (item of boardColumn.visibleItems; track item.id) {
                                        <p-taskboard-card [item]="item">
                                            <p-taskboard-card-advanced-ui />
                                        </p-taskboard-card>
                                    }
                                </p-taskboard-column-content>
                            </ng-container>
                        </p-taskboard-column>
                    }
                </p-taskboard-content>
            </p-taskboard-root>

            <app-task-editor-dialog [(visible)]="editorVisible" [task]="editingTask()" [columns]="columns" (save)="saveTask($event)" (delete)="deleteTask($event)" />
        </div>
    `
})
export class StandardTaskBoard {
    readonly taskCountChange = output<number>();

    readonly columns = demoColumns;
    readonly tasks = signal<DemoTask[]>(createDemoTasks());
    readonly editorVisible = signal(false);
    readonly editingTask = signal<DemoTask | null>(null);
    readonly taskCount = computed(() => this.tasks().length);

    private readonly board = viewChild.required<TaskBoard<DemoTask>>('board');

    constructor() {
        this.taskCountChange.emit(this.tasks().length);
    }

    openCreate(): void {
        this.editingTask.set(null);
        this.editorVisible.set(true);
    }

    onCardActivate(payload: TaskBoardCardActivatePayload<DemoTask>): void {
        this.editingTask.set(payload.card);
        this.editorVisible.set(true);
    }

    saveTask(value: DemoTaskFormValue): void {
        const existing = this.editingTask();
        const placementChanged = existing && String(existing.columnId) !== String(value.columnId);
        const category = value.category || 'General';
        const task: DemoTask = {
            ...existing,
            ...value,
            id: existing?.id ?? `PUI-${Date.now().toString(36).toUpperCase()}`,
            columnId: String(value.columnId),
            category,
            tags: [category],
            order: !existing || placementChanged ? this.nextOrder(value.columnId) : existing.order
        };

        if (existing) {
            this.board().updateTask(task);
        } else {
            this.board().addTask(task);
        }

        this.taskCountChange.emit(this.tasks().length);
    }

    deleteTask(id: string): void {
        this.board().removeTask(id);
        this.taskCountChange.emit(this.tasks().length);
    }

    private nextOrder(columnId: string | number): number {
        return this.tasks().filter((task) => String(task.columnId) === String(columnId)).length;
    }
}
