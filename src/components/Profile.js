import React from "react";

const Profile = ({ person }) => {
  return (
    <div className="profile-card">
      <img className="profile-img" src={person.imgSrc} alt={person.fullName} />
      

      <h2>{person.fullName}</h2>
      <p><strong>Profession:</strong> {person.profession}</p>
      <p>{person.bio}</p>
    </div>
  );
};

export default Profile;
