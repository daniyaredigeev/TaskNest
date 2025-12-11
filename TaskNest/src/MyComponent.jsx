import React, { useState } from "react";

function MyComponent() {
  const [name, setName] = useState();
  const [email, setEmail] = useState();
  const [birthday, setBirthday] = useState();
  const [gender, setGender] = useState();
  const [country, setCountry] = useState();
  const [city, setCity] = useState();

  function changeName(event) {
    setName(event.target.value);
  }

  function changeEmail(event) {
    setEmail(event.target.value);
  }

  const dateOfBirth = (event) => {
    setBirthday(event.target.value);
  };

  const mainGender = (event) => {
    setGender(event.target.value);
  };

  const mainCountry = (event) => {
    setCountry(event.target.value);
  };

  return (
    <div>
      <input type="text" onChange={changeName} placeholder="Enter your name" />
      <p>Hello {name}</p>
      <br />
      <input
        type="text"
        onChange={changeEmail}
        placeholder="Enter your email"
      />
      <p>Your email: {email}</p>
      <br />
      <input type="date" onChange={dateOfBirth} />
      <p>Your birthday: {birthday}</p>
      <br />
      <label>
        <input
          type="radio"
          name="gender"
          value="male"
          checked={gender === "male"}
          onChange={(e) => setGender(e.target.value)}
        />
        Male
      </label>

      <label>
        <input
          type="radio"
          name="gender"
          value="female"
          checked={gender === "female"}
          onChange={(e) => setGender(e.target.value)}
        />
        Female
      </label>

      <p>Gender: {gender}</p>
      <br />

      <select value={country} onChange={mainCountry}>
        <option value="">Select Country</option>
        <option value="USA">USA</option>
        <option value="Kazakhstan">Kazakhstan</option>
        <option value="Germany">Germany</option>
        <option value="Japan">Japan</option>
      </select>
      <p>Selected Country: {country}</p>

 {/* <select
        value={paymentMethod}
        onChange={(e) => setPaymentMethod(e.target.value)}
      >
        <option value="">Select Payment Method</option>
        <option value="cash">Cash</option>
        <option value="card">Card</option>
        <option value="paypal">PayPal</option>
        <option value="crypto">Crypto</option>
      </select>
      <p>Selected Payment Method: {paymentMethod}</p>
 */}

      <select
        value={city}
        onChange={(e) => setCity(e.target.value)}
      >
        <option value="">Select City</option>
        <option value="Almaty">Almaty</option>
        <option value="Astana">Astana</option>
        <option value="Shymkent">Shymkent</option>
        <option value="Taraz">Taraz</option>
      </select>
      <p>Selected City: {city}</p>

    </div>
  );
}

export default MyComponent;
