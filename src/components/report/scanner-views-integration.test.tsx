import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AndroGuardReportView } from "./androguard-report-view.tsx";
import { AdaptiveGenericReportView } from "./adaptive-generic-report-view.tsx";

describe("Comprehensive Scanner Integration Test Matrix", () => {
    describe("AndroGuardReportView Integration", () => {
        const mockAndroGuardData = {
            activities: [
                "com.example.app.MainActivity",
                "com.example.app.SettingsActivity",
            ],
            services: [
                "com.example.app.BackgroundSyncService",
            ],
            receivers: [
                "com.example.app.BootReceiver",
            ],
            providers: [
                "com.example.app.DataProvider",
            ],
            permissions: [
                "android.permission.INTERNET",
                "android.permission.ACCESS_NETWORK_STATE",
            ],
            permissionsImplied: [
                "android.permission.WRITE_EXTERNAL_STORAGE",
            ],
            isSignedV1: true,
            isSignedV2: true,
            isSignedV3: false,
            isValidApk: true,
            mainActivity: "com.example.app.MainActivity",
            appName: "Example App",
            packagename: "com.example.app",
        };

        it("renders AndroGuard component counts and security badges", () => {
            render(<AndroGuardReportView data={mockAndroGuardData} />);

            // KPI counts
            expect(screen.getByText("Activities")).toBeInTheDocument();
            expect(screen.getAllByText("2").length).toBeGreaterThanOrEqual(1);
            expect(screen.getByText("Services")).toBeInTheDocument();
            expect(screen.getByText("1")).toBeInTheDocument(); // 1 service
            expect(screen.getByText("Receivers / Providers")).toBeInTheDocument();
            expect(screen.getByText("Permissions")).toBeInTheDocument();

            // Main activity info
            expect(screen.getByText(/Defined/)).toBeInTheDocument();

            // Signature verification
            expect(screen.getByText(/APK Signature & SDK Compatibility/i)).toBeInTheDocument();
            expect(screen.getByText("Valid APK")).toBeInTheDocument();
            expect(screen.getByText(/V1:\s*Signed/)).toBeInTheDocument();
            expect(screen.getByText(/V2:\s*Signed/)).toBeInTheDocument();
            expect(screen.getByText(/V3:\s*No/)).toBeInTheDocument();
        });

        it("handles empty or partial AndroGuard report gracefully", () => {
            render(<AndroGuardReportView data={{}} />);

            expect(screen.getAllByText("0").length).toBeGreaterThanOrEqual(1);
            expect(screen.getByText(/None/)).toBeInTheDocument();
        });
    });

    describe("AdaptiveGenericReportView Integration", () => {
        it("renders JSON structures for non-standard scanner reports (e.g. Androwarn, Quark)", () => {
            const mockQuarkData = {
                crime_count: 3,
                crimes: [
                    {
                        crime: "Sends SMS to suspicious numbers",
                        confidence: "100%",
                        severity: "high",
                    },
                ],
            };

            render(<AdaptiveGenericReportView data={mockQuarkData} scannerName="QuarkEngine" />);

            expect(screen.getByText(/Dynamic Analysis Payload/i)).toBeInTheDocument();
            expect(screen.getByText(/crime count/i)).toBeInTheDocument();
            expect(screen.getByText(/Sends SMS to suspicious numbers/)).toBeInTheDocument();
        });

        it("renders empty state placeholder when data is null or empty", () => {
            render(<AdaptiveGenericReportView data={{}} scannerName="Androwarn" />);

            expect(screen.getByText("No analysis data returned by this scanner.")).toBeInTheDocument();
        });
    });
});
