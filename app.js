let students = JSON.parse(localStorage.getItem("students")) || [];





// Generate Result

function calculateResult(){


let name = document.getElementById("name").value.trim();

let roll = document.getElementById("roll").value;



let marks = [

Number(document.getElementById("sub1").value),

Number(document.getElementById("sub2").value),

Number(document.getElementById("sub3").value),

Number(document.getElementById("sub4").value),

Number(document.getElementById("sub5").value)

];





if(name === "" || roll === ""){

alert("Please enter student name and roll number");

return;

}





// Marks Validation (Each Subject out of 100)

for(let mark of marks){

    if(mark > 100){

        alert("Each subject marks must be out of 100");

        return;

    }

    if(mark < 0){

        alert("Marks cannot be negative");

        return;

    }

}






let total = marks.reduce((sum,mark)=>{

return sum + mark;

},0);





let percentage = (total / 500) * 100;




let grade = getGrade(percentage);






let student = {


name:name,

roll:roll,

total:total,

percentage:percentage.toFixed(2),

grade:grade


};







students.push(student);



localStorage.setItem(

"students",

JSON.stringify(students)

);





showResult(student);

displayRecords();



}








// Grade Function


function getGrade(per){



if(per >= 90){

return "A+";

}

else if(per >= 80){

return "A";

}

else if(per >= 70){

return "B";

}

else if(per >= 60){

return "C";

}

else{

return "Fail";

}


}








// Show Result


function showResult(student){



document.getElementById("result").innerHTML = `


<p>

<b>Name:</b> ${student.name}

</p>



<p>

<b>Roll:</b> ${student.roll}

</p>



<p>

<b>Total:</b> ${student.total}/500

</p>




<p>

<b>Percentage:</b> ${student.percentage}%

</p>





<p>

<b>Grade:</b>

<span class="grade">

${student.grade}

</span>


</p>



`;



}










// Display Records


function displayRecords(){



let table = document.getElementById("records");



table.innerHTML = "";




students.forEach(student=>{



table.innerHTML += `


<tr>


<td>${student.name}</td>


<td>${student.roll}</td>


<td>${student.total}/500</td>


<td>${student.percentage}%</td>


<td>${student.grade}</td>



</tr>



`;



});



}









// Search Student


function searchStudent(){



let value = document

.getElementById("search")

.value

.toLowerCase();




let table = document.getElementById("records");



table.innerHTML = "";




students

.filter(student =>

student.roll.toString().includes(value)

)

.forEach(student=>{



table.innerHTML += `


<tr>


<td>${student.name}</td>


<td>${student.roll}</td>


<td>${student.total}/500</td>


<td>${student.percentage}%</td>


<td>${student.grade}</td>



</tr>


`;



});



}










// Clear Only Current Result


function clearCurrentResult(){



document.getElementById("result").innerHTML = `


<p>

Student result cleared.

</p>


`;



}









// Print Result


function printResult(){


window.print();


}









// Delete All Records


function clearRecords(){



if(confirm("Are you sure you want to delete all records?")){



students = [];



localStorage.removeItem("students");



displayRecords();



document.getElementById("result").innerHTML = `


<p>

All records deleted.

</p>


`;



}



}









// Load Data


window.onload = function(){


displayRecords();


}