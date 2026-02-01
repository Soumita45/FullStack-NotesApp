import noteSchema from "../models/noteSchema.js"


export const create = async (req, res) => {
    try {
        const { title, description } = req.body
        const checkTitle = await noteSchema.findOne({ title })
        if (checkTitle) {
            return res.status(400).json({
                success: false,
                massege: "same tiitle not create",
            })
        }

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "No image uploaded",
            })
        }

        const allowedTypes = ["image/jpeg", "image/png", "image/svg"]
        if (!allowedTypes.includes(req.file.mimetype)) {
            return res.status(400).json({
                success: false,
                message: "Invalid file type",
            })
        }

        const imageUrl = `http://localhost:8000/uploads/${req.file.filename}`

        const note = await noteSchema.create({
            title,
            description,
            picture: imageUrl,
            userId: req.userId
        })

        return res.status(201).json({
            success: true,
            massege: "notes created successfuly",
            note
        })
    } catch (error) {
        return res.status(400).json({
            success: false,
            massege: error.message,
        })
    }

}

export const getAll = async (req, res) => {
    try {
        const note = await noteSchema.find({
            userId: req.userId
        })

        if (!note) {
            return res.status(400).json({
                success: false,
                massege: "no todo found",
            })
        }
        return res.status(201).json({
            success: true,
            massege: "notes Display successfuly",
            note
        })
    } catch (error) {
        return res.status(400).json({
            success: false,
            massege: error.message,
        })
    }

}

export const deletes = async (req, res) => {
    try {
        const { id } = req.params
        const note = await noteSchema.findOneAndDelete({
            _id: id,
            userId: req.userId
        })

        if (!note) {
            return res.status(400).json({
                success: false,
                massege: "note not found",
            })
        }
        return res.status(201).json({
            success: true,
            massege: "notes delete successfuly",
            note
        })
    } catch (error) {
        return res.status(400).json({
            success: false,
            massege: error.message,
        })
    }

}

export const update = async (req, res) => {
    try {
        const { title, description } = req.body
        const { id } = req.params
        const note = await noteSchema.findOne({
            _id: id,
            userId: req.userId
        })
        if (!note) {
            return res.status(400).json({
                success: false,
                massege: "note not found",
            })
        }

        if (title) {
            note.title = title
        }
        if (description) {
            note.description = description
        }

        if (req.file) {
            const allowedTypes = [
                "image/jpeg",
                "image/png",
                "image/svg"
            ];

            if (!allowedTypes.includes(req.file.mimetype)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid image type"
                });
            }

            note.picture = `http://localhost:8000/uploads/${req.file.filename}`;
        }
        await note.save();
        return res.status(201).json({
            success: true,
            massege: "notes update successfuly",
            note
        })

    } catch (error) {
        return res.status(400).json({
            success: false,
            massege: error.message,
        })
    }

}