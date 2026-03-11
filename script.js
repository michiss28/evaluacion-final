// FINAL EVALUATION – STUDENT GRADE SYSTEM

// 1. Crear un array llamado grades con al menos 6 notas.
// 2. Crear un array llamado teachers con nombres de profesores.
// 3. Crear un array llamado subjects con materias.

// 4. Obtener los siguientes elementos del HTML:
// gradeInput
// output
// showGradesBtn
// averageBtn
// searchGradeBtn
// teachersBtn
// bestGradeBtn
let input = document.getElementById("gradeInput")
let output= document.getElementById("output")

let grades = [10,9,7,9,8,6]
let teachers = [ "kevin","keiry","carlos","victor"]
let subjects = ["ingles", "informatica"]

let GradesBtn = document.getElementById("showGradesBtn")
let averageBtn = document.getElementById("averageBtn")
let searchGradeBtn = document.getElementById("searchGradeBtn")
let teachersBtn = document.getElementById("teachersBtn")
let bestGradeBtn = document.getElementById("bestGradeBtn")



//------------------------------------------------
// FUNCTION 1 – showGrades
//------------------------------------------------
// Mostrar todas las notas.

// Pasos:
// limpiar output
// usar un for para recorrer el array grades
// crear un div por cada nota
// mostrar cada nota dentro del output

GradesBtn.onclick = function () {
    output.textContent= ""
    for (let i = 0; i <  grades.length; i++) {
    let div = document.createElement("div")
    div.textContent = [i]
    output.textContent = div
        
    }
}





//------------------------------------------------
// FUNCTION 2 – calculateAverage
//------------------------------------------------
// Calcular el promedio de las notas.

// Pasos:
// limpiar output
// crear variable total = 0
// recorrer grades con un loop
// sumar cada nota usando total +=
// calcular el promedio
// mostrar el promedio en pantalla

output.textContent = ""
let total = 0
for (let index = 0; index < grades.length; index++) {
total += index
index % 2
output.textContent



    
}


//------------------------------------------------
// FUNCTION 3 – searchGrade
//------------------------------------------------
// Verificar si una nota existe en el array.

// Pasos:
// limpiar output
// obtener valor del input
// crear variable found = false
// recorrer grades con un loop
// si alguna nota es igual al valor del input
// cambiar found a true
// al final mostrar:
// "Grade found" o "Grade not found"

output.textContent = ""
output.textContent.value 

let found = true

for (let index = 0; index < grades.length; index++) {
    if (grades == input) {
        output.textContent()
    }
    butt
    
}




//------------------------------------------------
// FUNCTION 4 – showTeachers
//------------------------------------------------
// Mostrar profesores con su materia.

// Pasos:
// limpiar output
// usar un loop
// crear un div por cada profesor
// mostrar cada teacher junto a su materia
// Ejemplo: "Teacher [Victor] - Materia [Ingles]"



//------------------------------------------------
// FUNCTION 5 – highestGrade
//------------------------------------------------
// Encontrar la nota más alta.

// Pasos:
// limpiar output
// crear variable highest = grades[0] (asignamos el primer valor como nota mayor)
// recorrer cada nota de grades con un loop
// si la nota es mayor que highest
// actualizar highest con ese elemento del array
// mostrar la nota más alta

output.textContent = ""
let highest = grades[0]
for (let index = 0; index < grades.length; index++) {
    if (grades[1,2,3,4,5] > highest) {
        highest = grades
        output.textContent = grades
    }
    
}