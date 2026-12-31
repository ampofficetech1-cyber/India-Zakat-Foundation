export interface ZakatGuideline {
  id: string;
  title: string;
  paragraphs: string[];
}

export const zakatCalculatorIntro = {
  eyebrow: "Zakat Calculator",
  description:
    "Welcome to IndiaZakat’s easy-to-use Zakat Calculator — a tool to help you accurately calculate your annual Zakat liability across all asset types. Simply enter your local gold or silver rate, the values of your cash, investments, and possessions, and we’ll handle the rest — ensuring you fulfill your 2.5% obligation with confidence and clarity. Empower your giving and transform lives with ease.",
  clarificationNote:
    "For any further clarifications or more details on Zakat calculations, kindly contact your local Imam / Mufti.",
} as const;

export const zakatGuidelines: ZakatGuideline[] = [
  {
    id: "due-date",
    title: "Zakat Due Date",
    paragraphs: [
      "As a first step towards ascertaining Zakat liability, please determine your Zakat Due Date. It can be 1st Ramzan, 21st Ramzan, 1st Muharram, or any other convenient date of the lunar calendar. Once fixed, it remains the same year after year. Every year Zakat becomes due on your Zakatable Wealth on that particular Zakat Due Date.",
    ],
  },
  {
    id: "gold-silver",
    title: "Zakat on Gold and Silver",
    paragraphs: [
      "Zakat on gold should be calculated at 2.5% of the market value as on the Zakat Due Date. Zakat is to be paid on silver in pure form or jewellery, utensils, decorative items, and all household items including crockery and cutlery made of silver at 2.5% of prevailing market rates.",
    ],
  },
  {
    id: "cash-bank",
    title: "Zakat on Cash and Bank Balances",
    paragraphs: [
      "Zakat should be paid at 2.5% on all cash balance and bank balances in your savings bank account, current account, or fixed deposit (FD) account on the Zakat Due Date.",
    ],
  },
  {
    id: "loans-given",
    title: "Zakat on Loans & Advances Given",
    paragraphs: [
      "Zakat is payable by you on loans you have given to your friends and relatives. If your loan/advance is doubtful or bad, you may not calculate it as your wealth. You can add it to your wealth upon receipt of this loan/advance.",
    ],
  },
  {
    id: "govt-instruments",
    title: "Zakat on Investment in Govt. Instruments",
    paragraphs: [
      "Zakat is payable on Govt. Bonds, Public Sector Bonds, Private Sector Bonds, Insurance policies, voluntary contributions to Provident Fund, Gratuity amount received, PF Settlement, Commutation of pension received, etc.",
    ],
  },
  {
    id: "landed-property",
    title: "Zakat on Landed Property",
    paragraphs: [
      "Zakat is not payable on a personal residential house even if you have more than one and it is meant for residential purposes only. However, Zakat is payable on the rental income itself after deducting maintenance and other expenses.",
      "If your intention of holding properties is to sell at a future date, or as an investment, then Zakat is payable on the market value of the property. Also, if your intention of holding properties changes in the current year from self-use to business, then you need to pay Zakat on that property value.",
    ],
  },
  {
    id: "business",
    title: "Zakat on Business",
    paragraphs: [
      "If you are a businessman, trader, merchant, or industrialist, undertake valuation of all your inventory — raw materials and finished goods — on the Zakat Due Date. The stock of raw materials must be valued at its landed cost price and stock of finished goods should be valued at market sales price. If you have any bills receivable (sales given on credit), add the same towards calculations.",
      "Similarly, deduct amounts due to your suppliers and deduct loans on stock on the date of calculation. Dead stock and damaged stock should be valued at their scrap or saleable value.",
      "There is no Zakat on factory buildings, plant & machinery, equipment, furniture, and fixtures used in the business. However, Zakat is applicable on products produced in the factory (finished goods value).",
    ],
  },
  {
    id: "partnership",
    title: "Zakat on Partnership Firms",
    paragraphs: [
      "Zakat can be paid either by the firm or separately by each partner. If the firm is not paying and the partner wants to calculate their share, they should take the amount standing to their capital and loan account as per the last balance sheet and add their estimated share of profit till the Zakat Due Date.",
      "This can only be estimated as it is difficult to calculate the exact profit or loss between an accounting year.",
    ],
  },
  {
    id: "agriculture",
    title: "Zakat on Agricultural Products",
    paragraphs: [
      "Zakat is payable on all agricultural produce including fruits, commercially grown flowers, vegetables, and all types of grains at harvest time itself. The passing of one year does not apply to agricultural produce.",
      "If there are two or more crops on the same land per year, Zakat has to be paid as many times on the crop, irrespective of the number of times.",
      "Formula: On crops dependent purely on rainwater, Zakat is 10% of produce. On crops irrigated through canal water, tank water, borewell, or open wells, Zakat is 5% of produce. For crops dependent partly on rainwater and partly on other water, Zakat is 7.5% of produce.",
    ],
  },
  {
    id: "animals",
    title: "Zakat on Animals",
    paragraphs: [
      "Zakat is payable every year on all naturally grazing animals — goats, sheep, camels, cows, and buffaloes — provided the stock exceeds the threshold of Zakat.",
      "Sheep & goats: minimum threshold is 40 (1 sheep due), 121 (2 sheep), 201 (3 sheep), and thereafter 1 extra sheep for each 100.",
      "Cows & buffaloes: minimum threshold is 30 (1 male or female aged 1 year), 40 (1 two-year-old female), 60 (2 one-year-old), 70 (1 one-year-old + 1 two-year-old), 80 (2 two-year-old females), moving up 10 at a time pro rata.",
      "Camels: threshold is 5 (1 sheep over 1 year), 10 (2 sheep), increasing by 1 sheep every 5 camels up to 24. At 25 camels: 1 one-year-old she-camel (or male over 2 years); at 36: 1 two-year-old she-camel; at 46: 1 over 3 years.",
      "Dairies and fisheries are treated as commercial ventures, and the same rules that apply to business apply to them.",
    ],
  },
  {
    id: "liabilities",
    title: "Liabilities Deductions",
    paragraphs: [
      "If you have taken any loans from any person or institution, and have not already deducted them from any of the above sections, you can deduct your payables here. Please be truthful, as Zakat is a sure way of protecting one's wealth when paid regularly and fully.",
      "Loans taken only for Zakatable wealth should be deducted. Cars, houses, etc. are not Zakatable wealth, so loans taken for those purposes are not to be deducted.",
    ],
  },
];
