base_url =
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";
Dropdown = document.querySelectorAll("select");
btn = document.querySelector("button");
fromCur = document.querySelector(".from select");
toCur = document.querySelector(".to select");

for (select of Dropdown) {
  for (Curcode in countryList) {
    let newoption = document.createElement("option");
    newoption.innerText = Curcode;
    newoption.value = countryList[Curcode];
    select.append(newoption);
  }
  select.addEventListener("click", (evt) => {});
}

updateFlag = async (element) => {
  let flag = element.value;
  document.querySelectorAll("img").src =
    `https://flagsapi.com/${flag}/flat/64.png`;
};

btn.addEventListener("click", async (evt) => {
  evt.preventDefault();
  amt = document.querySelector(".amount input");
  amtVal = amt.value;

  if (amtVal == "" || amtVal < 1) {
    amtVal = 1;
    amt.value = 1;
  }
  console.log(amtVal);

  fromCurr = fromCur.value.toLowerCase();
  toCurr = toCur.value.toLowerCase();
  console.log(fromCurr, toCurr);
});
