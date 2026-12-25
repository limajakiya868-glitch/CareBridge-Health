import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Container, Row, Col, Card, Button, Collapse } from "react-bootstrap";

const pages = {
  overview: { name: "Impact", image: "growth", intro: "We work for healthier people, businesses, communities and a healthier planet.",
    sections: [["Our approach", "We focus on access, simplicity and quality in everything we do."], ["Our priorities", "Prevention, local partnerships, fair workplaces and less waste."]] },
  people: { name: "Healthy People", image: "insurance", intro: "By prioritizing access, simplicity and quality, we help people live healthier lives.",
    sections: [["Accessible, convenient health care", "Cost and complexity can stop people from getting care. We make it easier to find support close to home."],
      ["Value-based care prioritizes health outcomes", "Care teams focus on prevention and coordination, not only on the number of visits."],
      ["Personalized care for better outcomes", "Every person has different needs, so care plans should fit daily life."],
      ["Our commitment to safety", "We protect patients and colleagues with clear safety practices."]] },
  business: { name: "Healthy Business", image: "news", intro: "A strong business starts with trust and a supported team.",
    sections: [["Our colleagues", "We support training, growth and wellbeing at work."], ["Ethics and trust", "Honest practices and privacy guide our decisions."]] },
  community: { name: "Healthy Community", image: "happening", intro: "Good health grows in connected neighborhoods.",
    sections: [["Local health camps", "Free checkups and health education bring care closer."], ["Volunteering", "Our teams work with local groups."]] },
  planet: { name: "Healthy Planet", image: "invest", intro: "A healthy environment supports healthy people.",
    sections: [["Less waste", "We aim to reduce packaging and medical waste."], ["Energy", "Efficient buildings help lower energy use."]] },
  reporting: { name: "Reporting and Governance", image: "newsletter", intro: "We share our goals and progress openly.",
    sections: [["Reports", "Demo yearly reports explain our priorities."], ["Governance", "Leaders review goals and risks regularly."]] },
};

function Article({ slug }) {
  const page = pages[slug];
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.title = `${page.name} | CareBridge Health`;
  }, [page]);

  return (
    <>
      <div className="impact-banner" style={{ backgroundImage: `url(/images/${page.image}.jpg)` }} />
      <Container>
        <Card className="impact-title p-4 p-md-5 text-center">
          <h1>{page.name}</h1>
          <p className="fs-4 mb-0">{page.intro}</p>
        </Card>

        <Row className="g-4 py-5">
          <Col md={6}>
            <p className="fs-5">At CareBridge Health, we help people take control of their health by making care easier to reach.</p>
          </Col>
          <Col md={6}>
            <video className="w-100 rounded-4" controls src="/videos/story.mp4"
              poster="/images/health.jpg" aria-label="Care story" />
            <Button variant="link" className="text-dark text-decoration-none"
              onClick={() => setOpen(!open)} aria-expanded={open}>⌄ View transcript</Button>
            <Collapse in={open}>
              <div><p>Our team listens first, then helps each person plan the next step.</p></div>
            </Collapse>
          </Col>
        </Row>

        <Row className="g-5 pb-5">
          <Col lg={9}>
            {page.sections.map(([title, text], i) => (
              <section key={title} id={`s${i}`} className="impact-section mb-5">
                <h2 className="fw-semibold">{title}</h2>
                <p>{text}</p>
              </section>
            ))}
            {slug === "people" && (
              <>
                <ul>
                  <li>100+ community locations*</li>
                  <li>90% of locations open every day*</li>
                  <li>50,000+ clinic visits*</li>
                </ul>
                <Row className="g-4">
                  <Col md={6}><div className="impact-stat light"><b>16K</b>care gaps addressed*</div></Col>
                  <Col md={6}><div className="impact-stat dark"><b>9K</b>members in value-based care*</div></Col>
                </Row>
              </>
            )}
          </Col>
          <Col lg={3}>
            <nav className="toc" aria-label="Table of contents">
              <h5>Table of contents</h5>
              {page.sections.map(([title], i) => <a key={title} href={`#s${i}`}>{title} ›</a>)}
            </nav>
          </Col>
        </Row>
      </Container>
      <div className="quit-sources py-4">
        <Container>* Sample figures for this educational demo, not real data.</Container>
      </div>
    </>
  );
}

export default function Impact() {
  const { slug = "overview" } = useParams();
  const current = pages[slug] ? slug : "overview";

  return (
    <>
      <Container className="d-flex gap-2 overflow-auto py-4">
        {Object.entries(pages).map(([key, p]) => (
          <Link key={key} to={key === "overview" ? "/impact" : `/impact/${key}`}
            className={`impact-tab ${key === current ? "active" : ""}`}>{p.name}</Link>
        ))}
      </Container>
      <Article key={current} slug={current} />
    </>
  );
}
