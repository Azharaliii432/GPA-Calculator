
🎓 GPA Calculator Web App

A simple and modern GPA Calculator built using HTML, CSS, and JavaScript.

This application allows students to calculate their CGPA by entering:

Number of Subjects

Quality Points (QP)

Credit Hours


The calculation is handled dynamically using JavaScript, and the result is displayed instantly on the screen.


---

🚀 Features

Clean and modern UI

Real-time CGPA calculation

Input validation

Error handling using Toastify notifications

Responsive centered layout

Smooth button hover and click effects



---

🧮 How It Works

CGPA is calculated using the formula:

CGPA = Total Quality Points / Total Credit Hours

When the user clicks the "Calculate CGPA" button:

1. JavaScript retrieves the input values.


2. It validates the inputs.


3. If inputs are valid → CGPA is calculated and displayed.


4. If inputs are invalid → A Toastify notification appears.




---

⚠️ Validation Rules

A Toastify alert will appear if:

Any field is empty

Quality Points are negative

Credit Hours are zero or negative

Invalid numeric values are entered


This prevents incorrect CGPA calculation.


---

🛠️ Technologies Used

HTML5

CSS3

JavaScript (DOM Manipulation)

Toastify.js (for notification alerts)



---

📂 Project Structure

GPA-Calculator/
│
├── index.html
├── style.css
├── script.js
└── README.md


---

🔔 Toastify Integration

Toastify is used to display user-friendly error messages when incorrect values are entered.

Example:

"Please enter valid Quality Points."

"Credit Hours must be greater than zero."


This improves user experience and prevents invalid calculations.



💡 Future Improvements

Multiple subject input system

Semester-wise GPA tracking

Save GPA history using Local Storage

Dark mode toggle


📌 Author

Azhar Ali
