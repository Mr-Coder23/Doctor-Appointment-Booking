import React, { useContext, useState } from "react";
import { assets } from "../../assets/assets";
import { AdminContext } from "../../context/adminContext";
import { toast } from "react-toastify";

const AddDoctor = () => {
  const [docImg, setDocImg] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [experience, setExperience] = useState("1 Year");
  const [fees, setFees] = useState("");
  const [about, setAbout] = useState("");
  const [speciality, setSpeciality] = useState("General Physician");
  const [degree, setDegree] = useState("");
  const [address1, setAddress1] = useState("");
  const [address2, setAddress2] = useState("");
  const { backendUrl, aToken } = useContext(AdminContext);

  // ✅ async function
  const onSubmitHandler = async (event) => {
  event.preventDefault();
  try {
    // 1️⃣ Check if image is selected
    if (!docImg) {
      toast.error("Image Not Selected");
      return;
    }

    // 2️⃣ Build FormData
    const formData = new FormData();
    formData.append("image", docImg); // must match backend multer field name
    formData.append("name", name);
    formData.append("email", email);
    formData.append("password", password);
    formData.append("experience", experience);
    formData.append("fees", fees);
    formData.append("about", about);
    formData.append("speciality", speciality);
    formData.append("degree", degree);
    formData.append("address", JSON.stringify({ line1: address1, line2: address2 }));

    // 3️⃣ Debug log — see exactly what we are sending
    console.log("==== FORM DATA BEING SENT ====");
    for (let [key, value] of formData.entries()) {
      console.log(`${key}:`, value);
    }
    console.log("Authorization Token:", aToken);
    console.log("Backend URL:", backendUrl);

    // 4️⃣ Send request
    const response = await fetch(`${backendUrl}/api/admin/add-doctor`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${aToken}`, // token in correct format
      },
      body: formData,
    });

    // 5️⃣ Handle backend response
    const data = await response.json();
    console.log("Backend Response:", data);

    if (data.success) {
      toast.success("Doctor Added Successfully ✅");
      // reset form
      setName("");
      setEmail("");
      setPassword("");
      setExperience("1 Year");
      setFees("");
      setAbout("");
      setSpeciality("General Physician");
      setDegree("");
      setAddress1("");
      setAddress2("");
      setDocImg(false);
    } else {
      toast.error(data.message || "Something went wrong");
    }
  } catch (error) {
    console.error("❌ Error in onSubmitHandler:", error);
    toast.error("Server error");
  }
};
  return (
    <div className="bg-primary">
      <div className="bg-gradient-to-br from-blue-50 to-purple-100 min-h-screen py-10 px-4">
        <form
          className="mx-auto bg-white px-10 py-8 rounded-2xl shadow-2xl w-full max-w-6xl"
          onSubmit={onSubmitHandler}
        >
          <p className="mb-8 text-3xl font-bold text-primary">Add Doctor</p>

          {/* Upload Image */}
          <div className="flex items-center gap-4 mb-10">
            <label htmlFor="doc-img">
              <img
                className="w-20 h-20 bg-gray-200 border-2 border-primary rounded-full cursor-pointer object-cover"
                src={docImg ? URL.createObjectURL(docImg) : assets.upload_area}
                alt="Upload"
              />
            </label>
            <input
              onChange={(e) => setDocImg(e.target.files[0])}
              type="file"
              id="doc-img"
              hidden
            />
            <p className="text-gray-600 font-medium">
              Upload Doctor <br /> Picture
            </p>
          </div>

          {/* Two Column Form Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Column */}
            <div className="space-y-5">
              <div>
                <label className="font-medium text-gray-700">Doctor Name</label>
                <input
                  onChange={(e) => setName(e.target.value)}
                  value={name}
                  type="text"
                  placeholder="Enter name"
                  className="w-full p-2 mt-1 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              <div>
                <label className="font-medium text-gray-700">Doctor Email</label>
                <input
                  onChange={(e) => setEmail(e.target.value)}
                  value={email}
                  type="email"
                  placeholder="Enter email"
                  className="w-full p-2 mt-1 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              <div>
                <label className="font-medium text-gray-700">Doctor Password</label>
                <input
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                  type="password"
                  placeholder="Enter password"
                  autoComplete="current-password"
                  className="w-full p-2 mt-1 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              <div>
                <label className="font-medium text-gray-700">Fees</label>
                <input
                  onChange={(e) => setFees(e.target.value)}
                  value={fees}
                  type="number"
                  placeholder="Enter fee amount"
                  className="w-full p-2 mt-1 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              <div>
                <label className="font-medium text-gray-700">Education</label>
                <input
                  onChange={(e) => setDegree(e.target.value)}
                  value={degree}
                  type="text"
                  placeholder="Enter education"
                  className="w-full p-2 mt-1 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-5">
              <div>
                <label className="font-medium text-gray-700">Experience</label>
                <select
                  onChange={(e) => setExperience(e.target.value)}
                  value={experience}
                  className="w-full mt-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {Array.from({ length: 10 }, (_, i) => (
                    <option key={i}>{i + 1} Year</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-medium text-gray-700">Speciality</label>
                <select
                  onChange={(e) => setSpeciality(e.target.value)}
                  value={speciality}
                  className="w-full mt-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {[
                    "General Physician",
                    "Gyenologist",
                    "Dermatologist",
                    "Pediatricians",
                    "Neurologist",
                    "Gastroenterologist",
                  ].map((speciality) => (
                    <option key={speciality}>{speciality}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-medium text-gray-700">Address Line 1</label>
                <input
                  onChange={(e) => setAddress1(e.target.value)}
                  value={address1}
                  type="text"
                  placeholder="Enter address line 1"
                  className="w-full p-2 mt-1 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              <div>
                <label className="font-medium text-gray-700">Address Line 2</label>
                <input
                  onChange={(e) => setAddress2(e.target.value)}
                  value={address2}
                  type="text"
                  placeholder="Enter address line 2"
                  className="w-full p-2 mt-1 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              <div>
                <label className="font-medium text-gray-700">About Doctor</label>
                <textarea
                  onChange={(e) => setAbout(e.target.value)}
                  value={about}
                  placeholder="Write about the doctor..."
                  rows={4}
                  className="w-full mt-1 p-3 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="mt-10 text-right">
            <button
              type="submit"
              className="bg-primary text-white px-6 py-2 rounded-full shadow hover:bg-primary-dark transition"
            >
              Add Doctor
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddDoctor;
