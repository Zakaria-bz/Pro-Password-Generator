// العناصر
const genValue = document.getElementById("password-result");
const rotBtn = document.getElementById("generate-btn");
const slider = document.getElementById("length-slider");
const lengthVal = document.getElementById("length-val");
const incNumbers = document.getElementById("include-numbers");
const incSymbols = document.getElementById("include-symbols");
const copyBtn = document.getElementById("copy-btn");
const categories = document.getElementById("categories");

// تحديث الرقم عند تحريك الـ Slider
slider.addEventListener("input", () => {
    lengthVal.textContent = slider.value;
});

// دالة التوليد
function generatePassword() {
    const length = slider.value;
    const type = categories.value;
    
    const charset = {
        letters: "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ",
        numbers: "0123456789",
        symbols: "!@#$%^&*()_+~`|}{[]:;?><,./-="
    };

    let pool = charset.letters;

    // المنطق بناءً على الفلاتر والنوع
    if (type === "smart" || type === "random") {
        if (incNumbers.checked) pool += charset.numbers;
        if (incSymbols.checked) pool += charset.symbols;
    } 
    // إذا اختار "سهلة النطق" سيستخدم الحروف فقط ويتجاهل الباقي

    let password = "";
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * pool.length);
        password += pool[randomIndex];
    }

    genValue.value = password;

    // تأثير الدوران للأيقونة
    rotBtn.classList.add("active-rotate");
    setTimeout(() => rotBtn.classList.remove("active-rotate"), 400);
}

// زر التوليد (الأيقونة)
rotBtn.addEventListener("click", generatePassword);

// زر النسخ
copyBtn.addEventListener("click", () => {
    if (!genValue.value) return;

    navigator.clipboard.writeText(genValue.value).then(() => {
        const originalText = copyBtn.innerText;
        copyBtn.innerText = "Copied! ✅";
        copyBtn.style.backgroundColor = "var(--success)";
        
        setTimeout(() => {
            copyBtn.innerText = originalText;
            copyBtn.style.backgroundColor = "var(--accent-color)";
        }, 1500);
    });
});

// توليد كلمة سر تلقائية عند تشغيل الصفحة
window.onload = generatePassword;