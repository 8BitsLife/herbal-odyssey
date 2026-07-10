import { Suspense, lazy } from "react";
import { createBrowserRouter } from "react-router-dom";
import { App } from "@/app/App";
import { LoadingScreen } from "@/components/ui/LoadingScreen";

const HomePage = lazy(() =>
  import("@/app/routes/Home").then((module) => ({ default: module.HomePage })),
);
const GardenClassicPage = lazy(() =>
  import("@/app/routes/GardenClassic").then((module) => ({
    default: module.GardenClassicPage,
  })),
);
const PlantDetailPage = lazy(() =>
  import("@/app/routes/PlantDetail").then((module) => ({
    default: module.PlantDetailPage,
  })),
);
const SearchPage = lazy(() =>
  import("@/app/routes/Search").then((module) => ({
    default: module.SearchPage,
  })),
);
const CompareSystemsPage = lazy(() =>
  import("@/app/routes/CompareSystems").then((module) => ({
    default: module.CompareSystemsPage,
  })),
);
const IdentifyPlantPage = lazy(() =>
  import("@/app/routes/AITools/IdentifyPlant").then((module) => ({
    default: module.IdentifyPlantPage,
  })),
);
const AskVaidyaPage = lazy(() =>
  import("@/app/routes/AITools/AskVaidya").then((module) => ({
    default: module.AskVaidyaPage,
  })),
);
const QuizPage = lazy(() =>
  import("@/app/routes/LearnAndPlay/Quiz").then((module) => ({
    default: module.QuizPage,
  })),
);
const QuestsPage = lazy(() =>
  import("@/app/routes/LearnAndPlay/Quests").then((module) => ({
    default: module.QuestsPage,
  })),
);
const MyHerbariumPage = lazy(() =>
  import("@/app/routes/LearnAndPlay/MyHerbarium").then((module) => ({
    default: module.MyHerbariumPage,
  })),
);
const AboutPage = lazy(() =>
  import("@/app/routes/About").then((module) => ({
    default: module.AboutPage,
  })),
);
const LoginPage = lazy(() =>
  import("@/app/routes/Auth/Login").then((module) => ({
    default: module.LoginPage,
  })),
);
const SignUpPage = lazy(() =>
  import("@/app/routes/Auth/SignUp").then((module) => ({
    default: module.SignUpPage,
  })),
);
const ThemesPage = lazy(() =>
  import("@/app/routes/Themes").then((module) => ({
    default: module.ThemesPage,
  })),
);
const NotFoundPage = lazy(() =>
  import("@/app/routes/NotFound").then((module) => ({
    default: module.NotFoundPage,
  })),
);

function loadPage(page: JSX.Element) {
  return <Suspense fallback={<LoadingScreen />}>{page}</Suspense>;
}

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: loadPage(<HomePage />) },
      { path: "garden-classic", element: loadPage(<GardenClassicPage />) },
      { path: "plants/:slug", element: loadPage(<PlantDetailPage />) },
      { path: "search", element: loadPage(<SearchPage />) },
      { path: "compare", element: loadPage(<CompareSystemsPage />) },
      { path: "ai-tools/identify", element: loadPage(<IdentifyPlantPage />) },
      { path: "ai-tools/ask-vaidya", element: loadPage(<AskVaidyaPage />) },
      { path: "learn/quiz", element: loadPage(<QuizPage />) },
      { path: "learn/quests", element: loadPage(<QuestsPage />) },
      { path: "learn/herbarium", element: loadPage(<MyHerbariumPage />) },
      { path: "about", element: loadPage(<AboutPage />) },
      { path: "login", element: loadPage(<LoginPage />) },
      { path: "signup", element: loadPage(<SignUpPage />) },
      { path: "themes", element: loadPage(<ThemesPage />) },
      { path: "*", element: loadPage(<NotFoundPage />) },
    ],
  },
]);
