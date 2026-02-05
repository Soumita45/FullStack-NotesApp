import * as yup from "yup";

export const noteValidateSchema = yup.object({
    title: yup
        .string()
        .trim()
        .required("Title is required")
        .min(3, "Title must be at least 3 characters")
        .max(10, "Title must be at most 10 characters"),

    description: yup
        .string()
        .trim()
        .required("Description is required"),
});
