// portal/src/lib/financial-year.ts
// Indian financial year: 1 April to 31 March
export function financialYearStart(now = new Date()) {
    const year = now.getMonth() >= 3 ? now.getFullYear() : now.getFullYear() - 1;
    return new Date(Date.UTC(year, 3, 1));
}

export function financialYearLabel(start = financialYearStart()) {
    const y = start.getUTCFullYear();
    return `FY ${y}–${String(y + 1).slice(-2)}`;
}

export function isInFinancialYear(iso: string, start = financialYearStart()) {
    const end = new Date(Date.UTC(start.getUTCFullYear() + 1, 3, 1));
    const d = new Date(iso);
    return d >= start && d < end;
}