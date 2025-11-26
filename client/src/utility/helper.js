export const getImages = async () => {
  const apiKey = import.meta.env.VITE_NASA_API_KEY;
  try {
    const url = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}`;
    const res = await fetch(url);
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error.message);
  }
};
