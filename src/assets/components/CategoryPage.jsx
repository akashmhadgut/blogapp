// src/components/CategoryPage.jsx

import React from 'react';
import { Container, Card, Row, Col } from 'react-bootstrap';
import { useBlog } from '../../context/blog';
import { useParams, Link } from 'react-router-dom';

function CategoryPage() {
    // Get the category name from the URL (e.g., 'html', 'css')
    const { categoryName } = useParams();
    const [data] = useBlog();

    const filteredBlogs = data.filter(blog => blog.category.toLowerCase() === categoryName.toLowerCase());

    return (
        <Container className="my-5">
            <h1 className="text-center mb-4 text-capitalize border-bottom pb-3">{categoryName} Blogs</h1>
            {filteredBlogs.length > 0 ? (
                <Row xs={1} md={2} className="g-4">
                    {filteredBlogs.map((blog, i) => (
                        <Col key={i}>
                            <Card className="h-100 shadow-sm blog-card-hover">
                                <Card.Img variant="top" src={blog.image} style={{ height: '250px', objectFit: 'cover' }} />
                                <Card.Body className="d-flex flex-column">
                                    <Card.Title className="fs-4">{blog.title}</Card.Title>
                                    <Card.Text className="text-muted">
                                        Author: {blog.author}
                                    </Card.Text>
                                    <article className="fs-6 mt-2">
                                        {/* Show a short snippet of the description */}
                                        {blog.description.substring(0, 150)}...
                                    </article>
                                    <Link to={`/blog/${blog.title}`} state={blog} className="btn btn-dark mt-auto align-self-start">
                                        Read More
                                    </Link>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            ) : (
                <div className="text-center mt-5">
                    <h2>No blogs found for this category.</h2>
                    <Link to="/">Go back to all blogs</Link>
                </div>
            )}
        </Container>
    );
}

export default CategoryPage;