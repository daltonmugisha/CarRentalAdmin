import { useState } from "react";
import { Check } from "lucide-react";
import { useHotel } from "../context/HotelContext"; // Import the context
import { X } from "lucide-react";
import { FaCheck } from "react-icons/fa";



const BookingSelection = () => {
  const { selectedHotel } = useHotel(); // Get hotel from context
  const [step, setStep] = useState(2);
  const [isStepTwoCompleted, setIsStepTwoCompleted] = useState(false);
  const [bookingFor, setBookingFor] = useState("");
  const [otherPersonName, setOtherPersonName] = useState("");
  const [open, setOpen] = useState(false);

  // State for check-in, check-out, and checkboxes
  const [checkInDate, setCheckInDate] = useState("");
  const [checkOutDate, setCheckOutDate] = useState("");
  const [checked1, setChecked1] = useState(false);
  const [checked2, setChecked2] = useState(false);

  // Handle next step validation
  const handleNext = () => {
    if (step === 2) {
      // Ensure a hotel is selected before proceeding
      if (!selectedHotel) {
        alert("Please select a hotel before proceeding.");
        return;
      }

      // Ensure user selected who they are booking for
      if (!bookingFor) {
        alert("Please select who you're booking for.");
        return;
      }

      // Move to step 3
      setIsStepTwoCompleted(true);
      setStep(3);
    }
  };

  // Handle back button
  const handleBack = () => {
    if (step > 2) {
      setStep(step - 1);
    }
  };
  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="mb-4 p-4 bg-gray-50 rounded-lg text-center">
        <p className="text-lg font-semibold text-gray-800">Your selection was:</p>
        <p className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#57007B] to-[#F76680]">
  {selectedHotel?.name || "No hotel selected"}
</p>

      </div>

      <div className="flex items-center justify-between mb-4 relative space-x-1 sm:space-x-4">
  {["Your Selection", "Your Details", "Finish Booking"].map((label, index) => {
    const stepNumber = index + 1;
    const isActive = step >= stepNumber;
    return (
      <div key={stepNumber} className="flex flex-col items-center space-y-1 relative text-xs sm:text-sm">
        <div
          className={`w-6 h-6 flex items-center justify-center rounded-full text-xs sm:w-8 sm:h-8 ${
            isActive
              ? "bg-gradient-to-r from-[#57007B] to-[#F76680] text-white"
              : "border border-gray-300 text-gray-500"
          }`}
        >
          {stepNumber === 1 || (stepNumber === 2 && isStepTwoCompleted) ? (
            <Check size={14} />
          ) : (
            stepNumber
          )}
        </div>
        <span className="text-gray-800 text-[10px] sm:text-xs">{label}</span>
        {stepNumber !== 3 && (
          <div className="absolute w-12 h-[1px] bg-gray-300 top-1/2 left-full transform translate-x-1 sm:w-32"></div>
        )}
      </div>
    );
  })}
</div>


      {step === 2 && (
        <div className="p-4 border border-gray-300 rounded-lg shadow-lg bg-white">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Your Details</h2>
          <div className="grid grid-cols-2 gap-4">
            <input type="text" placeholder="First Name" className="p-2 border border-gray-300 rounded text-gray-500" />
            <input type="text" placeholder="Last Name" className="p-2 border border-gray-300 rounded text-gray-500" />
            <input type="email" placeholder="Email Address" className="p-2 border border-gray-300 rounded text-gray-500 col-span-2" />
          </div>

          <hr className="my-4 border-gray-300" />

          <h2 className="text-xl font-semibold mb-4 text-gray-800">Your Details</h2>
          <div className="grid grid-cols-2 gap-4">
            <input type="text" placeholder="First Name" className="p-2 border border-gray-300 rounded text-gray-500" />
            <input type="text" placeholder="Last Name" className="p-2 border border-gray-300 rounded text-gray-500" />
            <input type="email" placeholder="Email Address" className="p-2 border border-gray-300 rounded text-gray-500 col-span-2" />
          </div>
          <p className="text-sm text-gray-500 mt-2">Confirmation email sent to this address</p>

          <hr className="my-4 border-gray-300" />

          <h2 className="text-xl font-semibold mb-4 text-gray-800">Your Address</h2>
          <div className="grid grid-cols-2 gap-4">
            <input type="text" placeholder="Address" className="p-2 border border-gray-300 rounded text-gray-500 col-span-2" />
            <input type="text" placeholder="City" className="p-2 border border-gray-300 rounded text-gray-500" />
            <input type="text" placeholder="Zip Code (Optional)" className="p-2 border border-gray-300 rounded text-gray-500" />
            <select className="p-2 border border-gray-300 rounded col-span-2 text-gray-500">
              <option>Country/Region</option>
            </select>
            <div className="flex gap-2 col-span-2">
              <select className="p-2 border border-gray-300 rounded w-1/3 text-gray-500">
                <option>+250</option>
              </select>
              <input type="text" placeholder="Phone Number" className="p-2 border border-gray-300 rounded w-2/3 text-gray-500" />
            </div>
          </div>

          <hr className="my-4 border-gray-300" />

          <h2 className="text-xl font-semibold mb-4 text-gray-800">Who are you booking for?</h2>
          <div className="space-y-2 text-gray-500">
            <label className="flex items-center space-x-2">
              <input type="radio" name="bookingFor" value="myself" checked={bookingFor === "myself"} onChange={(e) => setBookingFor(e.target.value)} />
              <span>Myself</span>
            </label>
            <label className="flex items-center space-x-2">
              <input type="radio" name="bookingFor" value="someoneElse" checked={bookingFor === "someoneElse"} onChange={(e) => setBookingFor(e.target.value)} />
              <span>Someone Else</span>
            </label>
          </div>

          {bookingFor === "someoneElse" && (
            <div className="mt-4">
              <p className="text-black font-semibold">Name for someone you are booking for:</p>
              <input type="text" placeholder="Enter their name" value={otherPersonName} onChange={(e) => setOtherPersonName(e.target.value)} className="p-2 mt-2 border border-gray-300 rounded w-full text-gray-500" />
            </div>
          )}


          <button onClick={handleNext} className="mt-6 px-4 py-2 bg-gradient-to-r from-[#57007B] to-[#F76680] text-white rounded-lg shadow-lg">
            Next: Final Details
          </button>
        </div>
      )}
      
      {step === 3 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <div className="space-y-6">
            <div className="p-4 border border-gray-300 rounded-lg shadow-lg bg-white">
              <h2 className="text-1xl font-semibold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-[#57007B] to-[#F76680]">Select Booking Dates</h2>
              <input type="date" value={checkInDate} onChange={(e) => setCheckInDate(e.target.value)} className="p-2 border border-gray-300 rounded w-full text-gray-500 mb-4" />
              <input type="date" value={checkOutDate} onChange={(e) => setCheckOutDate(e.target.value)} className="p-2 border border-gray-300 rounded w-full text-gray-500" />
            </div>
            <div className="p-4 border border-gray-300 rounded-lg shadow-lg bg-white">
              <h2 className="text-1xl font-semibold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-[#57007B] to-[#F76680]">Booking Summary</h2>
              <p className=" text-gray-600"style={{fontSize:'14px'}}>Hotel: {selectedHotel || "No hotel selected"}</p>
              <p className=" text-gray-600"style={{fontSize:'14px'}}>Check-in: {checkInDate || "Not selected"}</p>
              <p className=" text-gray-600"style={{fontSize:'14px'}}>Check-out: {checkOutDate || "Not selected"}</p>
            </div>
          </div>
          <div className="space-y-6">
          <div className="p-4 border border-gray-300 rounded-lg shadow-lg bg-white">
              <h2 className="text-1xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-[#57007B] to-[#F76680] mb-3">No payment details required</h2>
              <p className="text-gray-700"style={{fontSize:'14px'}}>Your payment will be handled by {selectedHotel || "No hotel selected"} so you don’t need to enter any payment details for this booking.</p>
            </div>
          <div className="p-4 border border-gray-300 rounded-lg shadow-lg bg-white">
          <label className="flex items-start space-x-3 mb-2">
            <input type="checkbox" className="w-5 h-5 text-blue-600" onChange={() => setChecked1(!checked1)} />
            <span className="text-gray-700"style={{fontSize:'14px'}}>I consent to receiving marketing emails from Booking.com, including promotions, personalized recommendations, rewards, travel experiences, and updates about Booking.com’s products and services.</span>
          </label>
          <label className="flex items-start space-x-3 mb-8">
            <input type="checkbox" className="w-5 h-5 text-blue-600" onChange={() => setChecked2(!checked2)} />
            <span className="text-gray-700" style={{fontSize:'14px'}}>I consent to receiving marketing emails from Booking.com, including promotions, personalized recommendations, rewards, travel experiences, and updates about Booking.com Transport Limited’s products and services.</span>
          </label>
          
          {/* Notice */}
          <p className="text-gray-700 text-sm mb-4">Your booking is directly with the hotel:{selectedHotel || "No hotel selected"}, and by completing this booking, you agree to the booking conditions, general terms, and privacy policy.</p>
          
          {/* Buttons */}
          <div className="flex space-x-4">
            <button style={{ fontSize: '13px', width: '20pc', height: '3pc' }}className={`px-4 py-2 font-bold border border-gray-300 rounded text-gray-500 bg-gray-200 ${checked1 && checked2
            ? 'hover:bg-gradient-to-r from-[#57007B] to-[#F76680] hover:text-white text-gray-700' : 'cursor-not-allowed'}`}disabled={!checked1 || !checked2}>
            Check booking
            </button>

             <button onClick={() => setOpen(true)}
             style={{ fontSize: '13px', width: '20pc', height: '3pc' }}className={`px-4 py-2 font-bold border border-gray-300 rounded text-gray-500 bg-gray-200 ${checked1 && checked2
             ? 'hover:bg-gradient-to-r from-[#57007B] to-[#F76680] hover:text-white text-gray-700'
             : 'cursor-not-allowed'}`}disabled={!checked1 || !checked2}><span>Complete booking</span>
             </button>

            </div>
            </div>
          </div>
        </div>
      )}
        {/* Popup Modal */}

      {open && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 ">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96 relative">
            
            {/* Close Button */}
            <button 
              onClick={() => setOpen(false)} 
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
            >
              <X size={20} />
            </button>

            {/* Check Icon */}
            <div className="flex justify-center">
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gradient-to-r from-[#57007B] to-[#F76680]">
                <span className="text-white text-2xl font-bold"><FaCheck /></span>
              </div>
            </div>

            {/* Title & Subtitle */}
            <h2 className="text-center text-xl font-semibold mt-4 bg-clip-text text-transparent bg-gradient-to-r from-[#57007B] to-[#F76680]">Confirmation</h2>
            <p className="text-center text-gray-600 mt-2">
  A confirmation email has been sent to the email you provided in the details step. 
  If you click <strong>Cancel</strong>, your booking will be canceled. 
  If you click <strong>Continue</strong>, you will be redirected to the official hotel website 
  to finalize your booking. Thank you!
</p>


            {/* Buttons */}
            <div className="mt-4 flex justify-center space-x-3">
            {console.log("Selected Hotel Data:", selectedHotel)}

            <button
  onClick={() => {
    console.log("Selected Hotel Data:", selectedHotel);

    if (!selectedHotel || typeof selectedHotel !== "object") {
      alert("No hotel selected.");
      return;
    }

    if (!selectedHotel.link || selectedHotel.link.trim() === "") {
      alert("Invalid hotel link.");
      return;
    }

    window.location.href = selectedHotel.link;
  }}
  className="px-4 py-2 bg-gray-300 text-black rounded-md hover:bg-gradient-to-r from-[#57007B] to-[#F76680] hover:text-white font-bold"
>
  Continue
</button>




              <button 
                onClick={() => setOpen(false)}
                className="px-4 py-2 bg-gray-300 text-black rounded-md hover:bg-gray-300 font-bold hover:text-white hover:bg-gradient-to-r from-[#57007B] to-[#F76680]"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
       )}
    </div>
  );
};

export default BookingSelection;
