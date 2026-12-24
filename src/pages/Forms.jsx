import { ListGroup } from "react-bootstrap";
import PageShell from "../components/common/PageShell.jsx";
import SimpleForm from "../components/common/SimpleForm.jsx";
import useFetch from "../hooks/useFetch.js";

export function Careers() {
  const { data, loading, error } = useFetch("/data/jobs.json");
  return (
    <PageShell title="Careers" loading={loading} error={error}>
      <ListGroup className="mb-4">
        {data?.map((j) => <ListGroup.Item key={j.id}>{j.title}, {j.place}</ListGroup.Item>)}
      </ListGroup>
      <h2>Apply now</h2>
      <SimpleForm fields={["name", "email", "position"]} button="Send application" />
    </PageShell>
  );
}

export function Investors() {
  const { data, loading, error } = useFetch("/data/stock.json");
  return (
    <PageShell title="Investors" loading={loading} error={error}>
      <p className="display-5">${data?.price.toFixed(2)}</p>
      <p>Change: +{data?.change} (demo data)</p>
      <h2>Reports</h2>
      <ul>{data?.reports.map((r) => <li key={r}>{r}</li>)}</ul>
    </PageShell>
  );
}

export const Contact = () => (
  <PageShell title="Contact Us">
    <SimpleForm fields={["name", "email", "message"]} button="Send message" />
  </PageShell>
);