function changeHeading() {
  let title = document.getElementById("pageTitle");
  title.style.color = "#2ecc71";
  title.style.transition = "0.4s";
}

$(document).ready(function () {
  $("#bioBox").hide().fadeIn(1000);

  $("#funButton").click(function () {
    $("main").animate({ paddingTop: "40px" }, 500, function () {
      changeHeading();
    });
  });

  $("#pageTitle").hover(
    function () {
      $(this).animate({ letterSpacing: "5px" }, 250);
    },
    function () {
      $(this).animate({ letterSpacing: "0px" }, 250);
    }
  );
});
