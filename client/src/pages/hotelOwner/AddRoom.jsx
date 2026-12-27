import AddRoomDetails from "../../components/hotelOwner/AddRoomDetails";
import OwnerPageHeader from "../../components/hotelOwner/OwnerPageHeader";

const AddRoom = () => {
  return (
    <div className="px-4 py-8 md:px-12 md:py-10">
      <OwnerPageHeader
        light="Add a"
        bold="room"
        description="Add photos, a room type, a nightly price and amenities to list a new room."
      />
      <AddRoomDetails />
    </div>
  );
};

export default AddRoom;
