// import express from "express";
// import { getPlans, purchasePlan } from "../controllers/creditController.js";
// import { protect } from "../middleware/auth.js";

// const creditRouter = express.Router();

// creditRouter.get('/plan', getPlans);
// creditRouter.post('/purchase', protect, purchasePlan);

// export default creditRouter;

// import express from "express";
// import { getPlans, purchasePlan } from "../controllers/creditController.js";
// import { protect } from "../middleware/auth.js";

// const creditRouter = express.Router();

// creditRouter.get('/plan', getPlans);
// creditRouter.post('/purchase', protect, purchasePlan);

// export default creditRouter;


// import express from "express";
// import { getPlans, purchasePlan } from "../controllers/creditController.js";
// import { authMiddleware } from "../middlewares/authMiddleware.js";

// const router = express.Router();

// // Get all available plans
// router.get("/plans", getPlans);

// // Purchase a plan (requires auth)
// router.post("/purchase", authMiddleware, purchasePlan);

// export default router;


// import express from "express";
// import { getPlans, purchasePlan } from "../controllers/creditController.js";
// import { protect } from "../middlewares/auth.js"; // ✅ FIXED import

// const router = express.Router();

// // Get all available plans
// router.get("/plans", getPlans);

// // Purchase a plan (requires auth)
// router.post("/purchase", protect, purchasePlan);

// export default router;
 

import express from "express";
import { getPlans, purchasePlan } from "../controllers/creditController.js";
import { protect } from "../middlewares/auth.js";
  // 👈 fixed path

const router = express.Router();

// ✅ Public route - Get all subscription plans
router.get("/plan", getPlans);
router.get("/plans", getPlans); // Keep both for compatibility

// ✅ Protected route - Purchase a plan
router.post("/purchase", protect, purchasePlan);

export default router;
