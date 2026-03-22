import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createClient } from "../../redux/action/user";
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

const CreateClient = ({ open, setOpen, scroll }) => {
  const { isFetching } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const initialState = {
    firstName: "",
    lastName: "",
    username: "",
    password: "",
    phone: "",
    email: "",
  };

  const [clientData, setClientData] = useState(initialState);
  const [errors, setErrors] = useState(() => emptyErrors());

  useEffect(() => {
    if (!open) {
      setClientData(initialState);
      setErrors(emptyErrors());
    }
  }, [open]);

  const validate = () => {
    const next = emptyErrors();
    let ok = true;
    const { firstName, lastName, username, password, phone, email } = clientData;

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
    if (!String(email).trim()) {
      next.email = "Email is required";
      ok = false;
    }

    setErrors(next);
    return ok;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    dispatch(createClient(clientData, setOpen));
  };

  const handleChange = (field, value) => {
    setClientData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <Dialog
      scroll={scroll}
      open={open}
      TransitionComponent={Transition}
      keepMounted
      onClose={handleClose}
      fullWidth="sm"
      maxWidth="sm"
      aria-describedby="create-client-dialog">
      <DialogTitle className="flex items-center justify-between">
        <div className="text-sky-400 font-primary">Add New Client</div>
        <div className="cursor-pointer" onClick={handleClose}>
          <PiXLight className="text-[25px]" />
        </div>
      </DialogTitle>
      <DialogContent>
        <div className="flex flex-col gap-2 p-3 text-gray-500 font-primary">
          <div className="text-xl flex justify-start items-center gap-2 font-normal">
            <PiNotepad size={23} />
            <span>Client details</span>
          </div>
          <Divider />
          <table className="mt-4">
            <tbody>
              <tr>
                <td className="pb-4 text-lg align-top">First name </td>
                <td className="pb-4">
                  <TextField
                    size="small"
                    fullWidth
                    value={clientData.firstName}
                    onChange={(e) => handleChange("firstName", e.target.value)}
                    error={Boolean(errors.firstName)}
                    helperText={errors.firstName || " "}
                  />
                </td>
              </tr>
              <tr>
                <td className="pb-4 text-lg align-top">Last name </td>
                <td className="pb-4">
                  <TextField
                    size="small"
                    fullWidth
                    value={clientData.lastName}
                    onChange={(e) => handleChange("lastName", e.target.value)}
                    error={Boolean(errors.lastName)}
                    helperText={errors.lastName || " "}
                  />
                </td>
              </tr>
              <tr>
                <td className="pb-4 text-lg align-top">Username </td>
                <td className="pb-4">
                  <TextField
                    size="small"
                    fullWidth
                    value={clientData.username}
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
                    type="email"
                    value={clientData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    error={Boolean(errors.email)}
                    helperText={errors.email || " "}
                  />
                </td>
              </tr>
              <tr>
                <td className="pb-4 text-lg align-top">Password </td>
                <td className="pb-4">
                  <TextField
                    type="password"
                    size="small"
                    fullWidth
                    value={clientData.password}
                    onChange={(e) => handleChange("password", e.target.value)}
                    error={Boolean(errors.password)}
                    helperText={errors.password || " "}
                  />
                </td>
              </tr>
              <tr>
                <td className="pb-4 text-lg align-top">Phone </td>
                <td className="pb-4">
                  <TextField
                    type="number"
                    size="small"
                    fullWidth
                    value={clientData.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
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
          type="button"
          className="bg-[#d7d7d7] px-4 py-2 rounded-lg text-gray-500 mt-4 hover:text-white hover:bg-[#6c757d] border-[2px] border-[#efeeee] hover:border-[#d7d7d7] font-thin transition-all">
          Cancel
        </button>
        <button
          onClick={handleSubmit}
          type="button"
          className="bg-primary-red px-4 py-2 rounded-lg text-white mt-4 hover:bg-red-400 font-thin">
          {isFetching ? "Submitting..." : "Submit"}
        </button>
      </DialogActions>
    </Dialog>
  );
};

export default CreateClient;