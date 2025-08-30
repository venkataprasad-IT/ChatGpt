// import Transaction from "../models/Transaction.js";
// import Stripe from "stripe";

// const Plans = [
//     {
//         _id: "basic",
//         name: "Basic",
//         price: 10,
//         credits: 100,
//         features: ['100 text generations', '50 image generations', 'Standard support', 'Access to basic models']
//     },
//     {
//         _id: "pro",
//         name: "Pro",
//         price: 20,
//         credits: 500,
//         features: ['500 text generations', '200 image generations', 'Priority support', 'Access to pro models', 'Faster response time']
//     },
//     {
//         _id: "premium",
//         name: "Premium",
//         price: 30,
//         credits: 1000,
//         features: ['1000 text generations', '500 image generations', '24/7 VIP support', 'Access to premium models', 'Dedicated account manager']
//     }
// ]

// // API Controller for getting all plans
// export const getPlans = async (req, res) => {
//   try {
//     res.json({success: true, plans});
//   } catch (error) {
//     res.json({success: false, message: error.message})
//   }
// }

// // API Controller for purchasing a plan
// export const purchasePlan = async (req, res) => {
//   try {
//     const { planId } = req.body;
//     const userId = req.user._id;
//     const plan = plans.find(plan => plan._id === planId);

//     if (!plan) {
//       return res.json({ success: false, message: "Invalid plan" });
//     }

//     // Create new Transaction
//     const createTransaction = await Transaction.create({
//       userId: userId,
//       planId: plan._id,
//       amount: plan.price,
//       credits: plan.credits,
//       isPaid: false
//     });

//     const {origin} = req.headers;

//     const session = await stripe.checkout.sessions.create({

//   line_items: [
//     {
//       price_data: {
//         currency: 'usd',
//         unit_amount: plan.price * 100,
//         product_data: {
//             name: plan.name
//         } 
//       },
//       quantity: 2,
//     },
//   ],
//   mode: 'payment',
//     success_url: `${origin}/loading`,
//     cancel_url: `${origin}`,
//     metadata: {transactionId:transaction._id.toString(),appId},
//     expires_at: Math.floor(Date.now() / 1000) + 30* 60, // 24 hours from now
// });
//     res.json({success: true, url: session.url});

//   } catch (error) {
//     // Handle error
//     res.json({success: false, message: error.message})
//   }
// };

import Transaction from "../models/Transaction.js";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY); // ✅ Initialize Stripe

// Define subscription plans
const plans = [
  {
    _id: "basic",
    name: "Basic",
    price: 10,
    credits: 100,
    features: [
      '100 text generations',
      '50 image generations',
      'Standard support',
      'Access to basic models'
    ]
  },
  {
    _id: "pro",
    name: "Pro",
    price: 20,
    credits: 500,
    features: [
      '500 text generations',
      '200 image generations',
      'Priority support',
      'Access to pro models',
      'Faster response time'
    ]
  },
  {
    _id: "premium",
    name: "Premium",
    price: 30,
    credits: 1000,
    features: [
      '1000 text generations',
      '500 image generations',
      '24/7 VIP support',
      'Access to premium models',
      'Dedicated account manager'
    ]
  }
];

// API Controller for getting all plans
export const getPlans = async (req, res) => {
  try {
    res.json({ success: true, plans });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// API Controller for purchasing a plan
export const purchasePlan = async (req, res) => {
  try {
    const { planId } = req.body;
    const userId = req.user._id;
    const plan = plans.find(plan => plan._id === planId);

    if (!plan) {
      return res.json({ success: false, message: "Invalid plan" });
    }

    // Create new Transaction
    const transaction = await Transaction.create({
      userId,
      planId: plan._id,
      amount: plan.price,
      credits: plan.credits,
      isPaid: false
    });

    // Get origin (fallback to CLIENT_URL)
    const origin = req.get('origin') || process.env.CLIENT_URL;

    // Create Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      line_items: [
        {
          price_data: {
            currency: 'usd',
            unit_amount: plan.price * 100, // Stripe needs cents
            product_data: {
              name: plan.name,
            },
          },
          quantity: 1, // ✅ Fixed
        },
      ],
      mode: 'payment',
      success_url: `${origin}/loading`,
      cancel_url: `${origin}`,
      metadata: {
        transactionId: transaction._id.toString(),
        userId: userId.toString() // ✅ replaced undefined appId
      },
      expires_at: Math.floor(Date.now() / 1000) + 30 * 60, // 30 minutes
    });

    res.json({ success: true, url: session.url });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
