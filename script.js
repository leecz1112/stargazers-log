fetch("events.json")
  .then((response) => {
    if (!response.ok) {
      throw new Error(`Failed to load starred repositories: ${response.status}`);
    }

    return response.json();
  })
  .then((events) => {
    const list = document.querySelector("#starred");
    events.forEach((event) => {
      const item = document.createElement("li");
      item.textContent = `${event.name} — starred ${event.starred}`;
      list.appendChild(item);
    });
  })
  .catch((error) => {
    console.error(error);
    const list = document.querySelector("#starred");
    const item = document.createElement("li");
    item.textContent = "Unable to load starred repositories.";
    list.appendChild(item);
  });
