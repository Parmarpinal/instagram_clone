import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const handleSubmit = () => {
    navigate("/home");
  }
  return (
    <>
        <div className="w-25 mx-auto d-block mb-3 mt-5">
            <img src='/images/text.png' alt="logo" className="w-100"/>
        </div>
        <div className="w-50 p-5 mx-auto d-block border-purple">
            <form className="w-100" onSubmit={(e) => e.preventDefault()}>
                <div className="mb-3">
                  <label for="username" className="form-label fs-5">User Name : </label>
                  <input type="text" className="form-control" id="username" placeholder="Enter user name" />
                </div>
                <div className="mb-3">
                  <label for="password" className="form-label fs-5">Password :</label>
                  <input type="password" className="form-control" id="password" placeholder="Enter password" />
                </div>
                <p><Link to='/register' className="cursor-pointer link">Are you new to instagram? Sign Up.</Link></p>
                <button onClick={handleSubmit} className="btn-purple mt-4">Login</button>
            </form>
        </div>
    </>
  );
}