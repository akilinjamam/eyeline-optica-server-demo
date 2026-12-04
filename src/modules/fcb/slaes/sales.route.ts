import { Router } from "express";
import { SaleControllers } from "./sales.controller";

const router = Router();

router.post("/create-sales", SaleControllers.createSale);
router.get("/", SaleControllers.getAllSales);
router.get("/:id", SaleControllers.getSingleSale);
router.patch("/:id", SaleControllers.updateSaleMeta);
router.delete("/:id", SaleControllers.cancelOrDeleteSale);

export const SalesRoutes = router;
