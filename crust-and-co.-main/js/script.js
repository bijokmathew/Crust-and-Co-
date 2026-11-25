
// ==========================================
// CRUST & CO. - MENU FILTERING AND SEARCH
// ==========================================

// MENU ELEMENTS
const filterButtons = document.querySelectorAll(".filter-btn");
const dietaryButtons = document.querySelectorAll(".dietary-btn");
const menuSections = document.querySelectorAll(".menu-category");

const menuSearch = document.getElementById("menuSearch");
const searchMessage = document.getElementById("searchMessage");

// SELECTED FILTERS
let selectedCategory = "all";
let selectedDiet = null;
let searchTerm = "";

// NORMALISE SEARCH TEXT
function normaliseText(text) {
    return text
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
}

// PRODUCT SEARCH KEYWORDS
function getSearchKeywords(product) {

    const name = normaliseText(
        product.querySelector("h3")?.textContent || ""
    );

    const description = normaliseText(product.textContent);
    const category = normaliseText(product.dataset.category || "");
    const diet = normaliseText(product.dataset.diet || "");

    let keywords = name + " " + description + " " + category + " " + diet;

    // Coffee-related products
    if (
        ["espresso", "cappuccino", "cafe latte", "cold brew"]
        .some(item => name.includes(item))
    ) {
        keywords += " coffee";
    }

    // Bread-related products
    if (name.includes("bread") || name.includes("sourdough")) {
        keywords += " bread bakery";
    }

    // Chocolate-related products
    if (name.includes("chocolate") || name.includes("brownie")) {
        keywords += " chocolate sweets dessert";
    }

    // Pastries
    if (name.includes("croissant") || name.includes("danish")) {
        keywords += " pastry";
    }

    return normaliseText(keywords);
}

// CHECK DIETARY PREFERENCE
function matchesDietaryPreference(product) {

    if (!selectedDiet) {
        return true;
    }

    const productDiets = (product.dataset.diet || "").split(" ");

    if (selectedDiet === "vegetarian") {
        return (
            productDiets.includes("vegetarian") ||
            productDiets.includes("vegan")
        );
    }

    return productDiets.includes(selectedDiet);
}

// MAIN FILTER FUNCTION
function filterMenu() {

    let matchingProducts = 0;

    menuSections.forEach(section => {

        const products = section.querySelectorAll(
            ".menu-card, .product-card"
        );

        let hasVisibleProduct = false;

        products.forEach(product => {

            // CATEGORY FILTER
            const matchesCategory =
                selectedCategory === "all" ||
                product.dataset.category === selectedCategory;

            // DIETARY FILTER
            const matchesDiet = matchesDietaryPreference(product);

            // SEARCH FILTER
            const productKeywords = getSearchKeywords(product);

            const matchesSearch =
                searchTerm === "" ||
                productKeywords.includes(searchTerm);

            // SHOW ONLY PRODUCTS MATCHING ALL FILTERS
            const shouldShow =
                matchesCategory &&
                matchesDiet &&
                matchesSearch;

            product.style.display = shouldShow ? "" : "none";

            if (shouldShow) {
                hasVisibleProduct = true;
                matchingProducts++;
            }

        });

        // HIDE THE ENTIRE SECTION WHEN EMPTY
        section.classList.toggle(
            "filtered-out",
            !hasVisibleProduct
        );

    });

    // SEARCH MESSAGE
    if (searchMessage) {

        if (searchTerm && matchingProducts === 0) {
            searchMessage.textContent =
                "Sorry, no products found. Try another search.";
        } else if (searchTerm) {
            searchMessage.textContent =
                matchingProducts + " product(s) found.";
        } else {
            searchMessage.textContent = "";
        }

    }

}

// CATEGORY BUTTONS
filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        selectedCategory = this.dataset.filter;

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        this.classList.add("active");

        filterMenu();

    });

});

// DIETARY BUTTONS
dietaryButtons.forEach(button => {

    button.addEventListener("click", function () {

        const clickedDiet = this.dataset.diet;

        if (selectedDiet === clickedDiet) {

            selectedDiet = null;
            this.classList.remove("active");

        } else {

            selectedDiet = clickedDiet;

            dietaryButtons.forEach(btn =>
                btn.classList.remove("active")
            );

            this.classList.add("active");

        }

        filterMenu();

    });

});

// SEARCH BAR
if (menuSearch) {

    menuSearch.addEventListener("input", function () {

        searchTerm = normaliseText(this.value);

        filterMenu();

    });

}
// CLEAR ALL FILTERS

const clearFiltersButton = document.getElementById("clearFilters");

if (clearFiltersButton) {

    clearFiltersButton.addEventListener("click", function () {

        // Reset search
        searchTerm = "";
        if (menuSearch) {
            menuSearch.value = "";
        }

        // Reset category
        selectedCategory = "all";

        filterButtons.forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.filter === "all"
            );
        });

        // Reset dietary preference
        selectedDiet = null;

        dietaryButtons.forEach(button => {
            button.classList.remove("active");
        });

        // Refresh menu
        filterMenu();

    });

}

// INITIAL DISPLAY
filterMenu();


 /*  ---------------------------------------------
            Contact form Validation
        -----------------------------------------------*/
        
        /*
         * validate all the fields like name, email, phone and subject 
         *  explicitly, show the appropriate message
         *  All validation sucess then show the sucess message 
        */


function submitContactForm(event) {

    console.log("BIjo")
     // cancel the default action of the event
    event.preventDefault();

    //check the form exist or not
    let contactForm = document.getElementById("contact-form");

    if(contactForm != null){

        //get all elements in the contact form
        let name = document.getElementById('fullname');
        let email = document.getElementById('email');
        let phoneNumber = document.getElementById('phonenumber');
        let subject = document.getElementById('subject');
        let textArea = document.getElementById('msg');
        let successMsg = document.getElementById('form-success')
        
        //to keep track the validation for all fields
        let isValid = true;

        let fields = [name,email,phoneNumber,subject,textArea]
        
        // first reset all fields in the forms
        for(let field of fields){
            resetError(field)
        }

        //hide the success msg
        successMsg.hidden=true;

        //start validation

        if(name.value.trim().length < 2){
            isValid = false;
            showErrorMsg(name,"Please Enter full name contains minumum 2 charactor");
        }

        // taken from the website stackoverflow
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(!emailPattern.test(email.value.trim())){
            showErrorMsg(email,"Please enter a valid email address");
            isValid = false
        }

        // validation pattern (/^\+?\d{7,15}$/) for phone number taken from the website stackoverflow
        let mobileRegex = /^\+?\d{7,15}$/;
        if( !((phoneNumber.value.trim().length ===10) && (mobileRegex.test(phoneNumber.value) ) )){
            showErrorMsg(phoneNumber,"Please Enter a valid phone number!")
            isValid = false;
        }

        if(subject.value.trim()<4){
            isValid=false;
            showErrorMsg(subject,"Please Enter at least 4 charactors")
        }
        if(textArea.value.trim()<7){
            isValid=false;
            showErrorMsg(textArea,"Please Enter at least 7 charactors");
        }

        // if all are valid show success msg
        if(isValid == true){
            successMsg.hidden = false;
            contactForm.reset();
        }
    }
}

//reset function
    function resetError(field){
        // find the formgroup in order to find the error-msg
         console.log("BIjo" +field)
        let formGroup = field.closest('.form-group'); 
        if(formGroup !=null){
            let errorMsg = formGroup.querySelector('.error-msg');
            field.classList.remove('.error');
            errorMsg.textContent="";
        }
    }

    function showErrorMsg(field,msg){
         console.log("BIjo show ")
        let formGroup = field.closest('.form-group')
        if(formGroup !=null){
            let errorMsg = formGroup.querySelector('.error-msg');
            field.classList.add('.error');
            errorMsg.textContent=msg;
        }
    }

