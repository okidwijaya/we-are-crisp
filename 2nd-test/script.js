document.addEventListener("DOMContentLoaded", function() {
    const newArrivals=[
        {
            "title": "BLACK JACKET",
            "vendor": "Gucci",
            "price": "000",
            "image": "assets/images/product-assets/black-jacket.png"
        },
        {
            "title": "WHITE JACKET",
            "vendor": "Bacon Clothing",
            "price": "000",
            "image": "assets/images/product-assets/white-jacket.png"
        },
        {
            "title": "YELLOW JACKET",
            "vendor": "Annakiki",
            "price": "000",
            "image": "assets/images/product-assets/yellow-jacket.png"
        },
        {
            "title": "CAMOUFLAGE JACKET",
            "vendor": "Black Crows",
            "price": "000",
            "image": "assets/images/product-assets/camo-jacket.png"
        },
    ]
    
    const productDataBestSellers=[
        {
            "title": "PINK JACKET",
            "vendor": "Gucci",
            "price": "000",
            "image": "assets/images/product-assets/pink-jacket.png"
        },
        {
            "title": "PINK KNIT BEANIE",
            "vendor": "Bacon Clothing",
            "price": "000",
            "image": "assets/images/product-assets/pink-beanie.png"
        },
        {
            "title": "GOLD GLOVES",
            "vendor": "Annakiki",
            "price": "000",
            "image": "assets/images/product-assets/gold-gloves.png"
        },
        {
            "title": "CREAM HANDBAG",
            "vendor": "Black Crows",
            "price": "000",
            "image": "assets/images/product-assets/bag-chloe.png"
        }
    ]

    // const container = document.getElementById("newArrivalsCollectionProducts")
    // for(let i = 0; i < newArrivals.length; i++){
    //     const productCard = `
    //             <img
    //                 class="product-card_image"
    //                 src="${newArrivals[i].image}"
    //                 alt="product image"
    //             />
    //             <div class="product-card_information">
    //                 <button type="button" class="product-card_wishlist">
    //                 <svg
    //                     class="heart-icon"
    //                     width="16"
    //                     height="14"
    //                     viewBox="0 0 16 14"
    //                     fill="none"
    //                     xmlns="http://www.w3.org/2000/svg"
    //                 >
    //                     <path
    //                     d="M13.9205 2.06089C13.5784 1.72455 13.1722 1.45775 12.7252 1.27572C12.2782 1.09369 11.799 1 11.3151 1C10.8312 1 10.3521 1.09369 9.90504 1.27572C9.45801 1.45775 9.05185 1.72455 8.70976 2.06089L7.99982 2.75857L7.28988 2.06089C6.5989 1.38184 5.66172 1.00035 4.68453 1.00035C3.70733 1.00035 2.77016 1.38184 2.07917 2.06089C1.38819 2.73994 1 3.66092 1 4.62124C1 5.58157 1.38819 6.50255 2.07917 7.1816L2.78911 7.87928L7.99982 13L13.2105 7.87928L13.9205 7.1816C14.2627 6.84543 14.5342 6.44628 14.7194 6.00697C14.9047 5.56765 15 5.09678 15 4.62124C15 4.14571 14.9047 3.67484 14.7194 3.23552C14.5342 2.79621 14.2627 2.39706 13.9205 2.06089Z"
    //                     fill="#FFFFFF"
    //                     stroke="#999999"
    //                     stroke-linecap="round"
    //                     stroke-linejoin="round"
    //                     />
    //                 </svg>
    //                 </button>
    //                 <a href="#">
    //                     <h2 class="product-card_title">${newArrivals[i].title}</h2>
    //                 </a>
    //                 <p class="product-card_vendor">${newArrivals[i].vendor}</p>
    //                 <p class="product-card_price">£${newArrivals[i].price}</p>
    //             </div>
    //             <div class="product-card_cta">
    //                 <button class="button-buy-now" type="button">SHOP NOW</button>
    //             </div>
    //     `;

    //     const wrapper = document.createElement('div');
    //     wrapper.classList.add("product-card", "slide")
    //     wrapper.innerHTML = productCard;
    //     container.appendChild(wrapper)
    // }

    const headerMenuList = document.getElementsByClassName('menu-list_item');
    for (let i = 0; i < headerMenuList.length; i++) {
        headerMenuList[i].addEventListener("mouseover", (event) => {
            const childMenu = event.currentTarget.getElementsByClassName("child-menu")[0];
            if (childMenu) {
                childMenu.setAttribute("menu", "active")
            }
        });
    
        headerMenuList[i].addEventListener("mouseout", (event) => {
            const childMenu = event.currentTarget.getElementsByClassName("child-menu")[0];
            if (childMenu) {
                childMenu.setAttribute("menu", "hidden")
            }
        });
    }

    const headerMenuListMobile = document.getElementsByClassName('menu-list_item--parent');
    for (let i = 0; i < headerMenuListMobile.length; i++) {
        headerMenuListMobile[i].addEventListener("click", toggleMenu);
        headerMenuListMobile[i].addEventListener("touchstart", toggleMenu); 
    }
    
    function toggleMenu(event) {
        event.preventDefault();
        const childMenu = this.nextElementSibling; 
        if (childMenu) {
            const currentMenuState = childMenu.getAttribute("menu");
            const newMenuState = currentMenuState === "hidden" ? "active" : "hidden";
            childMenu.setAttribute("menu", newMenuState);
        }
    }

    function renderProducts(containerId, products) {
        const container = document.getElementById(containerId);
        container.innerHTML = ""; // Clear existing content
    
        for (let i = 0; i < products.length; i++) {
            const productCard = `
                <img
                    class="product-card_image"
                    src="${products[i].image}"
                    alt="product image"
                />
                <div class="product-card_information">
                    <button type="button" class="product-card_wishlist">
                        <svg
                            class="heart-icon"
                            width="16"
                            height="14"
                            viewBox="0 0 16 14"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                            d="M13.9205 2.06089C13.5784 1.72455 13.1722 1.45775 12.7252 1.27572C12.2782 1.09369 11.799 1 11.3151 1C10.8312 1 10.3521 1.09369 9.90504 1.27572C9.45801 1.45775 9.05185 1.72455 8.70976 2.06089L7.99982 2.75857L7.28988 2.06089C6.5989 1.38184 5.66172 1.00035 4.68453 1.00035C3.70733 1.00035 2.77016 1.38184 2.07917 2.06089C1.38819 2.73994 1 3.66092 1 4.62124C1 5.58157 1.38819 6.50255 2.07917 7.1816L2.78911 7.87928L7.99982 13L13.2105 7.87928L13.9205 7.1816C14.2627 6.84543 14.5342 6.44628 14.7194 6.00697C14.9047 5.56765 15 5.09678 15 4.62124C15 4.14571 14.9047 3.67484 14.7194 3.23552C14.5342 2.79621 14.2627 2.39706 13.9205 2.06089Z"
                            fill="#FFFFFF"
                            stroke="#999999"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            />
                        </svg>
                    </button>
                    <h2 class="product-card_title">${products[i].title}</h2>
                    <p class="product-card_vendor">${products[i].vendor}</p>
                    <p class="product-card_price">£${products[i].price}</p>
                </div>
                <div class="product-card_cta">
                    <button class="button-buy-now" type="button">SHOP NOW</button>
                </div>
            `;
    
            const wrapper = document.createElement("div");
            wrapper.classList.add("product-card", "slide");
            wrapper.innerHTML = productCard;
            container.appendChild(wrapper);
        }
    }
    
    function setupInfiniteSlider(containerId, prevButtonId, nextButtonId) {
        const container = document.getElementById(containerId);
        const slides = container.querySelectorAll(".slide");
        const totalSlides = slides.length;
    
        for (let i = 0; i < totalSlides; i++) {
            const cloneStart = slides[i].cloneNode(true);
            const cloneEnd = slides[i].cloneNode(true);
            container.appendChild(cloneStart);
            container.prepend(cloneEnd);
        }
    
        const allSlides = container.querySelectorAll(".slide");
        let currentIndex = totalSlides; 
    
        function updateSlider() {
            const slideWidth = allSlides[0].offsetWidth;
            container.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
        }
    
        document.getElementById(prevButtonId).addEventListener("click", () => {
            currentIndex--;
            if (currentIndex < 0) currentIndex = totalSlides - 1;
            updateSlider();
        });
    
        document.getElementById(nextButtonId).addEventListener("click", () => {
            currentIndex++;
            if (currentIndex >= totalSlides * 2) currentIndex = totalSlides;
            updateSlider();
        });
    
        window.addEventListener("resize", updateSlider);
        updateSlider();
    }
    
    renderProducts("newArrivalsCollectionProducts", newArrivals);
    renderProducts("bestSellerCollectionProducts", productDataBestSellers);
    
    setupInfiniteSlider(
        "newArrivalsCollectionProducts",
        "newArrivalsCollectionProducts_prev",
        "newArrivalsCollectionProducts_next"
    );
    setupInfiniteSlider(
        "bestSellerCollectionProducts",
        "bestSellerCollectionProducts_prev",
        "bestSellerCollectionProducts_next"
    );

    const gdpr = document.getElementById("gdprCheckbox");
    gdpr.addEventListener("change", function() {
        if(this.checked){
            this.style.appearance = "auto";
        }else{
            this.style.appearance = "none";
        }
    })

    const addWishlistButton = document.getElementsByClassName("product-card_wishlist");

    for(let i = 0; i < addWishlistButton.length; i++){
        addWishlistButton[i].addEventListener("click", () =>{
            console.log(i)
            let wishlistIcon = addWishlistButton[i].firstElementChild.firstElementChild;
            if(wishlistIcon.getAttribute("fill") !== "#E0FF04"){
                wishlistIcon.setAttribute("fill", "#E0FF04")
                wishlistIcon.setAttribute("stroke", "#E0FF04")
            }else{
                wishlistIcon.setAttribute("fill", "#FFFFFF")
                wishlistIcon.setAttribute("stroke", "#999999")
            }
        })
    }

    function handleSubmit(event) {
        event.preventDefault();

        const emailInput = document.getElementById('newsletterInput');
        const gdprCheckbox = document.getElementById('gdprCheckbox');
        const emailError = document.getElementById('emailError');
        const gdprError = document.getElementById('gdprError');
        const formSuccess = document.getElementById('subscribeSuccess');
        
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (emailRegex.test(emailInput.value) && gdprCheckbox.checked) {
                formSuccess.style.display = 'block';
                setTimeout(() => {
                    formSuccess.style.display = 'none';
                }, 2500)
            } else {
                emailError.style.display = "block";
                setTimeout(() => {
                    emailError.style.display = 'none';
                }, 2500)
            }
    }

    const form = document.querySelector('.footer_content-right');
    form.addEventListener('submit', handleSubmit);

    const toggleMenuDrawer = document.getElementById("menuToggle")
    const menuDrawer = document.getElementById("mobileMenuContainer")
    const closeDrawerButton = document.getElementById("closedrawer")

    toggleMenuDrawer.addEventListener('click', () => {
        if(menuDrawer.getAttribute("drawermenu") === "hidden"){
            menuDrawer.setAttribute("drawermenu", "active");
            document.getElementsByTagName("body")[0].style.position = "relative";
        }else{
            menuDrawer.setAttribute("drawermenu", "hidden");
            document.getElementsByTagName("body")[0].style.position = "unset";
        }
    });
    
    closeDrawerButton.addEventListener("click", () => {
        menuDrawer.setAttribute("drawermenu", "hidden");
        document.getElementsByTagName("body")[0].style.position = "unset";
    })

    const observer = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                const element = entry.target;
        
                if (entry.isIntersecting) {
                if (element.classList.contains("left-animated__scroll")) {
                    element.classList.add("active-left");
                    element.classList.remove("inactive-left");
                } else if (element.classList.contains("right-animated__scroll")) {
                    element.classList.add("active-right");
                    element.classList.remove("inactive-right");
                }
                } else {
                // When the element is not visible
                if (element.classList.contains("left-animated__scroll")) {
                    element.classList.add("inactive-left");
                    element.classList.remove("active-left");
                } else if (element.classList.contains("right-animated__scroll")) {
                    element.classList.add("inactive-right");
                    element.classList.remove("active-right");
                }
                }
            });
            },
            {
                threshold: 0.1, 
            }
        );
        
        const elements = document.querySelectorAll(".element-animated");
        elements.forEach((el) => observer.observe(el));      

    const collageItems = document.querySelectorAll('.images-collage_item');

    const fadeInOnScroll = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); 
            }
        });
    };

    const observerCollage = new IntersectionObserver(fadeInOnScroll, {
        threshold: 0.5,
    });

    collageItems.forEach(item => observerCollage.observe(item));
});