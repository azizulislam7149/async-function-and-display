const loadData = async () => {
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/photos');
    const data = await res.json();
    displayData(data);
  } catch (error) {
    console.error('Data load error:', error);
  }
};

const displayData = (photos) => {
  const allDataLoaded = document.getElementById('all-data-load');
  allDataLoaded.innerHTML = ""; // Clear old data if reloaded

  // ✅ Only first 20 items (0 - 19)
  const limitedPhotos = photos.slice(0, 20);

  for (const photo of limitedPhotos) {
    const div = document.createElement('div');
    div.classList.add('photo-card');

    div.innerHTML = `
      <h1 class="album-id">Album ID: ${photo.albumId}</h1>
      <h2 class="photo-id">ID: ${photo.id}</h2>
      <h3 class="photo-title">Title: ${photo.title}</h3>
      <img class="main-img" src="${photo.url}" alt="Main Image">
      <img class="thumbnail-img" src="${photo.thumbnailUrl}" alt="Thumbnail">
    `;

    allDataLoaded.appendChild(div);
  }
};


