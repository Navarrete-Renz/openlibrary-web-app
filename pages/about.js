import Link from "next/link";
import { Card } from "react-bootstrap";
import BookDetails from "@/components/BookDetails";
import PageHeader from "@/components/PageHeader";

export function getStaticProps(props) {
  return new Promise((resolve, reject) => {
    fetch(`https://openlibrary.org/works/OL82563W.json`)
      .then((res) => res.json())
      .then((data) => {
        resolve({ props: { staticPost: data } });
      });
  });
}

export default function About({ staticPost }) {
  return (
    <>
      <PageHeader text="About the Developer : Renz Navarrete" />
      <p>
        Hello my name is Renz Navarrete, a student at Seneca Polytechnic. I have
        chosen the book &apos;{staticPost.title} &apos;.
      </p>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus
        eleifend aliquam luctus. Etiam interdum pellentesque ante, quis aliquet
        ex aliquam at. Nulla non dignissim nulla. Mauris malesuada rhoncus eros
        at semper. Maecenas sapien lorem, egestas a sodales at, maximus nec
        massa. Aliquam condimentum justo in nulla facilisis, ac porttitor tellus
        convallis. In et ante egestas, placerat sem vitae, tempor nisi. Integer
        consectetur lectus magna, sed malesuada justo porta quis. Sed rhoncus
        sem et ante euismod, nec facilisis lacus rhoncus.
      </p>
      <br />
      <BookDetails book={staticPost} workId={"OL82563W"} showFavouriteBtn={false}/>
    </>
  );
}
