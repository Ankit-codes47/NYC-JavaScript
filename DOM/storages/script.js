//! Browser Storage
//? 1. Local storage -> permanent storage (only accept string data)

// localStorage.setItem("name", "Ashutosh solanki");

// let lsd = localStorage.getItem("name");
// console.log(lsd);

// localStorage.removeItem("name");
//? 2. Session storage -> temporary till tab / Browser close

// sessionStorage.setItem("name","ankit");

//? 3. Cookie storage -> till then expiry time
document.cookie = "name=ankit; max-age=10";
