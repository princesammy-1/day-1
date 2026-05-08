function ProfileCard() {
  const name = "Udo PrinceSamuel";
  const course = "Full Stack Web Development";
  const city = "Aba";
  let age = 18;
  const tuitionPaid = 200000;
  const country = "Nigeria";

  return (
    <div className="container">
      <h2>{name}</h2>
      <p>Course: {course}</p>
      <p>City: {city}</p>
      <p>Age: {age}</p>
      <p>Country: {country}</p>
      <p>Tuition Paid: {`₦${tuitionPaid.toLocaleString()}`}</p>
    </div>
  );
}

export default ProfileCard;
