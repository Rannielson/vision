export enum ChecklistItemType {
    TEXT = 'TEXT',
    CHECKBOX = 'CHECKBOX',
    FILE = 'FILE',
    DATE = 'DATE'
}

export interface EventTypeChecklistItem {
    id?: string;
    label: string;
    type: ChecklistItemType;
    required: boolean;
    orderIndex: number;
}

export interface EventType {
    id?: string;
    name: string;
    slaDays: number;
    tenantId?: string;
    checklist: EventTypeChecklistItem[];
    createdAt?: string;
    updatedAt?: string;
}
