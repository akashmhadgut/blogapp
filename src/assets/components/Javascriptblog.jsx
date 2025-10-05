// src/assets/components/Javascriptblog.jsx

import React from 'react'
import { Container, Card } from 'react-bootstrap';
import { useBlog } from '../../context/blog.jsx';

function Javascriptblog() {
     const [data] = useBlog()
   
       return (
           <Container className="my-5">
               {
                   data
                       .filter(blog => blog.category === 'javascript')
                       .map((blog, i) => (
                           <Card className="text-center h-100 my-4 border-0 shadow-sm" key={i}>
                               <Card.Img variant="top" src={blog.image} className="w-75 mx-auto my-4" style={{maxHeight: '400px', objectFit: 'contain'}} />
                               <Card.Body>
                                   <Card.Title className="fs-3">{blog.title}</Card.Title>
                                   <Card.Text className="text-danger fs-5">
                                       Topic: {blog.category}
                                       <h5 className="mt-2 text-muted">Author: {blog.author}</h5>
                                   </Card.Text>
                                   <article className="fs-5 text-start p-4">
                                       {blog.description}
                                   </article>
                               </Card.Body>
                           </Card>
                       ))
               }
           </Container>
       );
}

export default Javascriptblog;