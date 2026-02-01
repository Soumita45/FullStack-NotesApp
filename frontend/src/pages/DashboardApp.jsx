import React, { useState } from 'react'
import { Menu, X, Home, User, FileText, LogOut, Plus, Edit2, Trash2, Save, Image } from 'lucide-react';
const DashboardApp = () => {

  const [sidebarOpen, setSidebarOpen] = useState(false); // Start closed on mobile
  const [activeTab, setActiveTab] = useState('dashboard');
  const [notes, setNotes] = useState([
    { id: 1, title: 'Meeting Notes', content: 'Discuss project timeline and deliverables', date: '2026-01-28', image: null },
    { id: 2, title: 'Ideas', content: 'New feature ideas for the dashboard', date: '2026-01-29', image: null },
    { id: 3, title: 'Todo', content: 'Complete the authentication module', date: '2026-01-30', image: null }
  ]);
  const [editingNote, setEditingNote] = useState(null);


  const [newNote, setNewNote] = useState({ title: '', content: '', image: null });
  const [showAddForm, setShowAddForm] = useState(false);

  const userProfile = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    role: 'Developer',
    avatar: 'JD'
  };

  const handleAddNote = () => {
    if (newNote.title.trim() && newNote.content.trim()) {
      const note = {
        id: Date.now(),
        title: newNote.title,
        content: newNote.content,
        date: new Date().toISOString().split('T')[0],
        image: newNote.image
      };
      setNotes([...notes, note]);
      setNewNote({ title: '', content: '', image: null });
      setShowAddForm(false);
    }
  };

  const handleImageUpload = (e, isEditing = false) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (isEditing) {
          setEditingNote({ ...editingNote, image: reader.result });
        } else {
          setNewNote({ ...newNote, image: reader.result });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = (isEditing = false) => {
    if (isEditing) {
      setEditingNote({ ...editingNote, image: null });
    } else {
      setNewNote({ ...newNote, image: null });
    }
  };

  const handleUpdateNote = () => {
    setNotes(notes.map(note =>
      note.id === editingNote.id ? editingNote : note
    ));
    setEditingNote(null);
  };

  const handleDeleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  const handleLogout = () => {
    alert('Logout clicked! (Design only - no actual authentication)');
  };
  return (
    <div>

      <div className="flex h-screen bg-gray-50 overflow-hidden">
        {/* Mobile Overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <div className={`
        fixed lg:relative inset-y-0 left-0 z-30
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        ${sidebarOpen ? 'w-64' : 'lg:w-20 w-64'}
        bg-gradient-to-b from-indigo-600 to-indigo-800 text-white 
        transition-all duration-300 ease-in-out 
        flex flex-col
        lg:shadow-none shadow-2xl
      `}>
          Sidebar Header
          <div className="p-4 flex items-center justify-between border-b border-indigo-500">
            {sidebarOpen && <h1 className="text-xl font-bold">Dashboard</h1>}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-indigo-700 rounded-lg transition"
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-3 p-3 rounded-lg transition ${activeTab === 'dashboard' ? 'bg-indigo-700' : 'hover:bg-indigo-700'
                }`}
            >
              <Home size={20} />
              {sidebarOpen && <span>Dashboard</span>}
            </button>

            <button
              onClick={() => setActiveTab('profile')}
              className={`w-full flex items-center gap-3 p-3 rounded-lg transition ${activeTab === 'profile' ? 'bg-indigo-700' : 'hover:bg-indigo-700'
                }`}
            >
              <User size={20} />
              {sidebarOpen && <span>Profile</span>}
            </button>

            <button
              onClick={() => setActiveTab('notes')}
              className={`w-full flex items-center gap-3 p-3 rounded-lg transition ${activeTab === 'notes' ? 'bg-indigo-700' : 'hover:bg-indigo-700'
                }`}
            >
              <FileText size={20} />
              {sidebarOpen && <span>Notes</span>}
            </button>
          </nav>

          {/* Logout Button */}
          <div className="p-4 border-t border-indigo-500">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-red-600 transition"
            >
              <LogOut size={20} />
              {sidebarOpen && <span>Logout</span>}
            </button>
          </div>
        </div>




        {/* Main Content */}
        <div className="flex-1 overflow-auto w-full">
          {/* Header */}
          <div className="bg-white shadow-sm border-b border-gray-200 p-4 lg:p-6 sticky top-0 z-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {/* Mobile Menu Button */}
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition"
                >
                  <Menu size={24} className="text-gray-700" />
                </button>
                <h2 className="text-xl lg:text-2xl font-bold text-gray-800 capitalize">{activeTab}</h2>
              </div>
              <div className="flex items-center gap-2 lg:gap-3">
                <div className="w-8 h-8 lg:w-10 lg:h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-semibold text-sm lg:text-base">
                  {userProfile.avatar}
                </div>
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-semibold text-gray-800">{userProfile.name}</p>
                  <p className="text-xs text-gray-500">{userProfile.role}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content Area */}
          <div className="p-4 lg:p-6">
            {/* Dashboard Tab */}
            {activeTab === 'dashboard' && (
              <div className="space-y-4 lg:space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                  <div className="bg-white p-4 lg:p-6 rounded-lg shadow-md border border-gray-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-500 text-xs lg:text-sm">Total Notes</p>
                        <p className="text-2xl lg:text-3xl font-bold text-indigo-600">{notes.length}</p>
                      </div>
                      <FileText className="text-indigo-600" size={32} />
                    </div>
                  </div>

                  <div className="bg-white p-4 lg:p-6 rounded-lg shadow-md border border-gray-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-500 text-xs lg:text-sm">Profile Status</p>
                        <p className="text-2xl lg:text-3xl font-bold text-green-600">Active</p>
                      </div>
                      <User className="text-green-600" size={32} />
                    </div>
                  </div>

                  <div className="bg-white p-4 lg:p-6 rounded-lg shadow-md border border-gray-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-500 text-xs lg:text-sm">Last Login</p>
                        <p className="text-base lg:text-lg font-semibold text-gray-700">Today</p>
                      </div>
                      <Home className="text-blue-600" size={32} />
                    </div>
                  </div>
                </div>

                <div className="bg-white p-4 lg:p-6 rounded-lg shadow-md border border-gray-200">
                  <h3 className="text-lg lg:text-xl font-semibold mb-3 lg:mb-4 text-gray-800">Welcome to Your Dashboard</h3>
                  <p className="text-sm lg:text-base text-gray-600">
                    This is a demo dashboard with a responsive side navigation. You can manage your profile,
                    create and manage notes, and access various features. The design is fully responsive and
                    built with React and Tailwind CSS.
                  </p>
                </div>
              </div>
            )}

            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="max-w-2xl mx-auto">
                <div className="bg-white p-4 lg:p-8 rounded-lg shadow-md border border-gray-200">
                  <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 lg:gap-6 mb-6">
                    <div className="w-20 h-20 lg:w-24 lg:h-24 bg-indigo-600 rounded-full flex items-center justify-center text-white text-2xl lg:text-3xl font-bold flex-shrink-0">
                      {userProfile.avatar}
                    </div>
                    <div className="text-center sm:text-left">
                      <h3 className="text-xl lg:text-2xl font-bold text-gray-800">{userProfile.name}</h3>
                      <p className="text-sm lg:text-base text-gray-600 break-all">{userProfile.email}</p>
                      <span className="inline-block mt-2 px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs lg:text-sm font-semibold">
                        {userProfile.role}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs lg:text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                      <input
                        type="text"
                        value={userProfile.name}
                        readOnly
                        className="w-full px-3 lg:px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-sm lg:text-base"
                      />
                    </div>

                    <div>
                      <label className="block text-xs lg:text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                      <input
                        type="email"
                        value={userProfile.email}
                        readOnly
                        className="w-full px-3 lg:px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-sm lg:text-base break-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs lg:text-sm font-semibold text-gray-700 mb-2">Role</label>
                      <input
                        type="text"
                        value={userProfile.role}
                        readOnly
                        className="w-full px-3 lg:px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-sm lg:text-base"
                      />
                    </div>

                    <div className="pt-4">
                      <button className="w-full sm:w-auto px-4 lg:px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition text-sm lg:text-base">
                        Edit Profile (Design Only)
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Notes Tab */}
            {activeTab === 'notes' && (
              <div>
                <div className="mb-4 lg:mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                  <h3 className="text-lg lg:text-xl font-semibold text-gray-800">My Notes</h3>
                  <button
                    onClick={() => setShowAddForm(!showAddForm)}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition text-sm lg:text-base"
                  >
                    <Plus size={20} />
                    Add Note
                  </button>
                </div>

                {/* Add Note Form */}
                {showAddForm && (
                  <div className="bg-white p-4 lg:p-6 rounded-lg shadow-md border border-gray-200 mb-4 lg:mb-6">
                    <h4 className="text-base lg:text-lg font-semibold mb-4 text-gray-800">Create New Note</h4>
                    <div className="space-y-4">
                      <input
                        type="text"
                        placeholder="Note Title"
                        value={newNote.title}
                        onChange={(e) => setNewNote({ ...newNote, title: e.target.value })}
                        className="w-full px-3 lg:px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm lg:text-base"
                      />
                      <textarea
                        placeholder="Note Content"
                        value={newNote.content}
                        onChange={(e) => setNewNote({ ...newNote, content: e.target.value })}
                        className="w-full px-3 lg:px-4 py-2 border border-gray-300 rounded-lg h-24 lg:h-32 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm lg:text-base"
                      />

                      {/* Image Upload with Icon */}
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Image size={18} className="text-indigo-600" />
                          <label className="text-xs lg:text-sm font-semibold text-gray-700">Add Image (Optional)</label>
                        </div>
                        <div className="relative">
                          <input
                            type="file"
                            id="add-image-upload"
                            accept="image/*"
                            onChange={(e) => handleImageUpload(e, false)}
                            className="hidden"
                          />
                          <label
                            htmlFor="add-image-upload"
                            className="flex items-center justify-center gap-2 w-full px-3 lg:px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-indigo-500 hover:bg-indigo-50 transition"
                          >
                            <Image size={20} className="text-gray-400" />
                            <span className="text-sm lg:text-base text-gray-600">Click to upload image</span>
                          </label>
                        </div>
                        {newNote.image && (
                          <div className="mt-3 relative">
                            <img
                              src={newNote.image}
                              alt="Preview"
                              className="w-full h-32 object-cover rounded-lg border-2 border-indigo-200"
                            />
                            <button
                              onClick={() => handleRemoveImage(false)}
                              className="absolute top-2 right-2 bg-red-600 text-white p-2 rounded-full hover:bg-red-700 transition shadow-lg"
                            >
                              <X size={16} />
                            </button>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-col sm:flex-row gap-2">
                        <button
                          onClick={handleAddNote}
                          className="w-full sm:w-auto px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm lg:text-base"
                        >
                          Save Note
                        </button>
                        <button
                          onClick={() => {
                            setShowAddForm(false);
                            setNewNote({ title: '', content: '', image: null });
                          }}
                          className="w-full sm:w-auto px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition text-sm lg:text-base"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Notes List */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
                  {notes.map(note => (
                    <div key={note.id} className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
                      {editingNote?.id === note.id ? (
                        <div className="p-4 lg:p-6 space-y-3">
                          <input
                            type="text"
                            value={editingNote.title}
                            onChange={(e) => setEditingNote({ ...editingNote, title: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm lg:text-base"
                          />
                          <textarea
                            value={editingNote.content}
                            onChange={(e) => setEditingNote({ ...editingNote, content: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg h-20 lg:h-24 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm lg:text-base"
                          />

                          {/* Image Upload for Edit with Icon */}
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              <Image size={16} className="text-indigo-600" />
                              <label className="text-xs lg:text-sm font-semibold text-gray-700">Update Image</label>
                            </div>
                            <div className="relative">
                              <input
                                type="file"
                                id={`edit-image-${note.id}`}
                                accept="image/*"
                                onChange={(e) => handleImageUpload(e, true)}
                                className="hidden"
                              />
                              <label
                                htmlFor={`edit-image-${note.id}`}
                                className="flex items-center justify-center gap-2 w-full px-3 py-2 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-indigo-500 hover:bg-indigo-50 transition text-xs lg:text-sm"
                              >
                                <Image size={18} className="text-gray-400" />
                                <span className="text-gray-600">
                                  {editingNote.image ? 'Change image' : 'Add image'}
                                </span>
                              </label>
                            </div>
                            {editingNote.image && (
                              <div className="mt-3 relative">
                                <img
                                  src={editingNote.image}
                                  alt="Preview"
                                  className="w-full h-28 object-cover rounded-lg border-2 border-indigo-200"
                                />
                                <button
                                  onClick={() => handleRemoveImage(true)}
                                  className="absolute top-2 right-2 bg-red-600 text-white p-1 rounded-full hover:bg-red-700 transition shadow-lg"
                                >
                                  <X size={14} />
                                </button>
                              </div>
                            )}
                          </div>

                          <div className="flex flex-col sm:flex-row gap-2">
                            <button
                              onClick={handleUpdateNote}
                              className="flex items-center justify-center gap-1 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-xs lg:text-sm"
                            >
                              <Save size={16} />
                              Save
                            </button>
                            <button
                              onClick={() => setEditingNote(null)}
                              className="px-3 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition text-xs lg:text-sm"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          {/* Display Image if exists */}
                          {note.image && (
                            <div className="w-full h-32 overflow-hidden relative">
                              <img
                                src={note.image}
                                alt={note.title}
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute top-2 left-2 bg-indigo-600 text-white px-2 py-1 rounded-full text-xs flex items-center gap-1">
                                <Image size={12} />
                                Image
                              </div>
                            </div>
                          )}

                          {/* Show placeholder if no image */}
                          {!note.image && (
                            <div className="w-full h-24 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                              <div className="text-center text-gray-400">
                                <Image size={32} className="mx-auto mb-1 opacity-50" />
                                <p className="text-xs">No image</p>
                              </div>
                            </div>
                          )}

                          <div className="p-4 lg:p-6">
                            <h4 className="text-base lg:text-lg font-semibold text-gray-800 mb-2 line-clamp-2">{note.title}</h4>
                            <p className="text-gray-600 text-xs lg:text-sm mb-3 line-clamp-3">{note.content}</p>
                            <p className="text-xs text-gray-400 mb-4">{note.date}</p>
                            <div className="flex flex-col sm:flex-row gap-2">
                              <button
                                onClick={() => setEditingNote(note)}
                                className="flex items-center justify-center gap-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-xs lg:text-sm"
                              >
                                <Edit2 size={16} />
                                Edit
                              </button>
                              <button
                                onClick={() => handleDeleteNote(note.id)}
                                className="flex items-center justify-center gap-1 px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition text-xs lg:text-sm"
                              >
                                <Trash2 size={16} />
                                Delete
                              </button>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>

                {notes.length === 0 && (
                  <div className="text-center py-8 lg:py-12 bg-white rounded-lg shadow-md border border-gray-200">
                    <FileText className="mx-auto text-gray-400 mb-3 lg:mb-4" size={40} />
                    <p className="text-sm lg:text-base text-gray-500">No notes yet. Create your first note!</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

    </div>
  )
}

export default DashboardApp
