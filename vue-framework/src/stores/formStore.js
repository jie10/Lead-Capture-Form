import {defineStore} from 'pinia'

export const useFormStore = defineStore('form', {
    state: () => ({
        name: '',
        email: '',
        phone: '',
        errors: {
            name: '',
            email: '',
            phone: ''
        },
        isSubmitting: false,
        showSuccess: false
    }),
    actions: {
        validateName() {
            if (!this.name.trim()) {
                this.errors.name = 'Please enter your name'
                return false
            }
            this.errors.name = ''
            return true
        },
        validateEmail() {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
            if (!emailRegex.test(this.email)) {
                this.errors.email = 'Please enter a valid email'
                return false
            }
            this.errors.email = ''
            return true
        },
        validatePhone() {
            if (this.phone && !/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/.test(this.phone)) {
                this.errors.phone = 'Please enter a valid phone number'
                return false
            }
            this.errors.phone = ''
            return true
        },
        async submitForm() {
            const isNameValid = this.validateName()
            const isEmailValid = this.validateEmail()
            const isPhoneValid = this.validatePhone()

            if (!isNameValid || !isEmailValid || !isPhoneValid) return

            this.isSubmitting = true

            // Create hidden form and submit
            const form = document.createElement('form')
            form.style.display = 'none'
            form.action = 'https://hooks.zapier.com/hooks/catch/24223769/u6x0fsz/'
            form.method = 'POST'

            const nameInput = document.createElement('input')
            nameInput.type = 'hidden'
            nameInput.name = 'name'
            nameInput.value = this.name

            const emailInput = document.createElement('input')
            emailInput.type = 'hidden'
            emailInput.name = 'email'
            emailInput.value = this.email

            const phoneInput = document.createElement('input')
            phoneInput.type = 'hidden'
            phoneInput.name = 'phone'
            phoneInput.value = this.phone

            form.appendChild(nameInput)
            form.appendChild(emailInput)
            form.appendChild(phoneInput)
            document.body.appendChild(form)

            form.submit()
            document.body.removeChild(form)

            this.showSuccess = true
            this.isSubmitting = false
            this.name = ''
            this.email = ''
            this.phone = ''
        }
    }
})