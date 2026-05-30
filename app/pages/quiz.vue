<script setup>
const current = ref(0)
const answers = ref([])
const submitting = ref(false)
const selectedOption = ref(null)

const allQuestions = [
  {
    q: 'Does the system allow you to raise an itinerary without dates?',
    options: ['True', 'False'],
    correct: 'False'
  },
  {
    q: 'The concession fee is the fee to be charged when visitors are sleeping inside the park.',
    options: ['True', 'False'],
    correct: 'True'
  },
  {
    q: 'Is the itemized quote the document raised to check the profit of a particular safari?',
    options: ['True', 'False'],
    correct: 'False'
  },
  {
    q: 'Is TZS the recommended invoice currency to be used in the system?',
    options: ['True', 'False'],
    correct: 'False'
  },
  {
    q: 'Can each agent have a different markup?',
    options: ['True', 'False'],
    correct: 'True'
  },
  {
    q: 'The system does not show safaris in chart form?',
    options: ['True', 'False'],
    correct: 'False'
  },
  {
    q: 'There are four steps to follow to fill in general details when creating a new safari in the system.',
    options: ['True', 'False'],
    correct: 'True'
  },
  {
    q: 'Images in the itinerary must be in PNG format?',
    options: ['True', 'False'],
    correct: 'False'
  },
  {
    q: 'Which among the following documents shows the breakdown day by day of a safari quotation?',
    options: ['Booking Voucher', 'Cost Sheet', 'File Cover', 'Itemized Quote'],
    correct: 'Cost Sheet'
  },
  {
    q: 'Which document is raised for the purpose of asking for a service from a supplier after a safari is confirmed?',
    options: ['Itinerary', 'Payment Voucher', 'Booking Voucher', 'File Cover'],
    correct: 'Booking Voucher'
  },
  {
    q: 'Which document carries a summary of all the information about a particular safari, and can be given to a guide or driver?',
    options: ['Itinerary', 'File Cover', 'Itemized Quote', 'All of the Above'],
    correct: 'File Cover'
  },
  {
    q: 'For you to create an invoice, the safari booking must be under which status?',
    options: ['Provisional', 'Confirmed', 'Enquiry', 'All of the above'],
    correct: 'Confirmed'
  },
  {
    q: 'Which type of service does Zanzibar Excursions fall in the system?',
    options: ['Activities and Experience', 'Packages', 'Parks', 'Transport'],
    correct: 'Activities and Experience'
  },
  {
    q: 'Which colors are used to represent the status of a safari on the system?',
    options: [
      'Gray, Yellow, Red, Pink and Green',
      'Yellow, Red, Pink, Blue and Gray',
      'Red, Pink, Blue, Orange and Gray',
      'Yellow, Blue, Orange and Gray'
    ],
    correct: 'Gray, Yellow, Red, Pink and Green'
  },
  {
    q: 'Which function allows you to assign or add vehicles to a confirmed safari?',
    options: ['Vehicle Chart', 'Operations', 'Transport', 'None of the Above'],
    correct: 'Operations'
  },
  {
    q: 'Which function allows you to replicate a particular safari in the system?',
    options: ['Clone', 'Copy', 'Move', 'All of the above'],
    correct: 'Clone'
  },
  {
    q: 'Which function allows changing the arrival date of a safari in the system?',
    options: ['Manage date', 'Lock Safari', 'Remove Service', 'Edit service'],
    correct: 'Manage date'
  },
  {
    q: 'In the system, children and teenagers fall under which age group, respectively?',
    options: ['0 - 12 and 13 - 15', '0 - 6 and 15 - 19', '0 - 12 and 13 - 19', '0 - 11 and 12 - 16'],
    correct: '0 - 12 and 13 - 19'
  },
  {
    q: 'Which one is NOT a service type you can add to a safari?',
    options: ['Accommodation', 'Transfer', 'Flight', 'Kili'],
    correct: 'Kili'
  },
  {
    q: 'The two formats of itineraries the system produces are?',
    options: ['PDF and Word Document', 'Word Document and Web Page', 'PDF and HTML', 'Excel and PDF'],
    correct: 'PDF and HTML'
  }
]

const questions = ref([])

onMounted(() => {
  questions.value = [...allQuestions].sort(() => Math.random() - 0.5)
})

async function handleAnswer(choice) {
  selectedOption.value = choice
  setTimeout(async () => {
    answers.value.push(choice)
    selectedOption.value = null
    
    if (current.value < questions.value.length - 1) {
      current.value++
    } else {
      await submitQuiz()
    }
  }, 400)
}

async function submitQuiz() {
  submitting.value = true
  const score = answers.value.filter((a, i) => a === questions.value[i].correct).length
  const user = JSON.parse(sessionStorage.getItem('spear_user') || '{}')

  try {
    await $fetch('/api/submit', {
      method: 'POST',
      body: { ...user, score, total: questions.value.length }
    })
  } catch (err) {
    console.error('Submission failed', err)
  }

  navigateTo(`/result?score=${score}&total=${questions.value.length}`)
}
</script>

<template>
  <div v-if="questions.length > 0" class="min-vh-100 py-5">
    <div class="container" style="max-width: 800px;">

      <!-- Elite Header -->
      <div class="d-flex justify-content-between align-items-center mb-4 px-2">
        <div>
          <h2 class="playfair mb-0" style="color: var(--safari-rust);">Assessment</h2>
          <span class="text-muted fw-bold small text-uppercase letter-spacing-1">Quest {{ current + 1 }} / {{ questions.length }}</span>
        </div>
        <div class="text-end">
          <div class="h3 fw-black mb-0" style="color: var(--safari-green);">{{ Math.round(((current + 1) / questions.length) * 100) }}%</div>
        </div>
      </div>

      <!-- Animated Progress Bar -->
      <div class="position-relative mb-5 px-2">
        <div class="progress overflow-visible" style="height: 6px; background-color: rgba(177, 148, 112, 0.1); border-radius: 3px;">
          <div
            class="progress-bar position-relative"
            style="background-color: var(--safari-green); transition: width 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);"
            :style="`width: ${((current + 1) / questions.length) * 100}%`"
          >
            <!-- Moving Paw Print -->
            <div class="position-absolute end-0 top-50 translate-middle-y me-n2" style="font-size: 1.2rem; transform: rotate(15deg);">🐾</div>
          </div>
        </div>
      </div>

      <!-- Question Content -->
      <div :key="current" class="animate__animated animate__fadeInRight">
        <div class="card card-safari p-4 p-md-5 mb-4">
          <h3 class="playfair mb-5" style="line-height: 1.4; font-size: 1.75rem;">
            {{ questions[current].q }}
          </h3>
          
          <div class="row g-3">
            <div v-for="(option, i) in questions[current].options" :key="i" class="col-12 col-md-6">
              <button
                class="btn btn-elite-answer w-100 text-start d-flex align-items-center"
                :class="{ 'selected': selectedOption === option }"
                @click="handleAnswer(option)"
              >
                <div class="option-indicator me-3">{{ String.fromCharCode(65 + i) }}</div>
                <span class="fw-bold">{{ option }}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer Info -->
      <div class="text-center text-muted small mt-4 animate__animated animate__fadeIn">
        <p v-if="submitting" class="fw-bold"><span class="spinner-grow spinner-grow-sm me-2"></span>Recording your responses...</p>
        <p v-else>Please select the most accurate answer to proceed.</p>
      </div>

    </div>
  </div>
  <div v-else class="min-vh-100 d-flex align-items-center justify-content-center">
     <div class="spinner-border text-success" role="status"></div>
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
}

.btn-elite-answer:hover {
  border-color: var(--safari-gold);
  transform: translateY(-3px);
  box-shadow: 0 5px 15px rgba(177, 148, 112, 0.15);
}

.btn-elite-answer.selected {
  background-color: var(--safari-green);
  border-color: var(--safari-green);
  color: white;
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
  transition: all 0.3s ease;
}

.selected .option-indicator {
  background-color: rgba(255,255,255,0.2);
  color: white;
}

.letter-spacing-1 { letter-spacing: 2px; }
</style>