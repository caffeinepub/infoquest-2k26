import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Registration {
    name: string;
    teamMembers: string;
    event: string;
    phone: string;
    college: string;
}
export interface backendInterface {
    getAllRegistrations(): Promise<Array<Registration>>;
    submitRegistration(name: string, college: string, phone: string, event: string, teamMembers: string): Promise<boolean>;
}
