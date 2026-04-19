import { NavLink, Outlet, useLocation } from "react-router-dom";

const NAV_ITEMS = [
  { to: "/", label: "Home" },
  { to: "/packs", label: "Packs" },
  { to: "/profile", label: "Profile" }
];

export function AppShell() {
  const location = useLocation();
  const isGameplay = location.pathname.includes("/play");

  return (
    <div className={isGameplay ? "app gameplay-app" : "app"}>
      {!isGameplay ? (
        <header className="site-header">
          <NavLink to="/" className="brand-mark">
            <span className="brand-kicker">Widespread</span>
            <span className="brand-title">Games</span>
          </NavLink>
          <nav className="site-nav" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  isActive ? "nav-link is-active" : "nav-link"
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </header>
      ) : null}
      <Outlet />
    </div>
  );
}
