
        const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbx8tul2KMD0k60DOMXaSYzOKMJoxHVcZ5XTWIGbypnv62iD_QPlz_Ngny7jb4WVdn-L/exec"; // PASTE YOUR URL HERE

        window.onload = function() {
            const hasAccess = localStorage.getItem('accessGranted');
            const modal = document.getElementById('gateModal');
            const content = document.getElementById('mainContent');

            if (!hasAccess) {
                // Apply blur and show modal
                content.classList.add('blurred');
                modal.style.display = 'flex';
            }
        };

        document.getElementById('accessForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const btn = document.getElementById('submitBtn');
            btn.innerText = "Processing...";
            btn.disabled = true;

            const formData = {
                name: document.getElementById('userName').value,
                email: document.getElementById('userEmail').value,
                phone: document.getElementById('userPhone').value
            };

            // 1. Send data to Google Sheets
            fetch(GOOGLE_SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors', // Necessary for Google Apps Script
                cache: 'no-cache',
                body: JSON.stringify(formData)
            }).then(() => {
                // 2. Grant Access locally
                localStorage.setItem('accessGranted', 'true');
                
                // 3. Remove Blur and Hide Modal
                document.getElementById('mainContent').classList.remove('blurred');
                document.getElementById('gateModal').style.display = 'none';
            }).catch(err => {
                alert("Something went wrong. Please try again.");
                btn.disabled = false;
                btn.innerText = "View Documents";
            });
        });