function highlightActiveNav()
{
  const currentPage = window.location.pathname.split("/").pop();
  const navLinks = document.querySelectorAll("nav a");

  navLinks.forEach(function(link)
  {
    if (link.getAttribute("href") === currentPage)
    {
      link.style.color = "#00b4d8";
    }
  });
}

document.addEventListener("DOMContentLoaded", function()
{
  console.log("ABC Technologies website loaded.");
  highlightActiveNav();
});