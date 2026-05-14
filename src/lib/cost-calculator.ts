// Adoption Cost Calculator — cost data and calculation logic

export type PathId =
  | "foster-state"
  | "foster-private"
  | "domestic-agency"
  | "domestic-attorney"
  | "international-india"
  | "international-colombia"
  | "international-bulgaria"
  | "international-south-africa";

export type TaxBracket = "under5k" | "5to15k" | "15to30k" | "over30k";
export type EmployerBenefit = "none" | "small" | "medium" | "large";

export type CalcInputs = {
  path: PathId;
  taxBracket: TaxBracket;
  employerBenefit: EmployerBenefit;
  // Foster-specific
  ageRange?: "infant" | "toddler" | "school" | "teen";
  // Domestic-specific
  crossState?: boolean;
  // International
  isCoupleTravel?: boolean; // Colombia requires both parents for most of stay
};

export type LineItem = {
  label: string;
  low: number;
  high: number;
  note?: string;
};

export type CalcResult = {
  lines: LineItem[];
  totalLow: number;
  totalHigh: number;
  taxCreditYearOne: number; // what you see year one (nonrefundable applied + refundable)
  taxCreditCarryforward: number;
  employerBenefitAmount: number;
  netLow: number;
  netHigh: number;
  monthlySubsidy?: { low: number; high: number }; // foster only
  showOhioGrant: boolean;
};

// ─── Employer benefit amounts ─────────────────────────────────────────────────

const EMPLOYER_AMOUNTS: Record<EmployerBenefit, number> = {
  none: 0,
  small: 3000,
  medium: 7500,
  large: 15000,
};

// ─── Tax credit calculation ───────────────────────────────────────────────────

const TAX_CREDIT_2025 = 17280;
const REFUNDABLE_CAP = 5000;

const TAX_LIABILITY_EST: Record<TaxBracket, number> = {
  under5k: 2500,
  "5to15k": 10000,
  "15to30k": 22000,
  over30k: 30000,
};

function calcTaxCredit(
  creditAmount: number,
  taxBracket: TaxBracket
): { yearOne: number; carryforward: number } {
  const taxLiability = TAX_LIABILITY_EST[taxBracket];
  const capped = Math.min(creditAmount, TAX_CREDIT_2025);
  const nonrefundableApplied = Math.min(taxLiability, capped);
  const remaining = Math.max(0, capped - taxLiability);
  const refundable = Math.min(REFUNDABLE_CAP, remaining);
  const yearOne = nonrefundableApplied + refundable;
  const carryforward = Math.max(0, remaining - refundable);
  return { yearOne, carryforward };
}

// ─── Cost line items by path ──────────────────────────────────────────────────

function fosterState(inputs: CalcInputs): LineItem[] {
  return [
    { label: "Home study", low: 0, high: 500, note: "Usually free through state agency" },
    { label: "Background checks and fingerprinting", low: 50, high: 200 },
    { label: "Home safety modifications", low: 100, high: 500, note: "Smoke detectors, locked medication storage, etc." },
    { label: "Required training", low: 0, high: 0, note: "Provided by the state at no cost" },
    { label: "Court and legal fees at finalization", low: 0, high: 1500, note: "Many states provide a state-paid attorney" },
    { label: "Miscellaneous (travel, supplies)", low: 100, high: 500 },
  ];
}

function fosterPrivate(inputs: CalcInputs): LineItem[] {
  return [
    { label: "Home study (private agency)", low: 1500, high: 3000 },
    { label: "Background checks and fingerprinting", low: 100, high: 300 },
    { label: "Home safety modifications", low: 100, high: 500 },
    { label: "Agency support fees", low: 0, high: 1000, note: "Some private agencies charge a nominal program fee" },
    { label: "Court and legal fees at finalization", low: 300, high: 1500 },
    { label: "Miscellaneous (travel, supplies)", low: 100, high: 500 },
  ];
}

function domesticAgency(inputs: CalcInputs): LineItem[] {
  const lines: LineItem[] = [
    { label: "Home study", low: 1500, high: 3500 },
    { label: "Agency program fee", low: 20000, high: 50000, note: "Gladney: $57,500 flat. American Adoptions: $40K–$85K. Varies widely." },
    { label: "Birth mother expenses", low: 3000, high: 15000, note: "Rent, food, medical, counseling — legal in most states but unregulated in many" },
    { label: "Attorney fees", low: 2500, high: 8000 },
    { label: "Profile book design and printing", low: 400, high: 900 },
    { label: "Post-placement supervision", low: 500, high: 2000 },
    { label: "Travel and lodging", low: 500, high: 5000 },
  ];
  if (inputs.crossState) {
    lines.push({
      label: "ICPC (interstate placement)",
      low: 500,
      high: 3000,
      note: "Required when birth mother is in a different state; includes hotel stay of 3–10 days",
    });
  }
  return lines;
}

function domesticAttorney(inputs: CalcInputs): LineItem[] {
  const lines: LineItem[] = [
    { label: "Home study", low: 1000, high: 2500 },
    { label: "Attorney fees (matching and legal)", low: 5000, high: 15000 },
    { label: "Birth mother expenses", low: 0, high: 8000 },
    { label: "Advertising and networking to find a match", low: 0, high: 5000 },
    { label: "Profile book design and printing", low: 400, high: 900 },
    { label: "Post-placement supervision", low: 400, high: 1000 },
    { label: "Travel and lodging", low: 0, high: 3000 },
  ];
  if (inputs.crossState) {
    lines.push({
      label: "ICPC (interstate placement)",
      low: 500,
      high: 2000,
    });
  }
  return lines;
}

function intlIndia(): LineItem[] {
  return [
    { label: "Home study (Hague-compliant)", low: 2000, high: 4000 },
    { label: "USCIS I-800A filing fee", low: 775, high: 775 },
    { label: "US agency program fee", low: 10000, high: 25000 },
    { label: "CARA government fees (India)", low: 3000, high: 8000 },
    { label: "Dossier authentication and translation", low: 2000, high: 4000 },
    { label: "Travel (one trip, approximately 2–3 weeks)", low: 4000, high: 10000 },
    { label: "Post-adoption reporting (2 years)", low: 1500, high: 4000 },
    { label: "Re-adoption and US legal fees", low: 500, high: 2000 },
  ];
}

function intlColombia(isCoupleTravel: boolean): LineItem[] {
  return [
    { label: "Home study (Hague-compliant)", low: 2000, high: 5000 },
    { label: "USCIS I-800A filing fee", low: 775, high: 775 },
    { label: "US agency program fee", low: 10000, high: 25000 },
    { label: "ICBF and in-country fees (Colombia)", low: 5000, high: 12000 },
    { label: "Dossier authentication and translation", low: 2000, high: 5000 },
    {
      label: isCoupleTravel
        ? "Travel (22–42+ days in Colombia, both parents for most of stay)"
        : "Travel (22–42+ days in Colombia)",
      low: isCoupleTravel ? 10000 : 6000,
      high: isCoupleTravel ? 22000 : 14000,
      note: "Colombia requires the longest in-country stay of any active program",
    },
    { label: "Post-adoption reports (4 reports over 21 months)", low: 1500, high: 4000 },
    { label: "Re-adoption and US legal fees", low: 500, high: 2000 },
  ];
}

function intlBulgaria(): LineItem[] {
  return [
    { label: "Home study (Hague-compliant)", low: 2500, high: 5000 },
    { label: "USCIS I-800A filing fee", low: 775, high: 775 },
    { label: "US agency program fee", low: 10000, high: 25000 },
    { label: "Bulgaria in-country fees", low: 8000, high: 15000 },
    { label: "Dossier authentication and translation", low: 2000, high: 5000 },
    {
      label: "Travel — Trip 1 (6–8 days, both parents required)",
      low: 4000, high: 10000,
    },
    {
      label: "Travel — Trip 2 (9–12 days, 3–6 months after Trip 1)",
      low: 4000, high: 10000,
      note: "Bulgaria requires two separate trips with a gap between them",
    },
    { label: "Post-adoption reports (6 reports over 3 years)", low: 2000, high: 5000 },
    { label: "Re-adoption and US legal fees", low: 500, high: 2000 },
  ];
}

function intlSouthAfrica(): LineItem[] {
  return [
    { label: "Home study", low: 2000, high: 5000 },
    { label: "US agency and legal fees", low: 8000, high: 20000 },
    { label: "South Africa legal and court fees", low: 5000, high: 12000 },
    { label: "Dossier and documentation", low: 1500, high: 4000 },
    {
      label: "Travel (several weeks in South Africa required)",
      low: 5000, high: 14000,
    },
    { label: "Post-adoption supervision and reports", low: 1500, high: 4000 },
    { label: "US re-adoption and legal fees", low: 500, high: 2000 },
  ];
}

// ─── Monthly subsidy estimates for foster ────────────────────────────────────

const FOSTER_SUBSIDY: Record<string, { low: number; high: number }> = {
  infant: { low: 300, high: 600 },
  toddler: { low: 350, high: 650 },
  school: { low: 400, high: 700 },
  teen: { low: 450, high: 750 },
};

// ─── Main calculation ─────────────────────────────────────────────────────────

export function calculate(inputs: CalcInputs): CalcResult {
  let lines: LineItem[];
  let creditEligibleAmount = TAX_CREDIT_2025; // default: assume full credit eligible

  const isFoster = inputs.path.startsWith("foster");

  switch (inputs.path) {
    case "foster-state":   lines = fosterState(inputs); break;
    case "foster-private": lines = fosterPrivate(inputs); break;
    case "domestic-agency":   lines = domesticAgency(inputs); break;
    case "domestic-attorney": lines = domesticAttorney(inputs); break;
    case "international-india":        lines = intlIndia(); break;
    case "international-colombia":     lines = intlColombia(inputs.isCoupleTravel ?? false); break;
    case "international-bulgaria":     lines = intlBulgaria(); break;
    case "international-south-africa": lines = intlSouthAfrica(); break;
    default: lines = [];
  }

  const totalLow = lines.reduce((s, l) => s + l.low, 0);
  const totalHigh = lines.reduce((s, l) => s + l.high, 0);

  // For international, credit is based on actual expenses (not the special needs shortcut)
  // Use midpoint of total as the qualifying expense estimate, capped at $17,280
  if (!isFoster && inputs.path.startsWith("international")) {
    const midpoint = (totalLow + totalHigh) / 2;
    creditEligibleAmount = Math.min(midpoint, TAX_CREDIT_2025);
  }

  const { yearOne: taxCreditYearOne, carryforward: taxCreditCarryforward } =
    calcTaxCredit(creditEligibleAmount, inputs.taxBracket);

  const employerBenefitAmount = EMPLOYER_AMOUNTS[inputs.employerBenefit];

  const totalOffset = taxCreditYearOne + employerBenefitAmount;
  const netLow = Math.max(0, totalLow - totalOffset);
  const netHigh = Math.max(0, totalHigh - totalOffset);

  const monthlySubsidy = isFoster && inputs.ageRange
    ? FOSTER_SUBSIDY[inputs.ageRange]
    : undefined;

  return {
    lines,
    totalLow,
    totalHigh,
    taxCreditYearOne,
    taxCreditCarryforward,
    employerBenefitAmount,
    netLow,
    netHigh,
    monthlySubsidy,
    showOhioGrant: false, // could enable if we add state input
  };
}

export function fmt(n: number) {
  return "$" + n.toLocaleString("en-US");
}
