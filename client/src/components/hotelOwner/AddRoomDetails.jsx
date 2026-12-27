import { useState } from "react";
import toast from "react-hot-toast";
import { useAppContext } from "../../context/AppContext";
import axios from "axios";

const AddRoomDetails = () => {
  const amenities = [
    "Free WiFi",
    "Free Breakfast",
    "Room Service",
    "Mountain View",
    "Pool Access",
  ];

  const roomTypes = [
    { id: "single-bed", label: "Single Bed" },
    { id: "double-bed", label: "Double Bed" },
    { id: "luxury-room", label: "Luxury Room" },
    { id: "family-suite", label: "Family Suite" },
  ];

  const [images, setImages] = useState({
    1: null,
    2: null,
    3: null,
    4: null,
  });
  const [loading, setLoading] = useState(false);

  const [inputs, setInputs] = useState({
    roomType: "",
    pricePerNight: 0,
    isAvailable: true,
    amenities: {
      "Free WiFi": false,
      "Free Breakfast": false,
      "Room Service": false,
      "Mountain View": false,
      "Pool Access": false,
    },
  });

  const { getToken, backEndUrl } = useAppContext();

  const handleImageChange = (index, file) => {
    setImages((prev) => ({
      ...prev,
      [index]: { file },
    }));
  };

  const createRoom = async () => {
    if (
      !inputs.roomType ||
      !inputs.pricePerNight ||
      !inputs.amenities ||
      //check if there are at least one image in 'images' array
      // if there are at least one image => true else => false
      !Object.values(images).some((image) => image)
    ) {
      toast.error("Please fill All Data");
      return;
    }
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("roomType", inputs.roomType);
      formData.append("pricePerNight", inputs.pricePerNight);

      // Gets all keys ["Free WiFi" etc]
      let amenities = Object.keys(inputs.amenities);
      // get only keys that are true (selected) “Keep the key only if its value is true.”
      amenities = amenities.filter((key) => inputs.amenities[key]);

      // FormData can only send strings or files It cannot send arrays or objects directly
      // We convert the array to text so FormData can send it correctly.
      formData.append("amenities", JSON.stringify(amenities));

      //“Loop through all image slots → if a slot has an image → send its file.”
      Object.keys(images).forEach((key) => {
        //images[key] →  “give me the value of this key”
        images[key] && formData.append("images", images[key].file);
      });

      const myResponse = await axios.post(
        `${backEndUrl}/api/rooms/create-room`,
        formData,
        {
          headers: {
            "ngrok-skip-browser-warning": "true",
            Authorization: `Bearer ${await getToken()}`,
          },
        },
      );
      // console.log(myResponse.data);

      if (myResponse.data.success) {
        toast.success(myResponse.data.message || "room added successfully");
        setInputs({
          roomType: "",
          pricePerNight: 0,
          amenities: {
            "Free WiFi": false,
            "Free Breakfast": false,
            "Room Service": false,
            "Mountain View": false,
            "Pool Access": false,
          },
        });

        setImages({
          1: null,
          2: null,
          3: null,
          4: null,
        });
      } else {
        toast.error(myResponse.data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const card = "rounded-[20px] bg-white p-6";
  const sectionTitle = "text-lg font-semibold";
  const hint = "mt-1 text-sm text-stone-500";
  const fieldLabel = "block text-sm font-medium text-stone-800";
  const control =
    "mt-2 w-full h-12 rounded-xl border border-stone-200 bg-white px-3.5 text-[15px] text-stone-800 outline-none focus:border-stone-900 transition-colors";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        createRoom();
      }}
      className="mt-8 max-w-4xl flex flex-col gap-4"
    >
      {/* PHOTOS */}
      <section className={card}>
        <h2 className={sectionTitle}>Photos</h2>
        <p className={hint}>Add up to 4 photos. The first one is the cover guests see first.</p>
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {Object.keys(images).map((key, i) => {
            const file = images[key]?.file;
            return (
              <label
                key={key}
                htmlFor={`image-${key}`}
                className={`group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer grid place-items-center transition-colors ${
                  file ? "bg-stone-100" : "border-2 border-dashed border-stone-300 hover:border-stone-900 bg-[#f6f4ef]"
                }`}
              >
                {file ? (
                  <>
                    <img src={URL.createObjectURL(file)} alt={`Room photo ${i + 1}`} className="absolute inset-0 w-full h-full object-cover" />
                    <span className="absolute bottom-2 left-2 px-2 py-1 rounded-lg bg-white/90 text-xs font-medium text-stone-800 opacity-0 group-hover:opacity-100 transition-opacity">
                      Change
                    </span>
                  </>
                ) : (
                  <span className="flex flex-col items-center gap-2 text-stone-500">
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="3" y="3" width="18" height="18" rx="3" />
                      <circle cx="9" cy="9" r="2" />
                      <path d="m21 15-5-5L5 21" />
                    </svg>
                    <span className="text-xs font-medium">{i === 0 ? "Cover photo" : `Photo ${i + 1}`}</span>
                  </span>
                )}

                <input
                  id={`image-${key}`}
                  type="file"
                  className="sr-only"
                  accept="image/*"
                  onChange={(e) => {
                    handleImageChange(key, e.target.files[0]);
                  }}
                />
              </label>
            );
          })}
        </div>
      </section>

      {/* ROOM TYPE & PRICE/NIGHT */}
      <section className={card}>
        <h2 className={sectionTitle}>Details</h2>
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={fieldLabel} htmlFor="roomType">
              Room type
            </label>
            <select
              id="roomType"
              onChange={(e) => setInputs({ ...inputs, roomType: e.target.value })}
              className={`${control} cursor-pointer`}
              value={inputs.roomType}
            >
              <option value="">Select room type</option>
              {roomTypes.map((type) => (
                <option key={type.id} value={type.label}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={fieldLabel} htmlFor="pricePerNight">
              Price per night
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 mt-1 text-stone-500 text-[15px]" aria-hidden="true">
                $
              </span>
              <input
                id="pricePerNight"
                value={inputs.pricePerNight}
                onChange={(e) => setInputs({ ...inputs, pricePerNight: e.target.value })}
                className={`${control} pl-7`}
                type="number"
                min={0}
              />
            </div>
          </div>
        </div>
      </section>

      {/* AMENITIES */}
      <section className={card}>
        <h2 className={sectionTitle}>Amenities</h2>
        <p className={hint}>Pick everything this room includes.</p>
        <div className="mt-5 flex flex-wrap gap-2.5">
          {Object.keys(inputs.amenities).map((amenity, index) => {
            const on = inputs.amenities[amenity];
            return (
              <label
                key={amenity}
                htmlFor={`amenity-${index + 1}`}
                className={`inline-flex items-center gap-2 h-10 px-4 rounded-full border text-sm cursor-pointer transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-stone-900 ${
                  on ? "bg-stone-900 border-stone-900 text-stone-50" : "bg-white border-stone-300 text-stone-700 hover:border-stone-900"
                }`}
              >
                <input
                  className="sr-only"
                  type="checkbox"
                  id={`amenity-${index + 1}`}
                  checked={on}
                  onChange={() =>
                    setInputs({
                      ...inputs,
                      amenities: {
                        ...inputs.amenities,
                        [amenity]: !inputs.amenities[amenity],
                      },
                    })
                  }
                />
                {on && (
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                )}
                {amenity}
              </label>
            );
          })}
        </div>
      </section>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 h-12 px-6 rounded-xl bg-stone-900 text-stone-50 text-[15px] font-medium hover:bg-stone-700 disabled:opacity-60 transition-colors cursor-pointer"
        >
          {loading ? "Adding room…" : "Add room"}
        </button>
      </div>
    </form>
  );
};

export default AddRoomDetails;
