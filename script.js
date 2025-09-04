// ===== Base Factory =====
class AppFactory {
  create(type) {
    throw new Error("This method should be overridden!");
  }
}

// ===== Food Delivery Factory =====
class FoodDeliveryFactory extends AppFactory {
  create(type) {
    if (type === "customer") return new Customer();
    if (type === "delivery") return new DeliveryPartner();
    if (type === "restaurant") return new Restaurant();
  }
}
class Customer {
  info() { return "🍴 I am a Customer ordering food."; }
}
class DeliveryPartner {
  info() { return "🚴 I am a Delivery Partner delivering food."; }
}
class Restaurant {
  info() { return "🏪 I am a Restaurant providing food."; }
}

// ===== Banking Factory =====
class BankingFactory extends AppFactory {
  create(type) {
    if (type === "savings") return new SavingsAccount();
    if (type === "current") return new CurrentAccount();
    if (type === "loan") return new LoanAccount();
  }
}
class SavingsAccount {
  info() { return "💰 I am a Savings Account."; }
}
class CurrentAccount {
  info() { return "🏦 I am a Current Account."; }
}
class LoanAccount {
  info() { return "📄 I am a Loan Account."; }
}

// ===== E-commerce Factory =====
class EcommerceFactory extends AppFactory {
  create(type) {
    if (type === "electronics") return new Electronics();
    if (type === "clothing") return new Clothing();
    if (type === "books") return new Books();
  }
}
class Electronics {
  info() { return "📱 Electronics Product."; }
}
class Clothing {
  info() { return "👕 Clothing Product."; }
}
class Books {
  info() { return "📚 Book Product."; }
}

// ===== Ride-Hailing Factory =====
class RideFactory extends AppFactory {
  create(type) {
    if (type === "mini") return new Mini();
    if (type === "sedan") return new Sedan();
    if (type === "suv") return new SUV();
    if (type === "auto") return new Auto();
  }
}
class Mini {
  info() { return "🚗 Mini Ride."; }
}
class Sedan {
  info() { return "🚘 Sedan Ride."; }
}
class SUV {
  info() { return "🚙 SUV Ride."; }
}
class Auto {
  info() { return "🛺 Auto Ride."; }
}

// ===== UI Logic =====
function showOptions() {
  const app = document.getElementById("appChoice").value;
  const optionsDiv = document.getElementById("options");
  let html = "";

  if (app === "food") {
    html = `
      <h3>Choose Food Delivery Role:</h3>
      <button onclick="createObject('food','customer')">Customer</button>
      <button onclick="createObject('food','delivery')">Delivery Partner</button>
      <button onclick="createObject('food','restaurant')">Restaurant</button>`;
  } else if (app === "banking") {
    html = `
      <h3>Choose Banking Account:</h3>
      <button onclick="createObject('banking','savings')">Savings</button>
      <button onclick="createObject('banking','current')">Current</button>
      <button onclick="createObject('banking','loan')">Loan</button>`;
  } else if (app === "ecommerce") {
    html = `
      <h3>Choose E-commerce Category:</h3>
      <button onclick="createObject('ecommerce','electronics')">Electronics</button>
      <button onclick="createObject('ecommerce','clothing')">Clothing</button>
      <button onclick="createObject('ecommerce','books')">Books</button>`;
  } else if (app === "ride") {
    html = `
      <h3>Choose Ride Type:</h3>
      <button onclick="createObject('ride','mini')">Mini</button>
      <button onclick="createObject('ride','sedan')">Sedan</button>
      <button onclick="createObject('ride','suv')">SUV</button>
      <button onclick="createObject('ride','auto')">Auto</button>`;
  }

  optionsDiv.innerHTML = html;
  document.getElementById("result").innerHTML = "";
}

function createObject(app, type) {
  let factory;
  if (app === "food") factory = new FoodDeliveryFactory();
  else if (app === "banking") factory = new BankingFactory();
  else if (app === "ecommerce") factory = new EcommerceFactory();
  else if (app === "ride") factory = new RideFactory();

  const obj = factory.create(type);
  document.getElementById("result").innerHTML = `<h3>Created: ${obj.info()}</h3>`;
}
