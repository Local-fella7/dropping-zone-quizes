<template>
  <div class="min-vh-100 d-flex align-items-center py-5">
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-12 col-md-6 col-lg-5">

          <div class="text-center mb-5 animate__animated animate__fadeInDown">
            <div class="display-1 mb-2">🦁</div>
            <h1 class="display-5 fw-black mb-1" style="color: var(--safari-rust);">Spear Safari</h1>
            <p class="h6 text-uppercase fw-bold ls-2" style="color: var(--safari-green); letter-spacing: 3px;">Software Assessment</p>
          </div>

          <div class="card card-safari p-4 p-md-5 animate__animated animate__fadeInUp animate__delay-1s">
            <div class="text-center mb-4">
              <h4 class="fw-bold mb-1">Welcome</h4>
              <p class="text-muted small">Please enter your credentials to begin</p>
            </div>
            
            <form @submit.prevent="register">
              <div class="mb-3">
                <label class="form-label fw-bold small text-uppercase">Full Name</label>
                <div class="input-group">
                  <span class="input-group-text bg-transparent border-0 ps-0">👤</span>
                  <input
                    v-model="form.name"
                    type="text"
                    class="form-control form-control-lg border-0 border-bottom rounded-0 bg-transparent px-0"
                    placeholder="e.g. Amina Juma"
                    required
                  />
                </div>
              </div>

              <div class="mb-3">
                <label class="form-label fw-bold small text-uppercase">Company</label>
                <div class="input-group">
                  <span class="input-group-text bg-transparent border-0 ps-0">🏢</span>
                  <input
                    v-model="form.company"
                    type="text"
                    class="form-control form-control-lg border-0 border-bottom rounded-0 bg-transparent px-0"
                    placeholder="Serengeti Tours Ltd"
                    required
                  />
                </div>
              </div>

              <div class="mb-3">
                <label class="form-label fw-bold small text-uppercase">Email</label>
                <div class="input-group">
                  <span class="input-group-text bg-transparent border-0 ps-0">✉️</span>
                  <input
                    v-model="form.email"
                    type="email"
                    class="form-control form-control-lg border-0 border-bottom rounded-0 bg-transparent px-0"
                    placeholder="you@example.com"
                    required
                  />
                </div>
              </div>

              <div class="mb-5">
                <label class="form-label fw-bold small text-uppercase">Phone</label>
                <div class="input-group">
                  <span class="input-group-text bg-transparent border-0 ps-0">📞</span>
                  <input
                    v-model="form.phone"
                    type="tel"
                    class="form-control form-control-lg border-0 border-bottom rounded-0 bg-transparent px-0"
                    placeholder="+255 712 345 678"
                    required
                  />
                </div>
              </div>

              <button type="submit" class="btn btn-safari w-100 py-3 fs-5">
                START ASSESSMENT
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const form = reactive({
  name: '',
  company: '',
  email: '',
  phone: ''
})

function register() {
  sessionStorage.setItem('spear_user', JSON.stringify(form))
  navigateTo('/quiz')
}
</script>