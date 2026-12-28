declare global {
    interface Window {
        OpenModal: (e: MouseEvent, modal: string) => void;
        CloseModal: () => void;
        ToggleStartMenu: (e: MouseEvent) => void;
        ToggleGamesMenu: (e: MouseEvent) => void;
        CloseStartMenu: (e: MouseEvent, toCall?: string) => void;
        mousedown: (e: PointerEvent) => void;
    }
}
export {};
