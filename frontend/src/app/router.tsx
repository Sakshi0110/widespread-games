import { createBrowserRouter } from "react-router-dom";
import { AppShell } from "./AppShell";
import { HomePage } from "features/packs/HomePage";
import { PacksPage } from "features/packs/PacksPage";
import { PlayPage } from "features/game/PlayPage";
import { LeaderboardPage } from "features/leaderboard/LeaderboardPage";
import { ProfilePage } from "features/profile/ProfilePage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppShell />,
    children: [
      {
        index: true,
        element: <HomePage />
      },
      {
        path: "packs",
        element: <PacksPage />
      },
      {
        path: "packs/:packId/play",
        element: <PlayPage />
      },
      {
        path: "packs/:packId/leaderboard",
        element: <LeaderboardPage />
      },
      {
        path: "profile",
        element: <ProfilePage />
      }
    ]
  }
]);
