import { NgModule } from '@angular/core';
import { BlockControlsUI } from '../block/BlockControlsUI';
import { BlockMenuUI } from '../block/BlockMenuUI';
import { ColorSubmenuUI as BlockColorSubmenuUI } from '../block/ColorSubmenuUI';
import { SlashMenuUI as BlockSlashMenuUI } from '../block/SlashMenuUI';
import { TurnIntoSubmenuUI as BlockTurnIntoSubmenuUI } from '../block/TurnIntoSubmenuUI';
import { MentionListUI } from '../mention/MentionListUI';
import { NavigatorMenuUI } from '../navigator/NavigatorMenuUI';
import { NavigatorTriggerUI } from '../navigator/NavigatorTriggerUI';
import { AlignmentSubmenuUI } from '../table/AlignmentSubmenuUI';
import { ColorSubmenuUI as TableColorSubmenuUI } from '../table/ColorSubmenuUI';
import { TableCellOptionsUI } from '../table/TableCellOptionsUI';
import { TableCellOptionsSubmenuUI } from '../table/TableCellOptionsSubmenuUI';
import { TableColumnOptionsUI } from '../table/TableColumnOptionsUI';
import { TableColumnOptionsSubmenuUI } from '../table/TableColumnOptionsSubmenuUI';
import { TableControlsUI } from '../table/TableControlsUI';
import { TableRowOptionsUI } from '../table/TableRowOptionsUI';
import { TableRowOptionsSubmenuUI } from '../table/TableRowOptionsSubmenuUI';
import { BackgroundColorUI as ToolbarBackgroundColorUI } from '../toolbar/commands/BackgroundColorUI';
import { BlockquoteUI as ToolbarBlockquoteUI } from '../toolbar/commands/BlockquoteUI';
import { BoldUI as ToolbarBoldUI } from '../toolbar/commands/BoldUI';
import { BulletListUI as ToolbarBulletListUI } from '../toolbar/commands/BulletListUI';
import { CheckListUI as ToolbarCheckListUI } from '../toolbar/commands/CheckListUI';
import { ClearFormattingUI as ToolbarClearFormattingUI } from '../toolbar/commands/ClearFormattingUI';
import { CodeUI as ToolbarCodeUI } from '../toolbar/commands/CodeUI';
import { DocumentUploadUI as ToolbarDocumentUploadUI } from '../toolbar/commands/DocumentUploadUI';
import { FontFamilyUI as ToolbarFontFamilyUI } from '../toolbar/commands/FontFamilyUI';
import { FontSizeUI as ToolbarFontSizeUI } from '../toolbar/commands/FontSizeUI';
import { ForegroundColorUI as ToolbarForegroundColorUI } from '../toolbar/commands/ForegroundColorUI';
import { HeadingUI as ToolbarHeadingUI } from '../toolbar/commands/HeadingUI';
import { HighlightUI as ToolbarHighlightUI } from '../toolbar/commands/HighlightUI';
import { HorizontalRuleUI as ToolbarHorizontalRuleUI } from '../toolbar/commands/HorizontalRuleUI';
import { ImageInsertUI as ToolbarImageInsertUI } from '../toolbar/commands/ImageInsertUI';
import { ImageUploadUI as ToolbarImageUploadUI } from '../toolbar/commands/ImageUploadUI';
import { ItalicUI as ToolbarItalicUI } from '../toolbar/commands/ItalicUI';
import { LinkUI as ToolbarLinkUI } from '../toolbar/commands/LinkUI';
import { OrderedListUI as ToolbarOrderedListUI } from '../toolbar/commands/OrderedListUI';
import { PrintUI as ToolbarPrintUI } from '../toolbar/commands/PrintUI';
import { RedoUI as ToolbarRedoUI } from '../toolbar/commands/RedoUI';
import { SeparatorUI as ToolbarSeparatorUI } from '../toolbar/commands/SeparatorUI';
import { StrikethroughUI as ToolbarStrikethroughUI } from '../toolbar/commands/StrikethroughUI';
import { SubscriptUI as ToolbarSubscriptUI } from '../toolbar/commands/SubscriptUI';
import { SuperscriptUI as ToolbarSuperscriptUI } from '../toolbar/commands/SuperscriptUI';
import { TableUI as ToolbarTableUI } from '../toolbar/commands/TableUI';
import { TextAlignUI as ToolbarTextAlignUI } from '../toolbar/commands/TextAlignUI';
import { TextAlignCenterUI as ToolbarTextAlignCenterUI } from '../toolbar/commands/TextAlignCenterUI';
import { TextAlignJustifyUI as ToolbarTextAlignJustifyUI } from '../toolbar/commands/TextAlignJustifyUI';
import { TextAlignLeftUI as ToolbarTextAlignLeftUI } from '../toolbar/commands/TextAlignLeftUI';
import { TextAlignRightUI as ToolbarTextAlignRightUI } from '../toolbar/commands/TextAlignRightUI';
import { ToggleContextToolbarMoreUI as ToolbarToggleMoreUI } from '../toolbar/commands/ToggleContextToolbarMoreUI';
import { TurnIntoUI as BlockTurnIntoUI } from '../toolbar/commands/TurnIntoUI';
import { UnderlineUI as ToolbarUnderlineUI } from '../toolbar/commands/UnderlineUI';
import { UndoUI as ToolbarUndoUI } from '../toolbar/commands/UndoUI';
import { ContextToolbarUI } from '../toolbar/presets/ContextToolbarUI';
import { ContextToolbarMoreUI } from '../toolbar/presets/ContextToolbarMoreUI';
import { ToolbarUI } from '../toolbar/presets/ToolbarUI';
import { ImageUploadDropzoneUI } from '../upload/ImageUploadDropzoneUI';
import { DocumentUploadDropzoneUI } from '../upload/DocumentUploadDropzoneUI';
import { UploadProgressUI } from '../upload/UploadProgressUI';

const WIDGETS = [
    BlockControlsUI,
    BlockMenuUI,
    BlockColorSubmenuUI,
    BlockSlashMenuUI,
    BlockTurnIntoSubmenuUI,
    MentionListUI,
    NavigatorMenuUI,
    NavigatorTriggerUI,
    AlignmentSubmenuUI,
    TableColorSubmenuUI,
    TableCellOptionsUI,
    TableCellOptionsSubmenuUI,
    TableColumnOptionsUI,
    TableColumnOptionsSubmenuUI,
    TableControlsUI,
    TableRowOptionsUI,
    TableRowOptionsSubmenuUI,
    ToolbarBackgroundColorUI,
    ToolbarBlockquoteUI,
    ToolbarBoldUI,
    ToolbarBulletListUI,
    ToolbarCheckListUI,
    ToolbarClearFormattingUI,
    ToolbarCodeUI,
    ToolbarDocumentUploadUI,
    ToolbarFontFamilyUI,
    ToolbarFontSizeUI,
    ToolbarForegroundColorUI,
    ToolbarHeadingUI,
    ToolbarHighlightUI,
    ToolbarHorizontalRuleUI,
    ToolbarImageInsertUI,
    ToolbarImageUploadUI,
    ToolbarItalicUI,
    ToolbarLinkUI,
    ToolbarOrderedListUI,
    ToolbarPrintUI,
    ToolbarRedoUI,
    ToolbarSeparatorUI,
    ToolbarStrikethroughUI,
    ToolbarSubscriptUI,
    ToolbarSuperscriptUI,
    ToolbarTableUI,
    ToolbarTextAlignUI,
    ToolbarTextAlignCenterUI,
    ToolbarTextAlignJustifyUI,
    ToolbarTextAlignLeftUI,
    ToolbarTextAlignRightUI,
    ToolbarToggleMoreUI,
    BlockTurnIntoUI,
    ToolbarUnderlineUI,
    ToolbarUndoUI,
    ContextToolbarUI,
    ContextToolbarMoreUI,
    ToolbarUI,
    ImageUploadDropzoneUI,
    DocumentUploadDropzoneUI,
    UploadProgressUI
];

@NgModule({
    imports: WIDGETS,
    exports: WIDGETS
})
export class TextEditorUIModule {}
