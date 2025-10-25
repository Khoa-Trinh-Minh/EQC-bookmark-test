(function() {
    'use strict';

    console.log('Bookmarklet script from GitHub is running...');

    // The ID of the iframe that contains the form.
    const iframeId = 'iframe_QCF2500000073';

    function findAndFillInput() {
        const iframe = document.getElementById(iframeId);
        if (!iframe) {
            alert(`Error: The required iframe with ID "${iframeId}" was not found on this page.`);
            return;
        }

        try {
            // Access the document inside the iframe
            const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
            if (!iframeDoc) {
                alert('Error: Could not access the iframe content. This may be due to browser security restrictions.');
                return;
            }

            // Find all label and span elements inside the iframe
            const labels = iframeDoc.querySelectorAll('label, span, td');
            let targetLabel = null;

            // Loop through them to find the one with the exact text 'Mô tả (*)'
            for (const label of labels) {
                if (label.textContent.trim() === 'Mô tả (*)') {
                    targetLabel = label;
                    break;
                }
            }

            if (!targetLabel) {
                alert('Error: Could not find the "Mô tả (*)" label inside the iframe.');
                return;
            }

            // Now, find the associated input field. We'll search within its parent element.
            const parentContainer = targetLabel.closest('td, div, p'); // Find the nearest container element
            const inputField = parentContainer ? parentContainer.querySelector('textarea, input[type="text"]') : null;

            if (inputField) {
                inputField.value = 'Test';
                // Optional: highlight the field to show it was changed
                inputField.style.backgroundColor = '#dfffdf';
                inputField.style.border = '2px solid green';
                console.log('Successfully filled the input field.', inputField);
                alert('Textbox filled with "Test"!');
            } else {
                alert('Error: Found the label, but could not find the associated textbox next to it.');
            }

        } catch (error) {
            console.error('Bookmarklet script error:', error);
            alert('An error occurred. See the browser console (F12) for more details.');
        }
    }
    
    // Run the script
    findAndFillInput();

})();
