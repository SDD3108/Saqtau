import DoctorScope from "@/src/doctor/DoctorScope";
import "@/src/doctor/doctor.css";
export const metadata = { title: "Saqtau Dr", robots: { index: false, follow: false } };
export default function DoctorLayout({children}) { return <DoctorScope>{children}</DoctorScope>; }
