import { Form, Button, Alert } from "react-bootstrap";
import useForm from "../../hooks/useForm.js";

export default function SimpleForm({ fields, button }) {
  const initial = Object.fromEntries(fields.map((f) => [f, ""]));
  const { values, errors, sent, handleChange, handleSubmit } = useForm(initial);

  return (
    <Form noValidate onSubmit={handleSubmit} style={{ maxWidth: 500 }}>
      {fields.map((name) => (
        <Form.Group key={name} controlId={name} className="mb-3">
          <Form.Label className="text-capitalize">{name}</Form.Label>
          <Form.Control name={name} value={values[name]} onChange={handleChange}
            type={name === "email" ? "email" : "text"}
            as={name === "message" ? "textarea" : "input"}
            isInvalid={!!errors[name]} />
          <Form.Control.Feedback type="invalid">{errors[name]}</Form.Control.Feedback>
        </Form.Group>
      ))}
      <Button type="submit" className="btn-accent">{button}</Button>
      {sent && <Alert variant="success" className="mt-3">Submitted successfully!</Alert>}
    </Form>
  );
}