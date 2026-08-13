import React, { useState } from 'react'
import axios from 'axios';
import { useLocation, useNavigate } from 'react-router-dom';

export const Update = () => {
    const [book, setBook] = useState({
    title: "",
    desc: "",
    cover: "",
    price: 0
    });

    const navigate = useNavigate();
    const location = useLocation(); 
  
    const bookId = location.pathname.split("/")[2];
  
    const handleChange = e => {
        setBook(prev => ({...prev, [e.target.name]: e.target.value}))
    };


    console.log(book);
    const handleClick = async e => {
      e.preventDefault();
        try {
            await axios.put("http://localhost:8800/books/" + bookId, book)
            navigate("/")
        } catch (err) {
            console.log(err);
        }
    };
  
  return (
    <div className = 'form'>
        <h1>Update Book</h1>
        <input type = "text" placeholder = "Book Title" onChange = {handleChange} name = "title" />
        <input type = "text" placeholder = "Book Description" onChange={handleChange}  name = "desc"/>
        <input type = "text" placeholder = "Book Cover URL" onChange={handleChange} name = "cover"/>
        <input type = "number" placeholder = "Book Price" onChange={handleChange} name = "price"/>
        <button className='formButton' onClick={handleClick}>Update</button>
    </div>
  )
}

export default Update;