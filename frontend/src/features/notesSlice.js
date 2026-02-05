import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const createNote = createAsyncThunk("notes/createNote", async (data, thunkAPI) => {
    try {
        const token = localStorage.getItem("accessToken");
        if (!token) {
            return thunkAPI.rejectWithValue("Unauthorized");
        }
        const formData = new FormData();
        formData.append("title", data.title);
        formData.append("description", data.description);
        formData.append("picture", data.picture);

        const res = await axios.post("http://localhost:8000/note/create", formData,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        return res.data.note;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message);
    }
}
);

export const getAllNote = createAsyncThunk("notes/getAllNote", async (_, thunkAPI) => {
    try {
        const token = localStorage.getItem("accessToken");
        if (!token) {
            return thunkAPI.rejectWithValue("Unauthorized");
        }

        const res = await axios.get("http://localhost:8000/note/getAll", {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        console.log(res)
        return res.data.note;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message);
    }
}
);
export const deleteNotes = createAsyncThunk("notes/deleteNote", async (id, thunkAPI) => {
    try {
        const token = localStorage.getItem("accessToken");
        if (!token) {
            return thunkAPI.rejectWithValue("Unauthorized");
        }

        const res = await axios.delete(`http://localhost:8000/note/delete/${id}`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        return id;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message);
    }
}
);

export const updateNotes = createAsyncThunk(
    "notes/updateNote",
    async ({ id, data }, thunkAPI) => {
        try {
            const token = localStorage.getItem("accessToken");
            if (!token) {
                return thunkAPI.rejectWithValue("Unauthorized");
            }

            const res = await axios.put(
                `http://localhost:8000/note/update/${id}`,
                {
                    title: data.title,
                    description: data.description,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                }
            );

            return res.data.note;
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message || "Update failed"
            );
        }
    }
);

const notesSlice = createSlice({
    name: "notes",
    initialState: {
        notes: [],
        loading: false,
        error: null,
    },
    reducers: {},

    extraReducers: (builder) => {
        builder
            //created
            .addCase(createNote.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(createNote.fulfilled, (state, action) => {
                state.loading = false;
                state.notes.push(action.payload);
            })
            .addCase(createNote.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            //getAll
            .addCase(getAllNote.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getAllNote.fulfilled, (state, action) => {
                state.loading = false;
                state.notes = action.payload;
            })
            .addCase(getAllNote.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            //delete
            .addCase(deleteNotes.fulfilled, (state, action) => {
                state.notes = state.notes.filter((item) => item._id !== action.payload)
            })
            // update
            .addCase(updateNotes.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updateNotes.fulfilled, (state, action) => {
                state.loading = false;
                state.notes = state.notes.map((note) =>
                    note._id === action.payload._id ? action.payload : note
                );
            })
            .addCase(updateNotes.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });


    },
});

export default notesSlice.reducer;
