import { Router } from "express";

const subscriptionRouter = Router();

subscriptionRouter.get("/", "Get all subscriptions");
subscriptionRouter.get("/:id", "Get subscription details");
subscriptionRouter.post("/", "Create subscription");
subscriptionRouter.put("/", "Update subscription");
subscriptionRouter.delete("/:id", "Delete subscription");
subscriptionRouter.get("/user/:id", "Get all user subscriptions");
subscriptionRouter.put("/:id/cancel", "Cancel subscription");
subscriptionRouter.get("/upcoming-renewals", "Get upcoming renewals");

export default subscriptionRouter;
