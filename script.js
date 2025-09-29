    document.addEventListener('DOMContentLoaded', function() {
      const display = document.getElementById('display');
      const buttons = document.querySelectorAll('.button');
      let currentInput = '';
      let previousInput = '';
      let operator = null;
      let resetDisplay = false;

      buttons.forEach(button => {
        button.addEventListener('click', function() {
          // Add press animation
          this.classList.add('pressed');
          setTimeout(() => {
            this.classList.remove('pressed');
          }, 100);

          const value = this.getAttribute('data-value');

          if (value === 'C') {
            // Clear everything
            currentInput = '';
            previousInput = '';
            operator = null;
            display.value = '0';
            return;
          }

          if (value === '=') {
            if (operator && previousInput !== '' && currentInput !== '') {
              // Perform calculation
              const prev = parseFloat(previousInput);
              const current = parseFloat(currentInput);
              let result;

              switch (operator) {
                case '+':
                  result = prev + current;
                  break;
                case '-':
                  result = prev - current;
                  break;
                case '*':
                  result = prev * current;
                  break;
                case '/':
                  result = prev / current;
                  break;
                default:
                  return;
              }

              display.value = result;
              currentInput = result.toString();
              previousInput = '';
              operator = null;
              resetDisplay = true;
            }
            return;
          }

          if (['+', '-', '*', '/'].includes(value)) {
            if (currentInput !== '') {
              if (previousInput !== '' && operator) {
                // Calculate previous operation first
                const prev = parseFloat(previousInput);
                const current = parseFloat(currentInput);
                let result;

                switch (operator) {
                  case '+':
                    result = prev + current;
                    break;
                  case '-':
                    result = prev - current;
                    break;
                  case '*':
                    result = prev * current;
                    break;
                  case '/':
                    result = prev / current;
                    break;
                  default:
                    return;
                }

                currentInput = result.toString();
                display.value = currentInput;
              }

              operator = value;
              previousInput = currentInput;
              currentInput = '';
              resetDisplay = true;
            }
            return;
          }

          // Handle number and decimal input
          if (resetDisplay) {
            display.value = '';
            resetDisplay = false;
          }

          if (value === '.' && currentInput.includes('.')) {
            return; // Prevent multiple decimal points
          }

          currentInput += value;
          display.value = currentInput;
        });
      });

      // Initialize display
      display.value = '0';
    });
  