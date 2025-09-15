document.addEventListener("DOMContentLoaded", () => {
  const binoLink = document.getElementById("bino-link");
  const phoneNumber = "8762192191"; 
  binoLink.href = `https://wa.me/${phoneNumber}?text=Hi%20Bino%2C%20help%20me%20find...`;
});