window.startCatalogue = function () {
  var products = window.PRODUCTS || [];
  var categories = ["All"].concat(window.CATEGORIES || []);
  var grid = document.getElementById("grid");
  var empty = document.getElementById("empty");
  var filters = document.getElementById("filters");
  var tpl = document.getElementById("card-tpl");
  var money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
  var current = "All";

  function setPressed(group, active) {
    Array.prototype.forEach.call(group.children, function (b) {
      b.setAttribute("aria-pressed", b === active ? "true" : "false");
    });
  }

  function renderPrice(el, cost) {
    if (typeof cost === "number") {
      el.className = "price";
      el.innerHTML = "";
      el.appendChild(document.createTextNode(money.format(cost)));
      var note = document.createElement("span");
      note.className = "note";
      note.textContent = "team price";
      el.appendChild(note);
    } else {
      el.className = "price tbd";
      el.textContent = "Price TBD";
    }
  }

  function card(p) {
    var node = tpl.content.firstElementChild.cloneNode(true);
    var img = node.querySelector(".photo img");
    var badge = node.querySelector(".badge");
    var price = node.querySelector(".price");
    var variantsEl = node.querySelector(".variants");
    var variants = p.variants && p.variants.length ? p.variants : [{ label: p.color, image: "" }];

    node.querySelector(".cat").textContent = p.category;
    node.querySelector(".name").textContent = p.name;
    node.querySelector(".desc").textContent = p.description || "";

    if (p.status === "coming-soon" || p.status === "sold-out") {
      badge.hidden = false;
      badge.textContent = p.status === "sold-out" ? "Sold out" : "Coming soon";
      if (p.status === "sold-out") badge.classList.add("sold-out");
    }

    function show(v) {
      img.src = v.image;
      img.alt = p.name + (variants.length > 1 ? " – " + v.label : "");
      renderPrice(price, typeof v.cost === "number" ? v.cost : p.cost);
    }

    if (variants.length > 1) {
      variants.forEach(function (v, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.textContent = v.label;
        b.addEventListener("click", function () { setPressed(variantsEl, b); show(v); });
        variantsEl.appendChild(b);
        if (i === 0) b.setAttribute("aria-pressed", "true");
      });
    }
    show(variants[0]);

    var specs = node.querySelector(".specs");
    [["Color", p.color], ["Sizes", (p.sizes || []).join(", ")], ["Blank", p.blank], ["Print", p.decoration]]
      .forEach(function (row) {
        if (!row[1]) return;
        var dt = document.createElement("dt"); dt.textContent = row[0];
        var dd = document.createElement("dd"); dd.textContent = row[1];
        specs.appendChild(dt); specs.appendChild(dd);
      });
    return node;
  }

  function render() {
    grid.innerHTML = "";
    var list = products.filter(function (p) { return current === "All" || p.category === current; });
    list.forEach(function (p) { grid.appendChild(card(p)); });
    empty.hidden = list.length > 0;
  }

  categories.forEach(function (c) {
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = c;
    b.setAttribute("aria-pressed", c === current ? "true" : "false");
    b.addEventListener("click", function () { current = c; setPressed(filters, b); render(); });
    filters.appendChild(b);
  });

  render();
};
