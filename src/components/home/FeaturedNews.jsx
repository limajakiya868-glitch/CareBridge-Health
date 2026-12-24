import { Container, Row, Col, Card } from "react-bootstrap";
import SectionTitle from "../common/SectionTitle.jsx";
import NewsItem from "../common/NewsItem.jsx";

const latest = [
  { id: 2, title: "Free blood pressure checks this winter", date: "Dec 18, 2026" },
  { id: 3, title: "How to stay active in cold weather", date: "Dec 12, 2026" },
  { id: 4, title: "New online pharmacy refill service", date: "Dec 5, 2026" },
  { id: 5, title: "Mental wellness tips for families", date: "Nov 28, 2026" },
];

export default function FeaturedNews() {
  return (
    <Container className="py-5">
      <SectionTitle>Featured news</SectionTitle>
      <Row className="g-4">
        <Col lg={7}>
          <Card>
            <Card.Img variant="top" src="/images/news.jpg" alt="Medical team in a hospital" />
            <Card.Body>
              <Card.Title>CareBridge expands community care</Card.Title>
              <Card.Text>More neighborhoods can now reach basic health support.</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={5}>
          <h4>Latest news</h4>
          {latest.map((item) => <NewsItem key={item.id} {...item} />)}
        </Col>
      </Row>
    </Container>
  );
}