import { useState } from "react";
import { Card, Form, Button, Alert, Image } from "react-bootstrap";

export default function NewsletterCard() {
  const [email, setEmail] = useState("");
  const [valid, setValid] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    setValid(ok);
    if (ok) setEmail("");
  };

  return (
    <Card className="p-4 h-100">
      <Image src="/images/newsletter.jpg" alt="Doctor using a tablet" fluid className="rounded-4 mb-3" />
      <h3>Get health tips by email</h3>
      <Form noValidate onSubmit={handleSubmit} className="d-flex flex-wrap gap-2">
        <Form.Control className="w-auto flex-grow-1" type="email" placeholder="Your email"
          aria-label="Newsletter email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Button type="submit" className="btn-accent">Sign up</Button>
      </Form>
      {valid !== null && (
        <Alert className="mt-3 mb-0" variant={valid ? "success" : "danger"}>
          {valid ? "You are subscribed!" : "Please enter a valid email."}
        </Alert>
      )}
    </Card>
  );
}