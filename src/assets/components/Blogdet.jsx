// src/assets/components/Blogdet.jsx

import React from "react";
import { Container, Card, Row, Col, Button } from "react-bootstrap";
import { useLocation, useNavigate } from "react-router-dom";

function Blogdet() {
  const location = useLocation();
  const navigate = useNavigate();
  const blog = location.state;

  // Handle case where someone navigates directly without state
  if (!blog) {
    return (
      <Container className="text-center my-5">
        <h2 className="fw-bold text-danger">Blog post not found.</h2>
        <p className="text-muted mb-4">
          The blog you’re looking for doesn’t exist or wasn’t selected.
        </p>
        <Button variant="primary" size="lg" onClick={() => navigate("/")}>
          Go to Homepage
        </Button>
      </Container>
    );
  }

  return (
    <Container className="my-5">
      <Row className="justify-content-center">
        <Col md={10} lg={8}>
          <Card className="border-0 shadow-lg rounded-4 overflow-hidden">
            {/* Blog Header */}
            <div className="bg-dark text-white text-center py-5">
              <span className="badge bg-warning text-dark mb-3 fs-6 text-uppercase px-3 py-2">
                {blog.category}
              </span>
              <h1 className="display-4 fw-bold">{blog.title}</h1>
              <p className="text-light fst-italic">By {blog.author}</p>
            </div>

            {/* Blog Image */}
            <Card.Img
              variant="top"
              src={blog.image}
              className="rounded-0"
              style={{ maxHeight: "500px", objectFit: "cover" }}
            />

            {/* Blog Body */}
            <Card.Body className="px-4 px-md-5 py-5">
              <article
                className="fs-5 text-muted"
                style={{ lineHeight: "1.9", textAlign: "justify" }}
              >
                {blog.description}
              </article>
            </Card.Body>

            {/* Footer */}
            <Card.Footer className="bg-light border-0 text-center py-4">
              <Button
                variant="outline-dark"
                size="lg"
                className="rounded-pill px-4"
                onClick={() => navigate(-1)}
              >
                <i className="fa-solid fa-arrow-left me-2"></i>
                Go Back
              </Button>
            </Card.Footer>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Blogdet;
