<template>
  <div class="min-vh-100 d-flex align-items-center">
    <div class="container py-5">
      <div class="row justify-content-center">
        <div class="col-12 col-md-8 col-lg-6 text-center">
          
          <div class="card card-safari p-5 animate__animated animate__zoomIn">
            <div class="display-1 mb-4 animate__animated animate__tada animate__infinite animate__slow">
              {{ passed ? '🏆' : '🦁' }}
            </div>
            
            <h1 class="display-2 fw-black mb-0 playfair" :style="{ color: passed ? 'var(--safari-green)' : 'var(--safari-rust)' }">
              {{ percentage }}%
            </h1>
            <p class="h4 fw-bold text-muted mb-5">Final Score: {{ score }} / {{ total }}</p>

            <div class="p-4 rounded-5 mb-5" :style="{ background: passed ? 'rgba(67, 118, 108, 0.08)' : 'rgba(118, 69, 59, 0.08)' }">
              <h2 class="playfair mb-3" :style="{ color: passed ? 'var(--safari-green)' : 'var(--safari-rust)' }">
                {{ passed ? 'Excellence Achieved' : 'Growth Needed' }}
              </h2>
              <p class="mb-0 fs-5 lh-lg">
                {{ passed 
                  ? 'Congratulations! You have demonstrated exceptional mastery of the Spear Safari ecosystem.' 
                  : 'You haven\'t reached the required 70% threshold. Please review the documentation and attempt the assessment again.' 
                }}
              </p>
            </div>

            <div class="d-grid gap-3">
              <NuxtLink to="/" class="btn btn-safari py-3 fs-5 shadow-sm">
                {{ passed ? 'RETURN TO BASE' : 'RETRY ASSESSMENT' }}
              </NuxtLink>
            </div>
          </div>

          <p class="mt-4 text-muted small animate__animated animate__fadeIn animate__delay-2s">
            This certification is officially recorded in the Spear Safari database.
          </p>

        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const route = useRoute()
const score = Number(route.query.score) || 0
const total = Number(route.query.total) || 20
const percentage = Math.round((score / total) * 100)
const passed = percentage >= 70

onMounted(() => {
  if (passed && typeof confetti === 'function') {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#43766C', '#B19470', '#76453B']
    });
  }
})
</script>