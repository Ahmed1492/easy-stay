import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AllRoomsTable from "../../components/hotelOwner/AllRoomsTable";
import OwnerPageHeader from "../../components/hotelOwner/OwnerPageHeader";
import { useAppContext } from "../../context/AppContext";
import axios from "axios";
import toast from "react-hot-toast";

const ListRoom = () => {
  const { backEndUrl, getToken, user } = useAppContext();
  const [myBooking, setMyBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchHotelRooms = async () => {
    try {
      const myResponse = await axios.get(
        `${backEndUrl}/api/rooms/owner-rooms`,
        {
          headers: {
            "ngrok-skip-browser-warning": "true",
            Authorization: `Bearer ${await getToken()}`,
          },
        },
      );
      setMyBookings(myResponse.data.rooms);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!user) return;
    fetchHotelRooms();
  }, [user]);

  const available = myBooking.filter((r) => r.isAvailable).length;

  return (
    <div className="px-4 py-8 md:px-12 md:py-10">
      <OwnerPageHeader
        light="Your"
        bold="rooms"
        description="See all your rooms and switch them on or off for booking."
        action={
          <Link
            to="/owner/add-room"
            className="inline-flex items-center gap-2 h-11 px-4.5 rounded-xl bg-stone-900 text-stone-50 text-sm font-medium hover:bg-stone-700 transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
              <path d="M12 5v14M5 12h14" />
            </svg>
            Add room
          </Link>
        }
      />

      <section className="mt-8 rounded-[20px] bg-white p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-semibold">All rooms</h2>
          {!loading && (
            <span className="text-sm text-stone-500">
              {available} of {myBooking.length} available
            </span>
          )}
        </div>
        {loading ? (
          <p className="py-10 text-center text-sm text-stone-500">Loading rooms…</p>
        ) : (
          <AllRoomsTable
            myBooking={myBooking}
            setMyBookings={setMyBookings}
            fetchHotelRooms={fetchHotelRooms}
          />
        )}
      </section>
    </div>
  );
};

export default ListRoom;
