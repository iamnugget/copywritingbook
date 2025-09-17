document.addEventListener('DOMContentLoaded', () => {
    const spreads = document.querySelectorAll('.spread');
    const book = document.querySelector('.book');
    
    // We'll track the current spread with this variable
    let currentSpreadIndex = 0;

    // This listener now targets the whole book and checks which side was clicked
    book.addEventListener('click', (event) => {
        const clickedPage = event.target.closest('.page');
        
        // This condition checks if the user clicked the right-hand page
        if (clickedPage && clickedPage.offsetLeft > (clickedPage.parentElement.offsetWidth / 2 - 10)) {
            turnPage(1); // Turn forward
        }
        
        // This condition checks if the user clicked the left-hand page
        else if (clickedPage && clickedPage.offsetLeft < (clickedPage.parentElement.offsetWidth / 2 + 10)) {
            turnPage(-1); // Turn backward
        }
    });

    function turnPage(direction) {
        const newIndex = currentSpreadIndex + direction;

        // Check for boundaries: don't turn past the first or last spread
        if (newIndex >= 0 && newIndex < spreads.length) {
            
            const currentSpread = spreads[currentSpreadIndex];
            const newSpread = spreads[newIndex];
            
            let animatedPage;
            let removeClass;
            let addClass;
            
            if (direction === 1) {
                // Standard forward flip: animate the right-hand page of the current spread
                animatedPage = currentSpread.querySelector('.page:nth-child(2)');
                removeClass = 'flipping-backwards';
                addClass = 'flipping';
            } else {
                // Standard backward flip: animate the left-hand page of the current spread
                animatedPage = currentSpread.querySelector('.page:nth-child(1)');
                removeClass = 'flipping';
                addClass = 'flipping-backwards';
            }

            // If on the first page, remove the 'closed' class to open the book
            if (currentSpreadIndex === 0 && direction === 1) {
                book.classList.remove('closed');
            }
            
            // Animate the page flip
            animatedPage.classList.remove(removeClass);
            animatedPage.classList.add(addClass);
            
            // Wait for the page flip animation to finish
            animatedPage.addEventListener('transitionend', function handler() {
                // Update active spreads
                currentSpread.classList.remove('active');
                newSpread.classList.add('active');

                // Update our page tracker
                currentSpreadIndex = newIndex;

                // Remove the animation class to reset for the next flip
                animatedPage.classList.remove(addClass);
                
                // Now that the page has settled, if we've returned to the first spread, close the book.
                if (currentSpreadIndex === 0) {
                    book.classList.add('closed');
                }

                // Remove the event listener to avoid it firing again
                animatedPage.removeEventListener('transitionend', handler);
            });
        }
    }

    // Set up the initial state on page load
    spreads.forEach((spread, i) => {
        spread.classList.remove('active');
        if (i === 0) {
            spread.classList.add('active');
        }
    });
});