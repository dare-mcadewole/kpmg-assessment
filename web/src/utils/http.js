export async function fetchApi(...args) {
  const url = `http://localhost:3001/api${args[0]}`;
  return fetch(url, ...args.slice(1))
    .then((res) => res.json())
    .catch((e) => e);
}
