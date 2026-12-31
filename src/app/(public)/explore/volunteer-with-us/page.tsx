import {
  InternshipBanner,
  VolunteerHero,
  VolunteerRoles,
} from "@/components/sections/volunteer/volunteer-sections";

export const metadata = {
  title: "Volunteer with Us",
  description:
    "Join IndiaZakat's volunteer team or apply for the IZC Summer Internship — help raise causes, verify applicants locally, and promote verified causes.",
};

export default function VolunteerWithUsPage() {
  return (
    <>
      <VolunteerHero />
      <VolunteerRoles />
      <InternshipBanner />
    </>
  );
}
