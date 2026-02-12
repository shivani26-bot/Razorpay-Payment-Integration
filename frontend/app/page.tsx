"use client";
import Image from "next/image";
import Navbar from "./_components/navbar";
import Breadcrumb from "./_components/breadcrumbs";
import Card from "./_components/card";
import { cardsData } from "./_data/course_data";
import { useEffect } from "react";
import axios from "axios";

export default function Home() {
  //we need to load the script (razorpay official script) in order to open the razorpay modal from where user can do the payments
  const loadScript = (src: string) => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = () => {
        resolve(true);
      };
      script.onerror = () => {
        resolve(false);
      };
      document.body.appendChild(script);
    });
  };

  const onPayment = async (price: number, itemName: string) => {
    //create order
    try {
      const options = {
        courseId: 1,
        amount: price,
      };
      //first make the request to backend server, which interact with razorpay server and create the order in razorpay server
      const res = await axios.post(
        "http://localhost:4000/api/createOrder",
        options
      );
      const data = res.data;
      // console.log("res",res);
      console.log("data",data);

//       window.Razorpay is Razorpay’s Checkout SDK
// You pass configuration (key, order_id, handler, amount, etc.)
// It prepares a payment session
// But it does NOT start the payment yet.
      //once the response is received from backend, initialize the payment, by opening the razorpay modal window to capture the payments
      const paymentObject = new (window as any).Razorpay({
        // he public key (Key ID) is used to initialize the Razorpay checkout modal and associate the transaction with our merchant account. Sensitive operations like order creation and signature verification use the secret key on the backend.
        key: "rzp_test_Q7kh0Z1Ug5Sp4p",
//         Razorpay Key ID (Public Key)
// ✔ Safe to expose in frontend
// ✔ Identifies your merchant account
// Allows Razorpay to load correct branding & config
// Associates payment with your account
        order_id: data.id,
        ...data,
        //handler , called when payment is successful, and we need to make backend calls to verify the payment
        //  as the payment is successful, we get the order_id,payment_id, signature, we send these to the backend server to verify the payment
        handler: function (response: any) {
          console.log("response",response);
          const options2 = {
            order_id: response.razorpay_order_id,
            payment_id: response.razorpay_payment_id,
            signature: response.razorpay_signature,
          };
          axios
            .post("http://localhost:4000/api/verifyPayment", options2)
            .then((res) => {
              console.log(res.data);
              if (res?.data?.success) {
                alert("Payment Successful");
              } else {
                alert("Payment Failed");
              }
            });
        },
      });
      paymentObject.open();//opens the Razorpay Checkout modal window (popup UI).
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    //link from razorpay official website,Razorpay SDK script loads only once when the component mounts. This prevents multiple script injections and ensures the Razorpay object is available globally before initiating payments.”
    loadScript("https://checkout.razorpay.com/v1/checkout.js");
  }, []);//runs only once on mount
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Courses", href: "/" },
    { label: "Computer Science", href: "/" },
  ];
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      <div className="px-5 mt-16 w-full mx-auto max-w-[1200px]">
        <Breadcrumb items={breadcrumbItems} />
      </div>
      <div className="mt-8 flex w-[calc(100%-10%)] mx-auto justify-around gap-8 flex-wrap">
        {cardsData.map((card, index) => (
          <Card key={index} onPayment={onPayment} {...card} />
        ))}
      </div>
    </main>
  );
}


// Frontend
//    ↓
// Razorpay SDK initialized
//    ↓
// .open() called
//    ↓
// Razorpay modal appears
//    ↓
// User enters payment details
//    ↓
// Razorpay processes payment
//    ↓
// handler() callback triggered



// Page loads
//    ↓
// useEffect runs
//    ↓
// Script is loaded silently
//    ↓
// User clicks Pay button
//    ↓
// new Razorpay()
//    ↓
// .open()
//    ↓
// Checkout modal appears


// Frontend
//    ↓
// Send courseId to backend
//    ↓
// Backend creates order (using secret key)
//    ↓
// Frontend gets order_id
//    ↓
// Frontend uses public key to open modal
//    ↓
// User pays
//    ↓
// Backend verifies using secret key

