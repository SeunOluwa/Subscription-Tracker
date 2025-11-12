import { Router } from "express";

const userRouter = Router();

userRouter.get("/", "Get all users");
userRouter.get("/:id", "Get user details");
userRouter.post("/", "Create new user");
userRouter.put("/:id", "Update a user details");
userRouter.delete("/:id", "Delete user");

export default userRouter;
