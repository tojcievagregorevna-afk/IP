let container = document.querySelector(".container");

let API = "https://dummyjson.com/users";

async function getName() {
  try {
    const res = await fetch(API);
    const data = await res.json();
    console.log(data);

    data.users.forEach((el) => {
    //   console.log(el.company.address.city);
    //   console.log(el.role);
    //   console.log(el.crypto.coin)

      //   console.log(el.age);
      //   console.log(el.email);
      //   console.log(el.lastName);
      //   console.log(el.phone);

      let name = document.createElement("h3");
      let age = document.createElement("h3");
      let email = document.createElement("h3");
      let phone = document.createElement("h3");
      let div = document.createElement("div");
      let img = document.createElement("img");

      name.textContent = el.lastName;
      age.textContent = el.age;
      email.textContent = el.email;
      phone.textContent = el.phone;
      img.src = el.image;

      div.style.border = "1px solid black";
      div.style.width = "400px";
      div.style.height = "300px";
      div.style.borderRadius = "20px";
      div.style.paddingLeft = "30px";

      div.append(img, age, email, phone);
      container.append(div);
    });
  } catch (error) {
    console.log(error + "error");
  }
}
getName();
