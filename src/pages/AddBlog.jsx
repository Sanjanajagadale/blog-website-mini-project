import React, { useState } from 'react';
import useBlog from '../hook/useBlog';
import { toast, ToastContainer } from 'react-toastify';

const AddBlog = () => {
  const [blogTitle, setBlogTitle] = useState()
  const[description, setDescription]= useState()
  const{addNewBlog}=useBlog()

  function handleSubmit(event){
    event.preventDefault()
    const payload ={
      id: Date.now(),
      title: blogTitle,
      description : description
    }
    addNewBlog(payload)
    toast("Blog added Successfully")
  }

  return (
    <>
<div className="container">
     <h1>Add new Blog</h1>
    <form onSubmit={handleSubmit}>
  <div className="mb-3">
    <label for="blogTitle" className="form-label">Blog Title</label>
    <input type="text" className="form-control" id="blogTitle" onChange={(e)=>setBlogTitle(e.target.value)}/>
    
  </div>
  <div className="mb-3">
    <label for="blogDiscription" className="form-label">Description</label>
    <input type="text" className="form-control" id="blogDiscription" onChange={(e)=>setDescription(e.target.value)}/>
  </div>
  
  <button type="submit" className="btn btn-primary">Submit</button>
</form>
</div>
<ToastContainer/>
    </>
  )
}

export default AddBlog