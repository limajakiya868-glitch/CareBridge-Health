import { useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { Form, Pagination } from "react-bootstrap";
import PageShell from "../components/common/PageShell.jsx";
import NewsItem from "../components/common/NewsItem.jsx";
import useFetch from "../hooks/useFetch.js";
import useDebounce from "../hooks/useDebounce.js";

export function News() {
  const { data, loading, error } = useFetch("/data/news.json");
  const [params, setParams] = useSearchParams();
  const [page, setPage] = useState(1);
  const query = params.get("q") || "";
  const search = useDebounce(query).toLowerCase();
  const found = data?.filter((n) => n.title.toLowerCase().includes(search)) || [];
  const pages = Math.ceil(found.length / 3);

  return (
    <PageShell title="News" loading={loading} error={error}>
      <Form.Control type="search" aria-label="Filter news" placeholder="Search news" value={query}
        onChange={(e) => {
          setParams(e.target.value ? { q: e.target.value } : {});
          setPage(1);
        }} />
      {found.slice((page - 1) * 3, page * 3).map((n) => <NewsItem key={n.id} {...n} />)}
      {found.length === 0 && <p className="mt-3">No news found.</p>}
      <Pagination className="mt-3">
        {Array.from({ length: pages }, (_, i) => (
          <Pagination.Item key={i} active={page === i + 1} onClick={() => setPage(i + 1)}>
            {i + 1}
          </Pagination.Item>
        ))}
      </Pagination>
    </PageShell>
  );
}

export function NewsDetails() {
  const { id } = useParams();
  const { data, loading, error } = useFetch("/data/news.json");
  const item = data?.find((n) => n.id === Number(id));

  return (
    <PageShell title={item?.title || "News details"} loading={loading} error={error}>
      <p className="text-muted">{item?.date}</p>
      <p>{item ? item.text : "News not found."}</p>
      <Link to="/news">Back to news</Link>
    </PageShell>
  );
}