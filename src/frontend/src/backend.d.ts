import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface MenuItem {
    id: bigint;
    name: string;
    description: string;
    available: boolean;
    priceRupees: number;
    dietaryTags: Array<DietaryTag>;
    category: MenuCategory;
}
export type ReservationResult = {
    __kind__: "Ok";
    Ok: Reservation;
} | {
    __kind__: "Err";
    Err: string;
};
export interface Reservation {
    id: bigint;
    status: ReservationStatus;
    confirmationCode: string;
    reservationDate: string;
    reservationTime: string;
    specialRequests: string;
    createdAt: bigint;
    guestName: string;
    email: string;
    partySize: bigint;
    phone: string;
}
export interface ReservationRequest {
    reservationDate: string;
    reservationTime: string;
    specialRequests: string;
    guestName: string;
    email: string;
    partySize: bigint;
    phone: string;
}
export enum DietaryTag {
    Spicy = "Spicy",
    DairyFree = "DairyFree",
    GlutenFree = "GlutenFree",
    ContainsNuts = "ContainsNuts",
    Vegetarian = "Vegetarian",
    Vegan = "Vegan"
}
export enum MenuCategory {
    Desserts = "Desserts",
    Sides = "Sides",
    Beverages = "Beverages",
    Mains = "Mains",
    Appetizers = "Appetizers"
}
export enum ReservationStatus {
    Confirmed = "Confirmed",
    Cancelled = "Cancelled",
    Pending = "Pending"
}
export interface backendInterface {
    cancelReservation(code: string): Promise<boolean>;
    getMenu(): Promise<Array<MenuItem>>;
    getMenuByCategory(category: MenuCategory): Promise<Array<MenuItem>>;
    getReservationByCode(code: string): Promise<Reservation | null>;
    isDateTimeAvailable(date: string, time: string): Promise<boolean>;
    listAllReservations(): Promise<Array<Reservation>>;
    makeReservation(req: ReservationRequest): Promise<ReservationResult>;
}
