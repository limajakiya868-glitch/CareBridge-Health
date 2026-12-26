import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Navbar, Nav, NavDropdown, Container, Form } from "react-bootstrap";

const menus = [
  { title: "About", links: [["Company overview", "/about"], ["Careers", "/careers"]] },
  { title: "Services", links: [["All services", "/services"]] },

];

const impact = [
  ["Impact", "/impact"], ["Healthy Planet", "/impact/planet"],
  ["Healthy People", "/impact/people"], ["Healthy Business", "/impact/business"],
  ["Healthy Community", "/impact/community"], ["Reporting and Governance", "/impact/reporting"],
];

const canHover = () => window.matchMedia("(hover: hover) and (min-width: 992px)").matches;

export default function MainNavbar() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const navigate = useNavigate();

  const closeAll = () => {
    setOpen(null);
    setExpanded(false);
  };

  const menuProps = (title) => ({
    title,
    id: `menu-${title}`,
    show: open === title,
    onToggle: (next) => setOpen(next ? title : null),
    onMouseEnter: () => canHover() && setOpen(title),
    onMouseLeave: () => canHover() && setOpen(null),
  });

  const item = (label, to) => (
    <NavDropdown.Item key={to} as={Link} to={to} onClick={closeAll}>{label}</NavDropdown.Item>
  );

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) navigate(`/news?q=${encodeURIComponent(query.trim())}`);
    closeAll();
  };

  return (
    <Navbar expand="lg" bg="white" className="border-bottom" expanded={expanded} onToggle={setExpanded}>
      <Container>
        <Navbar.Brand as={Link} to="/" className="brand" onClick={closeAll}>✚ CareBridge Health</Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="me-auto">
            {menus.map((menu) => (
              <NavDropdown key={menu.title} {...menuProps(menu.title)}>
                {menu.links.map(([label, to]) => item(label, to))}
              </NavDropdown>
            ))}
            {/* menu-news-mega */}
            <NavDropdown {...menuProps("News")} className="mega">
              <Container className="py-4">
                <div className="row g-4">
                  <div className="col-lg-4 d-none d-lg-block">
                    <img src="/images/newsletter.jpg" alt="Health news" className="mega-img" />
                    <p className="mt-3 mb-0">Find everyday health news, media resources and more.</p>
                  </div>
                  <div className="col-lg-8 mega-links">
                    {[["News", "/news"], ["Media Contacts", "/news/contacts"], ["Press Releases", "/news/press"],
                      ["Media Library", "/news/media"], ["Insights & Innovations", "/news/insights"]].map(([label, to]) => item(label, to))}
                  </div>
                </div>
              </Container>
            </NavDropdown>
            <NavDropdown {...menuProps("Impact")} className="mega">
              <Container className="py-4">
                <div className="row g-4">
                  <div className="col-lg-4 d-none d-lg-block">
                    <img src="/images/happening.jpg" alt="Community health team" className="mega-img" />
                    <p className="mt-3 mb-0">Find out how we support people, communities, business and the planet.</p>
                  </div>
                  <div className="col-lg-8 mega-links">
                    {impact.map(([label, to]) => item(label, to))}
                  </div>
                </div>
              </Container>
            </NavDropdown>
            <Nav.Link as={Link} to="/quit-tobacco" onClick={closeAll}>Quitting Tobacco</Nav.Link>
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
