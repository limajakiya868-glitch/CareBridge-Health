import { Container, Tabs, Tab, Row, Col, Image } from "react-bootstrap";
import SectionTitle from "../common/SectionTitle.jsx";

const tabs = [
  ["health", "Health services", "Checkups, screenings and everyday care near you."],
  ["insurance", "Health insurance", "Plans that help families manage care costs."],
  ["pharmacy", "Pharmacy", "Friendly pharmacists and quick refills."],
  ["prescription", "Prescription coverage", "Understand and save on your medicines."],
];

export default function StrengthTabs() {
  return (
    <Container className="py-5">
      <SectionTitle>Our strengths</SectionTitle>
      <Tabs defaultActiveKey="health" className="mb-4" fill>
        {tabs.map(([key, title, text]) => (
          <Tab key={key} eventKey={key} title={title}>
            <Row className="align-items-center g-4">
              <Col md={6}><h3>{title}</h3><p>{text}</p></Col>
              <Col md={6}>
                <Image src={`/images/${key}.jpg`} alt={title} fluid className="rounded-4" />
              </Col>
            </Row>
          </Tab>
        ))}
      </Tabs>
    </Container>
  );
}