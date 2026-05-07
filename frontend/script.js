document.getElementById("foodForm")
.addEventListener("submit", async(e)=>{

  e.preventDefault();

  const food = document.getElementById("food").value;

  const response = await fetch(
    "http://localhost:5000/donate",
    {
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify({food})
    }
  );

  const data = await response.json();

  document.getElementById("message")
  .innerHTML = data.message;
  });