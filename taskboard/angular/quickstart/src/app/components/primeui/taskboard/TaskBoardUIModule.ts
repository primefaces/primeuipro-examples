import { NgModule } from '@angular/core';

import { TaskBoardCardUIModule } from './card/CardUIModule';
import { TaskBoardColumnHeaderUIModule } from './column-header/ColumnHeaderUIModule';
import { TaskBoardSwimlaneColumnHeaderUIModule } from './swimlane-column-header/SwimlaneColumnHeaderUIModule';
import { TaskBoardSwimlaneHeaderUIModule } from './swimlane-header/SwimlaneHeaderUIModule';

@NgModule({
    imports: [TaskBoardCardUIModule, TaskBoardColumnHeaderUIModule, TaskBoardSwimlaneHeaderUIModule, TaskBoardSwimlaneColumnHeaderUIModule],
    exports: [TaskBoardCardUIModule, TaskBoardColumnHeaderUIModule, TaskBoardSwimlaneHeaderUIModule, TaskBoardSwimlaneColumnHeaderUIModule]
})
export class TaskBoardUIModule {}
