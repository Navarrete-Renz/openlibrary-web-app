import { getToken } from "./authenticate";

export async function addToFavourites(id) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/favourites/${id}`, {
    method: "PUT",
    headers: {
      authorization: `JWT ${getToken()}`,
    },
  });

  const data = await res.json();
  if (res.status === 200) {
    console.log("Added to favourites:", data);
    return data;
  } else {
    return [];
  }
}

export async function removeFromFavourites(id) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/favourites/${id}`,
    {
      method: "DELETE",
      headers: {
        authorization: `JWT ${getToken()}`,
      },
    }
  );

  const data = await res.json();
  if (res.status === 200) {
    console.log("Removed from favourites:", data);
    return data;
  } else {
    return [];
  }
}

export async function getFavourites() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/favourites`, {
    method: "GET",
    headers: {
      authorization: `JWT ${getToken()}`,
    },
  });

  const data = await res.json();
  if (res.status === 200) {
    return data;
  } else {
    return [];
  }
}
