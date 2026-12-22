
// Edit prices here
const plans=[["1 month","2,000",["Gym floor access","Basic guidance"]],["3 months","5,500",["Gym floor access","Workout plan"]],["6 months","10,000",["Gym floor access","Workout plan","Progress check"]],["1 year","18,000",["Gym floor access","Workout plan","Monthly progress check"]]];
document.getElementById('plans').innerHTML=plans.map((p,i)=>`<div class="plan${i==1?' best':''}"><h3>${p[0]}</h3><div class="price">Rs ${p[1]}</div><ul>${p[2].map(x=>`<li>${x}</li>`).join('')}</ul><a class="btn" href="contact.html">Join at the gym</a></div>`).join('');
