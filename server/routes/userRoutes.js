import express from "express";
import {
  registerUser,
  loginUser,
  userCredits,
} from "../controllers/userController.js";
import userAuth from "../middlewares/auth.js";

const userRouter = express.Router();

userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);
userRouter.get("/credits", userAuth, userCredits);

export default userRouter;

{
  /* http://localhost:4000/api/user/register so whenever we'll hit this endpoint this will excute registerUser fn */
}

{
  /* http://localhost:4000/api/user/login so whenever we'll hit this endpoint this will excute loginUser fn */
}
