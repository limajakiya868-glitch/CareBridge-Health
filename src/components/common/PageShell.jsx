import { useEffect } from "react";
import { Container, Spinner, Alert } from "react-bootstrap";

export default function PageShell({ title, loading, error, children }) {
  useEffect(() => {
    document.title = `${title} | CareBridge Health`;
  }, [title]);

  return (
    <Container className="py-5">
      <h1 className="mb-4">{title}</h1>
      {loading && <Spinner animation="border" role="status" aria-label="Loading" />}
      {error && <Alert variant="danger">{error}</Alert>}
      {!loading && !error && children}
    </Container>
  );
}