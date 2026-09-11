import { memo } from 'react';

export const SeparatorUI = memo(function SeparatorUI() {
    return <span className="text-editor-toolbar-separator" role="separator" aria-orientation="vertical" />;
});
