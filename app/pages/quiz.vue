<template>
  <div v-if="questions.length > 0" class="min-vh-100 py-5">
    <div class="container" style="max-width: 800px;">

      <!-- Elite Header -->
      <div class="d-flex justify-content-between align-items-center mb-4 px-2 animate__animated animate__fadeIn">
        <div>
          <h2 class="playfair mb-0" style="color: var(--safari-rust);">{{ isSpear ? 'Spear Safari' : 'RESPAD' }}</h2>
          <span class="text-muted fw-bold small text-uppercase ls-1">Quest {{ current + 1 }} / {{ questions.length }}</span>
        </div>
        <div class="text-end">
          <div class="h3 fw-black mb-0" :style="{ color: isSpear ? 'var(--safari-green)' : 'var(--respad-blue)' }">
            {{ Math.round(((current + 1) / questions.length) * 100) }}%
          </div>
        </div>
      </div>

      <!-- Animated Progress Bar -->
      <div class="position-relative mb-5 px-2">
        <div class="progress overflow-visible" style="height: 6px; background-color: rgba(177, 148, 112, 0.1); border-radius: 3px;">
          <div
            class="progress-bar position-relative"
            :style="{ 
              backgroundColor: isSpear ? 'var(--safari-green)' : 'var(--respad-blue)',
              transition: 'width 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
              width: `${((current + 1) / questions.length) * 100}%`
            }"
          >
            <div class="position-absolute end-0 top-50 translate-middle-y me-n2" style="font-size: 1.2rem; transform: rotate(15deg);">{{ isSpear ? '🐾' : '🏨' }}</div>
          </div>
        </div>
      </div>

      <!-- Question Content -->
      <div :key="current" class="animate__animated animate__fadeInRight">
        <div class="card card-safari p-4 p-md-5 mb-4 shadow-lg">
          <h3 class="playfair mb-5" style="line-height: 1.4; font-size: 1.75rem;">
            {{ current + 1 }}. {{ questions[current].q }}
          </h3>
          
          <!-- Choice Type -->
          <div v-if="questions[current].type === 'choice'" class="row g-3">
            <div v-for="(option, i) in questions[current].options" :key="i" class="col-12 col-md-6">
              <button
                class="btn btn-elite-answer w-100 text-start d-flex align-items-center"
                :class="{ 'selected': selectedOption === option, 'respad-selected': selectedOption === option && !isSpear }"
                @click="handleAnswer(option)"
              >
                <div class="option-indicator me-3">{{ String.fromCharCode(65 + i) }}</div>
                <span class="fw-bold">{{ option }}</span>
              </button>
            </div>
          </div>

          <!-- Text Type -->
          <div v-else class="animate__animated animate__fadeIn">
            <textarea
              v-model="textAnswer"
              class="form-control form-control-lg mb-4"
              rows="5"
              placeholder="Provide your detailed answer here..."
              style="border-radius: 1.5rem; background: #f8f9fa; border: 2px solid #eee;"
            />
            <button
              :class="isSpear ? 'btn btn-safari w-100 py-3 fs-5' : 'btn btn-respad w-100 py-3 fs-5'"
              :disabled="!textAnswer.trim()"
              @click="handleAnswer(textAnswer.trim())"
            >
              NEXT QUESTION &rarr;
            </button>
          </div>
        </div>
      </div>

      <!-- Passport Stamping State -->
      <div v-if="submitting" class="text-center mt-4 animate__animated animate__fadeIn">
        <div class="passport-stamp mb-3">
          <div style="transform: rotate(-5deg);">CERTIFIED</div>
        </div>
        <p class="text-muted small fw-bold text-uppercase ls-1">Stamping your record... Please wait.</p>
      </div>

    </div>
  </div>
  <div v-else class="min-vh-100 d-flex align-items-center justify-content-center">
     <div class="spinner-grow" :class="isSpear ? 'text-success' : 'text-primary'" role="status"></div>
  </div>
</template>

<style scoped>
.btn-elite-answer {
  background: white;
  border: 2px solid #f1f3e8;
  padding: 1.25rem;
  border-radius: 1.25rem;
  transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  position: relative;
  overflow: hidden;
  color: var(--safari-rust) !important;
}
.btn-elite-answer:hover {
  border-color: var(--safari-gold);
  background-color: #fdfdfd;
  color: var(--safari-rust) !important;
  transform: translateY(-3px);
  box-shadow: 0 5px 15px rgba(0,0,0,0.05);
}
.btn-elite-answer.selected {
  background-color: var(--safari-green) !important;
  border-color: var(--safari-green) !important;
  color: white !important;
}
.btn-elite-answer.respad-selected {
  background-color: var(--respad-blue) !important;
  border-color: var(--respad-blue) !important;
  color: white !important;
}
.option-indicator {
  width: 32px;
  height: 32px;
  background-color: #f1f3e8;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 0.8rem;
  color: var(--safari-rust);
}
.selected .option-indicator, .respad-selected .option-indicator {
  background-color: rgba(255,255,255,0.2);
  color: white;
}
.ls-1 { letter-spacing: 2px; }
</style>

<script setup>
const route = useRoute()
const test = route.query.test
const isSpear = test === 'spear'

const current = ref(0)
const answers = ref([])
const textAnswer = ref('')
const submitting = ref(false)
const selectedOption = ref(null)

const playAudio = (type) => {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    if (type === 'pop') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(10, ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
    } else if (type === 'stamp') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(100, ctx.currentTime);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
    }
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.2);
  } catch (e) {
    console.warn('Audio feedback not supported or blocked');
  }
}

const spearQuestions = [
  { q: 'Does the system allow you to raise an itinerary without dates?', type: 'choice', options: ['True', 'False'], correct: 'True' },
  { q: 'The concession fee is the fee to be charged when visitors are sleeping inside the park.', type: 'choice', options: ['True', 'False'], correct: 'True' },
  { q: 'Is the itemized quote the document raised to check the profit of a particular safari?', type: 'choice', options: ['True', 'False'], correct: 'False' },
  { q: 'Is TZS the recommended invoice currency to be used in the system?', type: 'choice', options: ['True', 'False'], correct: 'False' },
  { q: 'Can each agent have a different markup?', type: 'choice', options: ['True', 'False'], correct: 'True' },
  { q: 'The system does not show safaris in chart form?', type: 'choice', options: ['True', 'False'], correct: 'False' },
  { q: 'There are four steps to follow to fill in general details when creating a new safari in the system.', type: 'choice', options: ['True', 'False'], correct: 'True' },
  { q: 'Images in the itinerary must be in PNG format?', type: 'choice', options: ['True', 'False'], correct: 'False' },
  { q: 'Which among the following documents shows the breakdown day by day of a safari quotation?', type: 'choice', options: ['Booking Voucher', 'Cost Sheet', 'File Cover', 'Itemized Quote'], correct: 'Itemized Quote' },
  { q: 'Which document is raised for the purpose of asking for a service from a supplier after a safari is confirmed?', type: 'choice', options: ['Itinerary', 'Payment Voucher', 'Booking Voucher', 'File Cover'], correct: 'Booking Voucher' },
  { q: 'Which document carries a summary of all the information about a particular safari, and can be given to a guide or driver?', type: 'choice', options: ['Itinerary', 'File Cover', 'Itemized Quote', 'All of the Above'], correct: 'File Cover' },
  { q: 'For you to create an invoice, the safari booking must be under which status?', type: 'choice', options: ['Provisional', 'Confirmed', 'Enquiry', 'All of the above'], correct: 'Confirmed' },
  { q: 'Which type of service does Zanzibar Excursions fall in the system?', type: 'choice', options: ['Activities and Experience', 'Packages', 'Parks', 'Transport'], correct: 'Packages' },
  { q: 'Which colors are used to represent the status of a safari on the system?', type: 'choice', options: ['Gray, Yellow, Red, Pink and Green', 'Yellow, Red, Pink, Blue and Gray', 'Red, Pink, Blue, Orange and Gray', 'Yellow, Blue, Orange and Gray'], correct: 'Gray, Yellow, Red, Pink and Green' },
  { q: 'Which function allows you to assign or add vehicles to a confirmed safari?', type: 'choice', options: ['Vehicle Chart', 'Operations', 'Transport', 'None of the Above'], correct: 'Operations' },
  { q: 'Which function allows you to replicate a particular safari in the system?', type: 'choice', options: ['Clone', 'Copy', 'Move', 'All of the above'], correct: 'Clone' },
  { q: 'Which function allows changing the arrival date of a safari in the system?', type: 'choice', options: ['Manage date', 'Lock Safari', 'Remove Service', 'Edit service'], correct: 'Manage date' },
  { q: 'In the system, children and teenagers fall under which age group, respectively?', type: 'choice', options: ['0 - 12 and 13 - 15', '0 - 6 and 15 - 19', '0 - 12 and 13 - 19', '0 - 11 and 12 - 16'], correct: '0 - 12 and 13 - 19' },
  { q: 'Which one is NOT a service type you can add to a safari?', type: 'choice', options: ['Accommodation', 'Transfer', 'Flight', 'Kili'], correct: 'Kili' },
  { q: 'The two formats of itineraries the system produces are?', type: 'choice', options: ['PDF and Word Document', 'Word Document and Web Page', 'PDF and HTML', 'Excel and PDF'], correct: 'PDF and HTML' }
]

const respadQuestions = [
  { q: 'RESPAD is installed in your computer.', type: 'choice', options: ['True', 'False'], correct: 'False' },
  { q: 'RESPAD cannot handle more than one property.', type: 'choice', options: ['True', 'False'], correct: 'False' },
  { q: 'You can work remotely on RESPAD at home, travelling or out of office.', type: 'choice', options: ['True', 'False'], correct: 'True' },
  { q: 'First time login password is?', type: 'text', correct: null },
  { q: 'What is the name of the Government tax levied on every booking at 1%?', type: 'text', correct: null },
  { q: 'Booking number is usually called as?', type: 'choice', options: ['SID', 'Reg No.', 'PID'], correct: 'PID' },
  { q: 'If a booking is cancelled and was already paid, we can use the amount on another booking by creating one of the documents below.', type: 'choice', options: ['Invoice', 'Credit Note', 'Receipt'], correct: 'Credit Note' },
  { q: 'What are the colors used to show the status of bookings?', type: 'choice', options: ['Black and White', 'Blue and Green', 'Orange and Green', 'Pink and Blue'], correct: 'Orange and Green' },
  { q: 'You can search a booking using group name.', type: 'choice', options: ['True', 'False'], correct: 'True' },
  { q: 'Bookings can be auto released.', type: 'choice', options: ['True', 'False'], correct: 'True' },
  { q: 'Which is NOT true about booking options?', type: 'choice', options: ['Edit', 'Communication', 'Service Voucher', 'Receipt'], correct: 'Receipt' },
  { q: 'In the Availability chart, double ticks on a booking means?', type: 'text', correct: null },
  { q: 'Does RESPAD send payment notifications?', type: 'choice', options: ['Yes', 'No'], correct: 'Yes' },
  { q: 'Mention five reports commonly used on RESPAD.', type: 'text', correct: null },
  { q: 'Do you like RESPAD?', type: 'choice', options: ['Yes', 'No'], correct: null },
  { q: 'When do we book rooms as a waitlisted room booking?', type: 'text', correct: null },
  { q: 'What document do we provide to a tour operator for guests to get service when they arrive at a particular property?', type: 'text', correct: null },
  { q: 'In which format does RESPAD accept Discount in a booking?', type: 'choice', options: ['Percentage', 'Fixed Amount', 'Both'], correct: 'Both' },
  { q: 'In which step of creating a booking do you specify the age of children?', type: 'choice', options: ['Step 01', 'Step 02', 'Step 03', 'Step 04'], correct: 'Step 03' },
  { q: 'What information is required when creating a booking in RESPAD under General Details?', type: 'choice', options: ['Client group, Currency, Property name', 'Client group, Client name, Group name', 'Currency, Contact person, Property name', 'All of the above'], correct: 'All of the above' }
]

const questions = ref([])

onMounted(() => {
  const baseQuestions = isSpear ? spearQuestions : respadQuestions
  questions.value = [...baseQuestions].sort(() => Math.random() - 0.5)
})

async function handleAnswer(choice) {
  playAudio('pop');
  selectedOption.value = choice
  setTimeout(async () => {
    answers.value.push(choice)
    selectedOption.value = null
    textAnswer.value = ''
    
    if (current.value < questions.value.length - 1) {
      current.value++
    } else {
      await submitQuiz()
    }
  }, 400)
}

async function submitQuiz() {
  playAudio('stamp');
  submitting.value = true

  const score = answers.value.filter((a, i) => {
    return questions.value[i].correct !== null && a === questions.value[i].correct
  }).length

  const gradedTotal = questions.value.filter(q => q.correct !== null).length
  const user = JSON.parse(sessionStorage.getItem('quiz_user') || '{}')

  const body = { ...user, score, total: gradedTotal, test }

  if (!isSpear) {
    const findAns = (qText) => {
      const idx = questions.value.findIndex(q => q.q === qText)
      return idx !== -1 ? answers.value[idx] : ''
    }
    body.q4 = findAns('First time login password is?')
    body.q5 = findAns('What is the name of the Government tax levied on every booking at 1%?')
    body.q12 = findAns('In the Availability chart, double ticks on a booking means?')
    body.q14 = findAns('Mention five reports commonly used on RESPAD.')
    body.q16 = findAns('If No, kindly explain why?')
    body.q17 = findAns('When do we book rooms as a waitlisted room booking?')
    body.q18 = findAns('What document do we provide to a tour operator for guests to get service when they arrive at a particular property?')
  }

  try {
    await $fetch('/api/submit', { method: 'POST', body })
  } catch (err) {
    console.error('Submission failed', err)
  }

  navigateTo(`/result?score=${score}&total=${gradedTotal}&test=${test}`)
}
</script>