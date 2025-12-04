import { useAtom } from "jotai";
import { favouritesAtom } from "@/store";
import PageHeader from "@/components/PageHeader";
import { Row, Col } from "react-bootstrap";
import BookCard from "@/components/BookCard";

export default function Favourites() {
  const [favourites, setFavourites] = useAtom(favouritesAtom);
  if (!favourites) return null;

  console.log(favourites);
  return (
    <>
      {favourites.length > 0 ? (
        <>
          <PageHeader text={"Favourites"} subtext={"Your Favourite Books"} />
          <Row className="gy-4">
            {favourites.map((workId) => (
              <Col key={workId} lg={3} md={4} sm={6}>
                <BookCard workId={workId} />
              </Col>
            ))}
          </Row>
        </>
      ) : (
        <PageHeader
          text={"Nothing Here"}
          subtext={"You have no favourite books yet."}
        />
      )}
    </>
  );
}
