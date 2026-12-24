import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Row, Col, Card, Button } from "react-bootstrap";
import PageShell from "../components/common/PageShell.jsx";
import useFetch from "../hooks/useFetch.js";

export function Services() {
  const { data, loading, error } = useFetch("/data/services.json");
  const [category, setCategory] = useState("All");
  const list = data?.filter((s) => category === "All" || s.category === category);

  return (
    <PageShell title="Services" loading={loading} error={error}>
      <div className="d-flex flex-wrap gap-2 mb-4">
        {["All", "Care", "Pharmacy", "Insurance"].map((c) => (
          <Button key={c} onClick={() => setCategory(c)}
            className={c === category ? "btn-accent" : ""} variant="outline-secondary">{c}</Button>
        ))}
      </div>
      <Row className="g-4">
        {list?.map((s) => (
          <Col md={6} key={s.id}>
            <Card className="p-4 h-100">
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <Link to={`/services/${s.id}`}>View details</Link>
            </Card>
          </Col>
        ))}
      </Row>
    </PageShell>
  );
}

export function ServiceDetails() {
  const { id } = useParams();
  const { data, loading, error } = useFetch("/data/services.json");
  const item = data?.find((s) => s.id === Number(id));

  return (
    <PageShell title={item?.title || "Service details"} loading={loading} error={error}>
      <p>{item ? item.text : "Service not found."}</p>
      <Link to="/services">Back to services</Link>
    </PageShell>
  );
}