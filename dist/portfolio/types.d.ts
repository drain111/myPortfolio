export type LangCode = "en" | "es";
export interface ProjectPhoto {
    label: string;
    first?: boolean;
    type: "img" | "video" | "game";
    url: string;
}
export interface ProjectLink {
    label: string;
    url: string;
}
export interface ProjectEntry {
    icon: string;
    iconType?: "image" | "fa";
    title: string;
    description: string[];
    photos: ProjectPhoto[];
    links: ProjectLink[];
    shortname: string;
}
export type ProjectsDict = Record<string, ProjectEntry>;
export interface UiStrings {
    professional: string;
    university: string;
    hobbiesPersonal: string;
    aboutMe: string;
    attributions: string;
    games: string;
    minesweeper: string;
    solitaire: string;
    spaceCadet: string;
    startMenuLabel: string;
}
export declare const uiStrings: Record<LangCode, UiStrings>;
