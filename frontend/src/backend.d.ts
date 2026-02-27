import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface backendInterface {
    addFeedback(name: string, stars: bigint, message: string): Promise<void>;
    getAllFeedback(): Promise<Array<[string, bigint, string, bigint]>>;
    getAverageRating(): Promise<number>;
    getFeedbackCount(): Promise<bigint>;
    getStars(): Promise<Array<bigint>>;
}
