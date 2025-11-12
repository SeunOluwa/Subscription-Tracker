import { Router } from "express";

const authRouter = Router();

authRouter.post("/sign-up", "Sign Up");
authRouter.post("/sign-in", "Sign In");
authRouter.post("/sign-out", "Sign Out");

export default authRouter;
