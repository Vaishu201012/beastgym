import CoachProfile from "../components/sections/CoachProfile";
import CoachIntro from "../components/sections/CoachIntro";
import InstagramFeed from "../components/sections/InstagramFeed";
import Footer from "../components/layout/Footer";

export default function CoachDetailPage() {
  return (
    <div>
      <CoachProfile />
      <CoachIntro />
      <InstagramFeed />
      <Footer />
    </div>
  );
}
