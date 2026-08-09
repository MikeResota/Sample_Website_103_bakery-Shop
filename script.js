/* ============================================
   Golden Crust Bakery - Main JavaScript
   Cart, Filters, Animations, Forms
   ============================================ */

(function ($) {
  "use strict";

  // ========== PRODUCT DATA ==========
  const products = [
    {
      id: 1,
      name: "Artisan Sourdough Loaf",
      category: "breads",
      price: 8.50,
      oldPrice: null,
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&q=80",
      description: "Naturally leavened sourdough with a crispy crust and tender, tangy crumb. Baked fresh daily.",
      badge: null
    },
    {
      id: 2,
      name: "Classic Croissant",
      category: "pastries",
      price: 4.25,
      oldPrice: null,
      image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&q=80",
      description: "Buttery, flaky layers of pure French-style croissant. Perfect with morning coffee.",
      badge: "popular"
    },
    {
      id: 3,
      name: "Chocolate Fudge Cake",
      category: "cakes",
      price: 32.00,
      oldPrice: 38.00,
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80",
      description: "Rich triple-layer chocolate cake with silky ganache and dark chocolate shavings.",
      badge: "sale"
    },
    {
      id: 4,
      name: "Blueberry Muffins (6pk)",
      category: "pastries",
      price: 12.00,
      oldPrice: null,
      image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=600&q=80",
      description: "Moist muffins bursting with fresh blueberries and a hint of lemon zest.",
      badge: null
    },
    {
      id: 5,
      name: "Cinnamon Rolls (4pk)",
      category: "pastries",
      price: 14.50,
      oldPrice: null,
      image: "https://images.unsplash.com/photo-1623334044303-241021148842?w=600&q=80",
      description: "Soft, gooey cinnamon rolls topped with cream cheese frosting. Irresistible!",
      badge: "new"
    },
    {
      id: 6,
      name: "Baguette Tradition",
      category: "breads",
      price: 4.75,
      oldPrice: null,
      image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=600&q=80",
      description: "Authentic French baguette with golden crust and airy interior. Perfect for sandwiches.",
      badge: null
    },
    {
      id: 7,
      name: "Red Velvet Cupcakes (6)",
      category: "cakes",
      price: 18.00,
      oldPrice: null,
      image: "https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=600&q=80",
      description: "Velvety red cupcakes crowned with classic cream cheese frosting.",
      badge: "popular"
    },
    {
      id: 8,
      name: "Chocolate Chip Cookies (12)",
      category: "cookies",
      price: 10.00,
      oldPrice: 12.00,
      image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600&q=80",
      description: "Chewy-on-the-inside, crispy-on-the-edges cookies loaded with premium chocolate chips.",
      badge: "sale"
    },
    {
      id: 9,
      name: "Almond Croissant",
      category: "pastries",
      price: 5.50,
      oldPrice: null,
      image: "https://images.unsplash.com/photo-1623334044303-241021148842?w=600&q=80",
      description: "Flaky croissant filled with rich almond cream and topped with sliced almonds.",
      badge: null
    },
    {
      id: 10,
      name: "Sourdough Multigrain",
      category: "breads",
      price: 9.25,
      oldPrice: null,
      image: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=600&q=80",
      description: "Hearty multigrain sourdough packed with seeds, oats, and ancient grains.",
      badge: null
    },
    {
      id: 11,
      name: "Lemon Tart",
      category: "pastries",
      price: 6.75,
      oldPrice: null,
      image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600&q=80",
      description: "Buttery shortcrust filled with bright lemon curd and topped with Italian meringue.",
      badge: "new"
    },
    {
      id: 12,
      name: "Birthday Celebration Cake",
      category: "cakes",
      price: 45.00,
      oldPrice: null,
      image: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=600&q=80",
      description: "Customizable two-tier vanilla & chocolate celebration cake. Serves 12-16.",
      badge: null
    },
    {
      id: 13,
      name: "Macarons Assortment (12)",
      category: "cookies",
      price: 22.00,
      oldPrice: null,
      image: "https://images.unsplash.com/photo-1569864358642-9d16899b2d3b?w=600&q=80",
      description: "Delicate French macarons in six seasonal flavors. Beautifully gift-boxed.",
      badge: "popular"
    },
    {
      id: 14,
      name: "Focaccia Rosemary",
      category: "breads",
      price: 7.50,
      oldPrice: null,
      image: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=600&q=80",
      description: "Olive-oil rich focaccia with sea salt, fresh rosemary, and a soft open crumb.",
      badge: null
    },
    {
      id: 15,
      name: "Apple Pie (Whole)",
      category: "pastries",
      price: 24.00,
      oldPrice: null,
      image: "https://images.unsplash.com/photo-1535920527002-b35e96722eb9?w=600&q=80",
      description: "Classic double-crust apple pie with cinnamon-spiced filling and lattice top.",
      badge: null
    },
    {
      id: 16,
      name: "Oatmeal Raisin Cookies (12)",
      category: "cookies",
      price: 9.50,
      oldPrice: null,
      image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&q=80",
      description: "Chewy oatmeal cookies studded with plump raisins and a touch of warm spice.",
      badge: null
    }
  ];

  // ========== CART (localStorage) ==========
  let cart = JSON.parse(localStorage.getItem("gc_cart")) || [];

  function saveCart() {
    localStorage.setItem("gc_cart", JSON.stringify(cart));
    updateCartUI();
  }

  function addToCart(productId, qty = 1) {
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    const existing = cart.find((item) => item.id === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        qty: qty
      });
    }
    saveCart();
    showToast(`${product.name} added to cart!`);
  }

  function removeFromCart(productId) {
    cart = cart.filter((item) => item.id !== productId);
    saveCart();
  }

  function updateQty(productId, newQty) {
    const item = cart.find((i) => i.id === productId);
    if (!item) return;
    if (newQty <= 0) {
      removeFromCart(productId);
    } else {
      item.qty = newQty;
      saveCart();
    }
  }

  function getCartTotal() {
    return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  }

  function getCartCount() {
    return cart.reduce((sum, item) => sum + item.qty, 0);
  }

  function updateCartUI() {
    const count = getCartCount();
    $(".cart-count").text(count).toggle(count > 0);

    const $body = $("#cartItems");
    if (!$body.length) return;

    if (cart.length === 0) {
      $body.html(`
        <div class="cart-empty">
          <i class="fas fa-shopping-basket"></i>
          <h5>Your cart is empty</h5>
          <p>Add some delicious treats!</p>
          <a href="menu.html" class="btn btn-primary-custom mt-2">Browse Menu</a>
        </div>
      `);
      $("#cartFooter").hide();
      return;
    }

    let html = "";
    cart.forEach((item) => {
      html += `
        <div class="cart-item" data-id="${item.id}">
          <img src="${item.image}" alt="${item.name}" onerror="this.src='https://images.unsplash.com/photo-1509440159596-0249088772ff?w=200'">
          <div class="cart-item-details">
            <div class="cart-item-title">${item.name}</div>
            <div class="cart-item-price">$${item.price.toFixed(2)}</div>
            <div class="qty-control">
              <button class="qty-btn qty-minus" data-id="${item.id}"><i class="fas fa-minus"></i></button>
              <span class="qty-value">${item.qty}</span>
              <button class="qty-btn qty-plus" data-id="${item.id}"><i class="fas fa-plus"></i></button>
            </div>
          </div>
          <button class="cart-remove" data-id="${item.id}" title="Remove"><i class="fas fa-trash-alt"></i></button>
        </div>
      `;
    });
    $body.html(html);

    const subtotal = getCartTotal();
    const tax = subtotal * 0.08;
    const total = subtotal + tax;

    $("#cartSubtotal").text("$" + subtotal.toFixed(2));
    $("#cartTax").text("$" + tax.toFixed(2));
    $("#cartTotal").text("$" + total.toFixed(2));
    $("#cartFooter").show();
  }

  // ========== TOAST ==========
  function showToast(message) {
    let $toast = $(".toast-notification");
    if (!$toast.length) {
      $toast = $(`
        <div class="toast-notification">
          <i class="fas fa-check-circle"></i>
          <span class="toast-msg"></span>
        </div>
      `);
      $("body").append($toast);
    }
    $toast.find(".toast-msg").text(message);
    $toast.addClass("show");
    setTimeout(() => $toast.removeClass("show"), 2800);
  }

  // ========== RENDER PRODUCTS ==========
  function renderProducts(list, containerSelector) {
    const $container = $(containerSelector);
    if (!$container.length) return;

    if (list.length === 0) {
      $container.html(`
        <div class="col-12 text-center py-5">
          <i class="fas fa-search fa-3x text-muted mb-3"></i>
          <h4>No products found</h4>
          <p class="text-muted">Try a different category or search term.</p>
        </div>
      `);
      return;
    }

    let html = "";
    list.forEach((p) => {
      let badgeHtml = "";
      if (p.badge === "sale") badgeHtml = '<span class="product-badge sale">Sale</span>';
      else if (p.badge === "new") badgeHtml = '<span class="product-badge new">New</span>';
      else if (p.badge === "popular") badgeHtml = '<span class="product-badge">Popular</span>';

      const priceHtml = p.oldPrice
        ? `<span class="old">$${p.oldPrice.toFixed(2)}</span>$${p.price.toFixed(2)}`
        : `$${p.price.toFixed(2)}`;

      html += `
        <div class="col-lg-3 col-md-4 col-sm-6 mb-4 product-item" data-category="${p.category}" data-name="${p.name.toLowerCase()}">
          <div class="product-card fade-in">
            <div class="product-img-wrap">
              ${badgeHtml}
              <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600'">
            </div>
            <div class="product-body">
              <div class="product-category">${p.category}</div>
              <h5 class="product-title">${p.name}</h5>
              <p class="product-desc">${p.description.substring(0, 70)}...</p>
              <div class="product-footer">
                <div class="product-price">${priceHtml}</div>
                <button class="btn-add-cart" data-id="${p.id}" title="Add to Cart">
                  <i class="fas fa-plus"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
    });
    $container.html(html);
    observeFadeIns();
  }

  // ========== FILTER & SEARCH ==========
  function applyFilters() {
    const cat = $(".filter-btn.active").data("filter") || "all";
    const term = ($("#productSearch").val() || "").toLowerCase().trim();

    let filtered = products;
    if (cat !== "all") {
      filtered = filtered.filter((p) => p.category === cat);
    }
    if (term) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.description.toLowerCase().includes(term) ||
          p.category.includes(term)
      );
    }
    renderProducts(filtered, "#productsGrid");
  }

  // ========== SCROLL ANIMATIONS ==========
  function observeFadeIns() {
    const els = document.querySelectorAll(".fade-in:not(.visible)");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => observer.observe(el));
  }

  // ========== DOCUMENT READY ==========
  $(document).ready(function () {
    // Init cart UI
    updateCartUI();

    // Navbar scroll effect
    $(window).on("scroll", function () {
      if ($(this).scrollTop() > 50) {
        $(".navbar").addClass("scrolled");
        $(".back-to-top").addClass("visible");
      } else {
        $(".navbar").removeClass("scrolled");
        $(".back-to-top").removeClass("visible");
      }
    });

    // Back to top
    $(".back-to-top").on("click", function () {
      $("html, body").animate({ scrollTop: 0 }, 600);
    });

    // Add to cart (delegated)
    $(document).on("click", ".btn-add-cart", function (e) {
      e.preventDefault();
      const id = parseInt($(this).data("id"));
      addToCart(id);
      // Brief animation
      $(this).html('<i class="fas fa-check"></i>');
      setTimeout(() => {
        $(this).html('<i class="fas fa-plus"></i>');
      }, 900);
    });

    // Cart quantity & remove
    $(document).on("click", ".qty-plus", function () {
      const id = parseInt($(this).data("id"));
      const item = cart.find((i) => i.id === id);
      if (item) updateQty(id, item.qty + 1);
    });

    $(document).on("click", ".qty-minus", function () {
      const id = parseInt($(this).data("id"));
      const item = cart.find((i) => i.id === id);
      if (item) updateQty(id, item.qty - 1);
    });

    $(document).on("click", ".cart-remove", function () {
      const id = parseInt($(this).data("id"));
      removeFromCart(id);
      showToast("Item removed from cart");
    });

    // Featured products on homepage
    if ($("#featuredProducts").length) {
      const featured = products.filter((p) => p.badge || [1, 2, 3, 7, 8, 13].includes(p.id)).slice(0, 8);
      renderProducts(featured, "#featuredProducts");
    }

    // Full menu page
    if ($("#productsGrid").length) {
      renderProducts(products, "#productsGrid");

      $(".filter-btn").on("click", function () {
        $(".filter-btn").removeClass("active");
        $(this).addClass("active");
        applyFilters();
      });

      $("#productSearch").on("input", function () {
        applyFilters();
      });
    }

    // Checkout page
    if ($("#checkoutItems").length) {
      renderCheckout();
    }

    // Contact form
    $("#contactForm").on("submit", function (e) {
      e.preventDefault();
      const $btn = $(this).find('button[type="submit"]');
      $btn.prop("disabled", true).html('<span class="spinner-border spinner-border-sm me-2"></span>Sending...');
      setTimeout(() => {
        $("#contactSuccess").fadeIn();
        this.reset();
        $btn.prop("disabled", false).html('Send Message <i class="fas fa-paper-plane ms-1"></i>');
        setTimeout(() => $("#contactSuccess").fadeOut(), 5000);
      }, 1200);
    });

    // Newsletter
    $(".newsletter-form").on("submit", function (e) {
      e.preventDefault();
      const email = $(this).find("input").val();
      if (email) {
        showToast("Thanks for subscribing! Check your inbox soon.");
        this.reset();
      }
    });

    // Checkout form
    $("#checkoutForm").on("submit", function (e) {
      e.preventDefault();
      if (cart.length === 0) {
        showToast("Your cart is empty!");
        return;
      }
      const $btn = $(this).find('button[type="submit"]');
      $btn.prop("disabled", true).html('<span class="spinner-border spinner-border-sm me-2"></span>Processing...');
      setTimeout(() => {
        localStorage.removeItem("gc_cart");
        cart = [];
        updateCartUI();
        window.location.href = "order-success.html";
      }, 1800);
    });

    // Observe initial fade-ins
    observeFadeIns();

    // Smooth active nav
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    $(".navbar-nav .nav-link").each(function () {
      const href = $(this).attr("href");
      if (href === currentPage || (currentPage === "" && href === "index.html")) {
        $(this).addClass("active");
      }
    });
  });

  // ========== CHECKOUT RENDER ==========
  function renderCheckout() {
    const $list = $("#checkoutItems");
    if (cart.length === 0) {
      $list.html(`
        <div class="text-center py-4">
          <p class="text-muted">Your cart is empty.</p>
          <a href="menu.html" class="btn btn-primary-custom">Continue Shopping</a>
        </div>
      `);
      $("#placeOrderBtn").prop("disabled", true);
      return;
    }

    let html = "";
    cart.forEach((item) => {
      html += `
        <div class="d-flex align-items-center gap-3 mb-3 pb-3 border-bottom">
          <img src="${item.image}" alt="${item.name}" width="60" height="60" class="rounded" style="object-fit:cover" onerror="this.src='https://images.unsplash.com/photo-1509440159596-0249088772ff?w=100'">
          <div class="flex-grow-1">
            <div class="fw-semibold">${item.name}</div>
            <small class="text-muted">Qty: ${item.qty} × $${item.price.toFixed(2)}</small>
          </div>
          <div class="fw-bold">$${(item.price * item.qty).toFixed(2)}</div>
        </div>
      `;
    });
    $list.html(html);

    const subtotal = getCartTotal();
    const tax = subtotal * 0.08;
    const delivery = subtotal > 40 ? 0 : 4.99;
    const total = subtotal + tax + delivery;

    $("#coSubtotal").text("$" + subtotal.toFixed(2));
    $("#coTax").text("$" + tax.toFixed(2));
    $("#coDelivery").text(delivery === 0 ? "FREE" : "$" + delivery.toFixed(2));
    $("#coTotal").text("$" + total.toFixed(2));
  }

  // Expose for debugging if needed
  window.GCBakery = { products, cart, addToCart, getCartTotal };
})(jQuery);
