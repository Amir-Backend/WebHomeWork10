const addButtons = document.querySelectorAll('.add');

const badgeCount = document.querySelector('.badgecount');

let count = 0;

addButtons.forEach(button => {
  button.addEventListener('click', function() {
    count++;
    badgeCount.textContent = count;
  });
});

const favButtons = document.querySelectorAll('.fav');

favButtons.forEach(btn => {
  btn.addEventListener('click', function () {
    const heart = this.querySelector('.heart');

    if (heart.classList.contains('liked')) {
      heart.classList.remove('liked');
      heart.textContent = '♡';
    } else {
      heart.classList.add('liked');
      heart.textContent = '♥';
    }
  });
});

