import { useState } from "react";
import styles from "./register.module.css";
import { useNavigate } from "react-router-dom";


function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    address: "",
    phone: "",
    password: "",
    confirmPassword: ""
  });

  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  }

  function validate() {
    const newErr = {};
    if (!formData.fullName.trim()) newErr.fullName = "Ism kiritish majburiy";
    if (!formData.email.includes("@")) newErr.email = "Email noto'g'ri kiritilgan";
    if (!formData.address.trim()) newErr.address = "Address kiritish majburiy";
    if (!formData.phone.trim()) newErr.phone = "Telefon raqamini kiritish majburiy";
    if (formData.password.trim().length < 6) newErr.password = "Parol kamida 6 ta belgidan iborat bo'lishi kerak";
    if (formData.password !== formData.confirmPassword) newErr.confirmPassword = "Parollar bir xil bo'lishi kerak";
    return newErr;
  }

  function saveUser() {
    try {
      fetch("https://689747d2250b078c20417803.mockapi.io/Users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ ...formData })
      }).then(res => res.json().then(data => console.log(data)));
    } catch (error) {
      console.log(error);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errValidation = validate();
    if (Object.keys(errValidation).length > 0) {
      setErrors(errValidation);
      return;
    } else {
      saveUser();
      alert("Ro'yxatdan o'tildi");
      navigate('/auth/login');
      setFormData({
        fullName: "",
        email: "",
        address: "",
        phone: "",
        password: "",
        confirmPassword: ""
      });
    }
    setErrors({});
  }

  return (
    <div className={styles.body}>
      <div className={styles.registerBox}>
        <h1>Register</h1>
        <form onSubmit={handleSubmit}>
          <div>
            {errors.fullName && (
              <label htmlFor="fullName" style={{ color: "red" }}>{errors.fullName}</label>
            )}
            <br />
            <input
              type="text"
              id="fullName"
              name="fullName"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={handleChange}
            />
          </div>
          <div>
            {errors.email && (
              <label htmlFor="email" style={{ color: "red" }}>{errors.email}</label>
            )}
            <br />
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Email address"
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          <div>
            {errors.address && (
              <label htmlFor="address" style={{ color: "red" }}>{errors.address}</label>
            )}
            <br />
            <input
              type="text"
              id="address"
              name="address"
              placeholder="Address"
              value={formData.address}
              onChange={handleChange}
            />
          </div>
          <div>
            {errors.phone && (
              <label htmlFor="phone" style={{ color: "red" }}>{errors.phone}</label>
            )}
            <br />
            <input
              type="text"
              id="phone"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>
          <div>
            {errors.password && (
              <label htmlFor="password" style={{ color: "red" }}>{errors.password}</label>
            )}
            <br />
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>
          <div>
            {errors.confirmPassword && (
              <label htmlFor="confirmPassword" style={{ color: "red" }}>{errors.confirmPassword}</label>
            )}
            <br />
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
            />
          </div>
          <button className={styles.btn} type="submit">Register</button>
        </form>
        <p>
          Already have an account? <a href="/auth/login">Login</a>
        </p>
      </div>
    </div>
  );
}

export default Register;