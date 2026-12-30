export interface GuideResource {
  title: string;
  subtitle: string;
  kind: "video" | "document";
  href: string;
}

export interface HowItWorksFaqItem {
  id: string;
  question: string;
  paragraphs?: string[];
  bullets?: string[];
  numbered?: string[];
  links?: { label: string; href: string; external?: boolean }[];
  bankDetails?: { label: string; value: string }[];
  closing?: string;
}

export interface HowItWorksFaqCategory {
  id: string;
  label: string;
  items: HowItWorksFaqItem[];
}

export const guideResources: GuideResource[] = [
  {
    title: "How to Raise a Cause",
    subtitle: "Step-by-step video walkthrough",
    kind: "video",
    href: "https://youtu.be/AEkg49c_6fc",
  },
  {
    title: "How to Request Withdrawal",
    subtitle: "Disbursement video tutorial",
    kind: "video",
    href: "https://youtu.be/tTRjQNdTCVc",
  },
  {
    title: "How to Raise a Cause",
    subtitle: "Official guideline document (PDF)",
    kind: "document",
    href: "https://drive.google.com/file/d/1xuFdvuxAzjd_qbxvv_XofB18GPrM2TAO/view",
  },
  {
    title: "How to Promote Your Cause",
    subtitle: "Social media & outreach guide (PDF)",
    kind: "document",
    href: "https://drive.google.com/file/d/1-wqkFM4PKoFW9dXfW1AaRc8w3jg03AIl/view?usp=share_link",
  },
];

export const howItWorksFaqCategories: HowItWorksFaqCategory[] = [
  {
    id: "getting-started",
    label: "Getting Started",
    items: [
      {
        id: "what-is-indiazakat",
        question: "What is IndiaZakat.com?",
        paragraphs: [
          "IndiaZakat.com is India's first Zakat-based crowdfunding platform. It seeks to bring Zakat Seekers and Zakat Donors on one transparent platform and aims to liberate Indian Muslims from poverty and illiteracy. It is based on collective Zakat and funding of needy individuals’ specific requirements in Education, Medical Treatment, Livelihood Assistance, Disaster Relief, and other miscellaneous needs.",
          "IndiaZakat.com was launched by Association of Muslim Professionals (AMP) in April 2020. The platform does not charge any fee to either Donors or Seekers for running the platform — it is completely self-funded by AMP Members for all administration and operational expenses.",
          "IndiaZakat.com is entirely volunteer-driven and supported by 200+ AMP Chapters for its robust cause-raising and verification process.",
        ],
      },
      {
        id: "how-indiazakat-works",
        question: "How does IndiaZakat.com work?",
        paragraphs: [
          "IndiaZakat.com connects Zakat Givers to verified Zakat Causes raised by beneficiaries individually or through NGOs. Zakat seekers raise a cause as per procedure, and once the cause meets IndiaZakat’s legal as well as Shariah requirements, it is approved to go live on the platform for Zakat as well as non-Zakat donations.",
        ],
      },
      {
        id: "ngo-requirement",
        question: "Do I have to be an NGO to raise a cause?",
        paragraphs: ["No, both NGOs and individuals can raise causes on IndiaZakat.com."],
      },
      {
        id: "transparency",
        question: "What about transparency?",
        paragraphs: [
          "IndiaZakat.com is a transparent platform. All donations made across causes are reflected on a real-time basis, giving you live updates by the minute.",
          "Additionally, every cause raiser has access to a dedicated dashboard to view the progress of their cause.",
        ],
        links: [
          {
            label: "Check the Live Dashboard",
            href: "https://indiazakat.com/LiveDashboard",
            external: true,
          },
        ],
      },
    ],
  },
  {
    id: "raising-causes",
    label: "Raising & Promoting",
    items: [
      {
        id: "how-to-raise",
        question: "How can I raise a cause?",
        paragraphs: ["It is quite simple. To raise a cause, please follow these steps:"],
        numbered: [
          'Create your account by clicking on "Sign Up".',
          "Activate your user account through the email you receive, then log in with your email ID and password.",
          "Click the Raise a Cause button and enter all required details with supporting documents.",
          "After the cause is raised, due verification of the documents and applicant is carried out by a Cause Manager. If it meets IndiaZakat’s KYC process and Shariah compliance, the cause is approved and made LIVE for donations.",
        ],
        links: [
          {
            label: "Guide: How to Raise a Cause (PDF)",
            href: "https://drive.google.com/file/d/1xuFdvuxAzjd_qbxvv_XofB18GPrM2TAO/view",
            external: true,
          },
          {
            label: "Watch Video Walkthrough",
            href: "https://youtu.be/AEkg49c_6fc",
            external: true,
          },
        ],
      },
      {
        id: "cause-description-format",
        question: "Do I have to write a cause description in a specific format?",
        paragraphs: [
          "It is preferable to follow the recommended format for maximum impact. Please refer to the guideline document on how to write content for a cause.",
        ],
      },
      {
        id: "approval-time",
        question: "How much time does it take for my cause to get approved?",
        bullets: [
          "It may take a minimum of 3 to 7 days or more depending on the cause description and supporting documents submitted.",
          "Post completion of KYC and verification, the cause will be approved and you will receive an email notification.",
          "If you do not respond to our verification team within 3 days, your cause is likely to be rejected.",
        ],
      },
      {
        id: "multiple-causes",
        question: "Can I create multiple causes from my user account?",
        bullets: [
          "As an individual, you can create multiple causes for requirements like Education Fees or Medical Assistance. If raising on behalf of other Zakat beneficiaries, final beneficiary details must be provided and all documents must be authentic.",
          "NGOs can create multiple causes on behalf of different beneficiaries, subject to beneficiary KYC verification and authentic documentation.",
          "If any individual or NGO is found creating causes with fake documents or fake situations, they will be blacklisted and banned for life from creating any cause on IndiaZakat.",
        ],
      },
      {
        id: "personal-id-required",
        question: "Why is personal identification of Zakat Seekers required?",
        paragraphs: [
          "The IndiaZakat team requires personal identification documents of the Zakat Seeker to ensure the seeker is authentic and eligible for Zakat, as well as to fulfill the platform’s legal and Shariah requirements.",
        ],
      },
      {
        id: "check-progress",
        question: "How do I check the amount raised and days remaining for a LIVE cause?",
        paragraphs: ["You can find both on the donation tab provided on your cause page."],
      },
      {
        id: "active-duration",
        question: "How long is my cause active on IndiaZakat.com for donations?",
        paragraphs: [
          "Your cause remains active until the end date entered during creation. The default maximum duration for a cause being live is 45 days, subject to change as per IndiaZakat policy.",
        ],
      },
      {
        id: "edit-active-cause",
        question: "Can I edit my cause while it is active on the website?",
        paragraphs: [
          "No, you cannot edit an active cause directly — only admins can make updates. If additional information needs to be added, please contact your Cause Manager.",
        ],
      },
      {
        id: "raise-for-others",
        question: "Can I raise funds for a friend, relative, or needy person as well?",
        paragraphs: [
          "Yes, you can raise funds for anyone eligible to receive a Zakat donation. Approval will be subject to the standard verification and eligibility conditions.",
        ],
      },
      {
        id: "guidance-team",
        question: "Does IndiaZakat have a dedicated team for guidance to raise a cause?",
        paragraphs: [
          "IndiaZakat.com helps cause raisers with regular training on 'How to promote your cause' and provides an official guideline document for raising a cause.",
          "Once a cause is raised, a dedicated Cause Manager is assigned to support and guide you throughout the entire cause lifecycle.",
        ],
        links: [
          {
            label: "Guide: How to Raise a Cause (PDF)",
            href: "https://drive.google.com/file/d/1xuFdvuxAzjd_qbxvv_XofB18GPrM2TAO/view",
            external: true,
          },
        ],
      },
      {
        id: "promote-cause",
        question: "Does the IndiaZakat team promote my cause?",
        bullets: [
          "IndiaZakat.com encourages cause raisers to promote their own cause and provides regular training on 'How to promote your Cause'. Because this is a crowdfunding platform, active promotion helps reach the required funds.",
          "The cause raiser, Cause Manager, and social media volunteers promote causes systematically across Facebook, Instagram, LinkedIn, and Twitter.",
          "IndiaZakat collects maximum donations through promotions by its volunteer teams. If any cause raiser prefers not to have their cause promoted on social media, they can inform our team and promote it privately among family, relatives, friends, and local groups.",
          "A short video from the cause raiser or beneficiary is especially effective on social media — attach it with the cause link and a clear message.",
        ],
        links: [
          {
            label: "Guide: How to Promote Your Cause (PDF)",
            href: "https://drive.google.com/file/d/1-wqkFM4PKoFW9dXfW1AaRc8w3jg03AIl/view?usp=share_link",
            external: true,
          },
        ],
      },
    ],
  },
  {
    id: "funds-withdrawals",
    label: "Fees & Withdrawals",
    items: [
      {
        id: "request-withdrawal",
        question: "How do I request a funds withdrawal?",
        paragraphs: [
          "Once the cause goal is achieved, completed, or closed as per the due date, go to your account Dashboard → Cause ID → Action → click 'Make Withdrawal'.",
          "Once the request is received, the IndiaZakat team verifies the recipient details. After bank transfer details are submitted, funds are released within 3 to 5 days. Partial withdrawal is also possible based on the beneficiary's necessity.",
        ],
        links: [
          {
            label: "Watch Withdrawal Video Tutorial",
            href: "https://youtu.be/tTRjQNdTCVc",
            external: true,
          },
          {
            label: "Go to My Withdrawals",
            href: "/my-withdrawals",
            external: false,
          },
        ],
      },
      {
        id: "when-withdraw",
        question: "When can I request withdrawal of the raised amount?",
        paragraphs: [
          "Once your fund goal is achieved or your cause is completed as per the due date — even if only a partial amount is raised — you can initiate the withdrawal request.",
        ],
      },
      {
        id: "goal-not-reached",
        question: "What if I don't reach the Zakat fund goal?",
        paragraphs: [
          "Even if your cause doesn't reach the full fund goal, you will still receive the amount raised once the cause duration is completed and you apply for withdrawal as per the process.",
        ],
      },
      {
        id: "direct-to-individual",
        question: "Does the raised amount reach the individual directly?",
        paragraphs: [
          "Once the cause succeeds or ends as per term, the cause raiser can apply for withdrawal. Transfers are initiated as per IndiaZakat.com policy:",
        ],
        bullets: [
          "Education: transferred on behalf of the cause raiser directly into the School / College / Institution account.",
          "Medical: transferred directly into the Hospital / Clinic / Pharmacy account.",
          "Livelihood: transferred directly into the vendor's account from where the material is purchased.",
        ],
        closing:
          "In genuine circumstances where the institution, hospital, or vendor does not provide bank details, the cause raiser must send written communication by email. After verification by AMP teams, IndiaZakat.com transfers the amount directly to the beneficiary subject to approval.",
      },
      {
        id: "fund-limits",
        question: "Are there any fund limits on raised causes?",
        paragraphs: [
          "Limits depend on the cause category and policies set by the Management and Advisory Board of IndiaZakat.com:",
        ],
        numbered: [
          "Education: as per the fee requirement provided by the school, college, or institution.",
          "Medical Assistance & Disaster Relief: no fixed limit, subject to justification with quotations and bills.",
          "Livelihood Assistance: maximum of ₹50,000 (can be increased at management discretion).",
          "Girls' Marriages: maximum of ₹25,000 to cover basic Shariah requirements.",
        ],
        closing:
          "In case of any exceptions, the final amount is at the discretion of the Advisory Board.",
      },
      {
        id: "platform-fees",
        question: "Does IndiaZakat charge any fee for raising a cause?",
        paragraphs: [
          "Unlike other crowdfunding platforms, IndiaZakat.com does not charge any commission or fees to applicants or donors. Operations run fee-sabilillah, and all salary and administrative expenses are completely borne by Association of Muslim Professionals (AMP). 100% of funds received on the platform go to the beneficiaries.",
          "However, the third-party payment gateway deducts an average of 2% (including GST) on each donation before it reaches us, so the beneficiary receives the total funds minus this payment gateway fee.",
        ],
      },
      {
        id: "amount-received",
        question: "How much amount will I receive after my cause gets completed?",
        paragraphs: [
          "100% of the amount collected on the platform is disbursed to the beneficiary, less the payment gateway fee of up to 2.5% (including GST).",
        ],
        links: [
          {
            label: "View Pricing & Payment Policy",
            href: "https://indiazakat.com/Page/PricingRefund",
            external: true,
          },
        ],
      },
      {
        id: "pricing-refund-policy",
        question: "What is the Pricing and Refund Policy of IndiaZakat.com?",
        paragraphs: [
          "IndiaZakat.com does not charge any processing fee to either the donor or the seeker. 100% of the amount collected on the platform (less the ~2% payment gateway fee including GST) is disbursed to the beneficiary. All administrative and operational expenses are covered by AMP.",
        ],
        links: [
          {
            label: "Read full Pricing & Refund Policy",
            href: "https://indiazakat.com/Page/PricingRefund",
            external: true,
          },
        ],
      },
    ],
  },
  {
    id: "donations-tax",
    label: "Donations & Tax",
    items: [
      {
        id: "safe-to-donate",
        question: "Is it safe to donate Zakat online at IndiaZakat.com?",
        paragraphs: [
          "Yes, absolutely. We have integrated a highly protected and automated payment gateway through which you can safely and securely donate your Zakat online.",
        ],
      },
      {
        id: "80g-certificate",
        question: "Will I get an 80G tax exemption certificate for my donations?",
        paragraphs: [
          "Yes, Association of Muslim Professionals (AMP), whose initiative is IndiaZakat.com, provides 80G tax exemption certificates on donations.",
          "Funds donated to IndiaZakat or AMP are tax-exempt (50% as per government norms), and the 80G receipt is provided after submitting your Name, Email ID, and PAN details.",
        ],
      },
      {
        id: "who-can-donate",
        question: "Who can donate on IndiaZakat.com?",
        bullets: [
          "Any Indian citizen from anywhere in the world can donate from an Indian bank account.",
          "An NRI donor can also donate Zakat using any Indian bank account.",
          "You can also donate via direct bank transfer (RTGS / NEFT / IMPS) into our bank account.",
        ],
      },
      {
        id: "nri-donations",
        question: "Can a Non-Resident Indian (NRI) donate on the platform?",
        paragraphs: [
          "IndiaZakat.com accepts donations in Indian Rupees (INR) from Indian nationals only, and only from bank accounts within India. IndiaZakat.com does not accept funds from foreign nationals' bank accounts or cards.",
        ],
      },
      {
        id: "cash-cheque-bank",
        question: "Are cash donations or cheque pickup facilities available?",
        paragraphs: [
          "Cash donations are not accepted. You can donate via bank transfer (RTGS / NEFT / IMPS) directly into our bank account:",
        ],
        bankDetails: [
          { label: "Account Name", value: "Association of Muslim Professionals - IndiaZakat" },
          { label: "Account No.", value: "8345285045" },
          { label: "Bank", value: "Kotak Bank" },
          { label: "Branch", value: "Maratha Mandir, Mumbai Central" },
          { label: "IFSC Code", value: "KKBK0001348" },
          { label: "Account Type", value: "Savings" },
        ],
      },
    ],
  },
];
