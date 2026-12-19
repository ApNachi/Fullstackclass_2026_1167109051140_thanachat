// ---------- Profile page: greeting by time of day ----------
const greeting = document.getElementById("greeting");
if (greeting) {
  const hour = new Date().getHours();
  let text = "สวัสดีตอนเย็น";
  if (hour < 12) text = "สวัสดีตอนเช้า";
  else if (hour < 17) text = "สวัสดีตอนบ่าย";
  greeting.textContent = text + " ยินดีต้อนรับสู่หน้าประวัติส่วนตัวของฉัน";
}

// ---------- Contact page: form validation ----------
const form = document.getElementById("contactForm");

if (form) {
  const fields = ["name", "email", "subject", "message"];
  const labels = {
    name: "ชื่อ",
    email: "อีเมล",
    subject: "หัวข้อ",
    message: "ข้อความ",
  };
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setError(id, msg) {
    document.getElementById(id + "Error").textContent = msg;
    document.getElementById(id).classList.toggle("invalid", msg !== "");
  }

  function validate() {
    let valid = true;

    fields.forEach((id) => {
      const value = document.getElementById(id).value.trim();
      if (value === "") {
        setError(id, "กรุณากรอก" + labels[id]);
        valid = false;
      } else if (id === "email" && !emailPattern.test(value)) {
        setError(id, "รูปแบบอีเมลไม่ถูกต้อง");
        valid = false;
      } else {
        setError(id, "");
      }
    });

    return valid;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (validate()) {
      alert("ส่งข้อความเสร็จสิ้น");
      form.reset();
    }
  });
}
