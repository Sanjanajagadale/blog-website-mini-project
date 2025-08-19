import React, { useState } from 'react'

const useBlog = () => {
    const[blog ,setBlog]=useState([])

    function saveBlog(b){
        localStorage.setItem('blog',JSON.stringify(b))
    }

    function getBlog(){
return JSON.parse(localStorage.getItem('blog'))
    }
   saveBlog(blog)


    function addNewBlog(data){
        console.log(data)
        const getFromLocal= getBlog()
        getFromLocal.push(data)
        saveBlog(getFromLocal)
    }
        return{saveBlog, getBlog, blog, addNewBlog}
    




  return 
}

export default useBlog