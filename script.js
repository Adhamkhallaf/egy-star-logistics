
const orderForm = document.getElementById("order-form");
const emailBtn = document.getElementById("email-btn");
const whatsappBtn = document.getElementById("whatsapp-btn");
const topWhatsappBtn = document.getElementById("top-whatsapp-btn");
const formStatus = document.getElementById("form-status");

// ضع رقم واتساب الشركة بالصيغة الدولية بدون + أو مسافات
const companyWhatsApp = "201015088227";

// 0. زر واتساب المباشر في أعلى الصفحة
if (topWhatsappBtn) {
  topWhatsappBtn.addEventListener("click", function () {
    const quickText = "مرحباً EGY-STAR Logistics، أود الاستفسار عن خدمات الشحن ونقل الحاويات.";
    const directURL = `https://wa.me/${companyWhatsApp}?text=${encodeURIComponent(quickText)}`;
    window.open(directURL, "_blank");
  });
}

// 1. إرسال الطلب عبر البريد الإلكتروني (Web3Forms) دون مغادرة الصفحة
orderForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  emailBtn.disabled = true;
  emailBtn.textContent = "جاري الإرسال...";
  formStatus.textContent = "";
  formStatus.className = "form-status";

  const formData = new FormData(orderForm);
  const json = JSON.stringify(Object.fromEntries(formData));

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: json,
    });

    const result = await response.json();

    if (result.success) {
      formStatus.textContent = "تم إرسال طلبك بنجاح! سيتواصل معك فريق EGY-STAR Logistics قريباً.";
      formStatus.classList.add("success");
      orderForm.reset();
    } else {
      formStatus.textContent = "حدث خطأ أثناء الإرسال. يرجى المحاولة مرة أخرى أو الإرسال عبر واتساب.";
      formStatus.classList.add("error");
    }
  } catch (error) {
    formStatus.textContent = "تعذر الاتصال بالشبكة. يرجى التحقق من الإنترنت أو استخدام واتساب.";
    formStatus.classList.add("error");
  } finally {
    emailBtn.disabled = false;
    emailBtn.textContent = "إرسال الطلب عبر البريد الإلكتروني";
  }
});

// 2. إرسال الطلب عبر واتساب
whatsappBtn.addEventListener("click", function () {
  if (!orderForm.reportValidity()) {
    return;
  }

  const size = document.getElementById("container_size").value;
  const count = document.getElementById("container_count").value;
  const terminal = document.getElementById("port_terminal").value;
  const destination = document.getElementById("destination").value;
  const customerName = document.getElementById("customer_name").value;
  const phone = document.getElementById("phone").value;
  const email = document.getElementById("email").value;
  const notes = document.getElementById("notes").value || "لا يوجد";

  const message =
    `*طلب حاوية جديد - EGY-STAR Logistics*\n\n` +
    `*حجم ونوع الحاوية:* ${size}\n` +
    `*عدد الحاويات:* ${count}\n` +
    `*ميناء التحميل:* ${terminal}\n` +
    `*جهة الوصول:* ${destination}\n` +
    `*العميل / الشركة:* ${customerName}\n` +
    `*رقم الهاتف:* ${phone}\n` +
    `*البريد الإلكتروني:* ${email}\n` +
    `*ملاحظات:* ${notes}`;

  const whatsappURL = `https://wa.me/${companyWhatsApp}?text=${encodeURIComponent(message)}`;
  window.open(whatsappURL, "_blank");
});