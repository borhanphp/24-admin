import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
// import { useQuery } from 'react-query';
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginSuccess } from "../store/actions/userActions";
import { loginApi } from "../store/api/authApi";

import BrandButton from "../ChildComponents/BrandButton";
import Input from "../ChildComponents/Input";

function LoginAndRegistration() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState(" ");
  const [loading, setLoading] = useState(false);

  const mutation = useMutation({
    mutationFn: (data) => {
      return loginApi(data);
    },

    onSuccess: (data) => {
      dispatch(loginSuccess({ token: data.token }));
      setLoading(false);
      setError(data.message);
      reset();
      navigate("/dashboard", { replace: true });
    },
    onError: (error) => {
      setError(error.message || "An unknown error occurred");
      setTimeout(() => setError(""), 8000);
      setLoading(false);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      mutation.mutate({
        email,
        password,
      });
    } catch (error) {
      console.error("Caught error in handleSubmit:", error.message);
      setError(error.message);
      setTimeout(() => setError(" "), 8000);
    }
  };

  const reset = () => {
    setEmail("");
    setPassword("");
  };

  return (
    <div className="mt-5">
      <div className="loginImage d-flex justify-content-center align-items-center pt-3">
        <div>
          <div className="w-100 text-center">
            <h1 className="fw-bold">News Paper ADMIN</h1>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="my-5 d-flex justify-content-center">
              <div className="w-100">
                <Input
                  icon="alternate_email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  placeholder="Email"
                />

                <Input
                  icon="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type="password"
                  placeholder="Passoword"
                />

                <p className="text-danger f-13"> {error}</p>
                <BrandButton
                  type="submit"
                  title={`${!loading ? "Login" : "Loading...."}`}
                  className="mt-3"
                />
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default LoginAndRegistration;
