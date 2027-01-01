export interface AchievementReportItem {
  id: string;
  yearNumber: number;
  tabLabel: string;
  badgeLabel: string;
  title: string;
  subtitle: string;
  fileId: string;
}

export const achievementHeroData = {
  eyebrow: "6-Year Impact Archive",
  titlePrefix: "Achievement",
  titleHighlight: "Report",
  description:
    "Explore six years of transparent Zakat crowdfunding, verified causes, and measurable community upliftment across India — watch our journey film and read every annual report below.",
};

export const achievementVideo = {
  title: "IndiaZakat 6-Year Impact Film",
  fileId: "1ctR7I87_XJwd3B2gHQCAl2U2lUHtXqXG",
};

export const achievementReports: AchievementReportItem[] = [
  {
    id: "year-6",
    yearNumber: 6,
    tabLabel: "Year 6",
    badgeLabel: "6th Year",
    title: "Year 6 Achievements",
    subtitle: "6 Years of Trust, Transparency, Transformation & Impact",
    fileId: "1L0ejwigKS_TmkzGkLvpW05s5cuIkxG_V",
  },
  {
    id: "year-5",
    yearNumber: 5,
    tabLabel: "Year 5",
    badgeLabel: "5th Year",
    title: "Year 5 Achievements",
    subtitle: "A Journey of Impact & Hope — Annual Achievement Report",
    fileId: "1Vcs1o-ImQ7S7If7B_C7MvSjPPtewCvnu",
  },
  {
    id: "year-4",
    yearNumber: 4,
    tabLabel: "Year 4",
    badgeLabel: "4th Year",
    title: "Year 4 Achievements",
    subtitle: "4 Years of Impactful Journey across India",
    fileId: "1gBNccnQsVZuvmH9bt3CUV6ruCvf1nSJp",
  },
  {
    id: "year-3",
    yearNumber: 3,
    tabLabel: "Year 3",
    badgeLabel: "3rd Year",
    title: "Year 3 Achievements",
    subtitle: "3 Years of Impactful Journey & Community Support",
    fileId: "1kA3xLiJllJkJnkM-Ye6ISBSW5uTFku3h",
  },
  {
    id: "year-2",
    yearNumber: 2,
    tabLabel: "Year 2",
    badgeLabel: "2nd Year",
    title: "Year 2 Achievements",
    subtitle: "Remarkable Achievements of Year 2",
    fileId: "15yadP0pET3J01ou71D3OiEDrbJnTq5LI",
  },
  {
    id: "year-1",
    yearNumber: 1,
    tabLabel: "Year 1",
    badgeLabel: "1st Year",
    title: "Year 1 Achievements",
    subtitle: "Remarkable Achievements of Year 1",
    fileId: "1C2UaL3MVlRZ6mNjVayYAdOhAbpLpFch8",
  },
];

export function getDrivePreviewUrl(fileId: string) {
  return `https://drive.google.com/file/d/${fileId}/preview`;
}

export function getDriveViewUrl(fileId: string) {
  return `https://drive.google.com/file/d/${fileId}/view?usp=drive_link`;
}

export function getDriveDownloadUrl(fileId: string) {
  return `https://drive.google.com/uc?export=download&id=${fileId}`;
}
