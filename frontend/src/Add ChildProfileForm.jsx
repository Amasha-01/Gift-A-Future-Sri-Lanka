import React, { useState } from "react";
import { FaCamera, FaUpload } from "react-icons/fa";
import Swal from "sweetalert2";

export default function AddChildProfileForm({ onBack, user }) {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    region: "",
    category: "",
    shortStory: "",
    fullStory: "",
    ngoId: user?.ngoId || localStorage.getItem("username") || "NGO User",
  });
  const [image, setImage] = useState(null);
  const [document, setDocument] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e, type) => {
    if (type === "image") setImage(e.target.files[0]);
    else if (type === "document") setDocument(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append(
      "profile",
      new Blob([JSON.stringify(formData)], { type: "application/json" })
    );
    if (image) data.append("image", image);
    if (document) data.append("document", document);

    try {
      console.log("Submitting profile:", {
        ...formData,
        image: image?.name,
        document: document?.name,
      });

      const response = await fetch("http://localhost:5003/api/profiles", {
        method: "POST",
        body: data,
      });

      if (response.ok) {
        Swal.fire({
          icon: "success",
          title: "Success",
          text: "Profile submitted successfully! admins and government will be vertified your request and then post will be appear in gift a future sri lanka",
        });

        setFormData({
          name: "",
          age: "",
          gender: "",
          region: "",
          category: "",
          shortStory: "",
          fullStory: "",
          ngoId: user?.ngoId || localStorage.getItem("username") || "NGO User",
        });
        setImage(null);
        setDocument(null);
        onBack(); // Return to dashboard
      } else {
        const errorData = await response.json();
        console.error("Failed to submit profile:", errorData);
        Swal.fire({
          icon: "error",
          title: "Submission Failed",
          text: errorData.message || "Unknown error",
        });
      }
    } catch (error) {
      console.error("Error submitting profile:", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Error submitting profile. Please try again.",
      });
    }
  };

  return (
    <div
      style={{
        display: "flex",
        padding: "40px",
        justifyContent: "center",
        flexWrap: "wrap",
      }}
    >
      <div style={{ flex: "1", minWidth: "300px", maxWidth: "400px", paddingRight: "40px" }}>
        <img
          src={`${import.meta.env.BASE_URL}img/addchild01.jpg`}
          alt="Child 1"
          style={{ width: "100%", borderRadius: "8px", marginBottom: "20px" }}
        />
        <img
          src={`${import.meta.env.BASE_URL}img/addchild02.jpg`}
          alt="Child 2"
          style={{ width: "100%", borderRadius: "8px" }}
        />
      </div>

      <div style={{ flex: "1", minWidth: "300px", maxWidth: "500px" }}>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          <label>
            <b>Name</b>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter name"
              style={inputStyle}
              required
            />
          </label>

          <label>
            <b>Age</b>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleInputChange}
              placeholder="Enter age"
              style={inputStyle}
              required
            />
          </label>

          <label>
            <b>Gender</b>
            <input
              type="text"
              name="gender"
              value={formData.gender}
              onChange={handleInputChange}
              placeholder="Enter gender"
              style={inputStyle}
              required
            />
          </label>

          <label>
            <b>Region</b>
            <input
              type="text"
              name="region"
              value={formData.region}
              onChange={handleInputChange}
              placeholder="Enter region"
              style={inputStyle}
              required
            />
          </label>

          <label>
            <b>Category of Need (eg: education)</b>
            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              placeholder="Enter category"
              style={inputStyle}
              required
            />
          </label>

          <label>
            <b>Short Story</b>
            <textarea
              name="shortStory"
              value={formData.shortStory}
              onChange={handleInputChange}
              placeholder="Enter short story"
              rows="4"
              style={textareaStyle}
              required
            ></textarea>
          </label>

          <label>
            <b>Full Story</b>
            <textarea
              name="fullStory"
              value={formData.fullStory}
              onChange={handleInputChange}
              placeholder="Enter full story"
              rows="4"
              style={textareaStyle}
              required
            ></textarea>
          </label>

          <label>
            <b>Image Upload</b>
            <div style={fileWrapperStyle}>
              <input
                type="file"
                onChange={(e) => handleFileChange(e, "image")}
                style={fileInputStyle}
                accept="image/*"
              />
              <FaCamera style={{ marginLeft: "10px", fontSize: "20px" }} />
            </div>
          </label>

          <label>
            <b>Supporting Documents</b>
            <div style={fileWrapperStyle}>
              <input
                type="file"
                onChange={(e) => handleFileChange(e, "document")}
                style={fileInputStyle}
                accept=".pdf"
              />
              <FaUpload style={{ marginLeft: "10px", fontSize: "20px" }} />
            </div>
          </label>

          <button type="submit" style={postBtnStyle}>Post</button>
          <button type="button" onClick={onBack} style={backBtnStyle}>← Back to Dashboard</button>
        </form>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  borderRadius: "4px",
  border: "1px solid #ccc",
};

const textareaStyle = {
  width: "100%",
  padding: "10px",
  borderRadius: "4px",
  border: "1px solid #ccc",
};

const fileWrapperStyle = {
  display: "flex",
  alignItems: "center",
};

const fileInputStyle = {
  flex: 1,
  padding: "8px",
  border: "1px solid #ccc",
  borderRadius: "4px",
};

const postBtnStyle = {
  backgroundColor: "#f1c40f",
  color: "#000",
  padding: "12px",
  border: "none",
  borderRadius: "6px",
  fontWeight: "bold",
  fontSize: "16px",
  cursor: "pointer",
  marginTop: "10px",
};

const backBtnStyle = {
  backgroundColor: "#ccc",
  color: "#000",
  padding: "10px",
  border: "none",
  borderRadius: "6px",
  fontWeight: "bold",
  fontSize: "14px",
  cursor: "pointer",
  marginTop: "10px",
};
