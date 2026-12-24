import { useState } from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col, Form, Button } from "react-bootstrap";

const columns = [
  { title: "Company", links: [["About", "/about"], ["Careers", "/careers"]] },
  { title: "Care", links: [["Services", "/services"], ["Quitting Tobacco", "/quit-tobacco"]] },
  { title: "Updates", links: [["News", "/news"], ["Impact", "/impact"]] },
  { title: "Support", links: [["Contact Us", "/contact"], ["Investors", "/investors"]] },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    setStatus(valid ? "Thanks for subscribing!" : "Please enter a valid email.");
    if (valid) setEmail("");
  };

  return (
    <footer className="site-footer pt-5 pb-3">
      <Container>
        <h3 className="mb-4">Better care, closer to you.</h3>
        <Row className="g-4">
          {columns.map((col) => (
            <Col xs={6} md={3} key={col.title}>
              <h6>{col.title}</h6>
              <ul className="list-unstyled">
                {col.links.map(([label, to]) => (
                  <li key={to} className="mb-2"><Link to={to}>{label}</Link></li>
                ))}
              </ul>
            </Col>
          ))}
        </Row>
        <Form noValidate onSubmit={handleSubmit} className="d-flex flex-wrap gap-2 my-3">
          <Form.Control type="email" placeholder="Your email" aria-label="Your email"
            value={email} onChange={(e) => setEmail(e.target.value)} style={{ maxWidth: 320 }} />
          <Button type="submit" className="btn-accent">Subscribe</Button>
        </Form>
        <p role="status">{status}</p>
        <small>This is an educational demo project.</small>
      </Container>
    </footer>
  );
}