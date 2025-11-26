import { useQuery } from "@tanstack/react-query";
import { getImages } from "../utility/helper";

const useGetImage = () => {
  return useQuery({
    queryKey: ["images"],
    queryFn: () => getImages(),
  });
};

export default useGetImage;
