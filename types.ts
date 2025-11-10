export type ContentType = 'checklist' | 'template' | 'tool' | 'contact_tool' | 'clause_list';

export interface ChecklistItem {
  text: string;
  subtext?: string;
}

export interface TemplateItem {
  title: string;
  subject?: string;
  body: string;
}

export interface ClauseItem {
  title: string;
  body: string;
}

export interface ContentTab {
  title: string;
  type: ContentType;
  toolName?: string;
  items?: (ChecklistItem | TemplateItem | ClauseItem)[];
}

export interface Bonus {
  title: string;
  category: string;
  features: string[];
  detailedContent: ContentTab[];
}
