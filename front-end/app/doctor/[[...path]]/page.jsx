import ClinicApp from "@/src/clinic/ClinicApp";
export const metadata = {
  title: "SaqtauDr · Clinic workspace",
  robots: { index: false, follow: false },
};
export default async function Page({ params }) {
  const { path = [] } = await params;
  return <ClinicApp segments={path} />;
}
