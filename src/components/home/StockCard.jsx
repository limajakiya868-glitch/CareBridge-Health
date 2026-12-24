 import { Card } from "react-bootstrap";

export default function StockCard() {
  return (
    <Card className="p-4 h-100 justify-content-center">
      <h4>CareBridge share price (demo)</h4>
      <p className="display-5 mb-1">$84.20</p>
      <p className="text-success">+1.15 (1.38%)</p>
      <small className="text-muted">Sample data for learning only.</small>
    </Card>
  );
}