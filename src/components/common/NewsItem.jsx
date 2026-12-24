import { Link } from "react-router-dom";

export default function NewsItem({ id, title, date }) {
  return (
    <div className="border-bottom py-3">
      <small className="text-muted">{date}</small>
      <h6 className="mb-0">
        <Link to={`/news/${id}`} className="link-dark text-decoration-none">{title}</Link>
      </h6>
    </div>
  );
}