function generateTable() {
            const input = document.getElementById('numberInput');
            const resultDiv = document.getElementById('result');
            const errorDiv = document.getElementById('error');
            const num = parseFloat(input.value);
            
            // Validate input
            if (input.value === '' || isNaN(num)) {
                errorDiv.classList.add('show');
                resultDiv.classList.remove('show');
                return;
            }
            
            errorDiv.classList.remove('show');
            
            // Generate multiplication table
            let tableHTML = `<div class="table-title">Multiplication Table of ${num}</div>`;
            
            for (let i = 1; i <= 10; i++) {
                const result = num * i;
                tableHTML += `<div class="table-row">${num} × ${i} = ${result}</div>`;
            }
            
            resultDiv.innerHTML = tableHTML;
            resultDiv.classList.add('show');
        }
        
        // Allow Enter key to generate table
        document.getElementById('numberInput').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                generateTable();
            }
        });