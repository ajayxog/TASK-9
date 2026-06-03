// Target main containers
const productContainer = document.querySelector('#product-container');
const totalProductsText = document.querySelector('#total-products');
const errorContainer = document.querySelector('#error-container');
const finalContainer = document.querySelector('.final');

// Requirement 1: Fetch Product Data
fetch('https://fakestoreapi.com/products')
    .then(response => {
        if (!response.ok) {
            throw new Error("Network response was not ok");
        }
        return response.json();
    })
    .then(data => {
        // Requirement 10: Product Statistics
        totalProductsText.textContent = `Total Products: ${data.length}`;

        // Requirement 2: Dynamic Product Card Creation (No innerHTML)
        data.forEach(product => {
            // Create Card Container
            const card = document.createElement('div');
            card.setAttribute('class', 'product-card');

            // Product Image
            const img = document.createElement('img');
            img.setAttribute('src', product.image);
            img.setAttribute('alt', product.title);

            // Requirement 4: Title Formatting
            const title = document.createElement('h3');
            title.textContent = product.title.length > 30 
                ? product.title.slice(0, 30) + "..." 
                : product.title;

            // Product Price
            const price = document.createElement('p');
            price.textContent = `Price: $${product.price}`;

            // Product Category
            const category = document.createElement('p');
            category.textContent = `Category: ${product.category}`;

            // Requirement 5: Description Formatting
            const description = document.createElement('p');
            description.textContent = product.description.length > 50 
                ? product.description.slice(0, 50) + "..." 
                : product.description;

            // Requirement 6: Product Classification
            const tag = document.createElement('span');
            if (product.price > 100) {
                tag.textContent = "Expensive Product";
                tag.setAttribute('class', 'product-tag expensive');
            } else {
                tag.textContent = "Budget Product";
                tag.setAttribute('class', 'product-tag budget');
            }

            // Requirement 7: Show Price Action
            const btnPrice = document.createElement('button');
            btnPrice.textContent = "Show Price";
            btnPrice.addEventListener('click', () => {
                alert(`Price: $${product.price}`);
            });

            // Requirement 8: Show Category Action
            const btnCategory = document.createElement('button');
            btnCategory.textContent = "Show Category";
            btnCategory.addEventListener('click', () => {
                alert(`Category: ${product.category}`);
            });

            // Requirement 9: Product Summary Action
            const btnDetails = document.createElement('button');
            btnDetails.textContent = "View Details";
            btnDetails.addEventListener('click', () => {
                alert(`Title: ${product.title}\nPrice: $${product.price}\nCategory: ${product.category}`);
            });

            // Append everything to card
            card.append(img);
            card.append(tag);
            card.append(title);
            card.append(price);
            card.append(category);
            card.append(description);
            card.append(btnPrice);
            card.append(btnCategory);
            card.append(btnDetails);

            // Append card to main container
            productContainer.append(card);
        });
    })
    .catch(error => {
        // Requirement 11: Error Handling
        errorContainer.textContent = "Something Went Wrong";
        errorContainer.style.backgroundColor = "red";
        errorContainer.style.color = "white";
        errorContainer.style.textAlign = "center";
        console.error("API Error:", error);
    })
    .finally(() => {
        // Requirement 12: Request Completion Status
        finalContainer.textContent = "API Request Completed Successfully";
    });