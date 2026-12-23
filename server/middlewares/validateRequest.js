import { validationResult } from "express-validator";

function validateRequest(req, res, next) {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: "שגיאות בנתוני הבקשה",
            errors: errors.array()
        });
    }

    next();
}

export default validateRequest;