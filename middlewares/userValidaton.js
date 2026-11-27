import { body, validationResult } from "express-validator";

const userFields = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .bail()
    .isLength({ min: 2 })
    .withMessage("Name must contain at least 2 characters"),

  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .bail()
    .isEmail()
    .withMessage("Enter a valid email address")
    .normalizeEmail(),

  body("age")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Age must be a non-negative integer"),
];

const allowedFields = ["name", "email", "age"];


const checkAllowedFields = (req, res, next) => {
  const invalidFields = Object.keys(req.body || {}).filter(
    (field) => !allowedFields.includes(field)
);

  if (invalidFields.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Invalid fields provided",
      errors: invalidFields.map((field) => ({
        field,
        message: `${field} is not allowed`,
      })),
    });
  }

  next();
};



// Return validation errors
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: errors.array().map((error) => ({
        field: error.path,
        message: error.msg,
      })),
    });
  }
  next();
};

export const validateCreateUser = [
    checkAllowedFields,
    ...userFields,
    handleValidationErrors
];

// UPDATE validation
export const validateUpdateUser = [
    checkAllowedFields,

    body("name")
        .optional()
        .trim()
        .isLength({ min: 2 })
        .withMessage("Name must contain at least 2 characters"),

    body("email")
        .optional()
        .trim()
        .isEmail()
        .withMessage("Enter a valid email address")
        .normalizeEmail(),

    body("age")
        .optional()
        .isInt({ min: 0 })
        .withMessage("Age must be a non-negative integer"),

    handleValidationErrors
];