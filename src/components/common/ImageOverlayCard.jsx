import { Link } from "react-router-dom";
import { Container, Card } from "react-bootstrap";

export default function ImageOverlayCard({ image, alt, title, text, to, position = "start" }) {
  return (
    <section className="overlay-section" style={{ backgroundImage: `url(${image})` }}
      role="region" aria-label={alt}>
      <Container className={`d-flex justify-content-${position}`}>
        <Card className="p-4 overlay-card">
          <h2>{title}</h2>
          <p>{text}</p>
          <Link to={to} className="btn btn-accent align-self-start">Learn more</Link>
        </Card>
      </Container>
    </section>
  );
}