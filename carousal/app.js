
    const images = [
      { src: "pic1.avif",  title: "A Staircase to Nowhere" },
      { src: "1.jpg",      title: "Abstract Composition" },
      { src: "2.webp",     title: "Mountains" },
      { src: "3.jpeg",     title: "A Traveller" }
    ];
    let currentIndex = 0;

    const image = document.getElementById('image');
    const caption = document.getElementById('carouselCaption');
    const thumbnails = document.getElementById('thumbnails');

    // Set up thumbnails
    thumbnails.innerHTML = images.map((img, i) => 
      `<img src="${img.src}" alt="" class="carousel-thumb w-16 h-12 object-cover ${i === 0 ? "active" : ""}" data-index="${i}">`
    ).join('');

    function updateCarousel(index) {
      image.src = images[index].src;
      caption.textContent = images[index].title;
      [...thumbnails.children].forEach((thumb, i) => {
        thumb.classList.toggle('active', i === index);
      });
    }

    document.getElementById('next').addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % images.length;
      updateCarousel(currentIndex);
    });

    document.getElementById('prev').addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + images.length) % images.length;
      updateCarousel(currentIndex);
    });

    thumbnails.addEventListener('click', (e) => {
      if (e.target.dataset.index !== undefined) {
        currentIndex = Number(e.target.dataset.index);
        updateCarousel(currentIndex);
      }
    });

    // Optional: auto-play like gallery slideshow
    setInterval(() => {
      currentIndex = (currentIndex + 1) % images.length;
      updateCarousel(currentIndex);
    }, 5000);

    // Initial load
    updateCarousel(currentIndex);



    // // Optional: Automatically change images every 3 seconds
    // setInterval(() => {
    //     if (currentIndex < images.length - 1) {
    //         currentIndex++;
    //     } else {
    //         currentIndex = 0; // Loop back to the first image
    //     }
    //     image.src = images[currentIndex];
    // }, 3000); // Change image every 3 seconds
