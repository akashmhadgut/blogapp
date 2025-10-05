// src/assets/components/Blogs.jsx

import React from 'react';
import { Card, Button, Col, Container, Row } from 'react-bootstrap';
import { useBlog } from "../../context/blog";
import { useNavigate } from 'react-router-dom';

function Blogs() {
    const navigate = useNavigate();
    const [data] = useBlog();

    return (
        <>
            <div className="bg-light py-5 text-center">
                <h1 className="display-4">Welcome to Our Blog</h1>
                <p className="lead text-muted">The latest articles and tutorials on web development.</p>
            </div>
            <Container className="my-5">
                <Row xs={1} md={2} lg={3} className="g-4">
                    {data.map((d, i) => (
                        <Col key={i}>
                            <Card className="h-100 shadow-sm blog-card-hover">
                                <Card.Img 
                                    variant="top" 
                                    src={d.image} 
                                    style={{ height: '200px', objectFit: 'cover' }} 
                                />
                                <Card.Body className="d-flex flex-column">
                                    <Card.Title>{d.title}</Card.Title>
                                    <Card.Text>
                                        <span className="badge bg-secondary mb-2">{d.category}</span>
                                        <h6 className="text-muted">Author: {d.author}</h6>
                                    </Card.Text>
                                    <Button 
                                        variant="outline-primary" 
                                        className="mt-auto align-self-start"
                                        onClick={() => navigate("/det", { state: d })}
                                    >
                                        Read More
                                    </Button>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Container>
        </>
    );
}

export default Blogs;