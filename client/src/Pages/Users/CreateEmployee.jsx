import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createEmployee } from "../../redux/action/user";
import {
  Divider,
  Dialog,
  DialogContent,
  DialogTitle,
  Slide,
  DialogActions,
  TextField,
} from "@mui/material";
import { PiNotepad, PiXLight } from "react-icons/pi";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="down" ref={ref} {...props} />;
});

const emptyErrors = () => ({
  firstName: "",
  lastName: "",
  username: "",
  password: "",
  phone: "",
  email: "",
});

const CreateUser = ({ open, setOpen, scroll }) => {
  const { isFetching } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const initialEmployeeState = {
    firstName: "",
    lastName: "",
    username: "",
    password: "",
    phone: "",
    email: "",
  };

  const [employeeData, setEmployeeData] = useState(initialEmployeeState);
  const [errors, setErrors] = useState(() => emptyErrors());

  useEffect(() => {
    if (!open) {
      setEmployeeData(initialEmployeeState);
      setErrors(emptyErrors());
    }
  }, [open]);

  const validate = () => {
    const next = emptyErrors();
    let ok = true;
    const { firstName, lastName, username, password, phone } = employeeData;

    if (!String(firstName).trim()) {
      next.firstName = "First name is required";
      ok = false;
    }
    if (!String(lastName).trim()) {
      next.lastName = "Last name is required";
      ok = false;
    }
    if (!String(username).trim()) {
      next.username = "Username is required";
      ok = false;
    }
    if (!String(password).trim()) {
      next.password = "Password is required";
      ok = false;
    }
    if (!String(phone).trim()) {
      next.phone = "Phone is required";
      ok = false;
    }

    setErrors(next);
    return ok;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    dispatch(createEmployee(employeeData, setOpen));
  };

  const handleChange = (field, value) => {
    setEmployeeData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div>
      <Dialog
        scroll={scroll}
        open={open}
        TransitionComponent={Transition}
        keepMounted
        onClose={handleClose}
        fullWidth="sm"
        maxWidth="sm"
        aria-describedby="alert-dialog-slide-description">
        <DialogTitle className="flex items-center justify-between">
          <div className="text-sky-400 font-primary">Add New Employee</div>
          <div className="cursor-pointer" onClick={handleClose}>
            <PiXLight className="text-[25px]" />
          </div>
        </DialogTitle>
        <DialogContent>
          <div className="flex flex-col gap-2 p-3 text-gray-500 font-primary">
            <div className="text-xl flex justify-start items-center gap-2 font-normal">
              <PiNotepad size={23} />
              <span>Employee Detials</span>
            </div>
            <Divider />
            <table className="mt-4">
              <tbody>
                <tr>
                  <td className="pb-4 text-lg align-top">First Name </td>
                  <td className="pb-4">
                    <TextField
                      size="small"
                      fullWidth
                      value={employeeData.firstName}
                      onChange={(e) => handleChange("firstName", e.target.value)}
                      error={Boolean(errors.firstName)}
                      helperText={errors.firstName || " "}
                    />
                  </td>
                </tr>
                <tr>
                  <td className="pb-4 text-lg align-top">Last Name </td>
                  <td className="pb-4">
                    <TextField
                      size="small"
                      fullWidth
                      value={employeeData.lastName}
                      onChange={(e) => handleChange("lastName", e.target.value)}
                      error={Boolean(errors.lastName)}
                      helperText={errors.lastName || " "}
                    />
                  </td>
                </tr>
                <tr>
                  <td className="pb-4 text-lg align-top">User Name </td>
                  <td className="pb-4">
                    <TextField
                      size="small"
                      fullWidth
                      value={employeeData.username}
                      onChange={(e) => handleChange("username", e.target.value)}
                      error={Boolean(errors.username)}
                      helperText={errors.username || " "}
                    />
                  </td>
                </tr>
                <tr>
                  <td className="pb-4 text-lg align-top">Email </td>
                  <td className="pb-4">
                    <TextField
                      size="small"
                      fullWidth
                      placeholder="Optional"
                      value={employeeData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      helperText=" "
                    />
                  </td>
                </tr>
                <tr>
                  <td className="flex items-start pt-2 text-lg align-top">Password </td>
                  <td className="pb-4">
                    <TextField
                      type="password"
                      value={employeeData.password}
                      onChange={(e) => handleChange("password", e.target.value)}
                      size="small"
                      fullWidth
                      error={Boolean(errors.password)}
                      helperText={errors.password || " "}
                    />
                  </td>
                </tr>
                <tr>
                  <td className="flex items-start pt-2 text-lg align-top">Phone </td>
                  <td className="pb-4">
                    <TextField
                      type="number"
                      size="small"
                      value={employeeData.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      fullWidth
                      error={Boolean(errors.phone)}
                      helperText={errors.phone || " "}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </DialogContent>
        <DialogActions>
          <button
            onClick={handleClose}
            variant="contained"
            type="reset"
            className="bg-[#d7d7d7] px-4 py-2 rounded-lg text-gray-500 mt-4 hover:text-white hover:bg-[#6c757d] border-[2px] border-[#efeeee] hover:border-[#d7d7d7] font-thin transition-all">
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            variant="contained"
            className="bg-primary-red px-4 py-2 rounded-lg text-white mt-4 hover:bg-red-400 font-thin">
            {isFetching ? "Submitting..." : "Submit"}
          </button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default CreateUser;