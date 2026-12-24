import { useState } from "react";

export default function useForm(initial) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
    setSent(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = {};
    Object.entries(values).forEach(([key, value]) => {
      if (!value.trim()) found[key] = "This field is required.";
    });
    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      found.email = "Enter a valid email.";
    setErrors(found);
    const ok = Object.keys(found).length === 0;
    setSent(ok);
    if (ok) setValues(initial);
  };

  return { values, errors, sent, handleChange, handleSubmit };
}