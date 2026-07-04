// 1. Array of Student Objects 
const students = [
    { name: "Aman jaiswar", marks: "90%", class: "3rd yr", address: "123, Abc Colony, Delhi" },
    { name: "Riya Sharma", marks: "85%", class: "10th", address: "123, ABC Colony, Delhi" },
    { name: "Rohan Patel", marks: "70%", class: "12th", address: "456, XYZ Street, Mumbai" },
    { name: "Rajesh Singhania", marks: "92%", class: "9th", address: "555, VWX Street, Jaipur" },
    { name: "Aarav Kumar", marks: "78%", class: "11th", address: "12, Lake View, Bangalore" },
    { name: "Sneha Gupta", marks: "88%", class: "10th", address: "99, MG Road, Pune" }
];

// 2. Select DOM Elements
const cardsContainer = document.getElementById("cardsContainer");
const searchInput = document.getElementById("searchInput");
const resultHeading = document.getElementById("resultHeading");

// 3. Function to populate HTML using .map()
function renderCards(dataArray) {
    // Strict Requirement: Use map() function to generate card layout
    const cardsHTML = dataArray.map(student => {
        return `
            <div class="card">
                <p><strong>Student Name:</strong> ${student.name}</p>
                <p><strong>Marks:</strong> ${student.marks}</p>
                <p><strong>Class:</strong> ${student.class}</p>
                <p><strong>Address:</strong> ${student.address}</p>
            </div>
        `;
    }).join(''); // .join('') turns the generated array of strings into one single block of HTML

    cardsContainer.innerHTML = cardsHTML;
}

// 4. Function to handle live real-time filtering
function handleSearch() {
    const searchText = searchInput.value.toLowerCase().trim();

    if (searchText === "") {
        resultHeading.textContent = "All Students";
    } else {
        resultHeading.textContent = `Search Results for "${searchInput.value}"...`;
    }

    const filteredStudents = students.filter(student => {
        return student.name.toLowerCase().includes(searchText);
    });

    renderCards(filteredStudents);
}

// 5. Event Listener for real-time live typing
searchInput.addEventListener("input", handleSearch);

// Initial call to load all cards onto the page at launch
renderCards(students);