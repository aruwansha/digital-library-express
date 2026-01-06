import { Router, Request, Response } from "express";
import { protect, authorize } from "../middleware/auth.middleware";

const router = Router();

// 1. Public Route: Anyone can access
router.get("/public", (req: Request, res: Response) => {
  res.json({ message: "This is public content." });
});

// 2. Protected Route: Only logged-in users (valid JWT) can access
// 'protect' populates req.user
router.get("/profile", protect, (req: Request, res: Response) => {
  // We can safely access req.user here because protect ensures it exists
  const { userId, roleId } = req.user!;
  
  res.json({ 
    message: "You are authenticated", 
    userId, 
    roleId 
  });
});

// 3. Authorized Route: Only specific roles can access (e.g., Role ID 1 = Admin)
// Note: 'protect' must be called BEFORE 'authorize'
router.post("/admin-only", protect, authorize(1), (req: Request, res: Response) => {
  res.json({ message: "You have admin access." });
});

export default router;
