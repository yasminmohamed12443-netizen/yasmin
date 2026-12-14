const pages = document.querySelectorAll(".page");

// كل الزراير اللي بتحوّل لصفحة
const buttons = document.querySelectorAll("[data-go]");

buttons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    // نخفي كل الصفحات
    pages.forEach(function (page) {
      page.classList.remove("active");
    });

    // نعرض الصفحة المطلوبة
    const target = document.getElementById(btn.dataset.go);
    if (target) {
      target.classList.add("active");
    }

    // نرجع لفوق
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});