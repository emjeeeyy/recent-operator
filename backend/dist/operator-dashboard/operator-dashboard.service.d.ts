import type { SessionPayload } from "../common/session/session.types";
import { SupabaseService } from "../supabase/supabase.service";
export declare class OperatorDashboardService {
    private readonly supabaseService;
    constructor(supabaseService: SupabaseService);
    private findActiveHubId;
    private loadKpiMetrics;
    private loadEarningsMetrics;
    registerManualEntry(session: SessionPayload, trackingNumber: string): Promise<{
        parcel: {
            id: string;
            trackingNumber: string;
            sender: string;
            recipient: string;
            status: string;
            arrivalTime: string;
            storageLocation: string;
        };
    }>;
    getDashboard(session: SessionPayload): Promise<{
        kpis: {
            incomingToday: number;
            currentlyStored: number;
            pickedUpToday: number;
            customersServed: number;
        };
        earnings: {
            totalEarned: number;
            weeklyIncrease: number;
            incentives: number;
            bonusesEarned: number;
        };
        meta: {
            currency: string;
            timeframe: string;
            derivedFrom: string;
        };
    }>;
}
