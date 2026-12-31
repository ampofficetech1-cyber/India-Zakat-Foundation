export type NisabBasis = "gold" | "silver";

export const GOLD_NISAB_GRAMS = 87.48; // 7.5 tolas
export const SILVER_NISAB_GRAMS = 612.36; // 52.5 tolas
export const ZAKAT_RATE = 0.025;
export const MAX_ZAKAT_INPUT = 1e12; // ₹1 lakh crore cap prevents Infinity/layout overflow

export interface ZakatInputs {
  nisabBasis: NisabBasis;
  goldRate22k: number;
  silverRatePerGram: number;

  // Gold
  gold24kGrams: number;
  gold24kRate: number;
  gold22kGrams: number;
  gold22kRate: number;
  gold18kGrams: number;
  gold18kRate: number;
  otherGoldValue: number;

  // Precious Stones
  preciousStonesValue: number;

  // Silver
  silverGrams: number;
  silverRateOverride: number;

  // Cash & Bank
  cashInHand: number;
  cashInSavings: number;
  cashInCurrent: number;
  cashInFd: number;

  // Landed Property
  investmentPropertyValue: number;
  plotsForSaleValue: number;
  netRentalIncome: number;

  // Investments, Advances & Deposits
  loansReceivable: number;
  govtPsuBonds: number;
  insurancePaid: number;
  sharesMutualFunds: number;
  govtSecurityDeposits: number;
  privateChits: number;
  postalSavings: number;
  otherWealth: number;

  // Business
  saleableStock: number;
  damagedStock: number;
  creditSalesReceivable: number;
  supplierPayables: number;
  badDebts: number;

  // Partnership Firms
  partnerCapital: number;
  partnerLoanToFirm: number;
  partnerWithdrawals: number;
  partnerAccumulatedProfit: number;

  // Agricultural Produce (Ushr: 10% / 5% / 7.5%)
  agriRainFedValue: number;
  agriArtificialValue: number;
  agriMixedValue: number;

  // Grazing Animals (headcount)
  sheepGoatsCount: number;
  cowsBuffaloesCount: number;
  camelsCount: number;

  // Deductions & Advance Zakat
  loansFromFriends: number;
  loansFromBanks: number;
  advanceZakatPaid: number;
}

export const INITIAL_ZAKAT_INPUTS: ZakatInputs = {
  nisabBasis: "gold",
  goldRate22k: 0,
  silverRatePerGram: 0,

  gold24kGrams: 0,
  gold24kRate: 0,
  gold22kGrams: 0,
  gold22kRate: 0,
  gold18kGrams: 0,
  gold18kRate: 0,
  otherGoldValue: 0,

  preciousStonesValue: 0,

  silverGrams: 0,
  silverRateOverride: 0,

  cashInHand: 0,
  cashInSavings: 0,
  cashInCurrent: 0,
  cashInFd: 0,

  investmentPropertyValue: 0,
  plotsForSaleValue: 0,
  netRentalIncome: 0,

  loansReceivable: 0,
  govtPsuBonds: 0,
  insurancePaid: 0,
  sharesMutualFunds: 0,
  govtSecurityDeposits: 0,
  privateChits: 0,
  postalSavings: 0,
  otherWealth: 0,

  saleableStock: 0,
  damagedStock: 0,
  creditSalesReceivable: 0,
  supplierPayables: 0,
  badDebts: 0,

  partnerCapital: 0,
  partnerLoanToFirm: 0,
  partnerWithdrawals: 0,
  partnerAccumulatedProfit: 0,

  agriRainFedValue: 0,
  agriArtificialValue: 0,
  agriMixedValue: 0,

  sheepGoatsCount: 0,
  cowsBuffaloesCount: 0,
  camelsCount: 0,

  loansFromFriends: 0,
  loansFromBanks: 0,
  advanceZakatPaid: 0,
};

export interface LivestockDue {
  category: string;
  due: string;
}

export interface ZakatResult {
  subtotals: {
    gold: number;
    preciousStones: number;
    silver: number;
    cash: number;
    property: number;
    investments: number;
    business: number;
    partnership: number;
    deductions: number;
  };
  totalAssets: number;
  totalLiabilities: number;
  netZakatableWealth: number;
  nisabThreshold: number;
  hasNisabRate: boolean;
  isAboveNisab: boolean;
  standardZakat: number;
  agriculturalZakat: number;
  advanceZakatPaid: number;
  totalZakatPayable: number;
  livestockDue: LivestockDue[];
}

const pos = (v: number): number =>
  Number.isFinite(v) && v > 0 ? Math.min(v, MAX_ZAKAT_INPUT) : 0;

/** Compute grazing animal Zakat slabs as documented in Zakat Calculator.docx. */
export function calculateLivestockZakat(
  sheepGoats: number,
  cowsBuffaloes: number,
  camels: number
): LivestockDue[] {
  const results: LivestockDue[] = [];
  const sg = Math.floor(pos(sheepGoats));
  const cb = Math.floor(pos(cowsBuffaloes));
  const cm = Math.floor(pos(camels));

  // Sheep & Goats: 40–120 => 1, 121–200 => 2, 201–399 => 3, then +1 per 100 from 400
  if (sg >= 40) {
    let count = 1;
    if (sg >= 400) count = Math.floor(sg / 100);
    else if (sg >= 201) count = 3;
    else if (sg >= 121) count = 2;
    results.push({
      category: "Sheep & Goats",
      due: `${count} ${count === 1 ? "sheep / goat" : "sheep / goats"}`,
    });
  }

  // Cows & Buffaloes: 30–39 => 1 (1-yr), 40–59 => 1 (2-yr), 60+ => combinations of 30s (1-yr) & 40s (2-yr)
  if (cb >= 30) {
    if (cb < 40) {
      results.push({ category: "Cows & Buffaloes", due: "1 calf (1 year old)" });
    } else if (cb < 60) {
      results.push({ category: "Cows & Buffaloes", due: "1 female cow/buffalo (2 years old)" });
    } else {
      // Decompose into multiples of 30 (tabi', 1-yr) and 40 (musinnah, 2-yr)
      let twoYr = 0;
      let oneYr = 0;
      const units = Math.floor(cb / 10);
      for (let m = Math.floor(units / 4); m >= 0; m--) {
        const rem = units - m * 4;
        if (rem % 3 === 0) {
          twoYr = m;
          oneYr = rem / 3;
          break;
        }
      }
      const parts: string[] = [];
      if (oneYr > 0) parts.push(`${oneYr} (1-year-old)`);
      if (twoYr > 0) parts.push(`${twoYr} (2-year-old female)`);
      results.push({
        category: "Cows & Buffaloes",
        due: parts.join(" + ") || "Consult a Mufti for exact slab",
      });
    }
  }

  // Camels: 5–24 => 1 sheep per 5; 25–35 => 1 (1-yr she-camel); 36–45 => 1 (2-yr); 46+ => 1 (3-yr+)
  if (cm >= 5) {
    let due: string;
    if (cm < 25) {
      const sheepCount = Math.floor(cm / 5);
      due = `${sheepCount} ${sheepCount === 1 ? "sheep" : "sheep"} (over 1 year old)`;
    } else if (cm <= 35) {
      due = "1 she-camel (1 year old) or 1 male camel (over 2 years)";
    } else if (cm <= 45) {
      due = "1 she-camel (2 years old)";
    } else if (cm <= 60) {
      due = "1 she-camel (3 years old)";
    } else {
      due = "Consult a Mufti for 61+ camel slabs";
    }
    results.push({ category: "Camels", due });
  }

  return results;
}

export function calculateZakat(raw: ZakatInputs): ZakatResult {
  const rate22k = pos(raw.goldRate22k);
  const silverBaseRate = pos(raw.silverRatePerGram);

  // Use section-specific rate if entered, otherwise fall back to the top metal rate
  const effective22kRate = pos(raw.gold22kRate) || rate22k;
  const effective24kRate = pos(raw.gold24kRate);
  const effective18kRate = pos(raw.gold18kRate);
  const effectiveSilverRate = pos(raw.silverRateOverride) || silverBaseRate;

  const gold =
    pos(raw.gold24kGrams) * effective24kRate +
    pos(raw.gold22kGrams) * effective22kRate +
    pos(raw.gold18kGrams) * effective18kRate +
    pos(raw.otherGoldValue);

  const preciousStones = pos(raw.preciousStonesValue);
  const silver = pos(raw.silverGrams) * effectiveSilverRate;

  const cash =
    pos(raw.cashInHand) +
    pos(raw.cashInSavings) +
    pos(raw.cashInCurrent) +
    pos(raw.cashInFd);

  const property =
    pos(raw.investmentPropertyValue) +
    pos(raw.plotsForSaleValue) +
    pos(raw.netRentalIncome);

  const investments =
    pos(raw.loansReceivable) +
    pos(raw.govtPsuBonds) +
    pos(raw.insurancePaid) +
    pos(raw.sharesMutualFunds) +
    pos(raw.govtSecurityDeposits) +
    pos(raw.privateChits) +
    pos(raw.postalSavings) +
    pos(raw.otherWealth);

  // Fixed legacy bug: supplier payables & bad debts are DEDUCTED from business stock, not added.
  const business = Math.max(
    0,
    pos(raw.saleableStock) +
      pos(raw.damagedStock) +
      pos(raw.creditSalesReceivable) -
      pos(raw.supplierPayables) -
      pos(raw.badDebts)
  );

  // Partnership net share: capital + loan to firm + profit - withdrawals
  const partnership = Math.max(
    0,
    pos(raw.partnerCapital) +
      pos(raw.partnerLoanToFirm) +
      pos(raw.partnerAccumulatedProfit) -
      pos(raw.partnerWithdrawals)
  );

  const totalAssets =
    gold + preciousStones + silver + cash + property + investments + business + partnership;

  // Deductible liabilities (exclude advance Zakat — that subtracts from Zakat Payable, not wealth)
  const totalLiabilities = pos(raw.loansFromFriends) + pos(raw.loansFromBanks);
  const netZakatableWealth = Math.max(0, totalAssets - totalLiabilities);

  const activeMetalRate = raw.nisabBasis === "gold" ? rate22k : silverBaseRate;
  const nisabGrams = raw.nisabBasis === "gold" ? GOLD_NISAB_GRAMS : SILVER_NISAB_GRAMS;
  const hasNisabRate = activeMetalRate > 0;
  const nisabThreshold = hasNisabRate ? nisabGrams * activeMetalRate : 0;

  const isAboveNisab = hasNisabRate && netZakatableWealth >= nisabThreshold && netZakatableWealth > 0;
  const standardZakat = isAboveNisab ? netZakatableWealth * ZAKAT_RATE : 0;

  // Fixed legacy bug: agricultural produce uses 10% (rain-fed), 5% (irrigated), 7.5% (mixed)
  const agriculturalZakat =
    pos(raw.agriRainFedValue) * 0.1 +
    pos(raw.agriArtificialValue) * 0.05 +
    pos(raw.agriMixedValue) * 0.075;

  // Fixed legacy bug: advance Zakat paid reduces Zakat Payable directly
  const advanceZakatPaid = pos(raw.advanceZakatPaid);
  const totalZakatPayable = Math.max(0, standardZakat + agriculturalZakat - advanceZakatPaid);

  const livestockDue = calculateLivestockZakat(
    raw.sheepGoatsCount,
    raw.cowsBuffaloesCount,
    raw.camelsCount
  );

  return {
    subtotals: {
      gold,
      preciousStones,
      silver,
      cash,
      property,
      investments,
      business,
      partnership,
      deductions: totalLiabilities,
    },
    totalAssets,
    totalLiabilities,
    netZakatableWealth,
    nisabThreshold,
    hasNisabRate,
    isAboveNisab,
    standardZakat,
    agriculturalZakat,
    advanceZakatPaid,
    totalZakatPayable,
    livestockDue,
  };
}
