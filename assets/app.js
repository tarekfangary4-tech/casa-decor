
"use strict";

/* CASA DECOR - MAIN APPLICATION */

const WHATSAPP_NUMBER = "201092493610";

/* MOBILE MENU */

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    mainNav.classList.toggle("open");

    menuToggle.textContent =
      mainNav.classList.contains("open") ? "✕" : "☰";
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.textContent = "☰";
    });
  });
}

/* FOOTER YEAR */

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

/* PRODUCT CATEGORY SELECTION */

const categorySelect = document.getElementById("categorySelect");

document.querySelectorAll(".choose-category").forEach(button => {
  button.addEventListener("click", () => {
    const category = button.dataset.category;

    if (categorySelect) {
      categorySelect.value = category;
    }

    document.getElementById("order").scrollIntoView({
      behavior: "smooth"
    });
  });
});

/* ORDER FORM */

const orderForm = document.getElementById("orderForm");

if (orderForm) {
  orderForm.addEventListener("submit", event => {
    event.preventDefault();

    const formData = new FormData(orderForm);

    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const governorate = String(
      formData.get("governorate") || ""
    ).trim();

    const category = String(
      formData.get("category") || ""
    ).trim();

    const code = String(formData.get("code") || "").trim();
    const quantity = String(
      formData.get("quantity") || ""
    ).trim();

    const details = String(
      formData.get("details") || ""
    ).trim();

    if (!name || !phone || !governorate || !category) {
      alert("من فضلك أكمل البيانات المطلوبة.");
      return;
    }

    const normalizedPhone = phone.replace(/[\s-]/g, "");

    if (!/^\+?\d{10,15}$/.test(normalizedPhone)) {
      alert("من فضلك اكتب رقم هاتف صحيح.");
      return;
    }

    const message = `
مرحباً CASA DECOR

أرغب في تسجيل طلب جديد:

الاسم: ${name}
رقم الهاتف: ${phone}
المحافظة: ${governorate}

القسم: ${category}
كود المنتج: ${code || "غير محدد"}
الكمية: ${quantity || "غير محددة"}

تفاصيل إضافية:
${details || "لا توجد"}

برجاء التواصل معي لتأكيد الطلب والتفاصيل.

شكراً لكم.
    `.trim();

    const whatsappURL =
      "https://wa.me/" +
      WHATSAPP_NUMBER +
      "?text=" +
      encodeURIComponent(message);

    window.open(whatsappURL, "_blank");
  });
}

/* WHATSAPP LINKS */

document.querySelectorAll(".floating-wa").forEach(link => {
  link.href = "https://wa.me/" + WHATSAPP_NUMBER;
});

/* END CASA DECOR */
