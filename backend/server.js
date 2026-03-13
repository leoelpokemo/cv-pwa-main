require("dotenv").config();
const express = require("express");
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/create-donation", async (req, res) => {

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    mode: "payment",

    line_items: [
      {
        price_data: {
          currency: "mxn",
          product_data: {
            name: "Donación para Leonardo Bobadilla"
          },
          unit_amount: 5000
        },
        quantity: 1
      }
    ],

    success_url: "http://127.0.0.1:59129/index.html?payment=success",
    cancel_url: "http://127.0.0.1:59129/index.html?payment=cancel"
  });

  res.json({ url: session.url });
});

app.listen(4242, () => console.log("Servidor Stripe corriendo"));