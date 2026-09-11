import { useMentionMenuContext } from '@primeui/react-texteditor';
import { sanitizeImageUrl } from '@primeui/texteditor-core/utils';
import { memo } from 'react';

interface MentionUser {
    id?: number | string;
    name: string;
    image: string;
}

export const MentionListUI = memo(function MentionListUI() {
    const { items, commands } = useMentionMenuContext();
    const users = items as MentionUser[];

    return (
        <div role="menu" aria-label="Mentions" className="flex flex-col py-1 min-w-40">
            {users.map((user) => (
                <button
                    key={user.id ?? user.name}
                    type="button"
                    role="option"
                    aria-label={user.name}
                    className="flex items-center gap-2 px-2.5 py-1.5 text-xs text-slate-700 dark:text-zinc-300 border-0 rounded cursor-pointer text-start hover:bg-slate-100 dark:hover:bg-zinc-700 data-p-focus:bg-slate-100 dark:data-p-focus:bg-zinc-700"
                    onClick={() => commands.select(user)}
                >
                    <img src={sanitizeImageUrl(user.image) ?? undefined} alt="" className="size-6 rounded-full object-cover" />
                    <span>{user.name}</span>
                </button>
            ))}
        </div>
    );
});
