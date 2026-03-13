import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export type Time = bigint;
export interface Asset {
    id: string;
    blob: ExternalBlob;
    name: string;
    mimeType: string;
    timestamp: Time;
    category: Category;
    uploader: Principal;
}
export interface UserProfile {
    name: string;
}
export enum Category {
    inspiration = "inspiration",
    templates = "templates",
    logo = "logo",
    general = "general",
    colors = "colors",
    typography = "typography"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteAsset(id: string): Promise<void>;
    getAllAssets(): Promise<Array<Asset>>;
    getAssetById(id: string): Promise<Asset | null>;
    getAssetsByCategory(category: Category): Promise<Array<Asset>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    uploadAsset(name: string, category: Category, mimeType: string, blob: ExternalBlob): Promise<string>;
}
