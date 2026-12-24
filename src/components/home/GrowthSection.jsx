import { Link } from "react-router-dom";
import { Container, Row, Col, Card, Image } from "react-bootstrap";

export default function GrowthSection() {
  return (
    <Container className="py-5">
      <Row className="g-4">
        <Col lg={8}>
          <Card className="p-4 h-100 flex-md-row align-items-center gap-4">
            <Image src="/images/growth.jpg" alt="Healthcare workers" roundedCircle
              width={200} height={200} className="object-fit-cover" />
            <div>
              <h2>Future growth</h2>
              <p>We are investing in digital care and local clinics.</p>
              <Link to="/impact">See our impact</Link>
            </div>
          </Card>
        </Col>
        <Col lg={4}>
          <Card className="p-4 h-100">
            <h3>Careers</h3>
            <p>Join a team that cares for people.</p>
            <Link to="/careers" className="btn btn-accent mt-auto">View jobs</Link>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}