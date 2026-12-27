import React, { useEffect, useState } from "react";
import HotelCard from "./HotelCard";
import RoomQuickViewModal from "./RoomQuickViewModal";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";
import axios from "axios";

const RecommendedHotels = () => {
  const [recommended, setrecommended] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { navigate, backEndUrl, rooms, searchCities, getToken } =
    useAppContext();

  const filterRooms = (rooms, arr) => {
    return rooms.filter((room) => arr.includes(room.hotel.city)).slice(0, 4);
  };

  const handleQuickView = (room) => {
    setSelectedRoom(room);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedRoom(null), 300);
  };

  const getRecentSearchCities = async () => {
    // Recent searches belong to a signed-in user; visitors get no recommendations
    const token = await getToken();
    if (!token) return;
    try {
      const myResponse = await axios.get(
        `${backEndUrl}/api/user/recent-search`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "true",
          },
        },
      );
      setrecommended(myResponse?.data?.recentSearchedCities || []);
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (!rooms?.length || !recommended?.length) return;
    filterRooms(rooms, recommended);
  }, [rooms, recommended]);

  useEffect(() => {
    getRecentSearchCities();
  }, [searchCities]);

  if (filterRooms(rooms, recommended).length === 0) return null;

  return (
    <div className="mt-28 animate-fade-in">
      {/* Section Header */}
      <div className="flex flex-col items-start text-left gap-3 mb-12">
          <p className="text-xs sm:text-[13px] tracking-[0.22em] uppercase text-stone-600">Based on your searches</p>
        <h2 className="heading text-4xl md:text-5xl text-gray-900">
          Recommended <b>Hotels</b>
        </h2>
        <p className="max-w-2xl text-gray-600 text-lg">
          Handpicked accommodations tailored to your preferences and recent searches
        </p>
      </div>

      {/* Hotels Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filterRooms(rooms, recommended).map((room, index) => (
          <div
            key={room._id}
            className="animate-slide-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <HotelCard room={room} index={index} onQuickView={handleQuickView} />
          </div>
        ))}
      </div>

      {/* Quick View Modal */}
      <RoomQuickViewModal
        room={selectedRoom}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </div>
  );
};

export default RecommendedHotels;
