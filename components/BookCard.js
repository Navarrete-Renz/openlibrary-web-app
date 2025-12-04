import useSWR from "swr";
import Error from "next/error";
import { Card, Button } from "react-bootstrap";
import Link from "next/link";

export default function BookCard({ workId }) {
  const { data, error } = useSWR(
    `https://openlibrary.org/works/${workId}.json`
  );
  if (error || !data) return <Error statusCode={404} />;
  console.log("book card data:", data);
  return (
    <>
      <Link href={`works/${workId}`} className="text-decoration-none">
        <Card
          className="card-hover"
          style={{ cursor: "pointer" }}
        >
          <Card.Img
            variant="top"
            onError={(event) => {
              event.target.onerror = null; // Remove the event handler to prevent infinite loop
              event.target.src =
                "https://placehold.co/400x600?text=Cover+Not+Available";
            }}
            className="img-fluid w-100"
            src={`https://covers.openlibrary.org/b/id/${data.covers?.[0]}-M.jpg`}
            alt="Cover Image"
          />
          <Card.Body>
            <Card.Title>{data.title ? data.title : ""}</Card.Title>
            <Card.Text>
              Published: {data.first_publish_year ? data.first_publish_year : "N/A"}
            </Card.Text>
            {/* <Button variant="primary" href={`/works/${workId}`}>
            View Details
          </Button> */}
          </Card.Body>
        </Card>
      </Link>
    </>
  );
}
