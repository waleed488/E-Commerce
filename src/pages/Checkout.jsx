import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { clearCart } from "../Features/cart/cartSlice";
import { placeOrder, verifyStripePayment } from "../Features/orders/orderSlice";


const Checkout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.cartItems);


 
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [stateField, setStateField] = useState("");
  const [zipcode, setZipcode] = useState("");
  const [country, setCountry] = useState("");
  const [phone, setPhone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cod");

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const orderId = query.get("orderId");
    if (query.get("payment_failed") && orderId) {
      dispatch(verifyStripePayment({ orderId, success: false }));
      toast.error("Stripe payment was cancelled or failed. Please try again.");
      navigate("/checkout", { replace: true });
    }
  }, [dispatch, navigate]);

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shippingPrice = subtotal > 0 ? 10 : 0;
  const total = subtotal + shippingPrice;

  const handleOrder = (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("user") || "{}");

    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please login to place an order.");
      navigate("/login");
      return;
    }

    if (cartItems.length === 0) {
      toast.error("Your cart is empty.");
      return;
    }

    if (
      !firstName ||
      !lastName ||
      !email ||
      !street ||
      !city ||
      !stateField ||
      !zipcode ||
      !country ||
      !phone
    ) {
      toast.error("Please fill all delivery information.");
      return;
    }
     dispatch(placeOrder({
      items: cartItems,
      total: total,
       userId: user.id,
      deliveryInfo: {
        firstName, lastName, email,
        street, city, state: stateField,
        zipcode, country, phone

      },
      paymentMethod,
    })).then((actionResult) => {
      if (placeOrder.fulfilled.match(actionResult)) {
        if (paymentMethod === "stripe" && actionResult.payload.session_url) {
          window.location.href = actionResult.payload.session_url;
        } else {
          dispatch(clearCart());
          toast.success("Order placed successfully!");
          navigate("/order");
        }
      } else {
        toast.error(actionResult.payload?.message || "Failed to place order.");
      }
    });
      
  };

  return (
    <form
      onSubmit={handleOrder}
      className="container mx-auto p-4 sm:p-10 border-t pt-14 flex flex-col sm:flex-row justify-between gap-12"
    >
      {/* LEFT SIDE */}
      <div className="flex flex-col gap-4 w-full sm:max-w-[480px]">
        <div className="text-xl sm:text-2xl my-3">
          <h2 className="text-gray-500 uppercase">
            Delivery <span className="text-gray-700 font-medium">Information</span>
            <span className="ml-2 inline-block w-8 h-[2px] bg-gray-700 align-middle"></span>
          </h2>
        </div>

        <div className="flex gap-3">
          <input value={firstName} onChange={(e)=>setFirstName(e.target.value)}
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
            type="text" placeholder="First name" />
          <input value={lastName} onChange={(e)=>setLastName(e.target.value)}
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
            type="text" placeholder="Last name" />
        </div>

        <input value={email} onChange={(e)=>setEmail(e.target.value)}
          className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
          type="email" placeholder="Email address" />

        <input value={street} onChange={(e)=>setStreet(e.target.value)}
          className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
          type="text" placeholder="Street" />

        <div className="flex gap-3">
          <input value={city} onChange={(e)=>setCity(e.target.value)}
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
            type="text" placeholder="City" />
          <input value={stateField} onChange={(e)=>setStateField(e.target.value)}
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
            type="text" placeholder="State" />
        </div>

        <div className="flex gap-3">
          <input value={zipcode} onChange={(e)=>setZipcode(e.target.value)}
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
            type="number" placeholder="Zipcode" />
          <input value={country} onChange={(e)=>setCountry(e.target.value)}
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
            type="text" placeholder="Country" />
        </div>

        <input value={phone} onChange={(e)=>setPhone(e.target.value)}
          className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
          type="number" placeholder="Phone" />
      </div>

      {/* RIGHT SIDE */}
      <div className="mt-8 sm:mt-0 w-full sm:max-w-[480px]">

        {/* Totals */}
        <div className="flex flex-col gap-2 mt-2 text-sm">
          <div className="flex justify-between py-2 border-b">
            <p>Subtotal</p>
            <p>$ {subtotal.toFixed(2)}</p>
          </div>

          <div className="flex justify-between py-2 border-b">
            <p>Shipping</p>
            <p>$ {shippingPrice.toFixed(2)}</p>
          </div>

          <div className="flex justify-between py-2 font-bold text-lg">
            <p>Total</p>
            <p>$ {total.toFixed(2)}</p>
          </div>
        </div>

        {/* Payment Section */}
        <div className="mt-12">
          <div className="text-xl mb-4">
            <h2 className="text-gray-500 uppercase">
              Payment <span className="text-gray-700 font-medium">Method</span>
              <span className="ml-2 inline-block w-8 h-[2px] bg-gray-700 align-middle"></span>
            </h2>
          </div>

          <div className="flex gap-3 flex-col sm:flex-row">

            <div onClick={() => setPaymentMethod("stripe")}
              className="flex items-center gap-3 border p-2 px-3 cursor-pointer">
              <p className={`min-w-3.5 h-3.5 border rounded-full ${paymentMethod === "stripe" ? "bg-green-400" : ""}`}></p>
              <img className="h-5 mx-4"
                src="https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg"
                alt="Stripe" />
            </div>

            <div onClick={() => setPaymentMethod("razorpay")}
              className="flex items-center gap-3 border p-2 px-3 cursor-pointer">
              <p className={`min-w-3.5 h-3.5 border rounded-full ${paymentMethod === "razorpay" ? "bg-green-400" : ""}`}></p>
              <img className="h-5 mx-4"
                src="https://upload.wikimedia.org/wikipedia/commons/8/89/Razorpay_logo.svg"
                alt="Razorpay" />
            </div>

            <div onClick={() => setPaymentMethod("cod")}
              className="flex items-center gap-3 border p-2 px-3 cursor-pointer">
              <p className={`min-w-3.5 h-3.5 border rounded-full ${paymentMethod === "cod" ? "bg-green-400" : ""}`}></p>
              <p className="text-gray-500 text-sm font-medium mx-4">
                CASH ON DELIVERY
              </p>
            </div>
          </div>

          <div className="w-full text-end mt-8">
            <button
              type="submit"
              className="w-full bg-black text-white py-3 mt-4 hover:bg-gray-800 transition"
            >
              Place Order
            </button>
          </div>
        </div>

      </div>
    </form>
  );
};

export default Checkout;