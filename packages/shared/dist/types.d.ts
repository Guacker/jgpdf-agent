export type HealthStatus = "ok";
export interface ApiResponse<T> {
    data: T;
    error?: string;
}
