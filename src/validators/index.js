import { body } from "express-validator";
import { AvailableUserRole } from "../utils/constant.js";
const userRegisterValidator = () => {
    return [
        body("email")
        .trim()
        .notEmpty()
        .withMessage("Email is required")
        .isEmail()
        .withMessage("Email invalid"),
        body("username")
        .trim()
        .notEmpty()
        .withMessage("Username is required")
        .isLowercase()
        .withMessage("Username must be in lowercase")
        .isLength({min: 3})
        .withMessage("Username must be at least 3 characters long"),
        body("password")
        .trim()
        .notEmpty()
        .withMessage("Password is required"),//
        body("fullName")
        .optional()
        .trim()
    ]
}

const userLoginValidator = () => {
    return [
        body("email")
            .trim()
            .notEmpty()
            .withMessage("Email is required")
            .isEmail()
            .withMessage("Email is invalid"),

        body("password")
            .trim()
            .notEmpty()
            .withMessage("Password is required")
    ];
};

const userChangeCurrentPasswordValidator = () => {
    return [
        body("oldPassword").trim().notEmpty().withMessage("Old password is required"),
        body("newPassword").trim().notEmpty().withMessage("New password is required")
    ];
};

const userForgotPasswordValidator = () => {
    return [
        body("email")
        .trim()
        .notEmpty()
        .withMessage("Email is required")
        .isEmail()
        .withMessage("Email is invalid")
    ];
};
 const userResetForgotPasswordValidator = () => {
    return [
        body("newPassword")
        .trim()
        .notEmpty()
        .withMessage("New password is required")
        .isLength({ min: 6 })
        .withMessage("Password must be at least 6 characters long")
    ];
};

const createProjectValidator = () => {
    return [
        body("name")
        .notEmpty()
        .withMessage("Project name is required"),
        body("description")
        .optional()
    ]
}

const addMemberToProjectValidator = () => {
    return [
        body("email")
        .trim()
        .notEmpty()
        .withMessage("Email is required")
        .isEmail()
        .withMessage("Email invalid"),
        body("role")
        .trim()
        .notEmpty()
        .withMessage("Role is required")
        .isIn(AvailableUserRole)
        .withMessage("Role is invalid")
    ]
}

export { 
    userRegisterValidator,
    userLoginValidator,
    userChangeCurrentPasswordValidator,
    userForgotPasswordValidator,
    userResetForgotPasswordValidator,
    createProjectValidator,
    addMemberToProjectValidator

 };