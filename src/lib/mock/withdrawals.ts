// portal/src/lib/mock/withdrawals.ts
export type WithdrawalStatus = "Bank Not Verified" | "Pending To Pay" | "Paid" | "Rejected";

export type Withdrawal = {
    requestId: string;
    causeId: string;
    causeTitle: string;
    amount: number;
    requestedOn: string; // ISO
    paidTo: string; // masked bank account
    status: WithdrawalStatus;
    paidOn?: string; // ISO
    utr?: string;
    remarks?: string;
};

export const MOCK_WITHDRAWALS: Withdrawal[] = [
    {
        requestId: "WD-3120",
        causeId: "IZ-2026-00301",
        causeTitle: "Flood relief for families in Nizamabad",
        amount: 126040,
        requestedOn: "2026-12-02T10:30:00Z",
        paidTo: "HDFC Bank ••••7781",
        status: "Pending To Pay",
        remarks: "Bank account verified. Payout scheduled.",
    },
    {
        requestId: "WD-3054",
        causeId: "IZ-2026-00398",
        causeTitle: "Kidney treatment for Mohammed Rafiq",
        amount: 150000,
        requestedOn: "2026-11-28T09:00:00Z",
        paidTo: "Care Hospitals – Axis Bank ••••3309",
        status: "Paid",
        paidOn: "2026-12-05T16:20:00Z",
        utr: "AXISN26339012874",
    },
    {
        requestId: "WD-2210",
        causeId: "IZ-2026-00255",
        causeTitle: "Heart surgery for baby Zoya",
        amount: 100000,
        requestedOn: "2026-07-30T11:00:00Z",
        paidTo: "Rainbow Children's Hospital – ICICI ••••5520",
        status: "Paid",
        paidOn: "2026-08-04T12:45:00Z",
        utr: "ICICN26216004521",
    },
    {
        requestId: "WD-2287",
        causeId: "IZ-2026-00255",
        causeTitle: "Heart surgery for baby Zoya",
        amount: 80000,
        requestedOn: "2026-08-10T08:15:00Z",
        paidTo: "Rainbow Children's Hospital – ICICI ••••5520",
        status: "Paid",
        paidOn: "2026-08-18T10:30:00Z",
        utr: "ICICN26230018840",
    },
    {
        requestId: "WD-2195",
        causeId: "IZ-2026-00255",
        causeTitle: "Heart surgery for baby Zoya",
        amount: 100000,
        requestedOn: "2026-07-25T07:40:00Z",
        paidTo: "Personal account ••••0912",
        status: "Rejected",
        remarks: "Funds can only be paid to the hospital. Please update bank details.",
    },
];