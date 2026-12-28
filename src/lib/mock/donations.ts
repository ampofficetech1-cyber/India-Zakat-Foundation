// portal/src/lib/mock/donations.ts
export type DonationType = "Zakat" | "Sadaqah" | "General Donation";

export type MyDonation = {
    donationId: string;
    causeId: string;
    causeTitle: string;
    categoryId: string;
    amount: number;
    type: DonationType;
    donatedOn: string; // ISO
    receiptNo: string;
    anonymous: boolean;
};

export const MOCK_MY_DONATIONS: MyDonation[] = [
    {
        donationId: "DN-90412",
        causeId: "IZ-2026-00405",
        causeTitle: "Dialysis support for Imran Pasha",
        categoryId: "2",
        amount: 5000,
        type: "Zakat",
        donatedOn: "2026-12-22T09:12:00Z",
        receiptNo: "IZR-26-11842",
        anonymous: false,
    },
    {
        donationId: "DN-90233",
        causeId: "IZ-2026-00377",
        causeTitle: "Hostel fees for Sana – MBBS 2nd year",
        categoryId: "1",
        amount: 10000,
        type: "Zakat",
        donatedOn: "2026-12-08T14:40:00Z",
        receiptNo: "IZR-26-11610",
        anonymous: true,
    },
    {
        donationId: "DN-89811",
        causeId: "IZ-2026-00360",
        causeTitle: "Winter blankets for families in Old City",
        categoryId: "6",
        amount: 2000,
        type: "Sadaqah",
        donatedOn: "2026-11-19T07:05:00Z",
        receiptNo: "IZR-26-11102",
        anonymous: false,
    },
    {
        donationId: "DN-88902",
        causeId: "IZ-2026-00318",
        causeTitle: "Small grocery shop for Rehana",
        categoryId: "3",
        amount: 3500,
        type: "General Donation",
        donatedOn: "2026-10-02T11:30:00Z",
        receiptNo: "IZR-26-10088",
        anonymous: false,
    },
    {
        donationId: "DN-87110",
        causeId: "IZ-2026-00244",
        causeTitle: "Orphan education fund – Mission 10K",
        categoryId: "4",
        amount: 7500,
        type: "Zakat",
        donatedOn: "2026-04-12T06:45:00Z",
        receiptNo: "IZR-26-08214",
        anonymous: false,
    },
    {
        donationId: "DN-84021",
        causeId: "IZ-2025-01912",
        causeTitle: "Cataract surgery for Abdul Qadir",
        categoryId: "2",
        amount: 4000,
        type: "Sadaqah",
        donatedOn: "2026-02-20T10:00:00Z",
        receiptNo: "IZR-25-21455",
        anonymous: false,
    },
    {
        donationId: "DN-81530",
        causeId: "IZ-2025-01701",
        causeTitle: "Nikah support for Shabnam",
        categoryId: "5",
        amount: 6000,
        type: "Zakat",
        donatedOn: "2025-11-04T08:30:00Z",
        receiptNo: "IZR-25-19020",
        anonymous: true,
    },
    {
        donationId: "DN-80112",
        causeId: "IZ-2025-01544",
        causeTitle: "Diploma fees for Arshad – Polytechnic",
        categoryId: "1",
        amount: 2500,
        type: "General Donation",
        donatedOn: "2025-09-15T12:10:00Z",
        receiptNo: "IZR-25-17788",
        anonymous: false,
    },
];