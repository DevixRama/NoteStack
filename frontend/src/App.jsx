import axios from 'axios'
import React, { useState, useEffect } from 'react'

function App() {

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [file, setFile] = useState([])
  const [isEdit, setIsEdit] = useState(null)

  const formSubmitHandler = async (e) => {
    e.preventDefault()
    if (isEdit) { await axios.post('http://localhost:3000/edit', { _id: isEdit, title, description }); setIsEdit(null) }
    else { await sendFiles() }
    setTitle(''); setDescription('')
  }

  const fetchFiles = async () => { const { data } = await axios.get('http://localhost:3000/'); setFile(data.file) }
  const sendFiles = async () => { await axios.post('http://localhost:3000/create', { title, description }) }
  const deleteFiles = async (id) => { await axios.post('http://localhost:3000/delete', { _id: id }) }
  const editFiles = async (item) => { setTitle(item.title); setDescription(item.description); setIsEdit(item._id) }

  useEffect(() => { fetchFiles() }, [])

  return (
    <div className="min-h-screen w-full bg-gray-100 text-gray-900 flex flex-col items-center px-8 py-10">
      <h1 className="text-4xl font-bold mb-2">Notepad Application</h1>
      <p className="text-gray-600 mb-8">Welcome to the Notepad app!</p>

      <div className="w-full max-w-lg bg-white p-6 rounded shadow-lg mb-10">
        <form onSubmit={formSubmitHandler} className="space-y-4">
          <input value={title} onChange={(e) => setTitle(e.target.value)} type="text" placeholder="Title" className="w-full px-4 py-2 border border-gray-300 rounded bg-gray-50 text-gray-900 focus:ring-1 focus:ring-blue-100 focus:outline-none" />
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" className="w-full resize-none px-4 py-2 border border-gray-300 rounded bg-gray-50 text-gray-900 focus:ring-1 focus:ring-blue-100 focus:outline-none" rows="4"></textarea>
          <input type="submit" className="w-full bg-blue-400 text-white font-semibold py-2 rounded hover:bg-blue-500 transition duration-200 cursor-pointer" />
        </form>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
        {file.length > 0 ? file.map(item =>
          <div key={item._id} className="bg-white p-4 rounded shadow-md hover:shadow-lg transition duration-200 w-full">
            <div className="flex flex-col justify-between h-full">
              <div>
                <h2 className="text-xl font-bold text-gray-900">{item.title}</h2>
                <p className="text-gray-700 mt-2">{item.description}</p>
              </div>
              <div className="flex gap-2 mt-4">
                <button className="bg-red-400 hover:bg-red-500 w-24 text-white rounded px-3 py-2 font-semibold" onClick={() => deleteFiles(item._id)}>Delete</button>
                <button className="bg-green-400 hover:bg-green-500 w-24 text-white rounded px-3 py-2 font-semibold" onClick={() => editFiles(item)}>Edit</button>
              </div>
            </div>
          </div>
        ) : <h2 className="text-gray-500 text-center text-lg col-span-full">No files found</h2>}
      </div>
    </div>
  )
}

export default App
