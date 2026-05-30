<template>
  <div class="min-vh-100 d-flex align-items-center">
    <div class="container py-5">
      <div class="row justify-content-center">
        <div class="col-12 col-md-8 col-lg-6 text-center">
          
          <div class="card card-safari p-5 animate__animated animate__zoomIn shadow-lg">
            <div class="display-1 mb-4 animate__animated animate__tada animate__infinite animate__slow">
              {{ emoji }}
            </div>
            
            <h1 class="display-2 fw-black mb-0 playfair" :style="{ color: passColor }">
              {{ percentage }}%
            </h1>
            <p class="h4 fw-bold text-muted mb-2">Final Score: {{ score }} / {{ total }}</p>
            <p class="text-muted small mb-4">(Based on graded questions)</p>

            <div class="p-4 rounded-5 mb-5 shadow-sm" :style="{ background: passBg }">
              <span :class="`badge fs-6 mb-3 px-4 py-2 shadow-sm ${badgeClass}`">{{ grade }}</span>
              <h3 class="playfair mb-2" :style="{ color: passColor }">
                {{ label }} Certification
              </h3>
              <p class="mb-0 fs-5 lh-lg">
                {{ message }}
              </p>
            </div>

            <div class="d-grid gap-3">
              <NuxtLink to="/" :class="isSpear ? 'btn btn-safari py-3 fs-5' : 'btn btn-respad py-3 fs-5'">
                {{ percentage >= 70 ? 'RETURN TO BASE' : 'RETRY ASSESSMENT' }}
              </NuxtLink>
            </div>
          </div>

          <p class="mt-4 text-muted small animate__animated animate__fadeIn animate__delay-2s">
            A secure record of your {{ label }} performance has been logged.
          </p>

        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const route = useRoute()
const score = Number(route.query.score) || 0
const total = Number(route.query.total) || 1
const test = route.query.test
const isSpear = test === 'spear'
const label = isSpear ? 'Spear Safari' : 'RESPAD'
const percentage = Math.round((score / total) * 100)

const grade = computed(() => {
  if (percentage >= 70) return 'Pass'
  if (percentage >= 45) return 'Satisfactory'
  if (percentage >= 25) return 'Pull Up'
  return 'Retrain'
})

const emoji = computed(() => {
  if (percentage >= 70) return '🏆'
  if (percentage >= 45) return '👍'
  if (percentage >= 25) return '📖'
  return '🔄'
})

const passColor = computed(() => {
  if (percentage >= 70) return 'var(--safari-green)'
  if (percentage >= 45) return 'var(--respad-blue)'
  if (percentage >= 25) return 'var(--safari-gold)'
  return 'var(--safari-rust)'
})

const passBg = computed(() => {
  if (percentage >= 70) return 'rgba(67, 118, 108, 0.08)'
  if (percentage >= 45) return 'rgba(13, 110, 253, 0.08)'
  if (percentage >= 25) return 'rgba(177, 148, 112, 0.08)'
  return 'rgba(118, 69, 59, 0.08)'
})

const badgeClass = computed(() => {
  if (percentage >= 70) return 'bg-success'
  if (percentage >= 45) return 'bg-primary'
  if (percentage >= 25) return 'bg-warning text-dark'
  return 'bg-danger'
})

const message = computed(() => {
  if (percentage >= 70) return `Outstanding! You have mastered the ${label} system with excellence.`
  if (percentage >= 45) return `Well done. Your knowledge of ${label} is solid, though there is room for further refinement.`
  if (percentage >= 25) return `Your performance suggests a need for further study. Please review ${label} materials and try again.`
  return `Further training is required before attempting the ${label} assessment again. Please coordinate with your supervisor.`
})

onMounted(() => {
  if (percentage >= 70 && typeof confetti === 'function') {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: isSpear ? ['#43766C', '#B19470', '#76453B'] : ['#0d6efd', '#B19470', '#76453B']
    });
  }
})
</script>