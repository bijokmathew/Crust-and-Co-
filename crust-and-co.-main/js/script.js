
/* =========================================
   CRUST & CO. - MENU FILTERS AND SEARCH
   Created by Isabela
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // Get menu elements
    const filterButtons = document.querySelectorAll(".filter-btn");
    const dietaryButtons = document.querySelectorAll(".dietary-btn");
    const menuSections = document.querySelectorAll(".menu-category");
    const searchInput = document.getElementById("menuSearch");
    const searchMessage = document.getElementById("searchMessage");
    const clearButton = document.getElementById("clearFilters");

    // Current filter settings
    let selectedCategory = "all";
    let selectedDiet = "";
    let searchTerm = "";

    // Normalise text to make searching easier
    function normaliseText(text) {
        return text
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .trim();
    }

    // Get searchable information from each product
    function getSearchKeywords(product) {
        const productText = normaliseText(product.textContent);
        const category = normaliseText(product.dataset.category || "");
        const diet = normaliseText(product.dataset.diet || "");

        let keywords = productText + " " + category + " " + diet;

        // Additional useful search terms
        if (
            productText.includes("espresso") ||
            productText.includes("cappuccino") ||
            productText.includes("latte") ||
            productText.includes("cold brew")
        ) {
            keywords += " coffee";
        }

        if (
            productText.includes("bread") ||
            productText.includes("sourdough")
        ) {
            keywords += " loaf bakery";
        }

        if (
            productText.includes("brownie") ||
            productText.includes("chocolate")
        ) {
            keywords += " sweets dessert";
        }

        if (
            productText.includes("croissant") ||
            productText.includes("danish")
        ) {
            keywords += " pastry";
        }

        if (
            productText.includes("tea") ||
            productText.includes("chamomile")
        ) {
            keywords += " hot drink";
        }

        if (productText.includes("matcha")) {
            keywords += " coffee drink";
        }

        return keywords;
    }

    // Check whether a product matches the selected dietary preference
    function matchesDietaryPreference(product) {
        if (!selectedDiet) {
            return true;
        }

        const diets = (product.dataset.diet || "").split(/\s+/);

        // Vegan products are also suitable for vegetarian customers
        if (selectedDiet === "vegetarian") {
            return diets.includes("vegetarian") || diets.includes("vegan");
        }

        return diets.includes(selectedDiet);
    }

    // Filter products and update the page
    function filterMenu() {

        let totalMatches = 0;

        menuSections.forEach(function (section) {

            const products = section.querySelectorAll(
                ".menu-card, .product-card"
            );

            let sectionMatches = 0;

            products.forEach(function (product) {

                const productCategory = product.dataset.category || "";
                const categoryMatches =
                    selectedCategory === "all" ||
                    productCategory === selectedCategory;

                const dietMatches = matchesDietaryPreference(product);

                const productKeywords = getSearchKeywords(product);
                const searchMatches =
                    searchTerm === "" ||
                    productKeywords.includes(searchTerm);

                const isVisible =
                    categoryMatches && dietMatches && searchMatches;

                product.style.display = isVisible ? "" : "none";

                if (isVisible) {
                    sectionMatches++;
                    totalMatches++;
                }
            });

            // Hide sections with no matching products
            section.classList.toggle(
                "filtered-out",
                sectionMatches === 0
            );
        });

        // Update search feedback
        if (searchMessage) {

            if (searchTerm !== "" || selectedDiet !== "" ||
                selectedCategory !== "all") {

                if (totalMatches === 0) {
                    searchMessage.textContent =
                        "Sorry, no products match your filters. Try changing your search.";
                } else {
                    searchMessage.textContent =
                        totalMatches + " product(s) found.";
                }

            } else {
                searchMessage.textContent = "";
            }
        }
    }

    // Category filter buttons
    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            selectedCategory = button.dataset.filter;

            filterButtons.forEach(function (item) {
                item.classList.remove("active");
                item.setAttribute("aria-pressed", "false");
            });

            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");

            filterMenu();
        });
    });

    // Dietary preference buttons
    dietaryButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedPreference = button.dataset.diet;

            if (selectedDiet === selectedPreference) {
                selectedDiet = "";
            } else {
                selectedDiet = selectedPreference;
            }

            dietaryButtons.forEach(function (item) {
                item.classList.remove("active");
                item.setAttribute("aria-pressed", "false");
            });

            if (selectedDiet !== "") {
                button.classList.add("active");
                button.setAttribute("aria-pressed", "true");
            }

            filterMenu();
        });
    });

    // Search products while the customer types
    if (searchInput) {
        searchInput.addEventListener("input", function () {
            searchTerm = normaliseText(searchInput.value);
            filterMenu();
        });
    }

    // Clear all filters and reset the menu
    if (clearButton) {

        clearButton.addEventListener("click", function () {

            selectedCategory = "all";
            selectedDiet = "";
            searchTerm = "";

            if (searchInput) {
                searchInput.value = "";
            }

            filterButtons.forEach(function (button) {
                button.classList.remove("active");
                button.setAttribute("aria-pressed", "false");

                if (button.dataset.filter === "all") {
                    button.classList.add("active");
                    button.setAttribute("aria-pressed", "true");
                }
            });

            dietaryButtons.forEach(function (button) {
                button.classList.remove("active");
                button.setAttribute("aria-pressed", "false");
            });

            filterMenu();
        });
    }

    // Display the complete menu when the page loads
    filterMenu();

    
    /* ---------------------------------------------
                Contact form Validation
    -----------------------------------------------*/
        
    /*
        * validate all the fields like name, email, phone and subject 
        * explicitly, show the appropriate message
        * All validation sucess then show the sucess message 
    */

    const contactForm = document.getElementById("contact-form");
    if(contactForm)
        contactForm.addEventListener("submit",submitContactForm);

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
                resetError(field,".form-group");
            }

            //hide the success msg
            successMsg.hidden=true;

            //start validation

            if(name.value.trim().length < 2){
                isValid = false;
                showErrorMsg(name,".form-group","Please Enter full name contains minumum 2 charactor");
            }

            // taken from the website stackoverflow
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if(!emailPattern.test(email.value.trim())){
                showErrorMsg(email,".form-group","Please enter a valid email address");
                isValid = false
            }

            // validation pattern (/^\+?\d{7,15}$/) for phone number taken from the website stackoverflow
            let mobileRegex = /^\+?\d{10,15}$/;
            if( !(mobileRegex.test(phoneNumber.value.trim())) ){
                showErrorMsg(phoneNumber,".form-group","Please Enter a valid phone number with 10 to 15 digits.")
                isValid = false;
            }

            if(subject.value.trim().length<4){
                isValid=false;
                showErrorMsg(subject,".form-group","Please Enter at least 4 charactors")
            }
        
            if(textArea.value.trim().length<7){
                isValid=false;
                showErrorMsg(textArea,".form-group","Please Enter at least 7 charactors");
            }
            // if validation fails, move to the first field with an error
            if (!isValid) {

                // Find the first field that has an error
                const firstErrorField = fields.find(function(field) {
                    return field.classList.contains("error");
                });
                if (firstErrorField) {

                    // Scroll to the field
                    firstErrorField.scrollIntoView({
                        behavior: "smooth",
                        block: "center"
                    });
                    // Focus the field after scrolling
                    setTimeout(function() {

                        firstErrorField.focus({
                            preventScroll: true
                        });

                   }, 400);
                }
            }
            // if all are valid show success msg
            if(isValid == true){
                successMsg.hidden = false;
                contactForm.reset();
            }
        }
    }

    //reset function
    function resetError(field, selector){
        // find the formgroup in order to find the error-msg
         console.log("BIjo" +field)
        let formGroup = field.closest(selector); 
        if(formGroup !=null){
            let errorMsg = formGroup.querySelector('.error-msg');
            field.removeAttribute("aria-invalid");
            field.classList.remove('error');
            errorMsg.textContent="";
        }
    }

    function showErrorMsg(field,selector,msg){
         
        let formGroup = field.closest(selector)
        console.log("BIjo show "+formGroup)
        if(formGroup !=null){
             console.log("BIjo show "+msg + field)
            let errorMsg = formGroup.querySelector('.error-msg');
            field.setAttribute("aria-invalid", "true");
            field.classList.add('error');
            errorMsg.textContent=msg;
        }
    }

    /* ---------------------------------------------
        Order form Validation and estimate calculator 
    -----------------------------------------------*/
        
    /*
        * validate all the fields like name, email and no of guest 
        * explicitly, show the appropriate message
        * register the event listener for select option 
        * update the htmls with selected option 
        * calculate the total price and show the total price in the html
    */

    // get all the selcet option buttons
    const selectOptions = document.querySelectorAll('.catering-select-btn');
    const selectedOption = document.getElementById('selected-options');
    const orderForm = document.getElementById("catering-form-element");
    const estimatedTotal = document.getElementById('estimated-total');
    const successMsg = document.getElementById("catering-success");
    const selectedOptiionMsg= document.querySelector(".selected-option-msg");
    const noOfGuest = document.getElementById("guest-number");
    if(noOfGuest)
        noOfGuest.addEventListener("input",updateEstimate);
    const cateringPrices = {
        cakes: 5,
        sandwiches: 4,
        focaccia: 6
    };
    const cateringNames = {
        cakes: "Celebration Cakes",
        sandwiches: "Sandwich Platters",
        focaccia: "Focaccia & Savoury Platters"
    };
    if(orderForm)
        orderForm.addEventListener("submit",orderEstimate);
    
    // Store selected options
    let selectedCatering = "";

    // Update the catering estimate
    function updateEstimate() {
        const guestCount = Number(noOfGuest.value);

        // Check whether a catering option and valid guest number are selected
        if (selectedCatering === "" || noOfGuest.value.trim() === "" ||  guestCount < 1) {
            estimatedTotal.textContent = "€0.00";
            return;
        }

        // Calculate the estimate
        const totalCost = guestCount * cateringPrices[selectedCatering];

        // Display the result
        estimatedTotal.textContent = totalCost.toLocaleString("en-IE", { style: "currency",
                                                                        currency: "EUR" });
    }

    // select/deselect catering option
    selectOptions.forEach(function(selectBtn){
        selectBtn.setAttribute("aria-pressed",false);
        selectBtn.addEventListener("click",function(){
            selectedCatering = selectBtn.dataset.option;
            selectOptions.forEach(function(btn){
                btn.setAttribute("aria-pressed",false);
                btn.textContent = "Select this option";
            });
            console.log("Bijo selecteoption" + selectedCatering);
           // selectedCatering.add(option)
            selectBtn.textContent= "Selected ✓";
            selectBtn.setAttribute("aria-pressed", "true");
            selectedOption.textContent = cateringNames[selectedCatering] +
                    " - €" +
                    cateringPrices[selectedCatering].toFixed(2) +
                    " per guest";
             selectedOptiionMsg.hidden =true;
             updateEstimate();  
        });

    });

    function orderEstimate(event){
        console.log("Bijo orderEstimate")
        event.preventDefault();
        const fullName = document.getElementById("customer-name");
        const email = document.getElementById("customer-email");
        const eventType = document.getElementById("event-type");
        const noOfGuest = document.getElementById("guest-number");
        const eventDate = document.getElementById("event-date");
        const eventLocation = document.getElementById("event-location");
        const additionalInfo = document.getElementById("additional-info");

        // validate the mandatory fields
        //to keep track the validation for all fields
        let isValid = true;

        let fields = [fullName,email,eventType,noOfGuest,eventDate,eventLocation,additionalInfo]
        
        // first reset all fields in the forms
        for(let field of fields){
            resetError(field,"div")
            
        }  
        //start validation

        if(fullName.value.trim().length < 2){
            isValid = false;
            showErrorMsg(fullName,"div","Please Enter full name contains minumum 2 charactor");
        } else{
            resetError(fullName,"div");
        }
        // taken from the website stackoverflow
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!emailPattern.test(email.value.trim())){
            showErrorMsg(email,"div","Please enter a valid email address");
            isValid = false
        }else {
            resetError(email,"div");
        }
        console.log("bijo eventType "+eventType.value.length);
        if(eventType.value.trim().length <=0){
            showErrorMsg(eventType,"div","Please select an event type!");
            isValid = false;
        } else {
            resetError(eventType,"div");
        }

        if(noOfGuest.value<=0){
            showErrorMsg(noOfGuest,"div","Please enter a valid number of guests");
            isValid = false;
        } else {
            resetError(noOfGuest,"div");
        }

        if( eventDate.value.length <=0 || new Date(eventDate.value) < new Date()){
            showErrorMsg(eventDate,"div","Please enter a valid event date");
            isValid = false;
        } else {
            resetError(eventDate,"div");
        }
        console.log("Bijo selectedCatering.length" + selectedCatering.length)
        if(selectedCatering.length<=0){
            isValid = false; 
            selectedOptiionMsg.hidden =false;    
        } 
        // if validation fails, move to the first field with an error
        if (!isValid) {

            // Find the first field that has an error
            const firstErrorField = fields.find(function(field) {
                return field.classList.contains("error");
            });
            if (firstErrorField) {

                // Scroll to the field
                firstErrorField.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

                // Focus the field after scrolling
                setTimeout(function() {

                    firstErrorField.focus({
                        preventScroll: true
                    });

                }, 400);

            } else if (selectedCatering.length <= 0) {

                // No catering option was selected
                const cateringOptions =
                    document.getElementById("catering-options");

                cateringOptions.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

                // Focus the first catering selection button
                setTimeout(function() {

                    if (selectOptions.length > 0) {
                        selectOptions[0].focus({
                            preventScroll: true
                        });
                    }

                }, 400);
            }
        }
        if(isValid){
            updateEstimate();
            successMsg.hidden = false;
            setTimeout(resetOrderForm,4000);
        }
    }
         
    function resetOrderForm (){
        console.log("Bijo resetOrderForm")
        orderForm.reset();
         // Reset selected catering option
        selectedCatering = "";
        successMsg.hidden= true;
        // Reset catering buttons
        selectOptions.forEach(function(btn) {

            btn.textContent = "Select this option";
            btn.setAttribute("aria-pressed", "false");

        });

        // Reset selected option display
        selectedOption.innerHTML = "<p>No options selected yet.</p>";

        // Reset estimated total
        estimatedTotal.textContent = "€0.00";

        // Hide selected option warning
        selectedOptiionMsg.hidden = true;

        // Hide success message
        successMsg.hidden = true;

    }
/*
    let themeToggleBtn = document.getElementById("themeToggle");
    
    // get the current thee from the local storage
    let currentTheme = localStorage.getItem('theme')|| "light" ;
    // change the theme button attribute
    document.documentElement.setAttribute("data-theme",currentTheme);
    themeToggleBtn.textContent= currentTheme==="light"?"☀️" :"🌙" ;

    function changeTheme(){
        console.log("Bijo theme");
        
         currentTheme = currentTheme === "light" ? "dark" : "light";

        document.documentElement.setAttribute("data-theme", currentTheme);

        localStorage.setItem("theme", currentTheme);

        themeToggle.textContent = currentTheme === "dark" ? "☀️" : "🌙";
    }


*/

});
