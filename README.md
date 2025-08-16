# 📧 EmailChecker – Smart Email Validation Tool

A simple yet powerful web app to validate email addresses in real-time using the **EmailValidation.io API**.  
This tool helps you check if an email is deliverable, disposable, or has formatting issues.

---

## 🚀 Features

- ✅ Real-time email validation using API
- ✅ Clean and responsive UI
- ✅ Loading animation while fetching results
- ✅ Detailed validation results (domain, format, mx records, etc.)
- ✅ Mobile-friendly with media queries

---

---

## 🛠️ Tech Stack

- **HTML5** – Structure
- **CSS3** – Styling (Responsive with media queries)
- **JavaScript (Vanilla JS)** – API calls & dynamic rendering
- **EmailValidation.io API** – Real-time email verification

---

## 📖 How It Works

1. Enter an email address in the input field.
2. Click on **Check Now**.
3. The app calls the `emailvalidation.io` API.
4. Results are displayed dynamically with detailed fields like:
   - `state` (deliverable/undeliverable)
   - `mx_found`
   - `format_valid`
   - `domain`
   - `disposable`
   - and more...

## ⚙️ Setup Instructions

1. Clone this repository:
   ```bash
   git clone https://github.com/malika34/Email-validator-js-project.git
   ```
2. Open the folder in VS Code or any code editor.

3. Make sure you have a valid API key from EmailValidation.io.

4. Replace the API key in script.js:

```bash
let key = "YOUR_API_KEY_HERE";
```

5. Open index.html in your browser and test the app.

   📌 Live Demo

👉 [https://malik-email-validator.vercel.app/]

## 🎯 Learning Outcomes

**Through this project, I learned**:

- How to fetch real-time data from an external API.

- Handling API responses and displaying results dynamically.

- Building a responsive UI using CSS media queries.

- Error handling in JavaScript.

- Structuring a small but complete frontend project.

**👨‍💻 Author**

- Built with ❤️ by Malik
