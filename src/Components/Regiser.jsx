import { createUserWithEmailAndPassword, sendEmailVerification } from "firebase/auth";
import { auth } from "../Firebase/Firebase.config";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { useState } from "react";
import { Link } from "react-router";

const Regiser = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    const terms = e.target.terms.checked;
    console.log("Email Or Password =>", email, password, terms);
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;
    if (!passwordRegex.test(password)) {
      setError(
        "Password must be at least 6 characters and include uppercase, lowercase, number and special character.",
      );
      return;
    }
    if (!terms) {
      setError("Please accept our terms and conditions");
      return;
    }
    // reset status: success or error
    setError("");
    setSuccess(false);
    createUserWithEmailAndPassword(auth, email, password)
      .then((res) => {
        console.log(res.user);
        setSuccess(true);
        e.target.reset();
        sendEmailVerification(auth, res.user)
          .then(() => {
          alert("Please login to your email and verify your email address")
        })
      })
      .catch((error) => {
        console.log(error);
        setError(error.message);
      });
  };

  const hendleShowPasswordToggle = (e) => {
    e.preventDefault();
    setShowPassword(!showPassword);
  };

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold">Register Now!</h1>
          <p className="py-6">
            Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda
            excepturi exercitationem quasi. In deleniti eaque aut repudiandae et
            a id nisi.
          </p>
        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleSubmit} className="fieldset">
              <label className="label">Email</label>
              <input
                type="email"
                name="email"
                className="input"
                placeholder="Email"
              />
              <label className="label">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  className="input"
                  placeholder="Password"
                />
                <button
                  onClick={hendleShowPasswordToggle}
                  className="btn btn-xs absolute right-5 top-2"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              <div>
                <label className="label">
                  <input type="checkbox" name="terms" className="checkbox" />
                  Remember me
                </label>
              </div>
              <div>
                <a className="link link-hover">Forgot password?</a>
              </div>
              <button className="btn btn-neutral mt-4">Login</button>
            </form>
            <p>
              Already have an account please{" "}
              <Link to="/login" className="text-blue-400 underline">
                Login
              </Link>{" "}
            </p>
            {success && (
              <p className="text-green-400 text-sm">
                Account created successfully!
              </p>
            )}
            {error && <p className="text-red-400 text-sm">{error}</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Regiser;
