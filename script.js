console.log("NovaTech Solutions website loaded successfully");

    
    // Product database
    const products = {
        1: {
            name: "Nova X Smartphone",
            price: "KES 38,000",
            image: "https://images.unsplash.com/photo-1511707267537-b85faf00021e",
            specs: [
                { label: "Display", value: "6.7\" AMOLED, 120Hz" },
                { label: "Processor", value: "Snapdragon 8 Gen 2" },
                { label: "RAM", value: "12GB" },
                { label: "Storage", value: "256GB" },
                { label: "Camera", value: "108MP Main + 50MP Ultra-wide" },
                { label: "Battery", value: "5000mAh with 65W Fast Charging" },
                { label: "Network", value: "5G, WiFi 6E" },
                { label: "OS", value: "Android 14" }
            ]
        },
        2: {
            name: "NovaBook Pro",
            price: "KES 120,000",
            image: "https://images.unsplash.com/photo-1588872657840-790ff3bda245",
            specs: [
                { label: "Processor", value: "Intel Core i7-13700H" },
                { label: "RAM", value: "16GB DDR5" },
                { label: "Storage", value: "512GB NVMe SSD" },
                { label: "Display", value: "15.6\" 2.5K IPS" },
                { label: "Graphics", value: "Intel Iris Xe" },
                { label: "Battery", value: "52Wh, 12+ hours" },
                { label: "Weight", value: "1.8kg" },
                { label: "Ports", value: "2x USB-C, 2x USB-A, HDMI" }
            ]
        },
        3: {
            name: "Nova Watch 3",
            price: "KES 14,500",
            image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
            specs: [
                { label: "Display", value: "1.9\" AMOLED" },
                { label: "Processor", value: "Dual-core 1.0GHz" },
                { label: "RAM", value: "1GB" },
                { label: "Storage", value: "8GB" },
                { label: "Sensors", value: "Heart Rate, SpO2, GPS" },
                { label: "Battery", value: "450mAh, 7 days" },
                { label: "Water Resistance", value: "5ATM (50m)" },
                { label: "Connectivity", value: "Bluetooth 5.2, WiFi" }
            ]
        }
    };

    // Get product ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id') || 1;
    const product = products[productId];

    if (product) 
        document.getElementById('productImage').src = product.image;
        document.getElementById('productName').textContent = product.name;
        document.getElementById('productPrice').textContent = product.price;
        
        const specsList = document.getElementById('specsList');
        product.specs.forEach(spec => {
            const specItem = document.createElement('div');
            specItem.className = 'spec-item';
            specItem.innerHTML = `
                <span class="spec-label">${spec.label}</span>
                <span class="spec-value">${spec.value}</span>
            `;
            specsList.appendChild(specItem);
        });

        // CART LOGIC
let cart = JSON.parse(localStorage.getItem("cart")) || [];

