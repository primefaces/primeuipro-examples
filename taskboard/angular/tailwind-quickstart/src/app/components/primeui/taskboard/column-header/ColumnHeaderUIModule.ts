import { NgModule } from '@angular/core';

import { TaskBoardColumnHeaderMeta, TaskBoardColumnHeaderUI } from './ColumnHeaderUI';

@NgModule({
    imports: [TaskBoardColumnHeaderUI, TaskBoardColumnHeaderMeta],
    exports: [TaskBoardColumnHeaderUI, TaskBoardColumnHeaderMeta]
})
export class TaskBoardColumnHeaderUIModule {}
