
//Js Arthur Terry

// Js Arthur Terry

function validateSignUpForm() {
  const name = document.getElementById("name").value;
  const nameErr = document.getElementById("name-error");
  nameErr.textContent = ""; // default is no error text

  const email = document.getElementById("email").value;
  const emailErr = document.getElementById("email-error");
  emailErr.textContent = "";

  let isValid = true; // flag for a valid form

  if (name === "" || name.length < 2) {
    // check here
    nameErr.textContent = "Please enter your name";
    isValid = false;
  }

  if (email === "" || !email.includes("@") || !email.includes(".")) {
    emailErr.textContent = "Invalid email";
    isValid = false;
  }

  if (isValid) {
    alert("Form submitted, thanks");
    return true;
  } else {
    return false;
  }
}

// Js running menu
const burgerBtn = document.getElementById("burgerBtn");
const myMenu = document.getElementById("myMenu");

if (burgerBtn && myMenu) {
  burgerBtn.addEventListener("click", function () {
    if (myMenu.style.display === "block") {
      myMenu.style.display = "none";
    } else {
      myMenu.style.display = "block";
    }
  });
}

function validateRunningForm() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const wednesday = document.getElementById("wednesday").checked;
  const sunday = document.getElementById("sunday").checked;
  const formMessage = document.getElementById("formMessage");

  formMessage.textContent = "";
  formMessage.style.color = "";

  let isValid = true;
  const errors = [];

  if (name === "" || name.length < 2) {
    errors.push("Please enter your name (at least 2 characters).");
    isValid = false;
  }

  const atIndex = email.indexOf("@");
  const dotIndex = email.lastIndexOf(".");
  if (email === "" || atIndex < 1 || dotIndex <= atIndex + 1 || dotIndex === email.length - 1) {
    errors.push("Please enter a valid email address.");
    isValid = false;
  }

  const digitsOnly = phone.replace(/\D/g, "");
  if (phone === "" || digitsOnly.length < 7) {
    errors.push("Please enter a valid phone number.");
    isValid = false;
  }

  if (!wednesday && !sunday) {
    errors.push("Please select at least one running day.");
    isValid = false;
  }

  if (!isValid) {
    formMessage.style.color = "red";
    formMessage.innerHTML = errors.join("<br>");
    return false;
  }

  const selectedDays = [];
  if (wednesday) selectedDays.push("Wednesday");
  if (sunday) selectedDays.push("Sunday");

  document.getElementById("runningForm").style.display = "none";
  document.getElementById("confirmation").innerHTML =
    "Form submitted, thanks " +
    name +
    ".<br>Running days: " +
    selectedDays.join(", ") +
    " — confirmation sent to " +
    email +
    ".";
  document.getElementById("confirmation").style.display = "block";

  return false;
}

function resetForm() {
  const form = document.getElementById("runningForm");
  const formMessage = document.getElementById("formMessage");
  const confirmation = document.getElementById("confirmation");

  form.reset(); // clear the form
  formMessage.textContent = "";
  confirmation.textContent = "";
  confirmation.style.display = "none";
  form.style.display = "block";
}


//Js Vannessa Caruto

const burgerBtn = document.getElementById("burgerBtn");
const myMenu = document.getElementById("myMenu");

if (burgerBtn && myMenu) {
  burgerBtn.addEventListener("click", function () {
    if (myMenu.style.display === "flex") {
      myMenu.style.display = "none";
    } else {
      myMenu.style.display = "flex";
    }
  });
}

function validateLifeForm() {
	const name = document.getElementById('name').value.trim();
	const email = document.getElementById('email').value.trim();
	const phone = document.getElementById('phone').value.trim();
	const wednesday = document.getElementById('checkWednesday').checked;
	const sunday = document.getElementById('checkSunday').checked;
	const formMessage = document.getElementById('formMessage');

	formMessage.textContent = '';
	formMessage.style.color = '';

	let isValid = true;
	const errors = [];

	if (name === '' || name.length < 2) {
		errors.push('Please enter your name (at least 2 characters).');
		isValid = false;
	}

	const atIndex = email.indexOf('@');
	const dotIndex = email.lastIndexOf('.');
	if (email === '' || atIndex < 1 || dotIndex <= atIndex + 1 || dotIndex === email.length - 1) {
		errors.push('Please enter a valid email address.');
		isValid = false;
	}

	const digitsOnly = phone.replace(/\D/g, '');
	if (phone === '' || digitsOnly.length < 7) {
		errors.push('Please enter a valid phone number.');
		isValid = false;
	}

	if (!wednesday && !sunday) {
		errors.push('Please select at least one running day.');
		isValid = false;
	}

	if (!isValid) {
		formMessage.style.color = 'crimson';
		formMessage.innerHTML = errors.join('<br>');
		return false;
	}

	const selectedDays = [];
	if (wednesday) selectedDays.push('Wednesday');
	if (sunday) selectedDays.push('Sunday');

	document.getElementById('runningClubForm').style.display = 'none';
	document.getElementById('successTitle').textContent = 'Form submitted, thanks ' + name + '!';
	document.getElementById('successDetails').textContent =
		'Running days: ' + selectedDays.join(' & ') + ' · Confirmation for ' + email;
	document.getElementById('successCard').style.display = 'block';

	return false;
}
function resetClubForm() {
	const form = document.getElementById('runningClubForm');
	const formMessage = document.getElementById('formMessage');
	const successCard = document.getElementById('successCard');

	form.reset(); // clear the form
	formMessage.textContent = '';
	formMessage.style.color = '';
	successCard.style.display = 'none';
	form.style.display = 'block';
}

//Js Ananiah Prince


 document.getElementById("pledgeForm").addEventListener("submit", function(event){
     event.preventDefault();
	 var name = document.getElementById("userName").value.trim();
	 var goal = document.getElementById("pledgeGoal").value;
	 var msg = document.getElementById("pledgeMessage");
	 
	 if (name === ""){
	    msg.textContent = "Please enter your name before submitting.";
		msg.style.color = "red";
	} else {
	    msg.textContent = "Thank you, " + name + "! Your Goal: " + goal + ".";
		msg.style.color = "green";
	}
});


//Js Zach O'Neill


function bodyMassCalculator(){
			let weight = parseFloat(document.getElementById("weight").value) ;
			let height = parseFloat(document.getElementById("height").value);
			
			let result= document.getElementById("result");
			
			if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0){
			result.innerHTML = "Please enetr a correct weight and height!!"
			} 
			else {
			let bmi= weight  / (height * height);
			
			document.getElementById("result").innerHTML= "Your Body Mass Index is " + bmi.toFixed(2); 
			}
		}
		function resetBMI(){
			document.getElementById("weight").value = "";
			document.getElementById("height").value = "";
			document.getElementById("result").innerHTML = "";
			
		}
		function nightMode(){
			document.body.classList.toggle("darkMode");
		}