import useGetImage from "./hooks/useGetImage";
import "./app.styles.scss";
const App = () => {
  const { data, isLoading, isPending } = useGetImage();
  console.log({ data });

  if (isPending) {
    return <h1>Loading</h1>;
  }
  return <div>{data && <img src={data?.hdurl} />}</div>;
};

export default App;
