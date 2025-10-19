import Allsongs from "@/components/Allsongs";
import FrontendLayout from "../../layouts/FrontendLayout";

export default function Home() {
  return (
    <FrontendLayout>
      <div className="min-h-screen  pt-2 pb-10">
        <Allsongs />
      </div>
    </FrontendLayout>
  );
}
