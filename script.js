const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    siteNav.classList.toggle("is-open", !isExpanded);
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuToggle.setAttribute("aria-expanded", "false");
      siteNav.classList.remove("is-open");
    }
  });
}

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

if (contactForm instanceof HTMLFormElement && formStatus instanceof HTMLElement) {
  const fields = Array.from(contactForm.querySelectorAll("input, textarea"));
  const namePattern = /^[A-Za-zА-Яа-яЁё -]{2,50}$/;
  const phonePattern = /^\+?[0-9\s()-]+$/;

  const getFieldError = (field) => {
    field.setCustomValidity("");
    const value = field.value.trim();

    if (!value) {
      return "Заполните это поле.";
    }

    if (field.name === "firstName" || field.name === "lastName") {
      return namePattern.test(value) ? "" : "Используйте 2–50 букв, пробел или дефис.";
    }

    if (field.name === "phone") {
      const digits = value.replace(/\D/g, "");
      return phonePattern.test(value) && digits.length >= 10 && digits.length <= 15
        ? ""
        : "Введите номер с 10–15 цифрами.";
    }

    if (field.name === "email" && !field.validity.valid) {
      return "Введите корректный адрес электронной почты.";
    }

    if (field.name === "message" && value.length < 10) {
      return "Сообщение должно содержать не менее 10 символов.";
    }

    if (field.maxLength > 0 && value.length > field.maxLength) {
      return `Максимум ${field.maxLength} символов.`;
    }

    return "";
  };

  const validateField = (field) => {
    const error = getFieldError(field);
    const errorElement = field.parentElement.querySelector(".field-error");
    field.setAttribute("aria-invalid", String(Boolean(error)));
    field.setCustomValidity(error);
    errorElement.textContent = error;
    return !error;
  };

  fields.forEach((field) => {
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener("input", () => {
      if (field.hasAttribute("aria-invalid")) {
        validateField(field);
      }
      formStatus.textContent = "";
    });
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const isValid = fields.map(validateField).every(Boolean);

    if (!isValid) {
      formStatus.textContent = "Проверьте поля, отмеченные сообщениями об ошибке.";
      contactForm.querySelector('[aria-invalid="true"]').focus();
      return;
    }

    const formData = new FormData(contactForm);
    const firstName = String(formData.get("firstName")).trim();
    const lastName = String(formData.get("lastName")).trim();
    const phone = String(formData.get("phone")).trim();
    const email = String(formData.get("email")).trim();
    const message = String(formData.get("message")).trim();
    const subject = encodeURIComponent("Сообщение по проекту «Голодные игры»");
    const body = encodeURIComponent(
      `Имя: ${firstName} ${lastName}\nТелефон: ${phone}\nЭлектронная почта: ${email}\n\nСообщение:\n${message}`
    );

    formStatus.textContent = "Почтовое приложение откроется с заполненным письмом. Нажмите «Отправить» в приложении.";
    window.location.href = `mailto:2018razalina.2005@gmail.com?subject=${subject}&body=${body}`;
  });
}
