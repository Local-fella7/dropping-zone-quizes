<template>
  <div>
    <NuxtRouteAnnouncer />
    <NuxtPage />
  </div>
</template>

<style>
:root {
  --safari-green: #43766C;
  --safari-cream: #F8FAE5;
  --safari-gold: #B19470;
  --safari-rust: #76453B;
  --respad-blue: #0d6efd;
  --glass: rgba(255, 255, 255, 0.9);
}

body {
  background-color: var(--safari-cream) !important;
  font-family: 'Montserrat', sans-serif;
  color: var(--safari-rust);
  overflow-x: hidden;
}

h1, h2, h3, .playfair {
  font-family: 'Playfair Display', serif;
}

.card-safari {
  border: 1px solid rgba(177, 148, 112, 0.3) !important;
  border-radius: 2rem !important;
  background: var(--glass);
  backdrop-filter: blur(10px);
  box-shadow: 0 15px 35px rgba(118, 69, 59, 0.1);
  transition: all 0.3s ease;
}

.btn-safari {
  background-color: var(--safari-green);
  color: white !important;
  border: none;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
  padding: 1rem 2rem;
  border-radius: 1rem;
  transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.btn-respad {
  background-color: var(--respad-blue);
  color: white !important;
  border: none;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
  padding: 1rem 2rem;
  border-radius: 1rem;
  transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.btn-safari:hover {
  background-color: #2c4d47;
  color: white !important;
  transform: scale(1.02) translateY(-3px);
  box-shadow: 0 10px 20px rgba(67, 118, 108, 0.3);
}

.btn-respad:hover {
  background-color: #0a58ca;
  color: white !important;
  transform: scale(1.02) translateY(-3px);
  box-shadow: 0 10px 20px rgba(13, 110, 253, 0.3);
}

.form-control {
  border-radius: 1rem;
  padding: 0.8rem 1.2rem;
  border: 2px solid transparent;
  background-color: #f1f3e8;
  transition: all 0.3s ease;
}

.form-control:focus {
  background-color: white;
  border-color: var(--safari-green);
  box-shadow: 0 0 0 0.25rem rgba(67, 118, 108, 0.15);
}

/* Custom Page Transitions */
.page-enter-active, .page-leave-active {
  transition: opacity 0.4s, transform 0.4s;
}
.page-enter-from, .page-leave-to {
  opacity: 0;
  transform: translateY(10px);
}

/* Passport Stamp Animation */
@keyframes stamp {
  0% { transform: scale(3) rotate(-15deg); opacity: 0; }
  80% { transform: scale(0.9) rotate(-15deg); opacity: 1; }
  100% { transform: scale(1) rotate(-15deg); opacity: 1; }
}

.passport-stamp {
  width: 120px;
  height: 120px;
  border: 4px solid var(--safari-rust);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--safari-rust);
  font-weight: 900;
  font-family: 'Playfair Display', serif;
  text-transform: uppercase;
  animation: stamp 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
  margin: 0 auto 1.5rem;
  background: white;
  box-shadow: inset 0 0 10px rgba(118, 69, 59, 0.1);
}
</style>