function ValidateInput() {
    const Name = document.getElementById('name').value;
    const Mark = document.getElementById('mark').value;
    let result = '';
    const ResultDiv = document.getElementById('Result');
    let Grade = '';
  
  

    if (Name === '' && Mark === '') {
        alert('Please fill in both fields.');
        return false;

    } else if (Name === '') {
        alert('Please fill in the name field.');
        return false;
    }

    const convertedMark = parseInt(Mark);

    if (Mark === '') {
        alert('Please fill in the mark field.');
        return false;
    } else if(isNaN(convertedMark)) {
        alert('Mark must be a number between 0 and 100.');
        return false;
    }else if (convertedMark < 0 || convertedMark > 100) {
    alert('Mark must be between 0 and 100.');
    return false;
    }

    if (convertedMark >= 80 && convertedMark <= 100) {
        
         ResultDiv.textContent = 'Pass with Distinction';
        result = 'Pass';
        Grade = 'Distinction';
          ResultDiv.style.backgroundColor = 'lightgreen';

    } else if (convertedMark >= 65 && convertedMark <= 79) {
        ResultDiv.textContent = 'Pass with Merit';
        result = 'Pass';
        Grade = 'Merit';
        ResultDiv.style.backgroundColor = 'lightblue';
    } else if (convertedMark >= 50 && convertedMark <= 64) {
        ResultDiv.textContent = 'Pass';
        result = 'Pass';
        Grade = 'Pass';
        ResultDiv.style.backgroundColor = 'lightyellow';
    } else {
        ResultDiv.textContent = 'Fail';
        result = 'Fail';
        Grade = 'Fail';
        ResultDiv.style.backgroundColor = 'red';
    }

    const container = document.getElementById('Student_Records');
    const studentList = document.createElement('li');
    studentList.innerHTML = ` 
            
            ${Name} - ${convertedMark} - ${result} - ${Grade}
            `
            ;
   container.appendChild(studentList);


}