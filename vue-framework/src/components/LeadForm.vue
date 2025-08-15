<template>
  <div class="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
    <h2 class="text-2xl font-bold text-gray-800 mb-6">Get Your Free Consultation</h2>

    <form class="space-y-4" @submit.prevent="submitForm">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1" for="name">Full Name</label>
        <input
            id="name"
            v-model="form.name"
            :class="{ 'border-red-500': form.errors.name }"
            class="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="John Doe"
            type="text"
            @blur="form.validateName()"
        >
        <p v-if="form.errors.name" class="mt-1 text-sm text-red-600">{{ form.errors.name }}</p>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1" for="email">Email</label>
        <input
            id="email"
            v-model="form.email"
            :class="{ 'border-red-500': form.errors.email }"
            class="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="john@example.com"
            type="email"
            @blur="form.validateEmail()"
        >
        <p v-if="form.errors.email" class="mt-1 text-sm text-red-600">{{ form.errors.email }}</p>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1" for="phone">Phone Number</label>
        <input
            id="phone"
            v-model="form.phone"
            :class="{ 'border-red-500': form.errors.phone }"
            class="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="(123) 456-7890"
            type="tel"
            @blur="form.validatePhone()"
        >
        <p v-if="form.errors.phone" class="mt-1 text-sm text-red-600">{{ form.errors.phone }}</p>
      </div>

      <button
          :disabled="form.isSubmitting"
          class="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition duration-200"
          type="submit"
      >
        <span v-if="!form.isSubmitting">Submit</span>
        <span v-else class="flex items-center justify-center">
          <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24"
               xmlns="http://www.w3.org/2000/svg">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  fill="currentColor"></path>
          </svg>
          Processing...
        </span>
      </button>
    </form>

    <!-- Success Modal -->
    <Transition name="modal">
      <div v-if="form.showSuccess"
           class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div class="bg-white rounded-lg p-6 max-w-sm w-full">
          <div class="text-center">
            <div class="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100">
              <svg class="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M5 13l4 4L19 7" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path>
              </svg>
            </div>
            <h3 class="mt-3 text-lg font-medium text-gray-900">Success!</h3>
            <div class="mt-2 text-sm text-gray-500">
              <p>Thank you for your submission. We'll contact you shortly.</p>
            </div>
            <div class="mt-4">
              <button
                  class="inline-flex justify-center px-4 py-2 text-sm font-medium text-white bg-green-600 border border-transparent rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                  type="button"
                  @click="form.showSuccess = false"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import {useFormStore} from '@/stores/formStore.js'
import {storeToRefs} from 'pinia'

const form = useFormStore()
const {name, email, phone} = storeToRefs(form)

const submitForm = () => {
  form.submitForm()
}
</script>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
</style>