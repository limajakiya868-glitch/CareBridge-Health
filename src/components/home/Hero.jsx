import ImageOverlayCard from "../common/ImageOverlayCard.jsx";

export default function Hero() {
  return (
    <ImageOverlayCard image="/images/hero.jpg" alt="Doctor talking with a patient"
      title="Health care that fits your life"
      text="Trusted care, pharmacy and coverage in one place." to="/services" />
  );
}