import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import SideNav from "../../components/hotelOwner/SideNav";
import { useAppContext } from "../../context/AppContext";

const Layout = () => {
  const { isOwner, navigate, user, clerkLoaded, roleLoaded } = useAppContext();

  // Wait until sign-in and the role have loaded, so opening /owner directly
  // doesn't send an owner home before GET /api/user answers
  useEffect(() => {
    if (!clerkLoaded) return;
    if (!user || (roleLoaded && !isOwner)) navigate("/");
  }, [clerkLoaded, user, roleLoaded, isOwner, navigate]);

  if (!isOwner) return null;

  return (
    <div className="min-h-svh bg-[#f6f4ef] text-stone-900 md:flex">
      <SideNav />
      <main className="flex-1 min-w-0">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
