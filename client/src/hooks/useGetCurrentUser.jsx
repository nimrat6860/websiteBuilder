import axios from "axios";
import React, { useEffect } from "react";
import { url } from "../App";
import { useDispatch } from "react-redux";
import { setUserData } from "../../redux/userSlice";

const useGetCurrentUser = () => {
  const dispatch = useDispatch()
  useEffect(() => {
    const getCurrentUser = async () => {
      try {
        const result = await axios.get(`${url}/api/user/me`, {
          withCredentials: true,
        });
        dispatch(setUserData(result.data))
      } catch (error) {
        console.log(error);
      }
    };
    getCurrentUser();
  }, []);
};

export default useGetCurrentUser;
