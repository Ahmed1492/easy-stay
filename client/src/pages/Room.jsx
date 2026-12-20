import { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import RoomImages from "../components/RoomImages";
import RoomDescription from "../components/RoomDescription";
import { useAppContext } from "../context/AppContext";
import { RoomDetailSkeleton } from "../components/SkeletonLoader";

const Room = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { rooms } = useAppContext();

  const [isAvailable, setIsAvailabe] = useState(false);
  const [bookingData, setBookingData] = useState({ checkInDate: "", checkOutDate: "", guests: 1 });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  // Look the room up during render, so there is no extra skeleton frame.
  // undefined = rooms still loading, null = not found
  const room = useMemo(
    () => (rooms.length === 0 ? undefined : rooms.find((r) => r._id === id) || null),
    [id, rooms]
  );

  if (room === undefined) {
    return (
      <div className="min-h-screen bg-gray-50 pt-44 md:pt-52 px-6 md:px-16 lg:px-24 xl:px-48 pb-20">
        <RoomDetailSkeleton />
      </div>
    );
  }

  // rooms loaded but this ID doesn't exist
  if (room === null) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Room Not Found</h2>
          <p className="text-gray-500 text-sm mb-6">This room doesn't exist or has been removed.</p>
          <button onClick={() => navigate(-1)} className="bg-gray-900 text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-gray-700 transition-colors">
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f6f4ef] text-stone-900">
      <div className="pt-44 md:pt-52 pb-24 px-6 md:px-16 lg:px-24 xl:px-48">
        <RoomImages room={room} />
        <RoomDescription
          room={room}
          isAvailable={isAvailable}
          setIsAvailabe={setIsAvailabe}
          bookingData={bookingData}
          setBookingData={setBookingData}
          id={id}
        />
      </div>
    </div>
  );
};

export default Room;
