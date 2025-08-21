import { useQuery } from "@tanstack/react-query";
import { getAssets, addAsset } from "../funcs/dashboard";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";

const useGetAssets = () => {
    const { data, isLoading, isError, error } = useQuery({
        queryKey: ['assets'],
        queryFn: getAssets,
    });

    return {
        assets: data,
        isLoading,
        isError,
        error,
    };
};


const useAddAssetsMutation = () => {
    const navigate = useNavigate();
  
    return useMutation({
      mutationFn: addAsset,
      onSuccess: (data) => {
        console.log(data);
        toast.success("Asset added successfully!");
        navigate("/system/asset-management");
      },
      onError: (err: any) => {
        let errorMessage = "Something went wrong";
        if (!err.response) {
          errorMessage = "Network error. Please check your connection and try again.";
        } else if (err.response.status >= 500) {
          errorMessage = "Server error. Please try again later.";
        } else if (err.response.data?.message) {
          errorMessage = err.response.data.message;
        }
        toast.error(errorMessage);
      }
    });
  };
  

export {
    useGetAssets,
    useAddAssetsMutation
}