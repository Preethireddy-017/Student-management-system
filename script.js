let students = JSON.parse(localStorage.getItem("students")) || [];

let editIndex = -1;

const table = document.getElementById("studentTable");

function displayStudents(list = students){

    table.innerHTML = "";

    if(list.length===0){

        table.innerHTML=`
        <tr>
        <td colspan="5">No Data Available</td>
        </tr>
        `;

        return;
    }

    list.forEach((student,index)=>{

        table.innerHTML +=`

        <tr>

        <td>${student.name}</td>
        <td>${student.email}</td>
        <td>${student.course}</td>
        <td>${student.phone}</td>

        <td>

        <span class="edit" onclick="editStudent(${index})">

        <i class="fa-solid fa-pen"></i>

        </span>

        <span class="delete" onclick="deleteStudent(${index})">

        <i class="fa-solid fa-trash"></i>

        </span>

        </td>

        </tr>

        `;

    });

}

displayStudents();

document.getElementById("addBtn").addEventListener("click",function(){

    let name=document.getElementById("name").value;
    let email=document.getElementById("email").value;
    let course=document.getElementById("course").value;
    let phone=document.getElementById("phone").value;

    if(name=="" || email=="" || course=="" || phone==""){

        alert("Please fill all fields");

        return;

    }

    let student={

        name,
        email,
        course,
        phone

    };

    if(editIndex==-1){

        students.push(student);

    }

    else{

        students[editIndex]=student;

        editIndex=-1;

        document.getElementById("addBtn").innerHTML="Add Student";

    }

    localStorage.setItem("students",JSON.stringify(students));

    displayStudents();

    document.getElementById("name").value="";
    document.getElementById("email").value="";
    document.getElementById("course").value="";
    document.getElementById("phone").value="";

});

function editStudent(index){

    document.getElementById("name").value=students[index].name;
    document.getElementById("email").value=students[index].email;
    document.getElementById("course").value=students[index].course;
    document.getElementById("phone").value=students[index].phone;

    editIndex=index;

    document.getElementById("addBtn").innerHTML="Update Student";

}

function deleteStudent(index){

    if(confirm("Delete Student?")){

        students.splice(index,1);

        localStorage.setItem("students",JSON.stringify(students));

        displayStudents();

    }

}

document.getElementById("search").addEventListener("keyup",function(){

    let value=this.value.toLowerCase();

    let filtered=students.filter(student=>{

        return student.name.toLowerCase().includes(value);

    });

    displayStudents(filtered);

});