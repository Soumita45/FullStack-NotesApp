import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { verifyEmail } from "../features/userSlice";

const VerifyEmail = () => {
  const { token } = useParams();   
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [status, setStatus] = useState("verifying");
  const [error, setError] = useState("");

  useEffect(() => {
    console.log("TOKEN FROM URL:", token);

    if (!token) {
      setStatus("expired");
      setError("Verification token missing");
      return;
    }

    dispatch(verifyEmail(token))
      .unwrap()
      .then(() => {
        setStatus("success");
        setTimeout(() => {
          navigate("/login");
        }, 2500);
      })
      .catch((err) => {
        setStatus("expired");
        setError(err);
      });
  }, [dispatch, token, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="bg-white p-8 rounded-xl shadow-md text-center max-w-md w-full">

        {status === "verifying" && (
          <h1 className="text-xl font-semibold text-gray-600">
            Verifying your email...
          </h1>
        )}

        {status === "success" && (
          <>
            <h1 className="text-2xl font-semibold text-green-600">
              Email Verified Successfully
            </h1>
            <p className="text-gray-600 mt-2">
              Redirecting to login page...
            </p>
          </>
        )}

        {status === "expired" && (
          <>
            <h1 className="text-2xl font-semibold text-red-500">
              Verification Failed
            </h1>
            <p className="text-gray-600 mt-2">
              {error}
            </p>
          </>
        )}

      </div>
    </div>
  );
};

export default VerifyEmail;
