import useSWR from "swr";
import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { Pagination, Table } from "react-bootstrap";
import PageHeader from "@/components/PageHeader";

export default function Books() {
  const [page, setPage] = useState(1);
  const [pageData, setPageData] = useState([]);
  const router = useRouter();

  const queryString = new URLSearchParams(router.query).toString();

  const { data, error } = useSWR(
    `https://openlibrary.org/search.json?${queryString}&page=${page}&limit=10`
  );

  // Object.keys(router.query).forEach((key) => {
  //   console.log(`parameter: ${key} - value: ${router.query[key]}`);
  // });

  useEffect(() => {
    if (data && data.docs) {
      setPageData(data.docs);
    }
  }, [data]);

  // console.log(router.query);
  const previous = () => setPage(page > 1 ? page - 1 : page);
  const next = () => setPage(page + 1);
  return (
    <>
      <PageHeader
        text={`Search Results`}
        subtext={`${Object.keys(router.query)
          .map((key) => `${key}: ${router.query[key]}`)
          .join(", ")}`}
      />
      <Table striped hover>
        <thead>
          <tr>
            <th style={{ width: "80%" }}>Title</th>
            <th style={{ width: "20%" }}>Publish Year</th>
          </tr>
        </thead>
        <tbody>
          {pageData.map((book) => (
            <tr key={book.key} onClick={() => router.push(`${book.key}`)}>
              <td>{book.title}</td>
              <td>
                {book.first_publish_year ? book.first_publish_year : "N/A"}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Pagination>
        <Pagination.Prev onClick={previous} />
        <Pagination.Item>Page {page}</Pagination.Item>
        <Pagination.Next onClick={next} />
      </Pagination>
    </>
  );
}
