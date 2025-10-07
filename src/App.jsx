import React from "react";

function App() {
  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "e14a900c-6bf9-4a87-9ba3-a8b2641f2d71");

    const object = Object.fromEntries(formData);

    console.log({object});
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: json
    }).then((res) => res.json());

    if (res.success) {
      console.log("Success", res);
      document.querySelector("form").reset();
    }
  };

  return (
    <main className="main-container">
    <h1>Web3forms Contact Form Demo</h1>
    <form onSubmit={onSubmit}>
        <input type="hidden" name="subject" value="New Submission from Web3Forms demo"/>
        <input type="text" name="name" placeholder="Enter name"/>
        <input type="email" name="email" placeholder="Enter email"/>
        <textarea name="message" placeholder="Enter message"></textarea>
        <button type="submit">Submit Form</button>
      </form>
    </main>
      
  );
}

export default App;