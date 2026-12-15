<template>
  <div class="contact-form" id="contact">
    <div class="title">
      <p>LET'S WORK</p>
      <p>TOGETHER</p>
    </div>

    <div class="contact-layout">
      <form @submit.prevent="handleSubmit" id="contactForm">
        <div class="container">
          <div>
            <label for="first-name">First Name</label>
            <input :class="{ 'error-input': errors.firstName.message }" v-model="formData.firstName" type="text" id="first-name" name="first-name" placeholder="First name">
            <span v-if="errors.firstName.message" class="error">{{ errors.firstName.message }}</span>
          </div>

          <div>
            <label for="last-name">Last Name</label>
            <input :class="{ 'error-input': errors.lastName.message }" v-model="formData.lastName" type="text" id="last-name" name="last-name" placeholder="Last name">
            <span v-if="errors.lastName.message" class="error">{{ errors.lastName.message }}</span>
          </div>
        </div>

        <div class="field">
          <label for="email">Email</label>
          <input :class="{ 'error-input': errors.email.message }" v-model="formData.email" type="email" id="email" name="email" placeholder="Your email address">
          <span v-if="errors.email.message" class="error">{{ errors.email.message }}</span>
        </div>

        <div class="subject">
          <label for="message">Message</label>
          <textarea :class="{ 'error-input': errors.message.message }" v-model="formData.message" id="message" name="message" placeholder="Tell me about your project or challenge" rows="7"></textarea>
          <span v-if="errors.message.message" class="error">{{ errors.message.message }}</span>
        </div>

        <button type="submit" :disabled="isSending">
          <span>Send</span>
          <img v-if="!isSending" src="~/assets/icons/send-icon.svg" alt="send email icon">
          <img v-else class="loading-indicator" src="~/assets/icons/loading-indicator.svg" alt="loading indicator">
        </button>

        <p class="contact-status-message" v-if="contactStatusMessage">{{ contactStatusMessage }}</p>
      </form>

      <aside class="contact-side">
        <p class="contact-side__eyebrow">Other ways to connect</p>
        <h3 class="contact-side__title">Prefer a direct message?</h3>
        <p class="contact-side__text">If a form isn’t your thing, you can also reach me through these channels. I’m always open to a good technical conversation.</p>

        <div class="contact-side__links">
          <a href="mailto:pbakjejian@hotmail.com" target="_blank" rel="noopener noreferrer">
            <img src="~/assets/icons/email-icon.svg" alt="">
            <span>Email</span>
          </a>
          <a href="https://www.linkedin.com/in/puzant-b-006426108/" target="_blank" rel="noopener noreferrer">
            <img src="~/assets/icons/linkedin-logo.svg" alt="">
            <span>LinkedIn</span>
          </a>
          <a href="https://github.com/puzant" target="_blank" rel="noopener noreferrer">
            <img src="~/assets/icons/github-logo.svg" alt="">
            <span>GitHub</span>
          </a>
          <a href="https://x.com/puzantBakjejian" target="_blank" rel="noopener noreferrer">
            <img src="~/assets/icons/x-logo.svg" alt="">
            <span>X</span>
          </a>
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, computed } from 'vue'

const config = useRuntimeConfig()

const isSending = ref(false)
const contactStatusMessage = ref('')
const formData = reactive({
  firstName: '',
  lastName: '',
  email: '',
  message: ''
})

const errors = reactive({
  firstName: { message: '', invalid: true },
  lastName: { message: '', invalid: true },
  email: { message: '', invalid: true },
  message: { message: '', invalid: true }
})

const isFormValid = computed(() => Object.values(errors).every(error => !error.invalid))

function resetErrors() {
  for (const key in errors) {
    errors[key] = { message: '', invalid: true }
  }
}

function validateEmeail() {
  if (!formData.email || formData.email.trim() === '') {
    errors.email.message = 'Email is required'
    errors.email.invalid = true
  } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
    errors.email.message = 'Please enter a valid email address.'
    errors.email.invalid = true
  } else {
    errors.email.message = ''
    errors.email.invalid = false
  }
}

function validateFirstName() {
  if (!formData.firstName || formData.firstName.trim() === '') {
    errors.firstName.message = 'First name is required'
    errors.firstName.invalid = true
  } else {
    errors.firstName.message = ''
    errors.firstName.invalid = false
  }
}

function validateLastName() {
  if (!formData.lastName || formData.lastName.trim() === '') {
    errors.lastName.message = 'Last name is required'
    errors.lastName.invalid = true
  } else {
    errors.lastName.message = ''
    errors.lastName.invalid = false
  }
}

function validateMessage() {
  if (!formData.message || formData.message.trim() === '') {
    errors.message.message = 'Message is required'
    errors.message.invalid = true
  } else {
    errors.message.message = ''
    errors.message.invalid = false
  }
}

async function handleSubmit() {
  contactStatusMessage.value = ''

  validateFirstName()
  validateLastName()
  validateEmeail()
  validateMessage()

  if (!isFormValid.value) {
    contactStatusMessage.value = 'Please fix the highlighted fields and try again.'
    return
  }

  const serviceId = config.public.emailjsServiceId
  const templateId = config.public.emailjsTemplateId
  const publicId = config.public.emailjsPublicId

  if (!serviceId || !templateId || !publicId) {
    contactStatusMessage.value = 'Contact form is not configured yet.'
    return
  }

  isSending.value = true

  try {
    const emailjs = (await import('@emailjs/browser')).default
    const res = await emailjs.send(
      serviceId,
      templateId,
      {
        name: `${formData.firstName} ${formData.lastName}`.trim(),
        firstname: formData.firstName,
        lastname: formData.lastName,
        email: formData.email,
        message: formData.message
      },
      publicId
    )
    console.log('You have successfully submitted your message', res.text)
    contactStatusMessage.value = 'Thanks for reaching out! your message was sent and I will get back to you soon. 📩'
    formData.firstName = ''
    formData.lastName = ''
    formData.email = ''
    formData.message = ''
    resetErrors()
  } catch (err) {
    console.log('This form failed to submit, please kindly check your internet connection', err)
    contactStatusMessage.value = 'Something went wrong. Please try again in a moment.'
  } finally {
    isSending.value = false
  }
}
</script>

<style scoped lang="scss">
@import '@/assets/styles/variables';

.contact-form {
  opacity: 0;
  .title {
    @include sectionTitle;
  }

  .contact-status-message {
    color: $error;
  }

  .contact-layout {
    display: grid;
    grid-template-columns: 1fr;
    gap: 24px;
    margin: 10px 0;

    @media (min-width: 768px) {
      margin: 50px 0;
    }

    @media (min-width: 1024px) {
      grid-template-columns: minmax(0, 1fr) 320px;
      gap: 32px;
      align-items: stretch;
    }
  }

  .contact-side {
    background-color: $secondaryBackgroundColor;
    border: 1px solid $secondaryColor;
    border-radius: 16px;
    padding: 24px;

    &__eyebrow {
      color: $orange;
      font-size: 12px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      font-weight: 600;
      margin-bottom: 10px;
    }

    &__title {
      color: $white;
      font-size: 24px;
      line-height: 1.2;
      margin-bottom: 12px;
    }

    &__text {
      color: $primaryColor;
      font-size: 14px;
      line-height: 1.7;
      margin-bottom: 20px;
    }

    &__links {
      display: flex;
      flex-direction: column;
      gap: 10px;

      a {
        display: flex;
        align-items: center;
        gap: 10px;
        color: $white;
        text-decoration: none;
        padding: 10px 12px;
        border-radius: 10px;
        border: 1px solid $secondaryColor;
        transition: border-color 0.2s ease, transform 0.2s ease;

        &:hover {
          border-color: $orange;
          transform: translateY(-1px);
        }

        img {
          width: 18px;
          height: 18px;
        }

        span {
          font-size: 14px;
        }
      }
    }
  }

  form {
    display: flex;
    flex-direction: column;
    width: 100%;
    margin: 0;
    background-color: $secondaryBackgroundColor;
    border: 1px solid $secondaryColor;
    border-radius: 16px;
    padding: 24px;

    .error {
      color: $error;
      font-size: 0.875rem;
      margin-top: 0.25rem;
      margin-bottom: 12px;
      display: block;
    }

    .container {
      display: flex;
      flex-direction: column;
      gap: 10px;

      @media (min-width: 768px) {
        display: flex;
        flex-direction: row;
      }

      > div {
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: 10px;

        label {
          color: $labelColor;
          font-size: 12px;
        }

        input {
          @include styledInput;
          &:focus {
            @include inputFocus;
          }
        }

        input.error-input {
          border-color: $error;
          box-shadow: $inputErrorFocus;
        }
      }
    }

    .field {
      display: flex;
      flex-direction: column;
      margin: 20px 0;
      gap: 10px;

      label {
        color: $labelColor;
        font-size: 12px;
      }

      input {
        @include styledInput;
        &:focus {
          @include inputFocus;
        }
      }

      input.error-input {
        border-color: $error;
        box-shadow: $inputErrorFocus;
      }
    }

    .subject {
      display: flex;
      flex-direction: column;
      margin: 20px 0;
      gap: 10px;

      label {
        color: $labelColor;
        font-size: 12px;
      }

      textarea {
        font-family: 'Poppins', sans-serif;
        @include styledInput;
        &:focus {
          @include inputFocus;
        }
      }

      textarea.error-input {
        border-color: $error;
        box-shadow: $inputErrorFocus;

      }
    }

    button {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
      border: none;
      background-color: $orange;
      padding: 10px 15px;
      color: $white;
      border-radius: 8px;
      cursor: pointer;
      font-size: 18px;
      width: 100%;
      margin-top: 20px;

      @media (min-width: 768px) {
        margin-top: auto;
      }

      &:disabled {
        opacity: .6;
        cursor: default;
      }

      img {
        transition: transform 0.3s;
      }

      .loading-indicator {
        animation: rotate180 1s infinite;
      }

      &:hover img {
        transform: translateX(5px);
      }
    }

    P {
      margin: 10px 0;
      color: $orange;
    }

  }

  @keyframes rotate180 {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
}
</style>
