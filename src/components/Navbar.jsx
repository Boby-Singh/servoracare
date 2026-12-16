
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  LayoutDashboard,
  LogOut,
  ChevronDown,
  UserCircle,
  FileText,
} from "lucide-react";
import { useEffect, useState } from "react";

import logo from "../assets/logo.jpeg";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [user, setUser] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();

  // GET USER SAFELY
  const getUser = () => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch (error) {
      console.error("User parsing error:", error);
      return null;
    }
  };

  // LOAD USER AND UPDATE ON ROUTE CHANGE
  useEffect(() => {
    setUser(getUser());
  }, [location.pathname]);

  // DASHBOARD LINK BASED ON ROLE
  const getDashboardLink = () => {
    if (!user) return "/login";

    switch (user.role) {
      case "admin":
        return "/admin";
      case "technician":
        return "/technician";
      default:
        return "/dashboard";
    }
  };

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    setUser(null);
    setProfileOpen(false);
    setMenuOpen(false);

    navigate("/");
  };

  // CLOSE MENUS ON ROUTE CHANGE
  useEffect(() => {
    setMenuOpen(false);
    setProfileOpen(false);
  }, [location.pathname]);

  // NAVIGATION LINKS
  const navLinks = [
    { name: "HOME", path: "/" },
    { name: "SERVICES", path: "/services" },
    { name: "CAREERS", path: "/careers" },
    { name: "ABOUT US", path: "/about" },
    { name: "CONTACT US", path: "/contact" },
    { name: "BLOGS", path: "/blog" },
  ];

  // ACTIVE LINK
  const isActive = (path) => {
    if (path === "/") {
      return location.pathname === "/";
    }

    return (
      location.pathname === path ||
      location.pathname.startsWith(`${path}/`)
    );
  };

  // ADMIN PAGE CHECK
  const isAdminPage = location.pathname.startsWith("/admin");

  // MOBILE MENU / ADMIN SIDEBAR
  const handleMobileMenuClick = () => {
    if (isAdminPage) {
      window.dispatchEvent(new Event("toggle-admin-sidebar"));
    } else {
      setMenuOpen((prev) => !prev);
    }
  };

  // USER INITIAL
  const userInitial =
    user?.name?.trim()?.charAt(0)?.toUpperCase() || "U";

  // NAVIGATION LINK COMPONENT
  const renderNavLinks = (mobile = false) =>
    navLinks.map((link) => (
      <li key={link.path}>
        <Link
          to={link.path}
          aria-current={isActive(link.path) ? "page" : undefined}
          onClick={() => {
            if (mobile) setMenuOpen(false);
          }}
          className={`${
            mobile
              ? "block px-4 py-3 rounded-xl"
              : "relative"
          } text-sm font-semibold tracking-wide transition ${
            isActive(link.path)
              ? mobile
                ? "bg-white text-blue-900"
                : "text-orange-300"
              : mobile
                ? "text-white hover:bg-blue-700 hover:text-orange-300"
                : "text-white hover:text-orange-300"
          }`}
        >
          {link.name}

          {!mobile && isActive(link.path) && (
            <span className="absolute -bottom-2 left-0 right-0 h-0.5 rounded-full bg-orange-400" />
          )}
        </Link>
      </li>
    ));

  return (
    <nav
      className="sticky top-0 z-50 bg-blue-900 text-white shadow-xl"
      aria-label="Main navigation"
    >
      <div className="mx-auto max-w-[1500px] px-4 sm:px-6 lg:px-8">

        {/* NAVBAR TOP */}
        <div className="flex h-20 items-center justify-between">

          {/* LOGO */}
          <Link
            to="/"
            className="flex shrink-0 items-center gap-3"
            aria-label="ServoraCare homepage"
          >
            <img
              src={logo}
              alt="ServoraCare home services logo"
              className="h-14 w-14 rounded-xl object-contain sm:h-16 sm:w-16"
            />

            <div className="hidden sm:block">
              <h1 className="text-2xl font-extrabold leading-none tracking-tight sm:text-3xl">
                ServoraCare
              </h1>

              <p className="mt-1 text-xs font-medium tracking-wider text-orange-300 sm:text-sm">
                Your Home, Our Care
              </p>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <ul className="hidden items-center gap-7 lg:flex">
            {renderNavLinks()}
          </ul>

          {/* DESKTOP USER ACTIONS */}
          <div className="hidden items-center gap-3 lg:flex">

            {!user ? (
              <Link
                to="/login"
                className="rounded-xl border border-white/80 px-5 py-2.5 text-sm font-bold transition hover:bg-white hover:text-blue-900"
              >
                LOGIN
              </Link>
            ) : (
              <>
                {/* DASHBOARD */}
                <Link
                  to={getDashboardLink()}
                  className="flex items-center gap-2 rounded-xl border border-white/80 px-4 py-2.5 text-sm font-bold transition hover:bg-white hover:text-blue-900"
                >
                  <LayoutDashboard size={17} />
                  DASHBOARD
                </Link>

                {/* PROFILE DROPDOWN */}
                <div className="relative">

                  <button
                    type="button"
                    onClick={() => setProfileOpen((prev) => !prev)}
                    aria-expanded={profileOpen}
                    aria-haspopup="true"
                    className="flex items-center gap-2 rounded-xl bg-blue-800 px-3 py-2 transition hover:bg-blue-700"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-500 text-sm font-bold">
                      {userInitial}
                    </div>

                    <div className="max-w-[130px] text-left">
                      <p className="truncate text-sm font-semibold">
                        {user?.name || "User"}
                      </p>

                      <p className="text-[10px] capitalize text-blue-200">
                        {user?.role || "customer"}
                      </p>
                    </div>

                    <ChevronDown
                      size={16}
                      className={`transition ${
                        profileOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* DROPDOWN CONTENT */}
                  {profileOpen && (
                    <div className="absolute right-0 mt-3 w-60 overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-800 shadow-2xl">

                      {/* USER DETAILS */}
                      <div className="border-b border-slate-100 px-4 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-orange-500 font-bold text-white">
                            {userInitial}
                          </div>

                          <div className="min-w-0">
                            <p className="truncate font-bold">
                              {user?.name || "User"}
                            </p>

                            <p className="truncate text-xs text-slate-500">
                              {user?.email || ""}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* DASHBOARD */}
                      <Link
                        to={getDashboardLink()}
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 transition hover:bg-slate-50"
                      >
                        <LayoutDashboard
                          size={18}
                          className="text-blue-700"
                        />
                        <span className="text-sm font-semibold">
                          Dashboard
                        </span>
                      </Link>

                      {/* ADMIN BLOG MANAGEMENT */}
                      {user?.role === "admin" && (
                        <Link
                          to="/admin/blog"
                          onClick={() => setProfileOpen(false)}
                          className="flex items-center gap-3 px-4 py-3 transition hover:bg-slate-50"
                        >
                          <FileText
                            size={18}
                            className="text-orange-500"
                          />
                          <span className="text-sm font-semibold">
                            Blog Management
                          </span>
                        </Link>
                      )}

                      {/* PROFILE */}
                      <button
                        type="button"
                        onClick={() => {
                          setProfileOpen(false);
                          navigate("/profile");
                        }}
                        className="flex w-full items-center gap-3 px-4 py-3 text-left transition hover:bg-slate-50"
                      >
                        <UserCircle
                          size={18}
                          className="text-slate-500"
                        />
                        <span className="text-sm font-semibold">
                          My Profile
                        </span>
                      </button>

                      {/* LOGOUT */}
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 border-t border-slate-100 px-4 py-3 text-left text-red-600 transition hover:bg-red-50"
                      >
                        <LogOut size={18} />
                        <span className="text-sm font-semibold">
                          Logout
                        </span>
                      </button>

                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-800 transition hover:bg-blue-700 lg:hidden"
            onClick={handleMobileMenuClick}
            aria-label={
              isAdminPage
                ? "Toggle admin sidebar"
                : menuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
            }
            aria-expanded={isAdminPage ? undefined : menuOpen}
          >
            {isAdminPage ? (
              <Menu size={27} />
            ) : menuOpen ? (
              <X size={27} />
            ) : (
              <Menu size={27} />
            )}
          </button>

        </div>

        {/* MOBILE NAVIGATION */}
        {menuOpen && !isAdminPage && (
          <div className="pb-5 lg:hidden">
            <div className="rounded-2xl bg-blue-800 p-4 shadow-lg">

              {/* MOBILE USER DETAILS */}
              {user && (
                <div className="mb-4 flex items-center gap-3 rounded-xl bg-blue-700 p-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-orange-500 font-bold">
                    {userInitial}
                  </div>

                  <div className="min-w-0">
                    <p className="truncate font-bold">
                      {user?.name || "User"}
                    </p>

                    <p className="text-xs capitalize text-blue-200">
                      {user?.role || "customer"}
                    </p>
                  </div>
                </div>
              )}

              {/* MOBILE LINKS */}
              <ul className="flex flex-col gap-1">
                {renderNavLinks(true)}
              </ul>

              {/* MOBILE USER ACTIONS */}
              <div className="mt-4 border-t border-blue-700 pt-4">

                {!user ? (
                  <Link
                    to="/login"
                    onClick={() => setMenuOpen(false)}
                    className="block w-full rounded-xl border border-white px-5 py-3 text-center font-bold transition hover:bg-white hover:text-blue-900"
                  >
                    LOGIN
                  </Link>
                ) : (
                  <div className="space-y-3">

                    {/* DASHBOARD */}
                    <Link
                      to={getDashboardLink()}
                      onClick={() => setMenuOpen(false)}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-blue-900 transition hover:bg-blue-50"
                    >
                      <LayoutDashboard size={18} />
                      DASHBOARD
                    </Link>

                    {/* ADMIN BLOG */}
                    {user?.role === "admin" && (
                      <Link
                        to="/admin/blog"
                        onClick={() => setMenuOpen(false)}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-3 font-bold text-white transition hover:bg-orange-600"
                      >
                        <FileText size={18} />
                        BLOG MANAGEMENT
                      </Link>
                    )}

                    {/* PROFILE */}
                    <Link
                      to="/profile"
                      onClick={() => setMenuOpen(false)}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3 font-bold text-white transition hover:bg-blue-600"
                    >
                      <UserCircle size={18} />
                      MY PROFILE
                    </Link>

                    {/* LOGOUT */}
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-500 px-5 py-3 font-bold text-white transition hover:bg-red-600"
                    >
                      <LogOut size={18} />
                      LOGOUT
                    </button>

                  </div>
                )}
              </div>

            </div>
          </div>
        )}

      </div>
    </nav>
  );
}

export default Navbar;
