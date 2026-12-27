import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";
import { useAppContext } from "../../context/AppContext";

const AllRoomsTable = ({ myBooking, setMyBookings }) => {
  const { backEndUrl, getToken } = useAppContext();

  const toggleAvailability = async (id) => {
    //  Update UI immediately
    setMyBookings((prev) =>
      prev.map((room) =>
        room._id === id ? { ...room, isAvailable: !room.isAvailable } : room,
      ),
    );

    try {
      const { data } = await axios.post(
        `${backEndUrl}/api/rooms/toggle-availability`,
        { roomId: id },
        {
          headers: {
            "ngrok-skip-browser-warning": "true",
            Authorization: `Bearer ${await getToken()}`,
          },
        },
      );

      if (!data.success) {
        throw new Error(data.message);
      }

      toast.success(data.message);
    } catch (error) {
      //  Rollback if API fails
      setMyBookings((prev) =>
        prev.map((room) =>
          room._id === id ? { ...room, isAvailable: !room.isAvailable } : room,
        ),
      );

      toast.error(error.message);
    }
  };

  if (myBooking.length === 0) {
    return (
      <div className="py-10 text-center">
        <p className="text-sm text-stone-500">You haven't added any rooms yet.</p>
        <Link to="/owner/add-room" className="mt-3 inline-block text-sm font-medium text-stone-900 underline underline-offset-4">
          Add your first room
        </Link>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto max-h-[600px] overflow-y-auto">
      <table className="w-full min-w-[640px] text-sm border-collapse">
        <thead className="sticky top-0 z-10 bg-white">
          <tr className="text-left text-xs uppercase tracking-[0.06em] text-stone-500">
            <th className="font-semibold pb-3">Room</th>
            <th className="font-semibold pb-3">Amenities</th>
            <th className="font-semibold pb-3 text-right">Price / night</th>
            <th className="font-semibold pb-3 text-right">Available</th>
          </tr>
        </thead>
        <tbody>
          {myBooking.map((item) => (
            <tr key={item._id} className="border-t border-stone-200">
              <td className="py-3.5 pr-4">
                <span className="flex items-center gap-3">
                  {item.images?.[0] ? (
                    <img src={item.images[0]} alt="" className="w-14 h-10 rounded-lg object-cover shrink-0" />
                  ) : (
                    <span className="w-14 h-10 rounded-lg bg-stone-100 shrink-0" aria-hidden="true" />
                  )}
                  <span className="font-medium text-stone-900">{item.roomType}</span>
                </span>
              </td>
              <td className="py-3.5 pr-4">
                <span className="flex flex-wrap gap-1.5">
                  {item.amenities.map((amenity) => (
                    <span key={amenity} className="px-2.5 py-1 rounded-full bg-[#f6f4ef] text-xs text-stone-700">
                      {amenity}
                    </span>
                  ))}
                </span>
              </td>
              <td className="py-3.5 text-right font-semibold">${item.pricePerNight}</td>
              <td className="py-3.5 text-right">
                <button
                  type="button"
                  role="switch"
                  aria-checked={item.isAvailable}
                  aria-label={`${item.roomType} available for booking`}
                  onClick={() => toggleAvailability(item._id)}
                  className={`relative inline-block w-11 h-6 rounded-full transition-colors duration-300 cursor-pointer ${
                    item.isAvailable ? "bg-stone-900" : "bg-stone-300"
                  }`}
                >
                  <span
                    className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform duration-300 ${
                      item.isAvailable ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AllRoomsTable;
