import { redirect } from "next/navigation";
import MainPageBuilder from "@/src/pageBuilders/MainPageBuilder/MainPageBuilder";
export default function Page() {
  if(process.env.APP_SURFACE == "doctor") redirect("/doctor");
  return <MainPageBuilder />;
}
