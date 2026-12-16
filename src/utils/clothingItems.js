const baseUrl = "http://localhost:3002";
const apiUrl = "http://localhost:3002";

const headers = { "Content-Type": "application/json" };

export const handleServerResponse = (res) => {
  if (res.status === 401) {
    localStorage.removeItem("jwt");
  }

  if (!res.ok) {
    return Promise.reject(`Error: ${res.status}`);
  }

  return res.json();
};

export const getItems = () => {
  return fetch(`${baseUrl}/items`, { headers }).then(handleServerResponse);
};

export const addItem = ({ name, imageUrl, weather }, token) => {
  return fetch(`${apiUrl}/items`, {
    method: "POST",
    headers: {
      ...headers,
      authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      name,
      imageUrl,
      weather,
    }),
  }).then(handleServerResponse);
};

export const deleteItem = (itemId, token) => {
  return fetch(`${apiUrl}/items/${itemId}`, {
    method: "DELETE",
    headers: {
      ...headers,
      authorization: `Bearer ${token}`,
    },
  }).then(handleServerResponse);
};

export const addLike = (itemId, token) => {
  return fetch(`${apiUrl}/items/${itemId}/likes`, {
    method: "PUT",
    headers: {
      ...headers,
      authorization: `Bearer ${token}`,
    },
  }).then(handleServerResponse);
};

export const removeLike = (itemId, token) => {
  return fetch(`${apiUrl}/items/${itemId}/likes`, {
    method: "DELETE",
    headers: {
      ...headers,
      authorization: `Bearer ${token}`,
    },
  }).then(handleServerResponse);
};
