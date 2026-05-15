
// Carrusel automático
let currentIndex = 0;
const carouselTrack = document.getElementById('carrusel');
const images = carouselTrack ? carouselTrack.querySelectorAll('img') : [];
const totalImages = images.length;

function showNextImage() {
  if (!carouselTrack || totalImages === 0) return;
  currentIndex = (currentIndex + 1) % totalImages;
  const offset = -currentIndex * 100;
  carouselTrack.style.transform = `translateX(${offset}%)`;
}

setInterval(showNextImage, 5000); // Cambia cada 5 segundos

// Carrito de compras
let carrito = [];
let total = 0;

function agregarAlCarrito(id, nombre, precio, imagen) {
  const producto = { id, nombre, precio: parseFloat(precio), imagen, cantidad: 1 };
  const existente = carrito.find(item => item.id === id);
  if (existente) {
    existente.cantidad++;
  } else {
    carrito.push(producto);
  }
  actualizarCarrito();
}

function actualizarCarrito() {
  const lista = document.getElementById('lista-carrito-body');
  lista.innerHTML = '';
  total = 0;
  carrito.forEach(item => {
    const fila = document.createElement('tr');
    fila.innerHTML = `
      <td><img src="${item.imagen}" alt="${item.nombre}" style="width:50px;"></td>
      <td>${item.nombre}</td>
      <td>$${item.precio}</td>
      <td><button onclick="eliminarDelCarrito('${item.id}')">X</button></td>
    `;
    lista.appendChild(fila);
    total += item.precio * item.cantidad;
  });
  document.getElementById('cart-total').textContent = `$${total.toFixed(2)}`;
  document.getElementById('cart-count').textContent = carrito.length;
}

function getProductRating(card) {
  const name = (card.querySelector('h3')?.textContent || '').toLowerCase();
  if (/floral|vestido|rosad|rosa|pink/.test(name)) return '★★★★☆ (4.7)';
  if (/azul|azul|blue|jean/.test(name)) return '★★★★☆ (4.3)';
  if (/zapato|tenis|sandalia|bota/.test(name)) return '★★★★★ (4.9)';
  if (/conjunto|enterizo|pantalón|pantalon/.test(name)) return '★★★★☆ (4.5)';
  return '★★★★☆ (4.4)';
}

function getProductColors(card) {
  const name = (card.querySelector('h3')?.textContent || '').toLowerCase();
  if (/rosa|floral|rosad|pink/.test(name)) return ['pink', 'hotpink', 'white'];
  if (/azul|blue/.test(name)) return ['blue', 'navy', 'lightblue'];
  if (/verde|verde/.test(name)) return ['green', 'olive', 'mint'];
  if (/negro|black/.test(name)) return ['black', 'gray', 'white'];
  if (/amarillo|yellow/.test(name)) return ['yellow', 'orange', 'white'];
  if (/blanco|white/.test(name)) return ['white', 'silver', 'lightgray'];
  if (/zapato|tenis|sandalia|bota/.test(name)) return ['white', 'black', 'gray'];
  return ['pink', 'blue', 'white'];
}

function decorateProductCards() {
  document.querySelectorAll('.product-card').forEach(card => {
    if (!card.querySelector('.rating')) {
      const ratingDiv = document.createElement('div');
      ratingDiv.className = 'rating';
      ratingDiv.textContent = getProductRating(card);
      const priceEl = card.querySelector('.price');
      if (priceEl) card.insertBefore(ratingDiv, priceEl);
    }

    if (!card.querySelector('.colors')) {
      const colorsDiv = document.createElement('div');
      colorsDiv.className = 'colors';
      getProductColors(card).forEach(colorValue => {
        const span = document.createElement('span');
        span.className = 'color-option';
        span.style.backgroundColor = colorValue;
        colorsDiv.appendChild(span);
      });
      const priceEl = card.querySelector('.price');
      if (priceEl) card.insertBefore(colorsDiv, priceEl);
    }

    const actions = card.querySelector('.product-actions');
    if (actions && !actions.querySelector('.like-btn')) {
      const likeBtn = document.createElement('button');
      likeBtn.className = 'like-btn';
      likeBtn.type = 'button';
      likeBtn.innerHTML = '<i class="far fa-heart"></i>';
      actions.insertBefore(likeBtn, actions.firstChild);
    }
  });
}

function eliminarDelCarrito(id) {
  carrito = carrito.filter(item => item.id !== id);
  actualizarCarrito();
}

function vaciarCarrito() {
  carrito = [];
  actualizarCarrito();
}

// Event listeners para botones
document.addEventListener('DOMContentLoaded', () => {
  // Botones de agregar al carrito
  // Panel del carrito
  const cartBtn = document.getElementById('btn-cart');
  const cartPanel = document.getElementById('cartPanel');
  const closeCart = document.getElementById('close-cart');

  const openCartPanel = () => {
    if (!cartPanel || !cartBtn) return;
    cartPanel.classList.add('active');
    cartPanel.setAttribute('aria-hidden', 'false');
    cartBtn.setAttribute('aria-expanded', 'true');
    if (closeCart) closeCart.focus();
  };

  const closeCartPanel = () => {
    if (!cartPanel || !cartBtn) return;
    cartPanel.classList.remove('active');
    cartPanel.setAttribute('aria-hidden', 'true');
    cartBtn.setAttribute('aria-expanded', 'false');
    cartBtn.focus();
  };

  if (cartBtn && cartPanel) {
    cartBtn.addEventListener('click', () => {
      if (cartPanel.classList.contains('active')) {
        closeCartPanel();
      } else {
        openCartPanel();
      }
    });
  }
  if (closeCart && cartPanel) {
    closeCart.addEventListener('click', closeCartPanel);
  }
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && cartPanel && cartPanel.classList.contains('active')) {
      closeCartPanel();
    }
  });

  document.querySelectorAll('.agregar-carrito').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const id = btn.dataset.id;
      const nombre = btn.dataset.name;
      const precio = btn.dataset.price;
      const imagen = btn.dataset.image;
      agregarAlCarrito(id, nombre, precio, imagen);
      openCartPanel();
    });
  });

  // Botón vaciar carrito
  const vaciarCarritoBtn = document.getElementById('vaciar-carrito');
  if (vaciarCarritoBtn) {
    vaciarCarritoBtn.addEventListener('click', vaciarCarrito);
  }

  document.querySelectorAll('.modal-close').forEach(close => {
    close.addEventListener('click', () => {
      close.closest('.modal').style.display = 'none';
    });
  });

  const productModal = document.getElementById('productModal');
  // Botones de opciones de producto
  document.querySelectorAll('.btn-options').forEach(btn => {
    btn.addEventListener('click', () => {
      if (productModal) {
        productModal.style.display = 'block';
      }
    });
  });

  if (productModal) {
    const closeProduct = document.getElementById('closeProduct');
    const cancelProduct = document.getElementById('cancelProduct');
    if (closeProduct) {
      closeProduct.addEventListener('click', () => {
        productModal.style.display = 'none';
      });
    }
    if (cancelProduct) {
      cancelProduct.addEventListener('click', () => {
        productModal.style.display = 'none';
      });
    }
  }

  decorateProductCards();

  // Botones de like
  document.querySelectorAll('.like-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('liked');
      if (btn.classList.contains('liked')) {
        btn.innerHTML = '<i class="fas fa-heart"></i>';
      } else {
        btn.innerHTML = '<i class="far fa-heart"></i>';
      }
    });
  });

  // Login Modal Handler
  const loginBtn = document.getElementById('login-btn');
  const loginModal = document.getElementById('loginModal');
  const closeLogin = document.getElementById('closeLogin');
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');
  const tabLogin = document.getElementById('tab-login');
  const tabRegister = document.getElementById('tab-register');

  const abrirLoginModal = () => {
    if (!loginModal) return;
    loginModal.classList.add('active');
    loginModal.setAttribute('aria-hidden', 'false');
    document.getElementById('login-email')?.focus();
  };

  // Abrir modal de login
  if (loginBtn && loginModal) {
    loginBtn.addEventListener('click', abrirLoginModal);
  }

  // Mostrar modal automáticamente al entrar en la página si no hay usuario logueado
  if (!localStorage.getItem('userEmail')) {
    abrirLoginModal();
  }

  // Cerrar modal de login
  if (closeLogin && loginModal) {
    closeLogin.addEventListener('click', () => {
      loginModal.classList.remove('active');
      loginModal.setAttribute('aria-hidden', 'true');
    });
  }

  // Cerrar modal al hacer click fuera del contenido
  if (loginModal) {
    loginModal.addEventListener('click', (e) => {
      if (e.target === loginModal) {
        loginModal.classList.remove('active');
        loginModal.setAttribute('aria-hidden', 'true');
      }
    });
  }

  // Cambiar entre pestañas
  if (tabLogin) {
    tabLogin.addEventListener('click', () => {
      tabLogin.classList.add('active');
      tabRegister.classList.remove('active');
      loginForm.classList.add('active');
      registerForm.classList.remove('active');
    });
  }

  if (tabRegister) {
    tabRegister.addEventListener('click', () => {
      tabRegister.classList.add('active');
      tabLogin.classList.remove('active');
      registerForm.classList.add('active');
      loginForm.classList.remove('active');
    });
  }

  // Manejar envío del formulario de login
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email').value;
      const password = document.getElementById('login-password').value;
      const statusDiv = document.getElementById('login-status');

      // Validaciones básicas
      if (!email || !password) {
        statusDiv.textContent = 'Por favor completa todos los campos';
        statusDiv.className = 'login-status error';
        return;
      }

      if (!email.includes('@')) {
        statusDiv.textContent = 'Por favor ingresa un correo válido';
        statusDiv.className = 'login-status error';
        return;
      }

      // Simular login exitoso
      statusDiv.textContent = '✓ Sesión iniciada correctamente';
      statusDiv.className = 'login-status success';
      localStorage.setItem('userEmail', email);
      
      setTimeout(() => {
        loginModal.classList.remove('active');
        loginForm.reset();
        statusDiv.textContent = '';
        loginBtn.textContent = 'Cerrar sesión';
        loginBtn.id = 'logout-btn';
      }, 1500);
    });
  }

  // Manejar envío del formulario de registro
  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('register-name').value;
      const email = document.getElementById('register-email').value;
      const password = document.getElementById('register-password').value;
      const passwordConfirm = document.getElementById('register-password-confirm').value;
      const statusDiv = document.getElementById('register-status');

      // Validaciones
      if (!name || !email || !password || !passwordConfirm) {
        statusDiv.textContent = 'Por favor completa todos los campos';
        statusDiv.className = 'login-status error';
        return;
      }

      if (!email.includes('@')) {
        statusDiv.textContent = 'Por favor ingresa un correo válido';
        statusDiv.className = 'login-status error';
        return;
      }

      if (password.length < 6) {
        statusDiv.textContent = 'La contraseña debe tener al menos 6 caracteres';
        statusDiv.className = 'login-status error';
        return;
      }

      if (password !== passwordConfirm) {
        statusDiv.textContent = 'Las contraseñas no coinciden';
        statusDiv.className = 'login-status error';
        return;
      }

      // Simular registro exitoso
      statusDiv.textContent = '✓ Cuenta creada correctamente';
      statusDiv.className = 'login-status success';
      localStorage.setItem('userName', name);
      localStorage.setItem('userEmail', email);

      setTimeout(() => {
        loginModal.classList.remove('active');
        registerForm.reset();
        statusDiv.textContent = '';
        loginBtn.textContent = 'Cerrar sesión';
        loginBtn.id = 'logout-btn';
      }, 1500);
    });
  }

  // Cerrar modal con Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && loginModal && loginModal.classList.contains('active')) {
      loginModal.classList.remove('active');
      loginModal.setAttribute('aria-hidden', 'true');
    }
  });

});