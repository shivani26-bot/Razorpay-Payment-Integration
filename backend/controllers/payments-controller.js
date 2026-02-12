const { createRazorpayInstance } = require("../config/razorpay-config");
require("dotenv").config();
const crypto = require("crypto"); //default package in nodejs
const razorpayInstance = createRazorpayInstance();

exports.createOrder = async (req, res) => {
  //don't accept amount from client
  const { courseId, amount } = req.body;

  //checks
  if (!courseId || !amount) {
    return res.status(400).json({
      success: false,
      message: "Course id and amount is required",
    });
  }
  //course id se fetch krenge course ka data including its price, otherwise frontend mei browser se
  //   price manipulate bhi kiya jaa skta hai , isliye database se fetch krenge order ka details using courseId

  //   create an order
  //   if we send amount=100, it will not be Rs. 100 but it will be Rs. 1
  //   razor pay accepts in following format: 100.00, if we sent amount as 100 it will be 1.00, hence multiply with 100 to make it Rs. 100.00

  const options = {
    amount: amount * 100, //amount in smallest currency unit
    currency: "INR",
    receipt: `receipt_order_1`,
  };

  try {
   
    razorpayInstance.orders.create(options, (err, order) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Something went wrong",
        });
      }
      return res.status(200).json(order);
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

exports.verifyPayment = async (req, res) => {
  try {
    const { order_id, payment_id, signature } = req.body;
    const secret = process.env.RAZORPAY_KEY_SECRET;

    //create hmac object
    const hmac = crypto.createHmac("sha256", secret);
    hmac.update(order_id + "|" + payment_id);

    const generatedSignature = hmac.digest("hex");
    console.log("secret", secret);
    console.log("sig", signature);
    console.log("gensig", generatedSignature);
    if (generatedSignature === signature) {
      //we can also perform db operations here

      return res.status(200).json({
        success: true,
        message: "Payment verified",
      });
    } else {
      return res.status(400).json({
        success: false,
        message: "Payment not verified",
      });
    }
  } catch (error) {
    console.error("Error verifying payment:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
