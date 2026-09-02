import { NgModule } from '@angular/core';

import { TaskBoardCardAdvancedUI } from './CardAdvancedUI';
import { TaskBoardCardUI } from './CardUI';

@NgModule({
    imports: [TaskBoardCardUI, TaskBoardCardAdvancedUI],
    exports: [TaskBoardCardUI, TaskBoardCardAdvancedUI]
})
export class TaskBoardCardUIModule {}
