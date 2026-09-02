import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { MENTION_MENU_CONTEXT, type AngularMentionMenuContext } from '@primeui/angular-texteditor';
import { sanitizeImageUrl } from '@primeui/texteditor-core/utils';

interface MentionUser {
    id?: number | string;
    name: string;
    image: string;
}

@Component({
    selector: 'mention-list-ui',
    standalone: true,
    template: `
        <div class="flex flex-col py-1 min-w-40">
            @for (user of ctx.items(); track user.id ?? user.name) {
                <button
                    type="button"
                    role="option"
                    class="flex items-center gap-2 px-2.5 py-1.5 text-xs text-slate-700 dark:text-zinc-300 border-0 rounded cursor-pointer text-start hover:bg-slate-100 dark:hover:bg-zinc-700 data-p-focus:bg-slate-100 dark:data-p-focus:bg-zinc-700"
                    (click)="ctx.commands().select(user)"
                >
                    <img [src]="sanitize(user.image)" alt="" class="size-6 rounded-full object-cover" />
                    <span>{{ user.name }}</span>
                </button>
            }
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class MentionListUI {
    readonly ctx = inject(MENTION_MENU_CONTEXT) as AngularMentionMenuContext<MentionUser>;

    sanitize(image: string): string | null {
        return sanitizeImageUrl(image);
    }
}
