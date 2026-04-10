var contactPage = document.getElementById('contact-page');
var submitButton = document.getElementById('submit-button');

submitButton.addEventListener('click', function (event) {
    event.preventDefault();

    contactPage.innerHTML = '';

    var thankYouMessage = document.createElement('p');
    thankYouMessage.textContent = 'Thank you for your message';
    thankYouMessage.style.fontSize = '24px';

    contactPage.appendChild(thankYouMessage);
});

