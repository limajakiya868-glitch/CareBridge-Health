import { Link } from "react-router-dom";
import { Row, Col, Card } from "react-bootstrap";
import PageShell from "../components/common/PageShell.jsx";

function Cards({ items }) {
  return (
    <Row className="g-4">
      {items.map(([title, text]) => (
        <Col md={4} key={title}>
          <Card className="p-4 h-100"><h4>{title}</h4><p>{text}</p></Card>
        </Col>
      ))}
    </Row>
  );
}

export const About = () => (
  <PageShell title="About">
    <p>CareBridge Health is a demo company. Our goal is to make care easier to reach.</p>
    <h2 className="my-4">Leadership</h2>
    <Cards items={[["Chief Executive", "Leads our strategy."], ["Medical Director", "Guides care quality."], ["Head of Pharmacy", "Runs pharmacy services."]]} />
  </PageShell>
);

export const Impact = () => (
  <PageShell title="Impact">
    <Cards items={[["Healthy people", "Support preventive care."], ["Healthy communities", "Organize health camps."], ["Healthy planet", "Reduce medical waste."]]} />
  </PageShell>
);

export const QuitTobacco = () => (
  <PageShell title="Quitting Tobacco">
    <Cards items={[["Set a date", "Choose a day to stop."], ["Know triggers", "Plan for cravings."], ["Get support", "Talk to a doctor or pharmacist."]]} />
  </PageShell>
);

export const NotFound = () => (
  <PageShell title="Page not found">
    <Link to="/">Go to Home</Link>
  </PageShell>
);
