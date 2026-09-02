import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { MENTION_MENU_CONTEXT, type AngularMentionMenuContext } from '@primeui/angular-texteditor';
import { sanitizeImageUrl } from '@primeui/texteditor-core/utils';

interface User {
    id?: number | string;
    name: string;
    image: string;
}

@Component({
    selector: 'mention-list-ui',
    standalone: true,
    template: `
        <div class="text-editor-menu-content">
            @for (user of ctx.items(); track user.id ?? user.name) {
                <button type="button" role="option" class="text-editor-menu-item" (click)="ctx.commands().select(user)">
                    <img [src]="sanitize(user.image)" alt="" style="width: 1.5rem; height: 1.5rem; border-radius: 50%; object-fit: cover;" />
                    <span>{{ user.name }}</span>
                </button>
            }
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class MentionListUI {
    readonly ctx = inject(MENTION_MENU_CONTEXT) as AngularMentionMenuContext<User>;

    sanitize(image: string): string | null {
        return sanitizeImageUrl(image);
    }
}
