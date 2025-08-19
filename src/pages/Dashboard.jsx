import React, { useEffect, useState } from 'react'
import useBlog from '../hook/useBlog'
import { toast, ToastContainer } from 'react-toastify'

const Dashboard = () => {
const[BlogCard, setBlog]=useState([])
const{getBlog,deleteBlog}=useBlog()

function fetchData(){
    const getBlogLocal=getBlog()
    setBlog(getBlogLocal)

}
useEffect(()=>{
fetchData()
},[]);

function handleDelete(ID){
  const msg =deleteBlog(ID)
  if(msg){
    toast(msg)
  }else{
    toast("can not delete")
  }
  fetchData()
}





  return (
    <>
    <div>Dashboard
        {BlogCard.length >0 ? (<p>List OF Blog</p>):(<p>No Blog Yet</p>)}


        <table class="table">
  <thead>
    <tr>
      <th scope="col">#</th>
      <th scope="col">Blog Title</th>
      <th scope="col">Action</th>
    </tr>
  </thead>
  <tbody>
    {Blogs.map(b.index)=>(
<tr key={index}>
      <th scope="row">{index+1}</th>

      <td>
        <Link to={`/${b.id}`}> {b.Title}</Link>
        </td>
      
   )}
    
<button className='btn btn-success'> 
  <i class="fa-solid fa-pen-to-square"></i>
</button>

<button className='btn btn-danger'>
onChange={()=>handleDelete(b.id)}
 <i class="fa-solid fa-trash"></i>

</button>



      </td>

      

    </tr>
   
  </tbody>
</table>
    </div>
    <ToastContainer/>
    </>
  )
}

export default Dashboard