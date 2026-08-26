const SUPABASE_URL = "https://smolnwlmrjdfcumlihwr.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_j3m2OrWRRNlUDtZEc9H-gQ_dhYNGfvx";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);


// =============================
// ADD STUDENT
// =============================

async function addStudent() {

    const name = document.getElementById("studentName").value;
    const studentClass = document.getElementById("studentClass").value;
    const gender = document.getElementById("studentGender").value;

    const { data, error } = await supabaseClient
        .from("students")
        .insert([
            {
                name: name,
                class: studentClass,
                gender: gender
            }
        ])
        .select();

    if (error) {
        console.error(error);
        alert("Error saving student: " + error.message);
        return;
    }

    alert("Student saved successfully!");

    document.getElementById("studentName").value = "";
    document.getElementById("studentClass").value = "";
    document.getElementById("studentGender").value = "";

    loadStudents();
}


// =============================
// LOAD STUDENTS
// =============================

async function loadStudents() {

    const { data, error } = await supabaseClient
        .from("students")
        .select("*")
        .order("id", { ascending: false });

    if (error) {
        console.error(error);
        return;
    }

    const studentList = document.getElementById("studentList");

    studentList.innerHTML = "";

    data.forEach(student => {

        studentList.innerHTML += `
            <div class="student">

                <strong>${student.name}</strong>

                <button onclick="deleteStudent(${student.id})">
                    Delete
                </button>

                <br>

                Class: ${student.class}<br>
                Gender: ${student.gender}

            </div>
        `;

    });
}


// =============================
// DELETE STUDENT
// =============================

async function deleteStudent(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) {
        return;
    }

    const { error } = await supabaseClient
        .from("students")
        .delete()
        .eq("id", id);

    if (error) {
        console.error(error);
        alert("Error deleting student: " + error.message);
        return;
    }

    alert("Student deleted successfully!");

    loadStudents();
}


// =============================
// LOAD DATA WHEN PAGE OPENS
// =============================

loadStudents();
