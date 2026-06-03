let parasiteImage = document.getElementById('parasiteModalImgId')
let modalOverlay = document.getElementById('parasiteModal')
let closeButton = document.getElementById('close')

function openModal() {
    if (modalOverlay) {
        modalOverlay.classList.add('active')
    }
}

function closeModal() {
    if (modalOverlay) {
        modalOverlay.classList.remove('active')
    }
}

if (parasiteImage) {
    parasiteImage.addEventListener('click', openModal)
}

if (closeButton) {
    closeButton.addEventListener('click', closeModal)
}

if (modalOverlay) {
    modalOverlay.addEventListener('click', function(event) {
        if (event.target === modalOverlay) {
            closeModal()
        }
    })
}

document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('active')) {
        closeModal()
    }
})

let backButton = document.getElementById('back')
let nextButton = document.getElementById('next')
let gallery = document.querySelector('.gallery')
let images = document.querySelectorAll('.gallery img')
let index = 0
let slideWidth = 615 
let isAnimating = false

function updateGallery() {
    if (isAnimating) return
    isAnimating = true
    if (gallery) {
        gallery.style.transform = `translateX(-${slideWidth * index}px)`
    }
    setTimeout(function() {
        isAnimating = false
    }, 500)
}

if (nextButton && backButton && gallery) {
    nextButton.addEventListener("click", function() {
        if (isAnimating) return
        if (index < images.length - 3) {
            index++
        } else {
            index = 0
        }
        updateGallery()
    })

    backButton.addEventListener("click", function() {
        if (isAnimating) return
        if (index > 0) {
            index--
        } else {
            index = images.length - 3
        }
        updateGallery()
    })

    let autoInterval = setInterval(function() {
        if (isAnimating) return
        if (index < images.length - 3) {
            index++
        } else {
            index = 0
        }
        updateGallery()
    }, 4000)
}

let backWall = document.getElementById('wallBack');
let nextWall = document.getElementById('wallNext');
let galleryWall = document.querySelector('.sliderGallery');
let imagesWall = document.querySelectorAll('.sliderGallery img');
let indexWall = 0;

function updateSlider() {
    let sliderWindow = document.querySelector('.sliderWindow');
    if (sliderWindow && galleryWall) {
        let slideWidth = sliderWindow.offsetWidth;
        galleryWall.style.transform = `translateX(-${slideWidth * indexWall}px)`;
    }
}

if (backWall && nextWall && galleryWall && imagesWall.length > 0) {
    updateSlider();
    
    nextWall.addEventListener("click", function() {
        indexWall++;
        if (indexWall >= imagesWall.length) indexWall = 0;
        updateSlider();
    });
    
    backWall.addEventListener("click", function() {
        indexWall--;
        if (indexWall < 0) indexWall = imagesWall.length - 1;
        updateSlider();
    });
}

let faqItems = document.querySelectorAll('.item');

if (faqItems.length > 0) {
    faqItems.forEach(function(item) {
        let btn = item.querySelector('button');
        if (btn) {
            btn.addEventListener('click', function() {
                item.classList.toggle('open');
            });
        }
    });
}