// pro
document.addEventListener("DOMContentLoaded", function() {
    
    // --- 1. تعريف العناصر الأساسية ---
    const countLabel = document.getElementById('cartCountSticky');
    const addBtn = document.getElementById('addToCartBtn');
    const toast = document.getElementById('toast');
    const dynamicGrid = document.getElementById('dynamicProductsGrid');

    // --- 2. إدارة الـ LocalStorage (العداد والمنتجات) ---
    
    // تحديث العداد فور تحميل أي صفحة
    function updateBadge() {
        let savedCount = localStorage.getItem('cartCount') || 0;
        if (countLabel) countLabel.innerText = savedCount;
    }
    updateBadge();

    // وظيفة إضافة المنتج وتخزين بياناته
    if (addBtn) {
        addBtn.onclick = function() {
            // أ. تجهيز بيانات المنتج (الذي يظهر بجانب الوصف)
            const productData = {
                id: Date.now(), // معرف فريد لكل عملية إضافة
                name: "Ultra Chic Luxury Gold Gown",
                price: "1,299 NT$",
                image: "your-image.jpg" // تأكد من مطابقة اسم الصورة لديك
            };

            // ب. جلب القائمة الحالية من المتصفح
            let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
            
            // ج. إضافة المنتج الجديد وحفظ القائمة
            cartItems.push(productData);
            localStorage.setItem('cartItems', JSON.stringify(cartItems));

            // د. تحديث العداد الكلي
            localStorage.setItem('cartCount', cartItems.length);
            updateBadge();

            // هـ. إظهار رسالة "تم الإضافة"
            showToast();
        };
    }

    // وظيفة إظهار التنبيه (Toast)
    function showToast() {
        if (toast) {
            toast.style.display = "block";
            setTimeout(() => { toast.style.display = "none"; }, 2000);
        }
    }

    // --- 3. عرض المنتجات في صفحة products.html ---
    if (dynamicGrid) {
        let items = JSON.parse(localStorage.getItem('cartItems')) || [];
        
        if (items.length === 0) {
            dynamicGrid.innerHTML = `
                <div style="grid-column: 1/-1; text-align:center; padding: 50px;">
                    <p>EMPTY CART</p>
                    <a href="index.html" style="color: #800000; text-decoration: underline;">BACK TO SHOPPING</a>
                </div>`;
        } else {
            dynamicGrid.innerHTML = ""; // مسح المحتوى القديم
            items.forEach((item, index) => {
                dynamicGrid.innerHTML += `
                    <div class="product-card active" style="opacity: 1; transform: translateY(0);">
                        <div class="product-img">
                            <img src="${item.image}" alt="${item.name}">
                        </div>
                        <div class="product-info">
                            <p>${item.name}</p>
                            <div style="border: 1px solid #000; padding: 8px; margin-bottom: 12px; font-weight: bold;">
                                ${item.price}
                            </div>
                            <button onclick="removeFromCart(${index})" 
                                    style="background: #ececec; color: #333; border: none; padding: 8px; cursor: pointer; width: 100%;">
                                حذف من السلة
                            </button>
                        </div>
                    </div>`;
            });
        }
    }

    // --- 4. أنيميشن الظهور (Scroll Reveal) ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.scroll-reveal, .product-card').forEach(el => {
        observer.observe(el);
    });

    // --- 5. أنيميشن الهيدر عند التحميل ---
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        setTimeout(() => navbar.classList.add('show'), 100);
    }
});

// --- وظيفة الحذف (خارج المستمع لتكون متاحة للـ HTML) ---
function removeFromCart(index) {
    let items = JSON.parse(localStorage.getItem('cartItems')) || [];
    items.splice(index, 1); // حذف العنصر المحدد
    localStorage.setItem('cartItems', JSON.stringify(items));
    localStorage.setItem('cartCount', items.length);
    location.reload(); // إعادة تحميل الصفحة لتحديث العرض والعداد
}





// --- وظيفة إرسال الطلب عبر واتساب ---
const whatsappBtn = document.getElementById('whatsappBtn');
const checkoutContainer = document.getElementById('checkoutContainer');

// إظهار الزر فقط إذا كانت السلة تحتوي على منتجات
if (checkoutContainer) {
    let items = JSON.parse(localStorage.getItem('cartItems')) || [];
    if (items.length > 0) {
        checkoutContainer.style.display = "block";
    }
}

if (whatsappBtn) {
    whatsappBtn.onclick = function() {
        let items = JSON.parse(localStorage.getItem('cartItems')) || [];
        if (items.length === 0) return alert("السلة فارغة!");

        let phoneNumber = "201070326616"; // استبدل هذا برقم واتساب الخاص بك (بالكود الدولي)
        let message = "مرحباً ULTRA، أريد طلب المنتجات التالية:\n\n";
        let total = 0;

        items.forEach((item, index) => {
            message += `${index + 1}- ${item.name} (${item.price})\n`;
            // تحويل السعر لرقم لجمعه (بإزالة العملة والفواصل)
            let priceNum = parseInt(item.price.replace(/[^0-9]/g, ''));
            total += priceNum;
        });

        message += `\nإجمالي المبلغ: ${total} NT$\n`;
        message += "يرجى تأكيد الطلب وتحديد موعد التوصيل.";

        // تشفير الرسالة للرابط
        let encodedMessage = encodeURIComponent(message);
        window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
    };
}
// pro
document.addEventListener("DOMContentLoaded", function () {
  const navbar = document.querySelector(".navbar");
  setTimeout(() => {
    navbar.classList.add("show");
  });
});
const modal = document.getElementById("loginModel");
const btn = document.getElementById("loginBtn");
const closeBtn = document.querySelector(".close-btn");
btn.onclick = function (e) {
  e.preventDefault();
  modal.style.display = "block";
  document.body.style.overflow = "hidden";
};
closeBtn.onclick = function () {
  modal.style.display = "none";
  document.body.style.overflow = "auto";
};
window.onclick = function (event) {
  if (event.target == modal) {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
  }
};
document.addEventListener("DOMContentLoaded", function () {
  const cards = document.querySelectorAll(".card");
  const observerOptions = {
    threshold: 0.2,
  };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  }, observerOptions);
  cards.forEach((card) => {
    observer.observe(card);
  });
});
document.addEventListener("DOMContentLoaded", function () {
  const textElement = document.getElementById("split-text");
  const section = document.querySelector(".coolection-section");
  const text = textElement.textContent;
  textElement.textContent = "";
  [...text].forEach((letter, index) => {
    const span = document.createElement("span");
    span.textContent = letter;
    span.classList.add("char");
    span.style.transitionDelay = `${index * 0.05}s`;
    textElement.append(span);
  });
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          section.classList.add("active");
        }
      });
    },
    { threshold: 0.5 },
  );
  observer.observe(section);
});
const scrollObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        if (entry.target.classList.contains("scroll-trigger")) {
          entry.target.classList.add("active");
        }
        if (entry.target.classList.contains("footer-trigger")) {
          entry.target.classList.add("footer-active");
        }
      }
    });
  },
  { threshold: 0.2 },
);
document.querySelectorAll(".scroll-trigger, .footer-trigger").forEach((el) => {
  scrollObserver.observe(el);
});
// coletion
const sections = document.querySelectorAll('.content-wrapper');

const options = {
    threshold: 0.2 
};

const observer = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('appear');
        }
    });
}, options);

sections.forEach(section => {
    observer.observe(section);
});
// wamen
document.addEventListener("DOMContentLoaded", function(){
  const cards = document.querySelectorAll(".scroll-reveal")
  const observer =new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add("active")
      }
    })
  },{threshold:0.1

  })
  cards.forEach(card =>{
    observer.observe(card)
  })
})

// to top
const backtotopbitton = document.querySelector("#bacttotop");
window.addEventListener("scroll", () => {
  if (window.pageYOffset > 400) {
    backtotopbitton.classList.add("show");
  } else {
    backtotopbitton.classList.remove("show");
  }
});
backtotopbitton.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
