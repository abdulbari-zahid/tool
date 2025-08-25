// Function to load footer content
function loadFooter() {
    const footerContainer = document.getElementById('footer-container');
    if (footerContainer) {
        fetch('../footer.html')
            .then(response => response.text())
            .then(data => {
                footerContainer.innerHTML = data;
            })
            .catch(error => {
                console.error('Error loading footer:', error);
                footerContainer.innerHTML = `
                    <footer class="bg-light py-3 mt-5">
                        <div class="container text-center">
                            <p class="mb-0">&copy; 2024 Multi-Tools Hub. All rights reserved.</p>
                        </div>
                    </footer>
                `;
            });
    }
}

// Load footer when the page loads
document.addEventListener('DOMContentLoaded', loadFooter); 