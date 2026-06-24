import logo from './logo.svg';
import './App.css';
import { useFormik } from 'formik';
function App() {
  const formik = useFormik({
    initialValues: {
      email: "",
      password: ""
    },
    onSubmit: values => {
      console.log(values);
    },
    validateOnChange: false,
    validateOnBlur: false,
    validate: values => {
      const errors = {};
      if (!values.email) {
        errors.email = "Email is required";
      }
      if (!values.password) {
        errors.password = "Password is required";
      }
      return errors;
    }
  })
  return (
    <div className="login-container">
      <h2>Login Form</h2>
      <div className="input-group">
        <input type="email" name="email" placeholder="Email" value={formik.values.email} onChange={formik.handleChange} onBlur={formik.handleBlur} />
        {formik.errors.email ? <div>{formik.errors.email}</div> : null}
      </div>
      <div className="input-group">
        <input type="password" name="password" placeholder="Password" value={formik.values.password} onChange={formik.handleChange} onBlur={formik.handleBlur} />
        {formik.errors.password ? <div>{formik.errors.password}</div> : null}
      </div>
      <button className="login-button" onClick={formik.handleSubmit}>Login</button>
    </div>
  );
}

export default App;
