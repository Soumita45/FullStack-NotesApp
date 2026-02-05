import * as yup from "yup";

export const userValidateSchema = yup.object({
    userName: yup
        .string()
        .trim()
        .min(3, "UserName must be at least 3 characters")
        .required("UserName is required"),

    email: yup
        .string()
        .email("The email is not valid")
        .required("Email is required"),

    password: yup
        .string()
        .required("Please enter your password")
        .matches(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})/,
            "Must contain 8 characters, one uppercase, one lowercase, one number and one special character"
        ),
});
