import yup from "yup";

export const noteValidateSchema = yup.object({
    title: yup
        .string()
        .trim()
        .min(3, "Title must be atleast 3 characters")
        .max(10, "Title must be atmost 10 characters")
        .optional(),
    description: yup
        .string()
        .trim()
        .optional()

});

export const validatenote = (schema) => async (req, res, next) => {
    try {
        await schema.validate(req.body);
        next();
    } catch (err) {
        return res.status(400).json({ errors: err.errors });
    }
};