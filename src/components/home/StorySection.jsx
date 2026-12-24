import { useState } from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col, Button, Collapse } from "react-bootstrap";

export default function StorySection() {
  const [open, setOpen] = useState(false);

  return (
    <Container className="py-5">
      <Row className="g-4 align-items-center">
        <Col md={6}>
          <video className="w-100 rounded-4" controls src="/videos/story.mp4"
            aria-label="Patient care story" />
          <Button variant="link" onClick={() => setOpen(!open)} aria-expanded={open}>
            {open ? "Hide transcript" : "Show transcript"}
          </Button>
          <Collapse in={open}>
            <div><p>Our care team listens first, then helps each patient plan the next step.</p></div>
          </Collapse>
        </Col>
        <Col md={6}>
          <h2>Care that listens</h2>
          <p>See how our teams support patients at every stage.</p>
          <Link to="/about" className="btn btn-accent">Learn more</Link>
        </Col>
      </Row>
    </Container>
  );
}