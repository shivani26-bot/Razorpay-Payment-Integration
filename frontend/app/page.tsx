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
      console.log(data);

      //once the response is received from backend, initialize the payment, by opening the razorpay modal window to capture the payments
      const paymentObject = new (window as any).Razorpay({
        key: "rzp_test_Q7kh0Z1Ug5Sp4p",
        order_id: data.id,
        ...data,
        //handler , called when payment is successful, and we need to make backend calls to verify the payment
        //  as the payment is successful, we get the order_id,payment_id, signature, we send these to the backend server to verify the payment
        handler: function (response: any) {
          console.log(response);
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
      paymentObject.open();
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    //link from razorpay official website
    loadScript("https://checkout.razorpay.com/v1/checkout.js");
  }, []);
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
