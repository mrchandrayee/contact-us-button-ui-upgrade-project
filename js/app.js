document.querySelectorAll("[data-contact-button]").forEach((button)=>{
  button.addEventListener("click",()=>{
    const card=button.closest(".button-card");
    const status=card?.querySelector(".button-status");
    if(status) status.textContent="Contact button clicked — connect your own contact URL or form.";
    button.classList.add("clicked");
    window.setTimeout(()=>button.classList.remove("clicked"),220);
  });
});