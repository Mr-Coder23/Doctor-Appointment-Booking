import React, { useContext, useEffect } from "react";
import { AdminContext } from "../../context/adminContext";

const DoctorsList = () => {
  const { doctors, aToken, getAllDoctors, backendUrl } = useContext(AdminContext);

  useEffect(() => {
    if (aToken) {
      getAllDoctors();
    }
  }, [aToken, getAllDoctors]);

  return (
    <div>
      <h1>All Doctors</h1>
      <div>
        {doctors.map((item, index) => {
          const imageUrl = item.image
            ? item.image.startsWith("http")
              ? item.image
              : `${backendUrl}/images/${item.image}`
            : "/default-image.png";

          return (
            <div key={index}>
              <img src={imageUrl} alt="Doctor" />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DoctorsList;
