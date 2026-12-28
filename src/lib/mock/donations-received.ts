// portal/src/lib/mock/donations-received.ts
export type ReceivedDonationStatus = "Success" | "Pending" | "Failed" | "Refunded";
export type PaymentMode = "Razorpay" | "Bank Transfer";
export type ReceivedDonationType = "Zakat" | "Sadaqah" | "General Donation";

export type ReceivedDonation = {
    donationId: string;
    causeId: string;
    causeTitle: string;
    donorName: string | null; // null = anonymous
    type: ReceivedDonationType;
    mode: PaymentMode;
    amount: number;
    status: ReceivedDonationStatus;
    donatedOn: string; // ISO
    message?: string;
};

const EDU = { causeId: "IZ-2026-00412", causeTitle: "Help Ayesha complete her B.Tech final year" };
const MED = { causeId: "IZ-2026-00398", causeTitle: "Kidney treatment for Mohammed Rafiq" };
const FLOOD = { causeId: "IZ-2026-00301", causeTitle: "Flood relief for families in Nizamabad" };
const HEART = { causeId: "IZ-2026-00255", causeTitle: "Heart surgery for baby Zoya" };

export const MOCK_DONATIONS_RECEIVED: ReceivedDonation[] = [
    { donationId: "DN-91204", ...EDU, donorName: "Syed Arif", type: "Zakat", mode: "Razorpay", amount: 10000, status: "Success", donatedOn: "2026-12-26T08:20:00Z", message: "May Allah make it easy for you, Ayesha." },
    { donationId: "DN-91188", ...MED, donorName: null, type: "Zakat", mode: "Razorpay", amount: 25000, status: "Success", donatedOn: "2026-12-24T17:45:00Z" },
    { donationId: "DN-91150", ...EDU, donorName: "Farheen Begum", type: "Sadaqah", mode: "Bank Transfer", amount: 5000, status: "Pending", donatedOn: "2026-12-23T10:05:00Z" },
    { donationId: "DN-91102", ...MED, donorName: "Mohammed Zubair", type: "Zakat", mode: "Razorpay", amount: 15000, status: "Success", donatedOn: "2026-12-20T13:30:00Z", message: "Praying for a full recovery." },
    { donationId: "DN-91077", ...EDU, donorName: "Abdul Rahman", type: "General Donation", mode: "Razorpay", amount: 2000, status: "Failed", donatedOn: "2026-12-18T06:12:00Z" },
    { donationId: "DN-91040", ...MED, donorName: "Nusrat Jahan", type: "Sadaqah", mode: "Razorpay", amount: 3000, status: "Success", donatedOn: "2026-12-15T19:00:00Z" },
    { donationId: "DN-90998", ...EDU, donorName: null, type: "Zakat", mode: "Razorpay", amount: 12000, status: "Success", donatedOn: "2026-12-11T09:40:00Z" },
    { donationId: "DN-90951", ...MED, donorName: "Imtiaz Ahmed", type: "Zakat", mode: "Bank Transfer", amount: 45000, status: "Success", donatedOn: "2026-12-06T11:15:00Z" },
    { donationId: "DN-90902", ...EDU, donorName: "Sameena Khan", type: "Zakat", mode: "Razorpay", amount: 8000, status: "Success", donatedOn: "2026-12-02T15:25:00Z", message: "Study well and help others one day." },
    { donationId: "DN-90880", ...MED, donorName: "Khaja Moinuddin", type: "General Donation", mode: "Razorpay", amount: 1500, status: "Refunded", donatedOn: "2026-11-29T07:50:00Z" },
    { donationId: "DN-90811", ...EDU, donorName: "Rizwan Ali", type: "Sadaqah", mode: "Bank Transfer", amount: 10000, status: "Success", donatedOn: "2026-11-24T12:00:00Z" },
    { donationId: "DN-90745", ...FLOOD, donorName: null, type: "Sadaqah", mode: "Razorpay", amount: 20000, status: "Success", donatedOn: "2026-11-20T08:30:00Z" },
    { donationId: "DN-90702", ...FLOOD, donorName: "Hyderabad Welfare Trust", type: "General Donation", mode: "Bank Transfer", amount: 30000, status: "Success", donatedOn: "2026-11-12T10:10:00Z", message: "From all members of the Trust." },
    { donationId: "DN-90655", ...FLOOD, donorName: "Asma Siddiqui", type: "Zakat", mode: "Razorpay", amount: 7500, status: "Success", donatedOn: "2026-10-30T16:45:00Z" },
    { donationId: "DN-89210", ...HEART, donorName: "Tanveer Hussain", type: "Zakat", mode: "Razorpay", amount: 50000, status: "Success", donatedOn: "2026-07-21T09:00:00Z", message: "Get well soon, Zoya." },
    { donationId: "DN-89102", ...HEART, donorName: null, type: "Zakat", mode: "Bank Transfer", amount: 25000, status: "Success", donatedOn: "2026-07-10T14:20:00Z" },
];