import { Request, Response } from "express";

import { SaleServices } from "./sales.service";
import catchAsync from "../../../app/utils/catchAsync";
import sendResponse from "../../../app/utils/sendResponse";

const createSale = catchAsync(async (req: Request, res: Response) => {
  const result = await SaleServices.createSale(req.body);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Sales created successfully",
    data: result,
  });
});

const getAllSales = catchAsync(async (req: Request, res: Response) => {
  const result = await SaleServices.getAllSales(
    req.query as Record<string, unknown>,
  );

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "sales data found successfully",
    data: result,
  });
});

const getSingleSale = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await SaleServices.getSingleSale(id as string);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Sales retrieved successfully",
    data: result,
  });
});

const updateSaleMeta = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const { paymentMethod, note } = req.body;

  const result = await SaleServices.updateSaleMeta(id as string, {
    paymentMethod,
    note,
  });

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Sales updated successfully",
    data: result,
  });
});

const cancelOrDeleteSale = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await SaleServices.cancelOrDeleteSale(id as string);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Sales Cancelled successfully",
    data: result,
  });
});

export const SaleControllers = {
  createSale,
  getAllSales,
  getSingleSale,
  updateSaleMeta,
  cancelOrDeleteSale,
};
