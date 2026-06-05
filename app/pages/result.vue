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
              <button 
                v-if="passed" 
                @click="downloadCertificate" 
                class="btn btn-outline-safari py-3 fw-bold fs-5 mb-2"
              >
                📜 DOWNLOAD CERTIFICATE
              </button>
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

<style scoped>
.btn-outline-safari {
  border: 2px solid var(--safari-green);
  color: var(--safari-green);
  background: transparent;
  padding: 1rem;
  border-radius: 1rem;
  transition: all 0.3s ease;
}
.btn-outline-safari:hover {
  background: var(--safari-green);
  color: white;
}
</style>

<script setup>
const route = useRoute()
const score = Number(route.query.score) || 0
const total = Number(route.query.total) || 1
const test = route.query.test
const isSpear = test === 'spear'
const label = isSpear ? 'Spear Safari' : 'RESPAD'
const percentage = Math.round((score / total) * 100)
const passed = percentage >= 70

const user = ref({ name: 'Candidate' })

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

const downloadCertificate = () => {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = 297;
  const pageHeight = 210;

  // 1. BACKGROUND & BASE
  doc.setFillColor(248, 250, 229); // Safari Cream
  doc.rect(0, 0, pageWidth, pageHeight, 'F');

  // 2. LUXURY BORDERS
  // Outer Thick Border
  doc.setDrawColor(177, 148, 112); // Safari Gold
  doc.setLineWidth(4);
  doc.rect(8, 8, pageWidth - 16, pageHeight - 16);

  // Inner Thin Accent
  doc.setDrawColor(67, 118, 108); // Safari Green
  doc.setLineWidth(0.5);
  doc.rect(12, 12, pageWidth - 24, pageHeight - 24);

  // 3. HEADER
  doc.setTextColor(67, 118, 108);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('SPEAR SAFARI SOFTWARE ECOSYSTEM', pageWidth / 2, 25, { align: 'center' });

  doc.setTextColor(118, 69, 59); // Safari Rust
  doc.setFont('times', 'bold');
  doc.setFontSize(48);
  doc.text('CERTIFICATE', pageWidth / 2, 50, { align: 'center' });
  
  doc.setFontSize(22);
  doc.setFont('times', 'italic');
  doc.text('OF COMPLETION & EXCELLENCE', pageWidth / 2, 62, { align: 'center' });

  // 4. MAIN CONTENT
  doc.setTextColor(67, 118, 108);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(14);
  doc.text('This credential is formally presented to', pageWidth / 2, 85, { align: 'center' });

  // Recipient Name
  doc.setTextColor(118, 69, 59);
  doc.setFont('times', 'bold');
  doc.setFontSize(38);
  doc.text(user.value.name.toUpperCase(), pageWidth / 2, 105, { align: 'center' });

  // Underline for name
  doc.setDrawColor(177, 148, 112);
  doc.setLineWidth(1);
  doc.line(70, 108, pageWidth - 70, 108);

  // Status
  doc.setTextColor(67, 118, 108);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(14);
  doc.text(`For demonstrating professional proficiency and technical mastery of the`, pageWidth / 2, 122, { align: 'center' });
  
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text(`${label.toUpperCase()} SYSTEM`, pageWidth / 2, 132, { align: 'center' });

  // 5. STATS BOX (GOLDBACK)
  doc.setFillColor(177, 148, 112);
  doc.roundedRect(pageWidth / 2 - 30, 142, 60, 15, 3, 3, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(18);
  doc.text(`SCORE: ${percentage}%`, pageWidth / 2, 152, { align: 'center' });

  // 6. FOOTER SECTION
  // Signature Line
  doc.setDrawColor(118, 69, 59);
  doc.setLineWidth(0.5);
  doc.line(40, 185, 110, 185);
  doc.setTextColor(118, 69, 59);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('DIRECTOR OF OPERATIONS', 75, 192, { align: 'center' });

  // Date/ID Line
  const date = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' });
  const certId = 'SS-' + Math.random().toString(36).substr(2, 9).toUpperCase();
  
  doc.setTextColor(67, 118, 108);
  doc.setFont('helvetica', 'normal');
  doc.text(`Date: ${date}`, pageWidth - 80, 185, { align: 'center' });
  doc.setFontSize(8);
  doc.text(`Verification ID: ${certId}`, pageWidth - 80, 192, { align: 'center' });

  // 7. DECORATIVE SEAL
  doc.setDrawColor(177, 148, 112);
  doc.setLineWidth(1);
  doc.circle( pageWidth / 2, 185, 12);
  doc.setFontSize(6);
  doc.text('OFFICIAL', pageWidth / 2, 184, { align: 'center' });
  doc.text('SEAL', pageWidth / 2, 188, { align: 'center' });

  doc.save(`${user.value.name.replace(/\s+/g, '_')}_Spear_Certification.pdf`);
};

onMounted(() => {
  const savedUser = sessionStorage.getItem('quiz_user');
  if (savedUser) user.value = JSON.parse(savedUser);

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