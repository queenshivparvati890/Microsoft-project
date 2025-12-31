let items = [];

// Function to display items
function displayItems(filteredItems = items) {
    const itemsList = document.getElementById('itemsList');
    itemsList.innerHTML = '';
    if (filteredItems.length === 0) {
        itemsList.innerHTML = '<p>No items found.</p>';
        return;
    }

    filteredItems.forEach((item, index) => {
        const itemDiv = document.createElement('div');
        itemDiv.classList.add('item');
        itemDiv.innerHTML = `
            <p><strong>Type:</strong> ${item.type}</p>
            <p><strong>Name:</strong> ${item.name}</p>
            <p><strong>Description:</strong> ${item.description}</p>
            <p><strong>Location:</strong> ${item.location}</p>
            <p><strong>Contact:</strong> ${item.contact}</p>
        `;
        itemsList.appendChild(itemDiv);
    });
}

// Handle form submission
document.getElementById('itemForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const item = {
        type: formData.get('type'),
        name: formData.get('name'),
        description: formData.get('description'),
        location: formData.get('location'),
        contact: formData.get('contact')
    };
    items.push(item);
    e.target.reset();
    displayItems();
});

// Handle search
document.getElementById('searchInput').addEventListener('input', function(e) {
    const query = e.target.value.toLowerCase();
    const filtered = items.filter(item => 
        item.name.toLowerCase().includes(query) || 
        item.description.toLowerCase().includes(query) || 
        item.location.toLowerCase().includes(query)
    );
    displayItems(filtered);
});

// Initial display
displayItems();
