<template>
  <div class="min-vh-100 d-flex align-items-center py-5">
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-12 col-md-10 col-lg-8">

          <div class="text-center mb-5 animate__animated animate__fadeInDown">
            <h1 class="display-4 fw-black mb-1 playfair">Certification Hub</h1>
            <p class="h6 text-uppercase fw-bold ls-2" style="color: var(--safari-green); letter-spacing: 2px;">Select your specialized assessment</p>
          </div>

          <div class="row g-4 animate__animated animate__fadeInUp animate__delay-1s">

            <div class="col-12 col-sm-6">
              <div
                class="card card-safari p-4 h-100 text-center selectable-card"
                @click="select('spear')"
              >
                <div class="display-1 mb-3">🦁</div>
                <h3 class="playfair fw-bold mb-2">Spear Safari</h3>
                <p class="text-muted small mb-4 px-3">Master the core safari ecosystem. 20 specialized questions covering operations and itineraries.</p>
                <button class="btn btn-safari w-100 mt-auto">
                  START SPEAR
                </button>
              </div>
            </div>

            <div class="col-12 col-sm-6">
              <div
                class="card card-safari p-4 h-100 text-center selectable-card"
                @click="select('respad')"
              >
                <div class="display-1 mb-3">🏨</div>
                <h3 class="playfair fw-bold mb-2">RESPAD</h3>
                <p class="text-muted small mb-4 px-3">Advanced property management. 21 questions including open-text analysis and theory.</p>
                <button class="btn btn-respad w-100 mt-auto">
                  START RESPAD
                </button>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
function select(test) {
  navigateTo(`/register?test=${test}`)
}
</script>

<style scoped>
.selectable-card {
  cursor: pointer;
  border: 1px solid rgba(177, 148, 112, 0.2);
  display: flex;
  flex-direction: column;
}
.selectable-card:hover {
  transform: translateY(-10px);
  border-color: var(--safari-gold);
}
</style>