import { useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { Row, Col, Card, Form, Button, Breadcrumb } from "react-bootstrap";
import PageShell from "../components/common/PageShell.jsx";
import useFetch from "../hooks/useFetch.js";

const titles = { all: "News", press: "Press releases", insight: "Insights & Innovations" };
const empty = { category: "", topic: "", year: "" };

function Crumbs() {
  return (
    <Breadcrumb>
      <Breadcrumb.Item linkAs={Link} linkProps={{ to: "/" }}>Home</Breadcrumb.Item>
      <Breadcrumb.Item linkAs={Link} linkProps={{ to: "/news" }}>News</Breadcrumb.Item>
    </Breadcrumb>
  );
}

export function News({ type = "all" }) {
  const { data, loading, error } = useFetch("/data/news.json");
  const [params] = useSearchParams();
  const q = (params.get("q") || "").toLowerCase();
  const [draft, setDraft] = useState(empty);
  const [filter, setFilter] = useState(empty);
  const [page, setPage] = useState(1);

  const list = (data || []).filter((n) => type === "all" || n.type === type);
  const value = (n, key) => (key === "year" ? n.date.slice(-4) : n[key]);
  const found = list.filter((n) =>
    n.title.toLowerCase().includes(q) &&
    Object.entries(filter).every(([k, v]) => !v || value(n, k) === v));
  const total = Math.max(1, Math.ceil(found.length / 6));
  const current = Math.min(page, total);

  return (
    <PageShell title={titles[type]} loading={loading} error={error}>
      <Crumbs />
      <h4 className="fw-semibold mt-4">Refine results</h4>
      <Row className="g-3 align-items-end mb-4">
        {Object.keys(empty).map((key) => (
          <Col md key={key}>
            <Form.Label htmlFor={key} className="text-capitalize fw-semibold">{key}</Form.Label>
            <Form.Select id={key} value={draft[key]} onChange={(e) => setDraft({ ...draft, [key]: e.target.value })}>
              <option value="">All</option>
              {[...new Set(list.map((n) => value(n, key)))].map((v) => <option key={v}>{v}</option>)}
            </Form.Select>
          </Col>
        ))}
        <Col md="auto">
          <Button className="btn-accent" onClick={() => { setFilter(draft); setPage(1); }}>Apply</Button>
        </Col>
      </Row>

      <Row className="g-4">
        {found.slice((current - 1) * 6, current * 6).map((n) => (
          <Col md={6} lg={4} key={n.id}>
            <Card className="h-100 news-card">
              <Card.Img variant="top" src={`/images/${n.image}.jpg`} alt="" />
              <Card.Body className="p-4">
                <p className="text-muted">{n.date}</p>
                <Link to={`/news/${n.id}`} className="stretched-link news-title">{n.title}</Link>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
      {!found.length && <p>No news found.</p>}

      <div className="text-center mt-5">
        <p>Page {current} of {total}</p>
        <Button variant="link" disabled={current === 1} onClick={() => setPage(current - 1)} aria-label="Previous page">‹</Button>
        {Array.from({ length: total }, (_, i) => (
          <Button key={i} variant="link" className={current === i + 1 ? "page-on" : "text-dark"}
            onClick={() => setPage(i + 1)}>{i + 1}</Button>
        ))}
        <Button variant="link" disabled={current === total} onClick={() => setPage(current + 1)} aria-label="Next page">›</Button>
      </div>
    </PageShell>
  );
}

export function NewsDetails() {
  const { id } = useParams();
  const { data, loading, error } = useFetch("/data/news.json");
  const item = data?.find((n) => n.id === Number(id));

  return (
    <PageShell title={item?.title || "News not found"} loading={loading} error={error}>
      <Crumbs />
      {item && (
        <article style={{ maxWidth: 800 }}>
          <p className="text-muted">{item.date} | {item.topic}</p>
          <img src={`/images/${item.image}.jpg`} alt="" className="article-img" />
          <p className="fs-5 mt-4">{item.text}</p>
        </article>
      )}
      <Link to="/news">Back to news</Link>
    </PageShell>
  );
}

const contacts = [
  ["Corporate news", "Company announcements and leadership.", "press@carebridge.example"],
  ["Pharmacy", "Medicine and pharmacy service questions.", "pharmacy.media@carebridge.example"],
  ["Community", "Health camps and local programs.", "community.media@carebridge.example"],
];

export function MediaContacts() {
  return (
    <PageShell title="Media Contacts">
      <Crumbs />
      <p>For journalists only. These are demo addresses.</p>
      <Row className="g-4">
        {contacts.map(([title, text, email]) => (
          <Col md={4} key={title}>
            <Card className="p-4 h-100"><h4>{title}</h4><p>{text}</p><a href={`mailto:${email}`}>{email}</a></Card>
          </Col>
        ))}
      </Row>
    </PageShell>
  );
}

export function MediaLibrary() {
  return (
    <PageShell title="Media Library">
      <Crumbs />
      <Row className="g-4">
        {["hero", "pharmacy", "health", "happening", "invest", "growth"].map((name) => (
          <Col sm={6} lg={4} key={name}>
            <Card className="h-100">
              <Card.Img variant="top" src={`/images/${name}.jpg`} alt={`${name} photo`} />
              <Card.Body><a href={`/images/${name}.jpg`} download>Download photo</a></Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </PageShell>
  );
}
