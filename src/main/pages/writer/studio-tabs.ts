export const STUDIO_TABS = [
    { id: 'new', name: '신규 작품 올리기' },
    { id: 'mine', name: '내가 올린 작품' },
] as const;

export type StudioTabId = (typeof STUDIO_TABS)[number]['id'];

export const getTabId = (tabId: StudioTabId) => `studio-tab-${tabId}`;
export const getPanelId = (tabId: StudioTabId) => `studio-panel-${tabId}`;
