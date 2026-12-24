import { useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import Hero from "../components/home/Hero.jsx";
import StrengthTabs from "../components/home/StrengthTabs.jsx";
import FeaturedNews from "../components/home/FeaturedNews.jsx";
import NewsletterCard from "../components/home/NewsletterCard.jsx";
import StockCard from "../components/home/StockCard.jsx";
import StorySection from "../components/home/StorySection.jsx";
import GrowthSection from "../components/home/GrowthSection.jsx";
import ImageOverlayCard from "../components/common/ImageOverlayCard.jsx";

export default function Home() {
  useEffect(() => {
    document.title = "Home | CareBridge Health";
  }, []);

  return (
    <>
      <Hero />
      <StrengthTabs />
      <FeaturedNews />
      <Container className="py-5">
        <Row className="g-4">
          <Col lg={7}><NewsletterCard /></Col>
          <Col lg={5}><StockCard /></Col>
        </Row>
      </Container>
      <StorySection />
      <ImageOverlayCard image="/images/happening.jpg" alt="Community health camp"
        title="What's happening" text="Join our free community health days."
        to="/news" position="end" />
      <ImageOverlayCard image="/images/invest.jpg" alt="Medical research lab"
        title="Investing in health" text="Supporting research and healthier communities."
        to="/impact" />
      <GrowthSection />
    </>
  );
}