import { Link } from "react-router-dom";
import { Container } from "react-bootstrap";

const partners = ["CareBridge Pharmacy", "CareBridge Insurance", "CareBridge Clinics"];

export default function TopBar() {
  return (
    <div className="topbar py-2">
      <Container className="d-flex flex-wrap justify-content-between gap-2">
        <div className="d-flex flex-wrap gap-3">
          {partners.map((name) => (
            <Link key={name} to="/services">{name}</Link>
          ))}
        </div>
        <div className="d-flex gap-3">
          <Link to="/careers">Careers</Link>
          <Link to="/investors">Investors</Link>
          <Link to="/contact">Contact Us</Link>
        </div>
      </Container>
    </div>
  );
}