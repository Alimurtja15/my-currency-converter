

   const amountInput = document.querySelector("#amount");
   const fromCurrency = document.querySelector("#fromCurrency");
   const toCurrency = document.querySelector("#toCurrency");
   const convertBtn = document.querySelector("#convertBtn");
   const result = document.querySelector("#result");

convertBtn.addEventListener("click" , async() => {
  
    const amount = amountInput.value;

    const from = fromCurrency.value;
    const to = toCurrency.value;

    if (amount === "" || amount <= 0) {
          alert("please enter a valid amount");
          return;
    }
  /*
    console.log("AMOUNT:" , amount);
    console.log("FROM:" , from);
    console.log("TO:" , to); 
  */
 try {
  const url = `https://fxapi.app/api/${from}/${to}.json`;

    const response = await fetch(url);
    const data = await response.json();
    console.log(data);
     
    const rate = data.rate;
   // console.log("RATE:",rate); 
    
    const convertedAmount = amount*rate;

   // console.log("CONVERTED", convertedAmount);

   result.innerText = ` ${convertedAmount.toFixed(2)} ${to}`;
 } catch (error) { 
   console.error(error);
   result.innerText = "Something went wrong ❌";
  }
});

amountInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        convertBtn.click();
    }
});