import { useEffect, useState } from "react";
import { Container, Row, Col, Card, Image, Button, Collapse } from "react-bootstrap";

const cdc = "https://www.cdc.gov/tobacco/media/pdfs/2024/09/cdc-osh-ncis-data-report-508.pdf";
const hhs = "https://www.hhs.gov/sites/default/files/2020-cessation-sgr-executive-summary.pdf";

export default function QuitTobacco() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.title = "Quitting Tobacco | CareBridge Health";
  }, []);

  return (
    <>
      <section className="border-bottom">
        <Row className="g-0 align-items-center">
          <Col lg={6} className="p-4 p-lg-5">
            <h1 className="quit-title">A healthier life starts when tobacco stops</h1>
            <p>This year, we want to help you quit for good.</p>
          </Col>
          <Col lg={6}>
            <img src="/images/pharmacy.jpg" alt="Pharmacist helping a customer" className="quit-hero" />
          </Col>
        </Row>
      </section>

      <Container className="py-5">
        <Row className="g-5 align-items-center">
          <Col md={8}>
            <p>Quitting is hard, but you do not have to do it alone. A doctor or pharmacist can help you make a plan.</p>
            <p>Our goal is a tobacco-free generation, and support for everyone who wants to stop.</p>
          </Col>
          <Col md={4} className="text-center">
            <Image src="/images/insurance.jpg" alt="Doctor greeting a patient" roundedCircle className="quit-circle" />
          </Col>
        </Row>

        <h2 className="display-6 my-5">When it comes to tobacco, we love quitters</h2>

        <Card className="p-4 p-md-5">
          <Row className="g-4">
            <Col md={6}>
              <div className="quit-mark">✚</div>
              <div className="stat-big">49M</div>
              <p className="fs-3">U.S. adults use tobacco products<a href="#sources">*</a></p>
            </Col>
            <Col md={6}>
              <div className="stat">68%</div>
              <p>of adult smokers want to quit<a href="#sources">*</a></p>
              <div className="stat">73%</div>
              <p>of tobacco users use combustible products<a href="#sources">*</a></p>
            </Col>
          </Row>
        </Card>

        <p className="mt-5">Watch how quitting can change everyday life.</p>
        <video className="w-100 rounded-4" controls src="/videos/story.mp4"
          poster="/images/happening.jpg" aria-label="Quitting tobacco story" />

        <Button variant="link" className="text-dark text-decoration-none mt-3"
          onClick={() => setOpen(!open)} aria-expanded={open}>
          {open ? "⌃" : "⌄"} Transcript text
        </Button>
        <Collapse in={open}>
          <div><p>Choosing to quit is a first step. Ask for support, plan for cravings and keep trying.</p></div>
        </Collapse>
      </Container>

      <section id="sources" className="quit-sources py-5">
        <Container>
          <p>*49M and 73%: CDC, Tobacco Product Use Among Adults (2024). <a href={cdc} target="_blank" rel="noreferrer">Read report</a></p>
          <p>*68%: U.S. HHS, Smoking Cessation: A Report of the Surgeon General (2020). <a href={hhs} target="_blank" rel="noreferrer">Read summary</a></p>
        </Container>
      </section>
    </>
  );
}
