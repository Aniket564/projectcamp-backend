import { validationResult } from "express-validator";
import { ApiError } from "../utils/api-error.js";

export const validate = (req, res, next) => {
    const errors = validationResult(req);

    if (errors.isEmpty()) {
        return next();
    }

    const extractedErrors = errors.array().map((err) => ({
        field: err.path,
        message: err.msg,
        value: err.value
    }));

    console.log("VALIDATION ERRORS:", extractedErrors);

    throw new ApiError(
        422,
        "Received data is not valid",
        extractedErrors
    );
};