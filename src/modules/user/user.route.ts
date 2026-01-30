import express from "express";
import { requireAuth } from "../../middlewares/auth.middleware.js";
import { UserController } from "./user.controller.js";
import { validateUpdateUser } from "./user.validation.js";

const router = express.Router();
router.use(requireAuth);

router.get("/me", UserController.me);

router.get("/", UserController.list);
router.get("/:id", UserController.getById);

router.put("/me", validateUpdateUser, UserController.updateProfile);
router.post("/me/provider-profile", UserController.createProviderProfile);

export default router;
