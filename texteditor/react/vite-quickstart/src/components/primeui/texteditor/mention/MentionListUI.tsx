import { useMentionMenuContext } from '@primeui/react-texteditor';
import { sanitizeImageUrl } from '@primeui/texteditor-core/utils';
import { memo } from 'react';

interface User {
    id?: number | string;
    name: string;
    image: string;
}

export const MentionListUI = memo(function MentionListUI() {
    const { items, commands } = useMentionMenuContext();
    const users = items as User[];

    return (
        <div role="menu" className="text-editor-menu-content">
            {users.map((user) => (
                <button key={user.id ?? user.name} type="button" role="option" aria-label={user.name} className="text-editor-menu-item" onClick={() => commands.select(user)}>
                    <img src={sanitizeImageUrl(user.image) ?? undefined} alt="" style={{ width: '1.5rem', height: '1.5rem', borderRadius: '50%', objectFit: 'cover' }} />
                    <span>{user.name}</span>
                </button>
            ))}
        </div>
    );
});
