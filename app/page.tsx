import { Suspense } from "react";
import HomeScreen from "./ui/home-screen";

export default function HomePage() {
  return (
    <Suspense fallback={<main className="route-loading">Opening Folio…</main>}>
      <HomeScreen />
    </Suspense>
  );
}
