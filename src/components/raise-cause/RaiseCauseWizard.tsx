// portal/src/components/raise-cause/RaiseCauseWizard.tsx
"use client";

import { useState } from "react";
import { toast } from "sonner";
import { RaiseCauseTabs } from "./RaiseCauseTabs";
import { BasicTab } from "./BasicTab";
import { BeneficiaryTab } from "./BeneficiaryTab";
import { ReferencesTab } from "./ReferencesTab";
import { DocumentsTab } from "./DocumentsTab";
import { KycTab } from "./KycTab";
import { SubmitSuccess } from "./SubmitSuccess";
import { RAISE_CAUSE_STEPS } from "@/constants/raise-cause";
import type {
    BasicDetails,
    BeneficiaryDetails,
    DocumentsValues,
    KycDetails,
    ReferencesDetails,
} from "@/lib/validation/raise-cause.schema";

type RaiseCauseData = {
    basic?: Partial<BasicDetails>;
    beneficiary?: Partial<BeneficiaryDetails>;
    references?: Partial<ReferencesDetails>;
    documents?: DocumentsValues;
    kyc?: Partial<KycDetails> & { consentedAt?: string };
};

const LAST_STEP = RAISE_CAUSE_STEPS.length - 1;

function generateMockCauseId() {
    const n = String(Math.floor(Math.random() * 100000)).padStart(5, "0");
    return `IZ-${new Date().getFullYear()}-${n}`;
}

export function RaiseCauseWizard() {
    const [current, setCurrent] = useState(0);
    const [completed, setCompleted] = useState<number[]>([]);
    const [causeId, setCauseId] = useState<string | null>(null);
    const [data, setData] = useState<RaiseCauseData>({});
    const [submitted, setSubmitted] = useState(false);

    const ensureCauseId = () => {
        const id = causeId ?? generateMockCauseId();
        if (!causeId) setCauseId(id);
        return id;
    };

    const goTo = (index: number) => {
        setCurrent(index);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const back = () => goTo(Math.max(current - 1, 0));

    const markSaved = (index: number) => {
        setCompleted((prev) => (prev.includes(index) ? prev : [...prev, index]));
        goTo(Math.min(index + 1, LAST_STEP));
    };

    const saveStep =
        <K extends keyof RaiseCauseData>(key: K, index: number, label: string) =>
            (values: RaiseCauseData[K]) => {
                const id = ensureCauseId();
                setData((prev) => ({ ...prev, [key]: values }));
                toast.success(`${label} saved`, { description: `Cause ID ${id}` });
                markSaved(index);
            };

    const saveDraft =
        <K extends keyof RaiseCauseData>(key: K) =>
            (values: RaiseCauseData[K]) => {
                const id = ensureCauseId();
                setData((prev) => ({ ...prev, [key]: values }));
                toast.success("Draft saved", { description: `Cause ID ${id}` });
            };

    const submitCause = (values: KycDetails) => {
        const id = ensureCauseId();
        setData((prev) => ({ ...prev, kyc: { ...values, consentedAt: new Date().toISOString() } }));
        setCompleted(RAISE_CAUSE_STEPS.map((_, i) => i));
        setSubmitted(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
        toast.success("Cause submitted", { description: `Cause ID ${id} is now pending review` });
    };

    const reset = () => {
        setCurrent(0);
        setCompleted([]);
        setCauseId(null);
        setData({});
        setSubmitted(false);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
            {!submitted && <RaiseCauseTabs current={current} completed={completed} onSelect={goTo} />}

            <div className="p-6 lg:p-10">
                {submitted && causeId ? (
                    <SubmitSuccess causeId={causeId} onRaiseAnother={reset} />
                ) : (
                    <>
                        {causeId && (
                            <p className="mb-6 inline-flex items-center gap-2 rounded-lg bg-muted px-3 py-1.5 text-sm text-muted-foreground">
                                Cause ID <span className="font-mono font-semibold text-foreground">{causeId}</span>
                            </p>
                        )}

                        {current === 0 && (
                            <BasicTab
                                defaultValues={data.basic}
                                onSave={saveStep("basic", 0, "Basic details")}
                                onSaveDraft={saveDraft("basic")}
                            />
                        )}
                        {current === 1 && (
                            <BeneficiaryTab
                                defaultValues={data.beneficiary}
                                onSave={saveStep("beneficiary", 1, "Beneficiary details")}
                                onSaveDraft={saveDraft("beneficiary")}
                                onBack={back}
                            />
                        )}
                        {current === 2 && (
                            <ReferencesTab
                                defaultValues={data.references}
                                onSave={saveStep("references", 2, "References")}
                                onSaveDraft={saveDraft("references")}
                                onBack={back}
                            />
                        )}
                        {current === 3 && (
                            <DocumentsTab
                                categoryId={data.basic?.categoryId}
                                defaultValues={data.documents}
                                onSave={saveStep("documents", 3, "Documents")}
                                onSaveDraft={saveDraft("documents")}
                                onBack={back}
                            />
                        )}
                        {current === 4 && (
                            <KycTab defaultValues={data.kyc} onSave={submitCause} onSaveDraft={saveDraft("kyc")} onBack={back} />
                        )}
                    </>
                )}
            </div>
        </div>
    );
}