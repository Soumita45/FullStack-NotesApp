import React, { useEffect } from 'react'
import AddNote from '../AddNote'
import NotesList from '../NotesList'
import { useDispatch, useSelector } from 'react-redux';
import { getAllNote } from '../../features/notesSlice';

const Notes = () => {

    const dispatch = useDispatch();
    const { notes } = useSelector(
        (state) => state.notes
    );

    useEffect(() => {
        dispatch(getAllNote());
    }, [dispatch]);

    return (
        <div>

            <AddNote />
            <NotesList notes={notes} onDelete={(id) => console.log(id)} />

        </div>
    )
}

export default Notes


