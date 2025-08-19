import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import useBlog from '../hook/useBlog'

const BlogDetails = () => {
  const[b_details, setB_details]=useState()
  const {ID}=useParams()
  const{GetBlogByID}=useBlog()



function fetchData(){
  const getData= GetBlogByID(ID)
 setB_details( getData)
}

useEffect(()=>{
  fetchData()
},[])


  return (
    <>
    <div>
      <h1>Blog Details</h1>
      {b_details ? (<h2>{b_details.title}</h2>
    <p className='laed'>{b_details.description}</p>):(<h2>no such Blog</h2>)}
      </div>
      </>
  )
}

export default BlogDetails