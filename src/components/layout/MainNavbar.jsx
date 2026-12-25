import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Navbar, Nav, NavDropdown, Container, Form } from "react-bootstrap";

const menus = [
  { title: "About", links: [["Company overview", "/about"], ["Careers", "/careers"]] },
  { title: "Services", links: [["All services", "/services"]] },
  { title: "News", links: [["All news", "/news"]] },
];

const impact = [
  ["Impact", "/impact"], ["Healthy Planet", "/impact/planet"],
  ["Healthy People", "/impact/people"], ["Healthy Business", "/impact/business"],
  ["Healthy Community", "/impact/community"], ["Reporting and Governance", "/impact/reporting"],
];

export default function MainNavbar() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) navigate(`/news?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <Navbar expand="lg" bg="white" className="border-bottom" collapseOnSelect>
      <Container>
        <Navbar.Brand as={Link} to="/" className="brand">✚ CareBridge Health</Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="me-auto">
            {menus.map((menu) => (
              <NavDropdown key={menu.title} title={menu.title} id={`menu-${menu.title}`}>
                {menu.links.map(([label, to]) => (
                  <NavDropdown.Item key={to} as={Link} to={to} eventKey={to}>{label}</NavDropdown.Item>
                ))}
              </NavDropdown>
            ))}
            <NavDropdown title="Impact" id="menu-impact" className="mega">
              <Container className="py-4">
                <div className="row g-4">
                  <div className="col-lg-4 d-none d-lg-block">
                    <img src="/images/happening.jpg" alt="Community health team" className="mega-img" />
                    <p className="mt-3 mb-0">Find out how we support people, communities, business and the planet.</p>
                  </div>
                  <div className="col-lg-8 mega-links">
                    {impact.map(([label, to]) => (
                      <NavDropdown.Item key={to} as={Link} to={to} eventKey={to}>{label}</NavDropdown.Item>
                    ))}
                  </div>
                </div>
              </Container>
            </NavDropdown>
            <Nav.Link as={Link} to="/quit-tobacco" eventKey="/quit-tobacco">Quitting Tobacco</Nav.Link>
          </Nav>
          <Form role="search" onSubmit={handleSearch}>
            <Form.Control type="search" placeholder="Search news" aria-label="Search news"
              value={query} onChange={(e) => setQuery(e.target.value)} />
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
