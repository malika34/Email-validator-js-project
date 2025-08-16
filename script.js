// Select DOM elements
const checkBtn = document.getElementById("checkBtn");
const resultCont = document.getElementById("resultCont");

checkBtn.addEventListener("click", async (e) => {
  e.preventDefault(); // form reload na kare
  console.log("Clicked!");
  // Loading state
  resultCont.innerHTML = `<img width="120" src="asset/loading.svg" alt="Loading...">`;

  // API Key aur email input
  let key = "ema_live_oHxuPkwaT6tvvwRACtyOE7D9fuwPmiPPFGDVgwBt";
  let email = document.getElementById("email").value; // id = "email"

  if (!email) {
    resultCont.innerHTML = `<div style="color:red;">⚠️ Please enter an email address</div>`;
    return;
  }

  // API call
  let url = `https://api.emailvalidation.io/v1/info?apikey=${key}&email=${email}`;
  try {
    let res = await fetch(url);
    let result = await res.json();

    // Generate results dynamically
    let str = ``;
    for (let key of Object.keys(result)) {
      if (result[key] !== "" && result[key] !== " ") {
        str += `<div><strong>${key}</strong>: ${result[key]}</div>`;
      }
    }

    console.log(str);
    resultCont.innerHTML = str || `<div>No results found.</div>`;
  } catch (error) {
    console.error(error);
    resultCont.innerHTML = `<div style="color:red;">❌ Error fetching results. Try again later.</div>`;
  }
});
