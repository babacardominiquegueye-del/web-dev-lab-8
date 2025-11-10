
if (window.location.pathname.includes("confirmation.html")) {

  const params = new URLSearchParams(window.location.search);
  const name = params.get('name');
  const type = params.get('type');
  const size = params.get('size');
  const quantity = parseInt(params.get('quantity')) || 1;
  const instructions = params.get('instructions') || "None";
  const toppings = params.getAll('toppings');

  
  let basePrice = 0;
  if (size === "Small") basePrice = 8;
  else if (size === "Medium") basePrice = 12;
  else if (size === "Large") basePrice = 16;

  let toppingCost = 0;
  toppings.forEach(t => {
    if (t === "Extra Cheese") toppingCost += 2;
    else if (t === "Mushrooms") toppingCost += 1.5;
    else if (t === "Olives") toppingCost += 1.5;
    else if (t === "Peppers") toppingCost += 1;
  });

  const baseTotal = basePrice * quantity;
  const toppingsTotal = toppingCost * quantity;
  const total = baseTotal + toppingsTotal;

  
  document.getElementById("details").innerHTML = `
    <p><b>Name:</b> ${name}</p>
    <p><b>Pizza Type:</b> ${type}</p>
    <p><b>Size:</b> ${size}</p>
    <p><b>Toppings:</b> ${toppings.length ? toppings.join(", ") : "None"}</p>
    <p><b>Quantity:</b> ${quantity}</p>
    <p><b>Instructions:</b> ${instructions}</p>
    <hr>
    <p><b>Base Price:</b> $${basePrice} × ${quantity} = $${baseTotal.toFixed(2)}</p>
    <p><b>Toppings Cost:</b> $${toppingCost.toFixed(2)} × ${quantity} = $${toppingsTotal.toFixed(2)}</p>
    <p><b>Total Price:</b> <span style="color:#e74c3c; font-size:18px;">$${total.toFixed(2)}</span></p>
    <hr>
    <p><b>Estimated Delivery Time:</b> 30 minutes</p>
  `;
}
